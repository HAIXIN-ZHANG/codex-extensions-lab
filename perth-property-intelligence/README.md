# Perth property intelligence

A small, on-demand research foundation. It stores manually gathered, dated market and land observations in an append-only local SQLite database and provides a configurable replacement-cost calculator. It does not collect data from websites, start scheduled jobs, produce automatic investment recommendations, or verify source claims. Research should follow the property-search skill and retain source dates and the differences between advertised and sold prices.

Requires Node.js 24. No third-party packages are required. Its built-in SQLite module currently emits an experimental-feature warning. Keep the database, import files, reports containing private information and financial inputs outside this repository, for example under your configured private directory. Back up the database independently.

## Trace a listing status change

Run this example from the repository root with Node.js 24. It writes two fictional observations to a fresh temporary directory. The second import of `day1.json` deliberately returns an error. Run the final history command to inspect both records.

```sh
demo_dir=$(mktemp -d)
cli=perth-property-intelligence/cli.ts
db="$demo_dir/lots.sqlite"

cat > "$demo_dir/day1.json" <<'JSON'
{"observed_at":"2026-01-08T09:00:00Z","observations":[{"kind":"lot","key":"demo:lot-7","source_url":"https://example.org/lot-7","source_date":"2026-01-08","status":"available"}]}
JSON
cat > "$demo_dir/day2.json" <<'JSON'
{"observed_at":"2026-01-09T09:00:00Z","observations":[{"kind":"lot","key":"demo:lot-7","source_url":"https://example.org/lot-7","source_date":"2026-01-09","status":"under_offer"}]}
JSON

node "$cli" import "$db" "$demo_dir/day1.json"
node "$cli" import "$db" "$demo_dir/day2.json"
node "$cli" latest "$db"
node "$cli" import "$db" "$demo_dir/day1.json"
node "$cli" history "$db" demo:lot-7
```

`latest` returns one row for `demo:lot-7` with status `under_offer`. Replaying the older observation prints `Stale or conflicting observation: lot/demo:lot-7`. The final `history` output retains both source dates and statuses inside `raw_json`:

| Source date | Status |
| --- | --- |
| 2026-01-08 | `available` |
| 2026-01-09 | `under_offer` |

## Import observations

Prepare a JSON file like the following in your private directory. Every field shown is required. `observed_at` is UTC ISO 8601 with a `Z` suffix; `source_date` is the publication/statistical date (or a clearly identified observation date). Prices and areas are optional and must be non-negative finite numbers. Status is one of `available`, `reserved`, `under_offer`, `sold`, `withdrawn`, `unknown`. Supply `unknown` when the source does not establish status. Identifiers must represent the same lot or metric consistently across imports.

```json
{
  "observed_at": "2026-01-01T10:00:00Z",
  "observations": [
    {
      "kind": "lot",
      "key": "example-estate:stage-1:lot-1",
      "source_url": "https://example.org/land",
      "source_date": "2026-01-01",
      "status": "available",
      "price_aud": 500000,
      "area_sqm": 500,
      "notes": "Illustrative example only; not a real listing."
    }
  ]
}
```

```sh
node perth-property-intelligence/cli.ts import /path/to/private/research.sqlite /path/to/private/snapshot.json
node perth-property-intelligence/cli.ts latest /path/to/private/research.sqlite
node perth-property-intelligence/cli.ts history /path/to/private/research.sqlite 'example-estate:stage-1:lot-1'
```

The complete imported JSON is retained unchanged alongside structured observations in one transaction. Duplicate keys in a snapshot, identical snapshots, observations with a timestamp not later than the existing record for the same kind and key, and invalid records are rejected. Explicitly review conflicting corrections; do not silently change historical observations. A later observation that corrects an earlier source should say so in `notes`. Database triggers reject updates/deletions, but this is not a substitute for file backups or protection against file deletion or replacement. Source text or evidence should be retained separately when permitted by the source. No inference is made from a listing disappearing.

`kind` is `lot` or `market`. For market records the same format applies: use a meaningful key containing metric and period, `status: "unknown"`, and add `value`, `unit` and descriptive `notes` if needed. Units and periods are not standardized automatically; compare only like-for-like values. Optional `source_published_date`, `period`, `confidence`, `estate`, `suburb`, `stage`, `frontage_m`, `depth_m`, `title_status`, `estimated_title_date`, and other evidence fields are preserved in the raw observation. Import does not validate these extra fields against source material.

New imports may include a stable `listing_id` and, when the property link is verified, a `property_id`. Each ID must start with an ASCII letter or digit and contain at least two characters. The remaining characters may include ASCII letters, digits, colons, underscores and hyphens. A property ID requires a listing ID. Keep one observation key per listing. Give a relisting its own key and listing ID.

## Compare upgrade costs

Create a private JSON input and run `node perth-property-intelligence/cli.ts model /path/to/private/model.json`. Numbers are examples only:

```json
{
  "sale_gross": 1000000,
  "sale_costs": 25000,
  "mortgage_balance": 300000,
  "plans": [
    {"name": "existing", "purchase": 1500000, "transfer_tax": 60000, "transaction": 5000, "renovation": 40000},
    {"name": "land-build", "purchase": 750000, "transfer_tax": 30000, "build": 700000, "site_works": 50000, "landscaping": 40000, "holding": 50000, "contingency": 75000}
  ]
}
```

The model prints acquisition and other costs less net sale proceeds before mortgage (`upgrade_gap`), and cash required after repaying the existing mortgage (`cash_required_after_debt`). Enter every expense separately; add demolition, asbestos, temporary accommodation, interest, and other items as necessary. Inputs are illustrative, not tax estimates. It does not calculate loan approval, repayments, cash reserves, tax concessions or affordability. For price scenarios create separate input files, documenting assumptions. Avoid double-counting construction, holding and financing costs.

## Research cadence

Run on demand: quick updates check recent market and watched listings; weekly updates compare successive observations; monthly reviews reassess macroeconomic drivers, suburbs and comparable transactions. Before each update read the latest private report, inspect `latest`, then import only verified new observations. Keep unavailable data marked unknown. Store the research report and evidence privately. No automatic schedule or scraping has been configured.

Run `node --test perth-property-intelligence/tests/*.test.ts` for focused tests.


## Export and rebuild

```sh
node perth-property-intelligence/cli.ts export /private/path/research.sqlite /private/path/archive.json
node perth-property-intelligence/cli.ts rebuild /private/path/rebuilt.sqlite /private/path/archive.json
```

Export reads the source database without modifying it and creates a new archive with the original observation JSON. Rebuild accepts one or more archives, deduplicates identical snapshot bytes and replays them in timestamp order into a new database. Delayed historical records can be included in that replay. Same-time evidence for the same identity that differs stops the rebuild before publication. The existing import operation keeps its stale-write check. Rebuild refuses to replace an existing database.

### Recover older ID fields

Earlier versions accepted arbitrary JSON in `listing_id` and `property_id`. Export and rebuild preserve the original snapshot bytes. If either field fails today's ID rules, both fields on that observation remain source metadata. They are visible in `history` and `latest` through `raw_json` and do not establish a listing or property link. The original kind, key and timestamp still govern history and stale writes. To establish a verified link, import a later observation with valid IDs.

The database and schema 1 archives have no record of which writer created each row. IDs that already meet the current rules still participate in conflict checks, even alongside legacy fields on other observations. Review any conflicting links before recovery. The helper cannot verify what a source meant by a valid-looking ID.

Exports use schema 1 unless they contain nonconforming IDs. In that case, schema 2 records the affected zero-based row positions in `legacy_id_rows`, keyed by the SHA-256 digest of each affected snapshot. Rebuild reads both formats and checks schema 2 metadata against the original JSON before publishing. Older helpers cannot read schema 2.

An export can carry private notes and source URLs. Review selected fields before moving it to a shared repository.
