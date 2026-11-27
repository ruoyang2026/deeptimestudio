#!/usr/bin/env python3
"""Ingest a NIMRF ammonite volume into the existing ammonite archive.

This is the multi-volume companion to ``extract_ammonites_nimrf.py``. It keeps
the existing Vol. 1 lock state, appends new species, and can refresh records
that already exist (for example a non-NIMRF species that reappears in Vol. 3
with a local NIMRF photo and table data).

Usage:
  python scripts/ingest_nimrf_volume.py \
    --pdf "D:/fossil/visual database/NIMRF Ammonite Visual Database Vol. 2_processed.pdf" \
    --volume-label "Vol. 2" \
    --id-prefix nim2

The TOC page range and content end are auto-detected, but can be overridden.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

import fitz

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

import extract_ammonites_nimrf as base  # noqa: E402


def detect_toc_pages(doc: fitz.Document) -> tuple[int, int]:
    pages: list[int] = []
    for i in range(2, min(doc.page_count, 40)):
        text = doc[i].get_text() or ""
        count = len(re.findall(r"\.{3,}\s*\n?\s*\d+", text))
        if count > 5:
            pages.append(i + 1)
        elif pages:
            break
    if not pages:
        raise SystemExit("error: could not detect TOC pages")
    return min(pages), max(pages)


def parse_toc_pages(doc: fitz.Document, first: int, last: int) -> list[tuple[str, int]]:
    raw = "".join(doc[i].get_text() for i in range(first - 1, last))
    items = re.findall(r"([^\n]+)\n\.{3,}\n\s*(\d+)\n", raw)
    seen: set[str] = set()
    out: list[tuple[str, int]] = []
    for name, page in items:
        name = name.strip()
        if not name or name in seen:
            continue
        seen.add(name)
        out.append((name, int(page)))
    if not out:
        raise SystemExit("error: no TOC entries parsed")
    return out


def detect_content_end(doc: fitz.Document, last_start: int) -> int:
    for i in range(last_start, doc.page_count):
        if "Sources and Image Credits" in (doc[i].get_text() or ""):
            return i
    return doc.page_count


def load_json(path: Path, default):
    if not path.is_file():
        return default
    with path.open(encoding="utf-8") as fh:
        return json.load(fh)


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
        prog="ingest_nimrf_volume.py",
        description="Append one NIMRF ammonite volume to the existing archive.",
    )
    parser.add_argument("--pdf", required=True)
    parser.add_argument("--volume-label", required=True, help='e.g. "Vol. 2"')
    parser.add_argument("--id-prefix", required=True, help='e.g. "nim2"')
    parser.add_argument("--collection", default="ammonites")
    parser.add_argument("--toc-first", type=int)
    parser.add_argument("--toc-last", type=int)
    parser.add_argument("--content-end", type=int)
    parser.add_argument("--max-dim", type=int, default=1600)
    parser.add_argument("--quality", type=int, default=85)
    parser.add_argument(
        "--min-image-pixels",
        type=int,
        default=1000,
        help="drop image blocks smaller than this; default 1000 (Vol. 2 has 40x82 label photos)",
    )
    parser.add_argument(
        "--skip-existing",
        action="store_true",
        help="do not refresh records whose slug already exists",
    )
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()

    project_root = SCRIPT_DIR.parent
    public_dir = project_root / "public"
    data_dir = project_root / "data" / args.collection
    species_path = data_dir / "species.json"
    covers_path = data_dir / "covers.json"
    drillable_path = data_dir / "drillable.json"

    existing = load_json(species_path, {"title": "", "version": "", "source": "", "species": []})
    existing_species = list(existing.get("species", []))
    existing_by_slug = {row["slug"]: row for row in existing_species}

    doc = fitz.open(args.pdf)
    try:
        if args.toc_first and args.toc_last:
            toc_first, toc_last = args.toc_first, args.toc_last
        else:
            toc_first, toc_last = detect_toc_pages(doc)
        toc = parse_toc_pages(doc, toc_first, toc_last)
        content_end = args.content_end or detect_content_end(doc, toc[-1][1])

        print(
            "TOC pages {}-{}, entries {}, content end {}".format(
                toc_first, toc_last, len(toc), content_end
            )
        )

        base.MIN_IMAGE_PIXELS = args.min_image_pixels
        records, missing = base.build_records(
            doc,
            toc,
            content_end,
            str(public_dir),
            args.collection,
            args.id_prefix,
            args.max_dim,
            args.quality,
            args.dry_run,
        )
    finally:
        doc.close()

    print(
        "parsed records {}, images {}, missing {}".format(
            len(records), sum(len(r["images"]) for r in records), len(missing)
        )
    )
    if missing:
        print("missing image records: {}".format(missing))

    added: list[str] = []
    updated: list[str] = []
    skipped: list[str] = []
    merged = list(existing_species)
    index_by_slug = {row["slug"]: i for i, row in enumerate(merged)}

    for record in records:
        slug = record["slug"]
        previous = existing_by_slug.get(slug)
        if previous is not None:
            if args.skip_existing:
                skipped.append(slug)
                continue
            # Keep the stable id/URL key from the existing record.
            record["id"] = previous.get("id") or record["id"]
            merged[index_by_slug[slug]] = record
            updated.append(slug)
        else:
            merged.append(record)
            index_by_slug[slug] = len(merged) - 1
            added.append(slug)

    if args.dry_run:
        print(
            "dry run: would add {}, update {}, skip {}".format(
                len(added), len(updated), len(skipped)
            )
        )
        if updated:
            print("would update: {}".format(updated))
        report = {
            "pdf": args.pdf,
            "volume_label": args.volume_label,
            "toc_entries": len(toc),
            "records": len(records),
            "images": sum(len(r["images"]) for r in records),
            "missing": missing,
            "would_add": added,
            "would_update": updated,
            "would_skip": skipped,
        }
        if args.report:
            args.report.parent.mkdir(parents=True, exist_ok=True)
            args.report.write_text(
                json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8"
            )
        return 0

    for record in records:
        cleanup_image_dir(public_dir, args.collection, record)

    source = existing.get("source", "")
    volume_note = (
        "NIMRF Ammonite Visual Database {} (National Rock, Mineral and Fossil "
        "Specimen Resource Sharing Platform, nimrf.net.cn)".format(args.volume_label)
    )
    if volume_note not in source:
        source = "{} | {}".format(source, volume_note) if source else volume_note

    db = {
        "title": existing.get("title") or "ammonites — Species Database",
        "version": "1.3",
        "source": source,
        "total_species": len(merged),
        "species": merged,
    }
    base.save_json(str(species_path), db)

    covers_db = load_json(covers_path, {"note": "Species covers.", "covers": {}})
    for record in records:
        covers_db["covers"][record["slug"]] = "01.webp"
    base.save_json(str(covers_path), covers_db)

    drillable_db = load_json(drillable_path, {"note": "", "total": 0, "slugs": []})
    slugs = list(drillable_db.get("slugs", []))
    seen = set(slugs)
    for record in records:
        if record["slug"] not in seen:
            slugs.append(record["slug"])
            seen.add(record["slug"])
    drillable_db = {
        "note": (
            "Vol. 1 lock state preserved; newly ingested NIMRF volumes are unlocked."
        ),
        "total": len(slugs),
        "slugs": slugs,
    }
    base.save_json(str(drillable_path), drillable_db)

    report = {
        "pdf": args.pdf,
        "volume_label": args.volume_label,
        "toc_entries": len(toc),
        "content_end": content_end,
        "records": len(records),
        "images": sum(len(r["images"]) for r in records),
        "missing": missing,
        "added": added,
        "updated": updated,
        "skipped": skipped,
        "total_species": len(merged),
        "drillable_total": len(slugs),
    }
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(
            json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8"
        )

    print(
        "done: added {}, updated {}, skipped {}; total species {}, drillable {}".format(
            len(added), len(updated), len(skipped), len(merged), len(slugs)
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
