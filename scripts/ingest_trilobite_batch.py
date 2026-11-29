#!/usr/bin/env python3
"""Ingest the NIMRF Trilobite Visual Database Batch 3 PDF into the archive.

The PDF follows the NIMRF layout used by the ammonite volumes, but each
trilobite species occupies:

  * 1-3 text pages: species table (Order / Family, Genus, Species, Age,
    Main distribution, Synonyms, Diagnosis, Characters) followed by Remarks
  * 1-3 photo pages: one fossil photograph per page plus its caption

Usage:
  python scripts/ingest_trilobite_batch.py \
      --pdf "D:/fossil/visual database/NIMRF_Trilobite_Visual_Database_Batch_3_processed.pdf" \
      --label "Batch 3" --id-prefix tr3

The script appends new species, preserves the existing catalogue and lock
state, writes public/trilobites/<slug>/NN.webp images, and updates
species.json, drillable.json and covers.json.
"""

from __future__ import annotations

import argparse
import collections
import io
import json
import re
import sys
import unicodedata
from pathlib import Path

import fitz
import numpy as np
from PIL import Image

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent

FOOTER_RE = re.compile(r"NIMRF Trilobite Visual Database Batch \d+\s*[·.]\s*\d+\s*/\s*\d+")
DO_RE = re.compile(rb"/([A-Za-z0-9]+)\s+Do")

LABELS = [
    "Order / Family",
    "Genus",
    "Species",
    "Age",
    "Main distribution",
    "Synonyms",
    "Diagnosis",
    "Characters",
    "Remarks",
]

DEFAULT_MAX_DIM = 1600
DEFAULT_QUALITY = 85
TRIM_THRESHOLD = 245


def clean(text: str) -> str:
    text = (text or "").replace("\u00a0", " ")
    text = unicodedata.normalize("NFKC", text)
    return re.sub(r"\s+", " ", text).strip()


def clean_value(text: str) -> str:
    value = clean(text)
    return "" if value.lower() == "not verified" else value


def slugify(name: str) -> str:
    match = re.match(r"^([A-Z][a-z]+)\??\s+([a-z]+\??)\b", name)
    if match:
        genus = match.group(1).lower()
        epithet = match.group(2).rstrip("?").lower()
        return f"{genus}-{epithet}"
    normalized = unicodedata.normalize("NFKD", name)
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", normalized).strip("-").lower()
    return slug or "species"


def detect_toc_pages(doc: fitz.Document) -> tuple[int, int]:
    pages: list[int] = []
    for index in range(2, min(doc.page_count, 40)):
        text = doc[index].get_text() or ""
        count = len(re.findall(r"\.{3,}\s*\n?\s*\d+", text))
        if count > 5:
            pages.append(index + 1)
        elif pages:
            break
    if not pages:
        raise SystemExit("error: could not detect table-of-contents pages")
    return min(pages), max(pages)


def parse_toc(doc: fitz.Document, first: int, last: int) -> list[tuple[str, int]]:
    raw = "".join(doc[i - 1].get_text() for i in range(first, last + 1))
    items = re.findall(r"([^\n]+)\n\.{3,}\n\s*(\d+)\n", raw)
    seen: set[str] = set()
    toc: list[tuple[str, int]] = []
    for name, page in items:
        name = name.strip()
        if not name or name in seen:
            continue
        seen.add(name)
        toc.append((name, int(page)))
    if not toc:
        raise SystemExit("error: no table-of-contents entries parsed")
    return toc


def detect_content_end(doc: fitz.Document, last_start: int) -> int:
    for index in range(last_start, doc.page_count):
        if "Sources and Image Credits" in (doc[index].get_text() or ""):
            return index
    return doc.page_count


def page_has_image(page: fitz.Page) -> bool:
    content = page.read_contents() or b""
    return bool(DO_RE.search(content))


def drawn_image_xrefs(page: fitz.Page) -> list[int]:
    content = page.read_contents() or b""
    names: list[str] = []
    seen: set[str] = set()
    for raw in DO_RE.findall(content):
        name = raw.decode("latin-1")
        if name not in seen:
            seen.add(name)
            names.append(name)
    if not names:
        return []
    by_name = {item[7]: int(item[0]) for item in page.get_images(full=True)}
    xrefs: list[int] = []
    for name in names:
        xref = by_name.get(name)
        if xref and xref not in xrefs:
            xrefs.append(xref)
    return xrefs


def parse_record_text(text: str) -> dict:
    text = FOOTER_RE.sub("", text)
    lines = [clean(line) for line in text.splitlines()]
    lines = [line for line in lines if line]

    index: dict[str, int] = {}
    for position, line in enumerate(lines):
        for label in LABELS:
            if line == label and label not in index:
                index[label] = position

    missing = [label for label in LABELS if label not in index]
    if missing:
        raise ValueError("missing labels: {}".format(", ".join(missing)))

    def block(label: str, next_label: str) -> list[str]:
        start = index[label] + 1
        end = index[next_label]
        return lines[start:end]

    order_family = block("Order / Family", "Genus")
    genus_block = block("Genus", "Species")
    species_block = block("Species", "Age")
    age_block = block("Age", "Main distribution")
    distribution_block = block("Main distribution", "Synonyms")
    synonyms_block = block("Synonyms", "Diagnosis")
    diagnosis_block = block("Diagnosis", "Characters")
    characters_block = block("Characters", "Remarks")
    remarks_block = lines[index["Remarks"] + 1:]

    def split_etymology(block_lines: list[str]) -> tuple[str, str]:
        value: list[str] = []
        etymology: list[str] = []
        in_etymology = False
        for line in block_lines:
            if line.startswith("Etymology:"):
                in_etymology = True
                rest = line[len("Etymology:"):].strip()
                if rest:
                    etymology.append(rest)
                continue
            (etymology if in_etymology else value).append(line)
        return clean(" ".join(value)), clean_value(" ".join(etymology))

    genus_line, genus_etymology = split_etymology(genus_block)
    species_line, species_etymology = split_etymology(species_block)
    genus_line = re.sub(r"\s+Not verified$", "", genus_line).strip()

    classification = clean(" ".join(order_family))
    order = clean(classification.split("/")[0]) if classification else ""
    if not order or order.lower() in {"not verified", "no_order_specified"}:
        order = "Order Uncertain"

    return {
        "classification": classification,
        "order": order,
        "genus": clean(genus_line),
        "genus_author": "",
        "genus_etymology": genus_etymology,
        "species": clean(species_line),
        "species_author": "",
        "species_etymology": species_etymology,
        "age": clean_value(" ".join(age_block)),
        "distribution": clean_value(" ".join(distribution_block)),
        "synonyms": clean_value(" ".join(synonyms_block)),
        "diagnosis": clean_value(" ".join(diagnosis_block)),
        "characters": clean_value(" ".join(characters_block)),
        "remarks": clean_value(" ".join(remarks_block)),
    }


def trim_white_margins(image: Image.Image) -> Image.Image:
    array = np.asarray(image.convert("RGB")).astype(int)
    rows = np.where((array.sum(axis=2) < TRIM_THRESHOLD * 3).any(axis=1))[0]
    if rows.size == 0:
        return image
    cols = np.where((array.sum(axis=2) < TRIM_THRESHOLD * 3).any(axis=0))[0]
    if cols.size == 0:
        return image
    pad = 6
    box = (
        max(0, int(cols[0]) - pad),
        max(0, int(rows[0]) - pad),
        min(image.width, int(cols[-1]) + pad + 1),
        min(image.height, int(rows[-1]) + pad + 1),
    )
    return image.crop(box)


def image_caption(page: fitz.Page) -> str:
    text = FOOTER_RE.sub("", page.get_text() or "")
    return clean(text)


def split_captions(text: str, count: int) -> list[str]:
    chunks = [clean(chunk) for chunk in re.split(r"(?=Photograph\s+\d+\.)", text) if clean(chunk)]
    if len(chunks) == count:
        return chunks
    return [text] * count


def extract_photo(
    doc: fitz.Document,
    page: fitz.Page,
    xref: int,
    out_path: Path,
    max_dim: int,
    quality: int,
    write: bool,
) -> dict:
    extracted = doc.extract_image(xref)
    image = Image.open(io.BytesIO(extracted["image"])).convert("RGB")
    image = trim_white_margins(image)
    width, height = image.size
    if max(width, height) > max_dim:
        scale = max_dim / float(max(width, height))
        image = image.resize((int(width * scale), int(height * scale)), Image.LANCZOS)
    if write:
        out_path.parent.mkdir(parents=True, exist_ok=True)
        image.save(out_path, "WEBP", quality=quality, method=6)
    return {"width": image.width, "height": image.height}


def load_json(path: Path, default):
    if not path.is_file():
        return default
    with path.open(encoding="utf-8") as fh:
        return json.load(fh)


def save_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write("\n")


def build_records(
    doc: fitz.Document,
    toc: list[tuple[str, int]],
    content_end: int,
    public_dir: Path,
    collection: str,
    id_prefix: str,
    max_dim: int,
    quality: int,
    write: bool,
) -> tuple[list[dict], list[str], list[tuple[str, int, int]]]:
    records: list[dict] = []
    missing_images: list[str] = []
    photo_pages: list[tuple[str, int, int]] = []

    for position, (name, start) in enumerate(toc):
        end = toc[position + 1][1] - 1 if position + 1 < len(toc) else content_end
        pages = list(range(start, end + 1))
        image_pages = [page for page in pages if page_has_image(doc[page - 1])]
        info_pages = [page for page in pages if page not in image_pages]

        info_text = "\n".join(doc[page - 1].get_text() for page in info_pages)
        fields = parse_record_text(info_text)
        slug = slugify(name)

        image_entries: list[dict] = []
        captions: list[str] = []
        for index, page_number in enumerate(image_pages, start=1):
            page = doc[page_number - 1]
            xrefs = drawn_image_xrefs(page)
            if not xrefs:
                continue
            caption_text = image_caption(page)
            caption_parts = split_captions(caption_text, len(xrefs))
            for xref, caption in zip(xrefs, caption_parts):
                filename = f"{index:02d}.webp"
                out_path = public_dir / collection / slug / filename
                meta = extract_photo(
                    doc, page, xref, out_path, max_dim, quality, write
                )
                image_entries.append(
                    {
                        "file": f"{collection}/{slug}/{filename}",
                        "width": meta["width"],
                        "height": meta["height"],
                        "caption": caption,
                    }
                )
                captions.append(caption)
                photo_pages.append((name, page_number, xref))

        if not image_entries:
            missing_images.append(name)

        records.append(
            {
                "id": f"{id_prefix}{position + 1:03d}",
                "slug": slug,
                "page": start,
                "order": fields["order"],
                "scientific_name": name,
                "classification": fields["classification"],
                "genus": fields["genus"],
                "genus_author": fields["genus_author"],
                "genus_etymology": fields["genus_etymology"],
                "species": fields["species"],
                "species_author": fields["species_author"],
                "species_etymology": fields["species_etymology"],
                "age": fields["age"],
                "distribution": fields["distribution"],
                "synonyms": fields["synonyms"],
                "diagnosis": fields["diagnosis"],
                "characters": fields["characters"],
                "remarks": fields["remarks"],
                "captions": " | ".join(captions),
                "images": image_entries,
                "cover": image_entries[0]["file"] if image_entries else None,
            }
        )

        if (position + 1) % 20 == 0 or position + 1 == len(toc):
            print(f"  parsed {position + 1}/{len(toc)} species", flush=True)

    return records, missing_images, photo_pages


def cleanup_image_dir(public_dir: Path, collection: str, record: dict) -> None:
    out_dir = public_dir / collection / record["slug"]
    if not out_dir.is_dir():
        return
    keep = {Path(image["file"]).name for image in record.get("images", [])}
    for path in out_dir.iterdir():
        if path.is_file() and path.name not in keep:
            path.unlink()


def main() -> int:
    parser = argparse.ArgumentParser(
        prog="ingest_trilobite_batch.py",
        description="Append one NIMRF trilobite batch to the trilobite archive.",
    )
    parser.add_argument("--pdf", required=True)
    parser.add_argument("--label", default="Batch 3")
    parser.add_argument("--id-prefix", default="tr3")
    parser.add_argument("--collection", default="trilobites")
    parser.add_argument("--max-dim", type=int, default=DEFAULT_MAX_DIM)
    parser.add_argument("--quality", type=int, default=DEFAULT_QUALITY)
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()

    public_dir = PROJECT_ROOT / "public"
    data_dir = PROJECT_ROOT / "data" / args.collection
    species_path = data_dir / "species.json"
    covers_path = data_dir / "covers.json"
    drillable_path = data_dir / "drillable.json"

    existing = load_json(
        species_path, {"title": "", "version": "", "species": []}
    )
    existing_species = list(existing.get("species", []))
    existing_by_slug = {row["slug"]: row for row in existing_species}

    doc = fitz.open(args.pdf)
    try:
        if doc.needs_pass:
            raise SystemExit("error: encrypted PDFs are not supported")
        toc_first, toc_last = detect_toc_pages(doc)
        toc = parse_toc(doc, toc_first, toc_last)
        content_end = detect_content_end(doc, toc[-1][1])
        print(
            "TOC pages {}-{}, species {}, content end page {}".format(
                toc_first, toc_last, len(toc), content_end + 1
            )
        )
        records, missing, _ = build_records(
            doc,
            toc,
            content_end,
            public_dir,
            args.collection,
            args.id_prefix,
            args.max_dim,
            args.quality,
            write=not args.dry_run,
        )
    finally:
        doc.close()

    total_images = sum(len(record["images"]) for record in records)
    print(
        "parsed species {}, images {}, missing {}".format(
            len(records), total_images, len(missing)
        )
    )
    if missing:
        print("missing image records: {}".format(missing))

    merged = list(existing_species)
    index_by_slug = {row["slug"]: i for i, row in enumerate(merged)}
    added: list[str] = []
    updated: list[str] = []
    for record in records:
        previous = existing_by_slug.get(record["slug"])
        if previous is not None:
            record["id"] = previous.get("id") or record["id"]
            merged[index_by_slug[record["slug"]]] = record
            updated.append(record["slug"])
        else:
            merged.append(record)
            index_by_slug[record["slug"]] = len(merged) - 1
            added.append(record["slug"])

    report = {
        "pdf": args.pdf,
        "label": args.label,
        "toc_pages": [toc_first, toc_last],
        "species_parsed": len(records),
        "images_parsed": total_images,
        "missing_images": missing,
        "added": added,
        "updated": updated,
        "total_species": len(merged),
        "dry_run": args.dry_run,
    }

    if args.dry_run:
        print(
            "dry run: would add {}, update {}, total {}".format(
                len(added), len(updated), len(merged)
            )
        )
        if args.report:
            args.report.parent.mkdir(parents=True, exist_ok=True)
            args.report.write_text(
                json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8"
            )
        return 0

    for record in records:
        cleanup_image_dir(public_dir, args.collection, record)

    source_pdf = existing.get("source_pdf", "")
    pdf_name = Path(args.pdf).name
    if pdf_name not in source_pdf:
        source_pdf = f"{source_pdf} | {pdf_name}" if source_pdf else pdf_name

    db = {
        "title": existing.get("title") or "Trilobites — Visual Database",
        "version": "1.1",
        "source_pdf": source_pdf,
        "total_species": len(merged),
        "species": merged,
    }
    save_json(species_path, db)

    covers_db = load_json(
        covers_path,
        {"note": "Species covers.", "covers": {}},
    )
    for record in records:
        if record["images"]:
            covers_db["covers"][record["slug"]] = "01.webp"
    save_json(covers_path, covers_db)

    drillable_db = load_json(
        drillable_path,
        {"note": "", "total": 0, "slugs": []},
    )
    slugs = list(drillable_db.get("slugs", []))
    seen = set(slugs)
    for record in records:
        if record["slug"] not in seen:
            slugs.append(record["slug"])
            seen.add(record["slug"])
    drillable_db = {
        "note": drillable_db.get("note", ""),
        "total": len(slugs),
        "slugs": slugs,
    }
    save_json(drillable_path, drillable_db)

    report.update(
        {
            "drillable_total": len(slugs),
            "covers_total": len(covers_db["covers"]),
        }
    )
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(
            json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8"
        )

    print(
        "done: added {}, updated {}; total species {}, drillable {}".format(
            len(added), len(updated), len(merged), len(slugs)
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
