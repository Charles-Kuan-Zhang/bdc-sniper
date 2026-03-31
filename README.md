# BDC Sniper

Responsive web research product for U.S. BDC credit exposure, concentration trends, and public BDC mispricing.

## Current Goal

Build a web product that:

- tracks U.S. `publicly traded BDCs`
- tracks `retail-offered / non-traded BDCs`
- excludes `private BDCs` from the core research universe
- standardizes bottom-up loan holdings from SEC disclosures
- measures sector and concentration risk
- connects public BDC holdings quality to market valuation

## Phase 1 Output In This Workspace

- Product and data blueprint: [docs/phase-1-blueprint.md](docs/phase-1-blueprint.md)
- Latest SEC filing-batch notes: [docs/latest-sec-snapshot.md](docs/latest-sec-snapshot.md)
- ETL prototype notes: [docs/etl-prototype-notes.md](docs/etl-prototype-notes.md)
- Latest industry exposure note: [docs/latest-industry-exposure.md](docs/latest-industry-exposure.md)
- GitHub + Railway deploy runbook: [docs/deployment-github-railway.md](docs/deployment-github-railway.md)
- Static frontend review note: [frontend/README.md](frontend/README.md)
- Latest SEC `sub.tsv` export: [data/sec/2026-02_sub_snapshot.csv](data/sec/2026-02_sub_snapshot.csv)
- Latest universe classification seed: [data/universe/2026-02_latest_universe_classification_seed.csv](data/universe/2026-02_latest_universe_classification_seed.csv)

## Local Source Files Downloaded

- `bdc_report_2025.csv`
- `bdc_2026_02.zip`
- `bdc_2026_02/`

## Current Default Assumptions

- Coverage is the full statutory BDC universe first, then filtered into `public`, `retail non-traded`, `private`, and `uncertain`.
- The investable screener will use `layered comparables`: a broad direct-lending pool plus strategy-adjusted peer pools for `venture/growth`, `technology lending`, `real-estate credit`, and other specialty strategies.
- Portfolio exposure will use `fair value` as the primary lens and `cost` as a secondary lens.

## Deployable App

- `frontend/` is the publishable site.
- `server.js` is the minimal production server for Railway.
- `package.json` provides the Railway start command.
- `railway.json` adds a simple healthchecked deployment contract.
