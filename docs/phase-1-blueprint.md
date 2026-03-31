# Phase 1 Blueprint

## 1. Product Definition

The first product should be a `BDC Risk Map + Public BDC Mispricing Screener`, not a generic BDC encyclopedia.

Why:

- `publicly traded BDCs` are the direct investable universe
- `retail-offered non-traded BDCs` improve the market-wide exposure map
- the core user question is not just `who owns what`, but `which public BDCs have better risk quality than the market price implies`

## 2. Coverage Scope

### Core coverage

- Publicly traded BDCs
- Retail-offered / non-traded BDCs

### Excluded from core

- Privately-offered BDCs

### Practical classification rules

We should classify each entity into:

- `public_traded`
- `non_traded_retail`
- `private`
- `uncertain`

Proposed rules:

1. `public_traded`: common equity listed on a national securities exchange and has a market ticker.
2. `non_traded_retail`: not exchange-traded, sold via registered public offering, typically has a public prospectus and repurchase program.
3. `private`: not exchange-traded and sold through private placement to accredited investors.
4. `uncertain`: insufficient evidence from automated sources; hold in review queue.

Important caveat:

- the SEC structured data set alone does not fully distinguish `retail non-traded` from `private`
- this classification will require a second layer from registration history, prospectus language, and issuer pages

## 3. Official Data Sources

### Primary sources

1. SEC `BDC Data Sets`
   - scope on page: `October 2022 - February 2026`
   - best source for holdings-scale extraction
   - key file: `soi.tsv`
   - support files: `sub.tsv`, `num.tsv`, `txt.tsv`, `tag.tsv`

2. SEC `Business Development Company Report`
   - best source for broad statutory BDC entity discovery via file numbers / CIKs

3. Individual SEC filings
   - `10-K`
   - `10-Q`
   - `8-K`
   - `N-2`
   - used for entity classification, missing history, and pre-2022 backfill

### Secondary sources

- BDC Investor current public BDC list
- issuer investor relations pages for ticker, share repurchase terms, and strategy labeling

## 4. What The SEC Data Gives Us

The SEC `SOI` report already exposes most of the fields required for a usable holdings engine:

- BDC name
- filing date
- period end date
- issuer name
- industry sector
- investment type
- interest rate
- spread on variable-rate loans
- maturity
- principal / face amount
- cost
- fair value
- percent of net assets
- some performance-status and PIK-related fields

This is enough to build a strong `2022Q4 -> latest` exposure database without hand-parsing every PDF.

## 5. The Main Data Problem

`soi.tsv` is not a clean holdings table. It is a pivoted XBRL output and contains:

- true portfolio positions
- segment aggregates
- cash rows
- derivative rows
- non-consolidated vehicle rows
- acquisition members
- valuation and disclosure-only rows

So the MVP must include a holdings-cleaning layer before any exposure analysis.

### Proposed cleaning rules

Keep rows when at least one of the following is present:

- issuer name
- principal / face amount
- cost
- fair value
- investment type

Drop rows that are clearly disclosure scaffolding, including:

- empty issuer and empty economics
- pure segment / acquisition / operating-segment rows
- derivative-only rows for a loan-exposure dashboard
- cash-only rows for sector concentration work

Then deduplicate on a practical key built from:

- `adsh`
- issuer name
- investment type
- maturity
- principal
- fair value

## 6. Normalized Data Model

### `bdc_entities`

- `bdc_id`
- `legal_name`
- `cik`
- `file_number`
- `ticker`
- `bdc_type`
- `strategy_type`
- `manager`
- `status`
- `listing_exchange`

### `filings`

- `filing_id`
- `bdc_id`
- `adsh`
- `form`
- `period_end`
- `filed_date`
- `inline_url`

### `holdings_raw`

- raw `soi.tsv` row copy
- used for auditability

### `holdings_normalized`

- `holding_id`
- `filing_id`
- `issuer_name_raw`
- `issuer_name_std`
- `industry_raw`
- `industry_std`
- `instrument_type_raw`
- `instrument_type_std`
- `lien_bucket`
- `rate_type`
- `cash_rate`
- `pik_rate`
- `base_spread_bps`
- `maturity_date`
- `principal_amount`
- `cost`
- `fair_value`
- `pct_net_assets`
- `performance_status`
- `is_affiliate`
- `is_non_accrual`

### `industry_taxonomy`

- `industry_raw`
- `industry_std`
- `sector_lvl1`
- `sector_lvl2`
- `is_software_like`
- `is_healthcare_like`
- `is_cyclical`

### `bdc_quarterly_metrics`

- `bdc_id`
- `quarter`
- `portfolio_fair_value`
- `first_lien_pct`
- `second_lien_pct`
- `equity_pct`
- `top_10_positions_pct`
- `top_3_industries_pct`
- `industry_hhi`
- `non_accrual_fv_pct`
- `pik_income_share`
- `floating_rate_pct`

### `industry_quarterly_metrics`

- `quarter`
- `industry_std`
- `total_fair_value`
- `total_cost`
- `share_of_sector_universe`
- `public_bdc_share`
- `non_traded_share`

### `public_market_daily`

- `bdc_id`
- `date`
- `close_price`
- `nav_per_share`
- `price_to_nav`
- `dividend_yield`
- `market_cap`

## 7. Core Analytics

### A. Which industries have the largest risk exposure?

Primary metric:

- `industry share of total fair value`

Secondary cuts:

- by `public` vs `non_traded`
- by `lien bucket`
- by `non-accrual`
- by `PIK-heavy` exposure

### B. How has concentration changed over the last decade?

Recommended trend metrics:

- `Top 3 industries share`
- `Top 5 industries share`
- `industry HHI`
- `top borrower concentration`
- `share of portfolio in non-accrual industries`

Practical note:

- `2022Q4 -> latest` can be built from structured SEC data
- `2016 -> 2022Q3` needs EDGAR backfill and should be a dedicated second pass

### C. How should we interpret the trend?

The product should separate:

- `healthy specialization`
- `crowded underwriting`
- `valuation smoothing risk`
- `earnings fragility from falling base rates`

The point is not only to say exposure is concentrated, but to show whether the concentration sits in:

- defensive recurring-revenue sectors
- cyclical sponsor-backed sectors
- sectors already showing non-accrual or PIK stress

### D. How should we screen public BDCs for possible mispricing?

The default screen should rank public BDCs on both `quality` and `valuation`, but it should not rely on a single peer set.

Instead, it should use `layered comparables`:

- `broad direct-lending pool`
- `strategy-adjusted peer pool`
- `same-manager / closest-underwriting-model peers` when relevant

Why:

- `venture/growth lending` has a different underwriting and earnings profile from classic sponsor-backed cash-flow lending
- `technology lending` is important enough to remain in the main product, but it should be benchmarked both against all direct lenders and against other tech/software-heavy lenders
- `real-estate credit` should remain in coverage and can appear in the screener, but it needs separate peer context because collateral, LTV, cap rates, and property-level cycles materially affect comparability

So the product should:

- include all major public BDCs in the broad market view
- keep `technology lending` and `real-estate credit` visible in the investable screener
- avoid using them as naive apples-to-apples comps for standard corporate direct-lending BDCs
- exclude `venture/growth lending` from the default median peer benchmark, while still allowing explicit inclusion

Quality signals:

- lower non-accrual fair-value share
- lower PIK dependence
- stronger first-lien mix
- lower industry concentration
- smaller exposure to the most crowded sectors
- steadier NAV history

Valuation signals:

- deeper discount to NAV
- lower multiple relative to both the broad pool and the strategy-adjusted peer set
- yield premium not fully explained by credit deterioration

## 8. Web MVP Information Architecture

The web product should work on both desktop and mobile. The MVP should have five pages.

### `/`

Landing dashboard:

- total covered BDCs
- public vs non-traded split
- most crowded industries
- latest public BDC discount map
- quick links into the screener and risk map

### `/universe`

Directory:

- all covered BDCs
- type tags
- strategy tags
- latest filing date
- quick link to detail page

### `/risk-map`

Market exposure dashboard:

- industry heatmap
- public vs non-traded toggle
- first-lien / second-lien / equity view
- non-accrual and PIK overlays

### `/trends`

Historical concentration lab:

- HHI over time
- top sectors over time
- concentration by BDC type
- credit stress overlays

### `/screener`

Public BDC idea generator:

- valuation filters
- quality filters
- concentration filters
- compare table

### `/bdc/[slug]`

Single-name page:

- company overview
- strategy and manager
- holdings mix
- sector concentration
- non-accrual / PIK / lien mix
- price vs NAV history
- peer comparison

## 9. Mobile Design Rules

- default to cards, not wide tables
- keep one sticky filter rail on desktop and a bottom-sheet filter on mobile
- use compact sparklines for trend previews
- tables must collapse into ranked cards on phone

## 10. Recommended Tech Direction

For the first implementation pass:

- frontend: `Next.js + TypeScript`
- styling: utility CSS with a clear design system
- analytics ETL: `Python + DuckDB/Polars`
- serving DB: `Postgres` in production, `DuckDB/SQLite` locally if needed

Reason:

- SEC files are batch-oriented and better cleaned in an ETL layer
- the web UI should serve normalized and pre-aggregated tables, not raw SEC TSV files

## 11. Immediate Next Build Steps

1. Build the entity classification table for `public / non_traded_retail / private / uncertain`.
2. Parse and clean `2022Q4 -> latest` holdings from SEC `SOI`.
3. Design the standardized industry taxonomy.
4. Compute first-pass exposure and concentration metrics.
5. Only then start the actual web UI.

## Sources

- SEC BDC Data Sets: <https://www.sec.gov/data-research/sec-markets-data/bdc-data-sets>
- SEC BDC Data Readme: <https://www.sec.gov/files/bdc_readme.pdf>
- SEC BDC Investor Bulletin, public: <https://www.investor.gov/introduction-investing/investing-basics/investment-products/closed-end-funds/publicly-traded-business-development-companies-bdcs>
- SEC BDC Investor Bulletin, non-publicly traded: <https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-non-publicly-traded-business-development-companies-bdcs>
- BDC Investor public list: <https://www.bdcinvestor.com/business-development-company-list/>
