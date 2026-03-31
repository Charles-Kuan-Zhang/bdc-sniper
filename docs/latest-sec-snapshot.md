# Latest SEC Snapshot

Date of note: `2026-03-31`

## Downloaded Official Files

- `bdc_report_2025.csv`
- `bdc_2026_02.zip`
- extracted folder: `bdc_2026_02/`

## What We Confirmed

### SEC structured coverage window

The current SEC BDC Data Sets page shows:

- coverage window: `October 2022 - February 2026`
- latest update date on page: `February 28, 2026`

### Latest filing batch

From `bdc_2026_02/datasets/sub.tsv`:

- distinct BDC filers in the February 2026 batch: `53`
- exported snapshot file: [data/sec/2026-02_sub_snapshot.csv](../data/sec/2026-02_sub_snapshot.csv)
- first-pass classification seed: [data/universe/2026-02_latest_universe_classification_seed.csv](../data/universe/2026-02_latest_universe_classification_seed.csv)

Current first-pass split for this filing batch:

- `32` public traded
- `3` retail non-traded
- `17` private
- `1` uncertain / review queue

This monthly batch includes a mix of:

- public BDCs
- retail-offered / non-traded BDCs
- private BDCs that must be excluded later

### Important implication

The SEC structured universe is broader than the final product universe.

So the pipeline needs two separate steps:

1. `discover all active BDC entities from SEC data`
2. `classify and filter to public + retail non-traded`

## Examples Seen In The Latest SEC Batch

### Clear public BDC examples

- Ares Capital Corp
- Barings BDC, Inc.
- Blackstone Secured Lending Fund
- Blue Owl Capital Corp
- Capital Southwest Corp
- Carlyle Secured Lending, Inc.
- Crescent Capital BDC, Inc.
- FS KKR Capital Corp
- Goldman Sachs BDC, Inc.
- Golub Capital BDC, Inc.
- Hercules Capital, Inc.
- Main Street Capital Corp
- Morgan Stanley Direct Lending Fund
- New Mountain Finance Corp
- Nuveen Churchill Direct Lending Corp.
- Oaktree Specialty Lending Corp
- Prospect Capital Corp
- Trinity Capital Inc.

### Clear non-public / non-exchange-traded examples in the batch

- Barings Capital Investment Corp
- Barings Private Credit Corp
- BlackRock Direct Lending Corp.
- Blue Owl Technology Finance Corp.
- Golub Capital Direct Lending Corp
- Golub Capital Private Credit Fund
- Manulife Private Credit Fund
- New Mountain Private Credit Fund
- Oaktree Strategic Credit Fund
- PennantPark Private Income Fund
- Prospect Floating Rate & Alternative Income Fund, Inc.
- Sixth Street Lending Partners
- SLR HC BDC LLC
- SLR Private Credit BDC II LLC

These names prove the SEC batch is usable for market mapping, but not directly clean enough for the final covered universe.

## What We Learned About `soi.tsv`

`soi.tsv` is valuable, but it is not a finished holdings table.

It includes:

- true positions
- segment rows
- derivative rows
- acquisition members
- non-consolidated vehicles
- other disclosure artifacts

So the holdings engine must:

- filter true portfolio rows
- normalize issuer and industry names
- separate loan exposure from non-loan disclosure rows

## Practical Product Decision

For the first user-facing product pass:

- keep the full statutory BDC universe in the backend
- expose only `public` and `retail non-traded` by default
- tag `venture`, `technology lending`, `real-estate credit`, and other specialty strategies separately so comparables are not distorted

## Sources

- SEC BDC Data Sets: <https://www.sec.gov/data-research/sec-markets-data/bdc-data-sets>
- SEC BDC Data Readme: <https://www.sec.gov/files/bdc_readme.pdf>
- SEC Business Development Company Report page: <https://www.sec.gov/files/investment/data/other/business-development-company-report>
