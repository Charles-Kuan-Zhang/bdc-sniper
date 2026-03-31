# Static Frontend Review

## Entry Point

Open:

- [frontend/index.html](./index.html)

This prototype is designed to work as a local static HTML page without a backend or local server.
The current UI is organized as a navigation-bar tab system rather than a single long scrolling page.
The current viewer journey is: `Start Here -> Market Map -> Credit Health -> Refi Path -> Screen -> Single Name -> Framework`.
The `Single Name` tab now starts with a generated underwriting workbench and a switchable `Bull / Bear / Need Proof` view rather than dropping the viewer straight into raw tables.
The homepage now explicitly states why the site should exist: not to display BDC quotes, but to interpret public BDC discounts through private-credit evidence.

## Included Sections

- overview and latest-batch thesis
- homepage `Dataset` and `Purpose` definitions
- homepage `Change Feed`
- homepage `Product Roadmap`
- homepage `Risk Architecture` section
- homepage `Reported Earnings Quality` section with latest-batch PIK / non-accrual data
- homepage `Dividend Coverage ex-PIK` proxy section
- homepage `Maturity And Refinance` section with latest-batch structured maturity-wall data
- homepage `Roll-Forward History` section with first-pass extension / repricing / exit behavior
- homepage `Documentation And LMT` section with market-level research signals and current watchlist intersections
- homepage `potential mispricing` framing
- homepage `product rules` section derived from internal product philosophy notes
- classified universe stats
- normalized sector exposure view with `combined / public / retail non-traded` toggle
- historical public-market concentration trend view
- alias-normalized borrower search and cross-BDC crowding view
- live `Screen` tab for public BDC valuation and peer-relative discount review, with a separated `priority shortlist` and `speculative watchlist`
- single-name risk workbench for public BDCs
- single-name `Trend` and `Crowding` detail tabs
- method notes and current data boundaries

## Current Data Boundary

- static latest-batch review build
- industry-level current view is usable
- borrower-level explorer is strongest for public BDCs
- concentration module is live for single names
- latest-batch earnings quality is live for public BDCs, using structured `num.tsv` PIK / non-accrual facts
- dividend coverage ex-PIK is now live as a first-pass proxy rather than a final audited payout model
- latest-batch maturity-wall data is live where filings expose structured `Investment Maturity Date` facts
- first historical roll-forward layer is live for names with linked near-term events from `2025q1` through `2026_02`
- documentation / LMT is live as a market-level research overlay plus current watchlist matches against visible borrower rows
- public BDC valuation is now live, using latest reported NAV per share from SEC structured filings plus a current quote snapshot from stockanalysis.com pages
- strategy-adjusted screening is now live as a first-pass screen, with medium/high-confidence names separated from low-confidence watchlist names
- historical concentration panel is now wired into the UI for public BDCs
- change feed is now live as a filing-cycle static layer, but not yet as a true weekly backend feed
- covenant-by-covenant underwriting data still awaits the next data layers

## Local Data Sources Used

- `frontend/data.js`
- `data/processed/2026-02_borrower_positions.csv`
- `data/processed/2026-02_industry_exposure_summary.csv`
- `data/processed/2026-02_earnings_quality_metrics.csv`
- `data/processed/2026-02_dividend_coverage_metrics.csv`
- `data/processed/2026-02_maturity_summary.csv`
- `data/processed/2026-02_maturity_positions.csv`
- `data/processed/2025q1_2026-02_rollforward_summary.csv`
- `data/processed/2025q1_2026-02_rollforward_events.csv`
- `data/processed/2025q1_2026-02_public_market_sector_trends.csv`
- `data/processed/2025q1_2026-02_public_market_concentration_trends.csv`
- `data/processed/2025q1_2026-02_public_bdc_concentration_trends.csv`
- `data/processed/2025q1_2026-02_public_bdc_maturity_trends.csv`
- `data/reference/documentation_lmt_market_signals.csv`
- `data/reference/lmt_watchlist_seed.csv`
- `data/processed/2026-02_documentation_lmt_bdc_summary.csv`
- `data/processed/2026-02_documentation_lmt_matches.csv`
- `data/processed/2026-03-31_public_bdc_valuation_metrics.csv`

## Next Build Step

Extend the same UI shell with:

- sponsor map and richer borrower overlap intelligence
- longer historical panel beyond the current SEC structured window
- richer public BDC valuation context such as mark trend and better dividend coverage separation
- deeper covenant-by-covenant underwriting data
- a true weekly backend refresh and watchlist change feed
