# ETL Prototype Notes

Date of note: `2026-03-31`

## Script Added

- [scripts/extract_holdings_candidates.py](../scripts/extract_holdings_candidates.py)

Purpose:

- read SEC `soi.tsv`
- join the universe classification seed
- filter to borrower-level candidate rows
- write a first-pass candidate holdings file

## Current Output

- candidate file: [data/processed/2026-02_holdings_candidates.csv](../data/processed/2026-02_holdings_candidates.csv)

## Current First-Pass Result

After tightening the rule to require an `issuer`:

- kept candidate rows: `3,007`
- public rows: `2,791`
- private rows: `216`

What this means:

- the pipeline is now much closer to a borrower-level holdings table
- but it is still not a final position table

## What Still Needs Work

### 1. Duplicate instrument rows

The same issuer can still appear multiple times because `soi.tsv` may expose:

- separate facts for cost and fair value
- different instruments under one borrower
- multiple tagged dimensions for the same holding

### 2. Missing instrument typing

Some valid-looking rows still do not carry clean:

- lien information
- investment type
- rate type

This means we will need a second normalization pass, likely using:

- `issuer + principal + cost + fair value + maturity`
- plus targeted fallback from `num.tsv` / `pre.tsv` if needed

### 3. Under-counted non-traded retail names

The current first-pass file contains mostly public BDC rows. This does not mean the market has almost no retail non-traded BDC exposure. It means:

- the latest SEC filing batch is only one month
- the current universe seed is conservative
- some non-traded names still need offering-type review

## Next Practical Step

Build a `position-normalization` pass that:

- groups candidate rows into unique borrower-instrument records
- removes pure duplicates
- preserves cost, fair value, principal, maturity, and industry in one record
