# Product Roadmap

## Product Position

`BDC Sniper is a public BDC mispricing workbench.`

The product should not compete as:
- a prettier BDC quote page
- a generic yield screen
- a fund database
- a pure research memo

It should compete as:
- a workflow that explains whether a listed BDC discount is deserved
- a bridge between SEC disclosure and investable public-market judgment

## Primary User

- Primary: public-markets investors underwriting listed BDC discounts
- Secondary: advanced income investors
- Tertiary: private-credit professionals using the site as a public-data overlay

## The Five Must-Win Capabilities

### 1. Borrower Search + Crowding

Why it matters:
- public sites usually show BDCs one by one
- the user needs to know which borrowers are crowded across the listed market

Static build now:
- searchable crowded-borrower table
- cross-BDC overlap metrics in single-name workbench

Next:
- sponsor map
- borrower-to-borrower case timeline
- crowding alerts

### 2. Trend Layer

Why it matters:
- point-in-time concentration is not enough
- users need to know whether crowding and maturity pressure are rising or easing

Static build now:
- public-market sector concentration trend
- latest-vs-prior share deltas
- single-name concentration and maturity trend rows

Next:
- longer history beyond current panel
- trend charts rather than tables only
- sector-to-price linkage

### 3. Dividend Coverage ex-PIK

Why it matters:
- a high yield is not attractive if payout quality depends on non-cash income

Static build now:
- NII/share extraction or derivation
- ex-PIK dividend coverage proxy
- coverage flags in screen and single-name review

Next:
- quarterly time series
- special-distribution separation
- better cash earnings treatment

### 4. Change Feed

Why it matters:
- the product needs a reason for the user to return
- a static dashboard becomes stale too quickly

Static build now:
- filing-cycle change feed
- price move versus latest reported market price
- crowding and maturity movers

Next:
- real weekly refresh
- watchlist deltas
- user-specific alerts

### 5. Screen Explanations

Why it matters:
- the product should never say `Potentially Mispriced` without evidence

Static build now:
- bucket-specific evidence chips
- Bull / Bear / Need Proof workbench
- stronger row-level explanations

Next:
- explicit score decomposition
- peer-relative evidence panels
- audit trail to source facts

## Build Sequence

### Phase 1: Static Proof Of Value

- clarify homepage product claim
- connect crowding, trend, ex-PIK coverage, and change feed into the viewer journey
- make screen outputs explain themselves

### Phase 2: Repeatable Research Tool

- add broader historical panel
- add exports and saved comparisons
- add better peer grouping and same-strategy benchmarking

### Phase 3: Backend Product

- automate data refresh
- create weekly change feed
- support watchlists and explainable alerts

## Product Test

If a user can still answer the main question with:
- BDC Investor
- BDC Buzz
- CEFData
- SEC filings
- a quote page

then BDC Sniper is still optional.

If BDC Sniper can answer:
- which discounted BDC is cleaner than the market thinks
- which cheap name is cheap because the market is right
- where cross-BDC crowding is building
- which managers are extending pressure instead of clearing it

then it has a real right to exist.
