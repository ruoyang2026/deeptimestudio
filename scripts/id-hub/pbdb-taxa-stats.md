# PBDB Taxon Pull Stats

- Run finished: 2026-12-08 08:59:11 UTC
- Duration: 1.8 minutes
- Total API calls: 468 (retries 0, errors 0)
- Output: public/id/pbdb-taxa.json (171 KB)

## Per group (top PBDB-only genera, ranked by global noc)

| Group | Genera in PBDB | noc>=1 | Valid | Already in archive | Selected | With occs | noc cutoff | Top noc |
|---|---|---|---|---|---|---|---|---|
| ammonites | 4181 | 3706 | 2838 | 104 | 150 | 150 | 86 | 619 |
| trilobites | 4136 | 3378 | 2785 | 75 | 150 | 150 | 57 | 329 |
| brachiopods | 5484 | 4530 | 3883 | 90 | 150 | 150 | 171 | 1584 |

## Notes

- Genera are PBDB-only: any genus already in the photo archive is skipped (its species appear in section 1).
- Occurrence counts by country/state come from up to 2,000 occurrence records per genus (PBDB `occs/list.json?show=loc`). Genera with noc > 2,000 are flagged `sm: true` — their country/state counts are from the first 2,000 records and are used for ranking only, never displayed as exact counts. The displayed occurrence count is always the exact global `noc` from the taxa record.
- PBDB taxa records carry NO prose description field. Section 2 shows name, rank, parent taxon, author, age range (interval names + Ma), exact global occurrence count, and distribution.

