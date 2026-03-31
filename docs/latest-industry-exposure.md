# Latest Industry Exposure

Date of note: `2026-03-31`

## New Files

- borrower-level normalized positions: [data/processed/2026-02_borrower_positions.csv](../data/processed/2026-02_borrower_positions.csv)
- raw industry exposure by BDC: [data/processed/2026-02_industry_exposure.csv](../data/processed/2026-02_industry_exposure.csv)
- standardized industry exposure detail: [data/processed/2026-02_industry_exposure_standardized.csv](../data/processed/2026-02_industry_exposure_standardized.csv)
- standardized industry exposure summary: [data/processed/2026-02_industry_exposure_summary.csv](../data/processed/2026-02_industry_exposure_summary.csv)

## Key Method Fix

The biggest improvement versus the earlier prototype was filtering `soi.tsv` to:

- `ddate == period`

Without that step, the extraction mixed current-period and prior-period comparables from the same filing and created large false duplicates.

## First-Pass Latest-Batch Result

This is a `latest batch` result, not yet the full historical panel.

### Public traded BDCs

In the current first-pass standardized summary, the largest normalized industry buckets by fair value are:

- `software`: about `26.47bn`
- `healthcare`: about `23.60bn`
- `industrials`: about `16.37bn`
- `financials`: about `15.79bn`
- `business_services`: about `14.41bn`

Using the current public-only standardized total, approximate shares are:

- `software`: `18.69%`
- `healthcare`: `16.67%`
- `industrials`: `11.56%`
- `financials`: `11.15%`
- `business_services`: `10.18%`

### Retail non-traded BDCs

The first-pass retail non-traded sample currently contributes usable standardized industry rows for:

- `Golub Capital Private Credit Fund`
- `Oaktree Strategic Credit Fund`

Within this partial retail non-traded latest-batch sample, the top normalized buckets are:

- `healthcare`: about `3.75bn`
- `software`: about `3.37bn`
- `industrials`: about `2.47bn`
- `financials`: about `2.22bn`

This is directionally useful, but it is not yet a full non-traded universe result.

### Combined core universe in the current batch

Combining the current public + retail non-traded standardized summary, the top normalized buckets are:

- `software`: about `29.84bn`
- `healthcare`: about `27.36bn`
- `industrials`: about `18.84bn`
- `financials`: about `18.02bn`
- `business_services`: about `15.77bn`

## What This Means Right Now

The first usable answer to question `(a)` is:

- in the latest standardized batch, `software` appears to be the largest industry risk bucket
- `healthcare` is the second-largest
- the next tier is `industrials`, `financials`, and `business_services`

This lines up directionally with the prior market read that software-heavy direct lending is one of the most crowded risk pockets in BDC/private credit.

## Important Caveats

### 1. This is not yet the finished taxonomy

The `other` bucket is still too large. It still contains labels that should likely be reassigned in the next taxonomy pass.

### 2. Borrower-level and industry-level extraction are different paths

Some BDC filers expose borrower names cleanly in XBRL, while others expose only industry-level rows in the current SOI output.

That means:

- borrower-level detail is already useful for many public BDCs
- industry-level exposure is the more robust path for full-market concentration analysis

### 3. Non-traded coverage is still partial in this latest pass

The standardized non-traded result currently rests on two retail non-traded BDCs in the latest batch with usable industry rows.

So the current non-traded result is:

- directionally informative
- not yet complete enough for final published claims

## What We Can Reliably Say Already

- the SEC structured data is sufficient to build a serious `latest quarter` industry exposure map
- `software` is already emerging as the largest normalized bucket in the current first-pass result
- the public market answer and the non-traded answer should be shown separately and together in the final web product

## Next Step

The next high-value move is to turn this latest-batch workflow into a full quarterly panel from `2022 Q4` through `2026 February`, then compute:

- quarterly industry shares
- top 3 sector share
- concentration `HHI`
- public vs non-traded divergence
