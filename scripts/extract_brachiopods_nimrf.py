#!/usr/bin/env python3
"""Ingest a NIMRF Brachiopod Visual Database volume into the brachiopods archive.

The volumes use the same NIMRF layout as the ammonite books: the table of
contents is on pages 3-9, and every species occupies one or two following pages
(info/table page + fossil photo page, or both on one page). Field parsing and
image extraction are shared with ``extract_ammonites_nimrf.py``; this wrapper
overrides the volume-specific constants (footer text, TOC range) and normalises
the ``order`` to ``Brachiopoda``.

It appends to an existing ``data/brachiopods/species.json`` when present
(skipping slugs that already exist), so Vol. 1 and Vol. 2 accumulate in one
archive.

Outputs:
  public/brachiopods/<slug>/NN.webp
  data/brachiopods/species.json
  data/brachiopods/drillable.json
  data/brachiopods/covers.json

Usage:
  python scripts/extract_brachiopods_nimrf.py \
      --pdf ".../NIMRF Brachiopod Visual Database Vol. 1_fixed_lossless.pdf" \
      --volume-label "Vol. 1" --id-prefix brc

  python scripts/extract_brachiopods_nimrf.py \
      --pdf ".../NIMRF Brachiopod Visual Database Vol. 2_fixed_lossless.pdf" \
      --volume-label "Vol. 2" --id-prefix brc2
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys

import fitz

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import extract_ammonites_nimrf as base  # noqa: E402

TOC_FIRST_PAGE = 3
TOC_LAST_PAGE = 9
BRACHIOPOD_ORDER = "Brachiopoda"

_ORIG_SLUGIFY = base.slugify


def slugify(name: str) -> str:
    """Binomial -> lowercase hyphen slug, keeping hyphenated epithets.

    The shared parser stops at the first hyphen, so e.g. "Linoproductus
    cora-lineatus" would collapse to "linoproductus-cora" and collide with the
    distinct species "Linoproductus cora". Keep the full epithet here.
    """
    match = re.match(r"^([A-Z][a-z]+)\??\s+([a-z]+(?:-[a-z]+)*\??)", name)
    if match:
        return "{}-{}".format(
            match.group(1).lower(), match.group(2).rstrip("?").lower()
        )
    return _ORIG_SLUGIFY(name)


def volume_footer_re(volume_label: str) -> re.Pattern:
    return re.compile(
        r"NIMRF Brachiopod Visual Database " + re.escape(volume_label) + r".*?\d+\s*/\s*\d+"
    )


def detect_content_end(doc: fitz.Document, last_start: int) -> int:
    for i in range(last_start, doc.page_count):
        if "Sources and Image Credits" in (doc[i].get_text() or ""):
            return i
    return doc.page_count


def load_json(path: str, default):
    if os.path.isfile(path):
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    return default


def main() -> int:
    parser = argparse.ArgumentParser(
        prog="extract_brachiopods_nimrf.py",
        description="Ingest a NIMRF Brachiopod Visual Database volume into the brachiopods archive",
    )
    parser.add_argument("--pdf", required=True)
    parser.add_argument("--volume-label", default="Vol. 1", help='e.g. "Vol. 1" or "Vol. 2"')
    parser.add_argument("--collection", default="brachiopods")
    parser.add_argument("--id-prefix", default="brc")
    parser.add_argument("--content-end", type=int)
    parser.add_argument("--max-dim", type=int, default=1600)
    parser.add_argument("--quality", type=int, default=85)
    parser.add_argument("--replace", action="store_true", help="rebuild species.json from scratch")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    # Volume-specific overrides on the shared NIMRF parser.
    base.TOC_FIRST_PAGE = TOC_FIRST_PAGE
    base.TOC_LAST_PAGE = TOC_LAST_PAGE
    base.FOOTER_RE = volume_footer_re(args.volume_label)
    base.MIN_IMAGE_PIXELS = 4000
    base.slugify = slugify

    project_root = os.path.dirname(SCRIPT_DIR)
    public_dir = os.path.join(project_root, "public")
    data_dir = os.path.join(project_root, "data", args.collection)
    species_path = os.path.join(data_dir, "species.json")
    covers_path = os.path.join(data_dir, "covers.json")
    drillable_path = os.path.join(data_dir, "drillable.json")

    existing = {"title": "", "version": "1.0", "source": "", "species": []}
    if os.path.isfile(species_path) and not args.replace:
        existing = load_json(species_path, existing)
    existing_species = list(existing.get("species", []))
    existing_by_slug = {row["slug"]: row for row in existing_species}

    print(f"Opening {args.pdf} ({args.volume_label})")
    doc = fitz.open(args.pdf)
    try:
        toc = base.parse_toc(doc)
        print(f"TOC species: {len(toc)} (pages {toc[0][1]}-{toc[-1][1]})")
        content_end = args.content_end or detect_content_end(doc, toc[-1][1])
        print(f"content end: {content_end}")
        records, missing = base.build_records(
            doc,
            toc,
            content_end,
            public_dir,
            args.collection,
            args.id_prefix,
            args.max_dim,
            args.quality,
            args.dry_run,
        )
    finally:
        doc.close()

    for record in records:
        record["order"] = BRACHIOPOD_ORDER

    print(f"Parsed records: {len(records)}")
    if missing:
        print(f"Missing images ({len(missing)}): {missing[:10]}")
    print(f"Parsed images: {sum(len(r['images']) for r in records)}")

    if args.dry_run:
        print("Dry run: no files written.")
        return 0

    merged = list(existing_species)
    added: list[str] = []
    skipped: list[str] = []
    for record in records:
        slug = record["slug"]
        if slug in existing_by_slug:
            skipped.append(slug)
            continue
        merged.append(record)
        existing_by_slug[slug] = record
        added.append(slug)

    volume_note = (
        "NIMRF Brachiopod Visual Database {} (National Rock, Mineral and Fossil "
        "Specimen Resource Sharing Platform, nimrf.net.cn)".format(args.volume_label)
    )
    source = existing.get("source", "") or ""
    if volume_note not in source:
        source = f"{source} | {volume_note}" if source else volume_note

    db = {
        "title": existing.get("title") or "brachiopods — Species Database",
        "version": "1.2" if len(merged) > len(existing_species) and existing_species else "1.0",
        "source": source,
        "total_species": len(merged),
        "species": merged,
    }
    base.save_json(species_path, db)

    covers_db = load_json(covers_path, {"note": "Species covers (default first image).", "covers": {}})
    for record in records:
        covers_db.setdefault("covers", {})[record["slug"]] = "01.webp"
    base.save_json(covers_path, covers_db)

    drillable_db = load_json(drillable_path, {"note": "", "total": 0, "slugs": []})
    slugs = list(drillable_db.get("slugs", []))
    seen = set(slugs)
    for record in records:
        if record["slug"] not in seen:
            slugs.append(record["slug"])
            seen.add(record["slug"])
    base.save_json(
        drillable_path,
        {"note": "All species are unlocked (drillable).", "total": len(slugs), "slugs": slugs},
    )

    print(
        f"done: added {len(added)}, skipped {len(skipped)}; "
        f"total species {len(merged)} -> {species_path}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
