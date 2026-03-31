const data = window.BDC_DATA;

const tabNav = document.getElementById("tab-nav");
const tabPanels = Array.from(document.querySelectorAll("[data-tab-panel]"));
const statsGrid = document.getElementById("stats-grid");
const headlineGrid = document.getElementById("headline-grid");
const definitionGrid = document.getElementById("definition-grid");
const roadmapGrid = document.getElementById("roadmap-grid");
const changeFeedSummaryGrid = document.getElementById("change-feed-summary-grid");
const changeFeedList = document.getElementById("change-feed-list");
const changeFeedNote = document.getElementById("change-feed-note");
const productPhilosophyGrid = document.getElementById("product-philosophy-grid");
const architectureGrid = document.getElementById("architecture-grid");
const screeningCard = document.getElementById("screening-card");
const screeningSummaryGrid = document.getElementById("screening-summary-grid");
const screeningPotentialTable = document.getElementById("screening-potential-table");
const screeningStressTable = document.getElementById("screening-stress-table");
const screeningRankedTable = document.getElementById("screening-ranked-table");
const screeningShortlistTable = document.getElementById("screening-shortlist-table");
const screeningWatchlistTable = document.getElementById("screening-watchlist-table");
const screeningCoverageNote = document.getElementById("screening-coverage-note");
const earningsSummaryGrid = document.getElementById("earnings-summary-grid");
const pikLeadersTable = document.getElementById("pik-leaders-table");
const nonAccrualTable = document.getElementById("non-accrual-table");
const earningsCoverageNote = document.getElementById("earnings-coverage-note");
const dividendSummaryGrid = document.getElementById("dividend-summary-grid");
const dividendStrongTable = document.getElementById("dividend-strong-table");
const dividendWeakTable = document.getElementById("dividend-weak-table");
const dividendCoverageNote = document.getElementById("dividend-coverage-note");
const maturitySummaryGrid = document.getElementById("maturity-summary-grid");
const maturityHigh12Table = document.getElementById("maturity-high12-table");
const maturityHigh24Table = document.getElementById("maturity-high24-table");
const maturityCoverageNote = document.getElementById("maturity-coverage-note");
const rollforwardSummaryGrid = document.getElementById("rollforward-summary-grid");
const rollforwardExtensionTable = document.getElementById("rollforward-extension-table");
const rollforwardRemainsTable = document.getElementById("rollforward-remains-table");
const rollforwardCoverageNote = document.getElementById("rollforward-coverage-note");
const documentationSummaryGrid = document.getElementById("documentation-summary-grid");
const documentationSignalTable = document.getElementById("documentation-signal-table");
const documentationExposureTable = document.getElementById("documentation-exposure-table");
const documentationCoverageNote = document.getElementById("documentation-coverage-note");
const heroNote = document.getElementById("hero-note");
const headlineSignal = document.getElementById("headline-signal");
const sectorBars = document.getElementById("sector-bars");
const sectorTable = document.getElementById("sector-table");
const chartContext = document.getElementById("chart-context");
const marketTrendSummaryGrid = document.getElementById("market-trend-summary-grid");
const marketTrendTable = document.getElementById("market-trend-table");
const marketTrendChangeTable = document.getElementById("market-trend-change-table");
const marketTrendNote = document.getElementById("market-trend-note");
const crowdingSummaryGrid = document.getElementById("crowding-summary-grid");
const borrowerSearchInput = document.getElementById("borrower-search-input");
const borrowerHolderFilter = document.getElementById("borrower-holder-filter");
const borrowerSortSelect = document.getElementById("borrower-sort-select");
const borrowerSearchCount = document.getElementById("borrower-search-count");
const borrowerCrowdingTable = document.getElementById("borrower-crowding-table");
const borrowerCrowdingNote = document.getElementById("borrower-crowding-note");
const viewSwitch = document.getElementById("view-switch");
const bdcSelect = document.getElementById("bdc-select");
const profileTicker = document.getElementById("profile-ticker");
const profileName = document.getElementById("profile-name");
const profileStrategy = document.getElementById("profile-strategy");
const profileVisibleFv = document.getElementById("profile-visible-fv");
const workbenchHeadline = document.getElementById("workbench-headline");
const workbenchSummary = document.getElementById("workbench-summary");
const workbenchChipRow = document.getElementById("workbench-chip-row");
const workbenchBucket = document.getElementById("workbench-bucket");
const workbenchBucketNote = document.getElementById("workbench-bucket-note");
const workbenchBucketChips = document.getElementById("workbench-bucket-chips");
const workbenchViewNav = document.getElementById("workbench-view-nav");
const workbenchViewLabel = document.getElementById("workbench-view-label");
const workbenchViewTitle = document.getElementById("workbench-view-title");
const workbenchViewSummary = document.getElementById("workbench-view-summary");
const workbenchViewList = document.getElementById("workbench-view-list");
const profileMiniGrid = document.getElementById("profile-mini-grid");
const positionsTable = document.getElementById("positions-table");
const bdcSectorBars = document.getElementById("bdc-sector-bars");
const bdcRiskGrid = document.getElementById("bdc-risk-grid");
const bdcTrendTable = document.getElementById("bdc-trend-table");
const bdcTrendNote = document.getElementById("bdc-trend-note");
const bdcCrowdingTable = document.getElementById("bdc-crowding-table");
const bdcCrowdingNote = document.getElementById("bdc-crowding-note");
const bdcMaturityTable = document.getElementById("bdc-maturity-table");
const bdcMaturityNote = document.getElementById("bdc-maturity-note");
const bdcRollforwardTable = document.getElementById("bdc-rollforward-table");
const bdcRollforwardNote = document.getElementById("bdc-rollforward-note");
const bdcDocumentationTable = document.getElementById("bdc-documentation-table");
const bdcDocumentationNote = document.getElementById("bdc-documentation-note");
const explorerDetailNav = document.getElementById("explorer-detail-nav");
const explorerDetailPanels = Array.from(document.querySelectorAll("[data-explorer-panel]"));
const methodGrid = document.getElementById("method-grid");

let currentView = "combined";
let currentWorkbenchTab = "bull";
let currentWorkbenchProfile = null;

function formatBillions(value) {
  return `$${value.toFixed(2)}bn`;
}

function formatMillions(value) {
  return `$${value.toFixed(1)}m`;
}

function formatDollars(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "Pending";
  return `$${value.toFixed(2)}`;
}

function formatMultiple(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "Pending";
  return `${value.toFixed(2)}x`;
}

function formatGapPts(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "Pending";
  return `${value.toFixed(1)} pts`;
}

function stageClass(tone) {
  return `stage-pill stage-${tone || "next"}`;
}

function titleCase(text) {
  return text
    .replace(/_/g, " ")
    .replace(/\b\w/g, (match) => match.toUpperCase());
}

function compactPct(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "Pending";
  return `${value.toFixed(1)}%`;
}

function revealPanel(panel) {
  panel?.querySelectorAll(".reveal").forEach((node) => node.classList.add("is-visible"));
}

function activateTab(tabName, updateHash = true) {
  const matchingPanels = tabPanels.filter((panel) => panel.dataset.tabPanel === tabName);
  if (!matchingPanels.length) return;

  tabNav?.querySelectorAll("[data-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === tabName);
  });
  tabPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.tabPanel === tabName);
  });
  matchingPanels.forEach(revealPanel);

  if (updateHash) {
    const hash = `#${tabName}`;
    if (window.location.hash !== hash) {
      history.replaceState(null, "", hash);
    }
  }
}

function initTabs() {
  tabNav?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tab]");
    if (!button) return;
    activateTab(button.dataset.tab);
  });

  const hashTab = window.location.hash.replace("#", "");
  const initialTab = tabPanels.some((panel) => panel.dataset.tabPanel === hashTab)
    ? hashTab
    : "start";
  activateTab(initialTab, false);
}

function activateExplorerDetail(tabName) {
  const nextPanel = explorerDetailPanels.find((panel) => panel.dataset.explorerPanel === tabName);
  if (!nextPanel) return;

  explorerDetailNav?.querySelectorAll("[data-explorer-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.explorerTab === tabName);
  });
  explorerDetailPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.explorerPanel === tabName);
  });
}

function initExplorerTabs() {
  explorerDetailNav?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-explorer-tab]");
    if (!button) return;
    activateExplorerDetail(button.dataset.explorerTab);
  });

  activateExplorerDetail("trend");
}

function renderStats() {
  const cards = [
    ["Latest Filers", data.stats.latestFilers, "SEC February 2026 batch"],
    ["Public", data.stats.publicClassified, "Classified public BDCs"],
    ["Retail Non-Traded", data.stats.retailNonTradedClassified, "Current seed coverage"],
    ["Private Excluded", data.stats.privateExcluded, "Outside core product universe"],
    ["Borrower Rows", data.stats.borrowerPositions, "Current normalized position rows"],
    ["Public Borrowers", data.stats.publicBorrowerPositions, "Visible public BDC borrower rows"],
  ];

  statsGrid.innerHTML = cards
    .map(
      ([label, value, note]) => `
        <article class="stats-card">
          <p class="eyebrow">${label}</p>
          <strong>${value}</strong>
          <p>${note}</p>
        </article>
      `
    )
    .join("");
}

function renderDefinitions() {
  const cards = [
    { eyebrow: "Data First", ...data.homepageFocus.dataset },
    { eyebrow: "Why This Exists", ...data.homepageFocus.purpose },
  ];

  definitionGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="definition-card">
          <p class="eyebrow">${card.eyebrow}</p>
          <h3>${card.title}</h3>
          <p class="body-copy">${card.body}</p>
          <ul class="definition-list">
            ${card.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderRoadmap() {
  roadmapGrid.innerHTML = data.productRoadmap
    .map(
      (item) => `
        <article class="roadmap-card">
          <div class="card-headline">
            <h4>${item.title}</h4>
            <span class="${stageClass(item.status.tone)}">${item.status.label}</span>
          </div>
          <p>${item.summary}</p>
          <ul class="metric-list">
            ${item.liveNow.map((point) => `<li>${point}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderChangeFeed() {
  changeFeedSummaryGrid.innerHTML = data.changeFeedOverview.summaryCards
    .map(
      (card) => `
        <article class="stats-card">
          <p class="eyebrow">${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.detail}</p>
        </article>
      `
    )
    .join("");

  changeFeedList.innerHTML = data.changeFeedOverview.items
    .map(
      (item) => `
        <article class="change-feed-card">
          <p class="eyebrow">${item.tag}</p>
          <h4>${item.title}</h4>
          <p>${item.detail}</p>
        </article>
      `
    )
    .join("");
  changeFeedNote.textContent = data.changeFeedOverview.coverageNote;
}

function renderProductPhilosophy() {
  productPhilosophyGrid.innerHTML = data.productPhilosophy
    .map(
      (item) => `
        <article class="journey-card philosophy-card">
          <p class="eyebrow">Rule</p>
          <h4>${item.title}</h4>
          <p>${item.summary}</p>
        </article>
      `
    )
    .join("");
}

function renderHeadlines() {
  heroNote.textContent = data.meta.note;
  headlineSignal.textContent = data.headlines[0].value;

  headlineGrid.innerHTML = data.headlines
    .map(
      (item) => `
        <article class="headline-card">
          <p class="eyebrow">${item.title}</p>
          <strong>${item.value}</strong>
          <p>${item.detail}</p>
        </article>
      `
    )
    .join("");
}

function screeningRowMarkup(row, mode) {
  if (!row) {
    return `
      <tr>
        <td colspan="${mode === "ranked" ? 5 : 4}">No live rows meet this screen yet.</td>
      </tr>
    `;
  }

  if (mode === "shortlist") {
    return `
      <tr>
        <td><button type="button" class="screen-link" data-screen-target="${row.bdcName}">${row.ticker}</button><br /><span class="eyebrow">${row.bdcName}</span></td>
        <td>${row.shortlistScore !== null && row.shortlistScore !== undefined ? `${row.shortlistScore.toFixed(1)} / 10` : "Pending"}</td>
        <td>${row.dataConfidence || "Pending"}</td>
        <td>${row.headline}${row.evidence?.length ? `<div class="screen-evidence">${row.evidence.map((item) => `<span>${item}</span>`).join("")}</div>` : ""}</td>
      </tr>
    `;
  }

  if (mode === "potential") {
    return `
      <tr>
        <td><button type="button" class="screen-link" data-screen-target="${row.bdcName}">${row.ticker}</button><br /><span class="eyebrow">${row.bdcName}</span></td>
        <td>${formatMultiple(row.priceToNav)}</td>
        <td>${formatGapPts(row.relativeStrategyDiscountPct)}</td>
        <td>${row.headline}${row.evidence?.length ? `<div class="screen-evidence">${row.evidence.map((item) => `<span>${item}</span>`).join("")}</div>` : ""}</td>
      </tr>
    `;
  }

  if (mode === "stress") {
    return `
      <tr>
        <td><button type="button" class="screen-link" data-screen-target="${row.bdcName}">${row.ticker}</button><br /><span class="eyebrow">${row.bdcName}</span></td>
        <td>${compactPct(row.discountPct)}</td>
        <td>${row.bucket}</td>
        <td>${row.headline}${row.evidence?.length ? `<div class="screen-evidence">${row.evidence.map((item) => `<span>${item}</span>`).join("")}</div>` : ""}</td>
      </tr>
    `;
  }

  return `
    <tr>
      <td><button type="button" class="screen-link" data-screen-target="${row.bdcName}">${row.ticker}</button><br /><span class="eyebrow">${row.bdcName}</span></td>
      <td>${row.bucket}</td>
      <td>${compactPct(row.discountPct)}</td>
      <td>${formatMultiple(row.priceToNav)}</td>
      <td>${row.dividendYieldPct !== null && row.dividendYieldPct !== undefined ? compactPct(row.dividendYieldPct) : "Pending"}${row.evidence?.length ? `<div class="screen-evidence">${row.evidence.map((item) => `<span>${item}</span>`).join("")}</div>` : ""}</td>
    </tr>
  `;
}

function renderScreeningOverview() {
  screeningSummaryGrid.innerHTML = data.screeningOverview.summaryCards
    .map(
      (card) => `
        <article class="stats-card">
          <p class="eyebrow">${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.detail}</p>
        </article>
      `
    )
    .join("");

  screeningShortlistTable.innerHTML =
    data.screeningOverview.shortlistRows.map((row) => screeningRowMarkup(row, "shortlist")).join("") ||
    screeningRowMarkup(null, "shortlist");
  screeningWatchlistTable.innerHTML =
    data.screeningOverview.watchlistRows.map((row) => screeningRowMarkup(row, "shortlist")).join("") ||
    screeningRowMarkup(null, "shortlist");
  screeningPotentialTable.innerHTML =
    data.screeningOverview.potentialRows.map((row) => screeningRowMarkup(row, "potential")).join("") ||
    screeningRowMarkup(null, "potential");
  screeningStressTable.innerHTML =
    data.screeningOverview.stressRows.map((row) => screeningRowMarkup(row, "stress")).join("") ||
    screeningRowMarkup(null, "stress");
  screeningRankedTable.innerHTML =
    data.screeningOverview.rankedRows.map((row) => screeningRowMarkup(row, "ranked")).join("") ||
    `
      <tr>
        <td colspan="5">No live valuation rows are available yet.</td>
      </tr>
    `;
  screeningCoverageNote.textContent = data.screeningOverview.coverageNote;
}

function renderArchitecture() {
  architectureGrid.innerHTML = data.riskArchitecture
    .map(
      (item) => `
        <article class="architecture-card">
          <div class="card-headline">
            <h4>${item.name}</h4>
            <span class="${stageClass(item.stage.tone)}">${item.stage.label}</span>
          </div>
          <p>${item.summary}</p>
          <ul class="metric-list">
            ${item.metrics.map((metric) => `<li>${metric}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");

  screeningCard.innerHTML = `
    <div class="card-headline">
      <h4>${data.screeningFramework.title}</h4>
      <span class="${stageClass("next")}">Architecture now</span>
    </div>
    <p>
      The risk stack exists to support a future mispricing engine, not just a descriptive dashboard.
    </p>
    <ul class="screening-list">
      ${data.screeningFramework.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
    </ul>
  `;
}

function renderEarningsQuality() {
  earningsSummaryGrid.innerHTML = data.earningsQualityOverview.summaryCards
    .map(
      (card) => `
        <article class="stats-card">
          <p class="eyebrow">${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.detail}</p>
        </article>
      `
    )
    .join("");

  pikLeadersTable.innerHTML = data.earningsQualityOverview.pikLeaders
    .map(
      (row) => `
        <tr>
          <td>${row.ticker}<br /><span class="eyebrow">${row.bdcName}</span></td>
          <td>${row.value}</td>
          <td>${row.detail}</td>
        </tr>
      `
    )
    .join("");

  nonAccrualTable.innerHTML = data.earningsQualityOverview.nonAccrualLeaders
    .map(
      (row) => `
        <tr>
          <td>${row.ticker}<br /><span class="eyebrow">${row.bdcName}</span></td>
          <td>${row.value}</td>
          <td>${row.detail}</td>
        </tr>
      `
    )
    .join("");

  earningsCoverageNote.textContent = data.earningsQualityOverview.coverageNote;
}

function renderDividendCoverage() {
  dividendSummaryGrid.innerHTML = data.dividendCoverageOverview.summaryCards
    .map(
      (card) => `
        <article class="stats-card">
          <p class="eyebrow">${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.detail}</p>
        </article>
      `
    )
    .join("");

  dividendStrongTable.innerHTML = data.dividendCoverageOverview.strongRows
    .map(
      (row) => `
        <tr>
          <td>${row.ticker}<br /><span class="eyebrow">${row.bdcName}</span></td>
          <td>${row.value}</td>
          <td>${row.detail}</td>
        </tr>
      `
    )
    .join("");

  dividendWeakTable.innerHTML = data.dividendCoverageOverview.weakRows
    .map(
      (row) => `
        <tr>
          <td>${row.ticker}<br /><span class="eyebrow">${row.bdcName}</span></td>
          <td>${row.value}</td>
          <td>${row.detail}</td>
        </tr>
      `
    )
    .join("");

  dividendCoverageNote.textContent = data.dividendCoverageOverview.coverageNote;
}

function renderMaturityOverview() {
  maturitySummaryGrid.innerHTML = data.maturityOverview.summaryCards
    .map(
      (card) => `
        <article class="stats-card">
          <p class="eyebrow">${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.detail}</p>
        </article>
      `
    )
    .join("");

  maturityHigh12Table.innerHTML = data.maturityOverview.high12mWall
    .map(
      (row) => `
        <tr>
          <td>${row.ticker}<br /><span class="eyebrow">${row.bdcName}</span></td>
          <td>${row.value}</td>
          <td>${row.detail}</td>
        </tr>
      `
    )
    .join("");

  maturityHigh24Table.innerHTML = data.maturityOverview.high24mWall
    .map(
      (row) => `
        <tr>
          <td>${row.ticker}<br /><span class="eyebrow">${row.bdcName}</span></td>
          <td>${row.value}</td>
          <td>${row.detail}</td>
        </tr>
      `
    )
    .join("");

  maturityCoverageNote.textContent = data.maturityOverview.coverageNote;
}

function renderRollforwardOverview() {
  rollforwardSummaryGrid.innerHTML = data.rollforwardOverview.summaryCards
    .map(
      (card) => `
        <article class="stats-card">
          <p class="eyebrow">${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.detail}</p>
        </article>
      `
    )
    .join("");

  rollforwardExtensionTable.innerHTML = data.rollforwardOverview.extensionLeaders
    .map(
      (row) => `
        <tr>
          <td>${row.ticker}<br /><span class="eyebrow">${row.bdcName}</span></td>
          <td>${row.value}</td>
          <td>${row.detail}</td>
        </tr>
      `
    )
    .join("");

  rollforwardRemainsTable.innerHTML = data.rollforwardOverview.remainsLeaders
    .map(
      (row) => `
        <tr>
          <td>${row.ticker}<br /><span class="eyebrow">${row.bdcName}</span></td>
          <td>${row.value}</td>
          <td>${row.detail}</td>
        </tr>
      `
    )
    .join("");

  rollforwardCoverageNote.textContent = data.rollforwardOverview.coverageNote;
}

function renderDocumentationOverview() {
  documentationSummaryGrid.innerHTML = data.documentationLmtOverview.summaryCards
    .map(
      (card) => `
        <article class="stats-card">
          <p class="eyebrow">${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.detail}</p>
        </article>
      `
    )
    .join("");

  documentationSignalTable.innerHTML = data.documentationLmtOverview.signalRows
    .map(
      (row) => `
        <tr>
          <td>${row.label}<br /><span class="eyebrow">${row.detail}</span></td>
          <td>${row.value}</td>
          <td>${row.source}</td>
        </tr>
      `
    )
    .join("");

  documentationExposureTable.innerHTML = data.documentationLmtOverview.exposureLeaders
    .map(
      (row) => `
        <tr>
          <td>${row.ticker}<br /><span class="eyebrow">${row.bdcName}</span></td>
          <td>${row.value}</td>
          <td>${row.detail}</td>
        </tr>
      `
    )
    .join("");

  documentationCoverageNote.textContent = data.documentationLmtOverview.coverageNote;
}

function renderExposure(viewKey) {
  const rows = (data.sectorViews[viewKey] || []).slice(0, 10);
  const max = rows.length ? rows[0].fairValue : 1;
  const labels = {
    combined: "Combined public + retail non-traded latest-batch view",
    public_traded: "Public BDC latest-batch view",
    non_traded_retail: "Retail non-traded latest-batch view",
  };

  chartContext.textContent = labels[viewKey] || "";

  sectorBars.innerHTML = rows
    .map(
      (row) => `
        <div class="bar-row">
          <div class="bar-meta">
            <span>${titleCase(row.industry)}</span>
            <span>${formatBillions(row.fairValue)} / ${row.sharePct}%</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${(row.fairValue / max) * 100}%"></div>
          </div>
        </div>
      `
    )
    .join("");

  sectorTable.innerHTML = rows
    .map(
      (row) => `
        <tr>
          <td>${titleCase(row.industry)}</td>
          <td>${row.fairValue.toFixed(2)}</td>
          <td>${row.sharePct.toFixed(2)}%</td>
          <td>${row.bdcCount || "--"}</td>
        </tr>
      `
    )
    .join("");
}

function renderMarketTrends() {
  marketTrendSummaryGrid.innerHTML = data.marketTrendOverview.summaryCards
    .map(
      (card) => `
        <article class="stats-card">
          <p class="eyebrow">${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.detail}</p>
        </article>
      `
    )
    .join("");

  marketTrendTable.innerHTML = data.marketTrendOverview.timelineRows
    .map(
      (row) => `
        <tr>
          <td>${row.label}</td>
          <td>${row.topSector}</td>
          <td>${compactPct(row.topSectorSharePct)}</td>
          <td>${compactPct(row.top3SectorSharePct)}</td>
          <td>${row.sectorHhi}</td>
        </tr>
      `
    )
    .join("");

  marketTrendChangeTable.innerHTML = data.marketTrendOverview.changeRows
    .map(
      (row) => `
        <tr>
          <td>${row.industry}</td>
          <td>${row.latestShare}</td>
          <td>${row.delta}</td>
        </tr>
      `
    )
    .join("");

  marketTrendNote.textContent = data.marketTrendOverview.coverageNote;
}

function renderBorrowerCrowding(rows) {
  crowdingSummaryGrid.innerHTML = data.borrowerCrowdingOverview.summaryCards
    .map(
      (card) => `
        <article class="stats-card">
          <p class="eyebrow">${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.detail}</p>
        </article>
      `
    )
    .join("");

  const minHolders = Number(borrowerHolderFilter?.value || "2");
  const sortMode = borrowerSortSelect?.value || "shared_fv";
  const filteredRows = rows.filter((row) => Number(row.bdcCount) >= minHolders);
  const sortedRows = [...filteredRows].sort((left, right) => {
    if (sortMode === "holders") {
      if (right.bdcCount !== left.bdcCount) return right.bdcCount - left.bdcCount;
      return right.sharedFairValueMm - left.sharedFairValueMm;
    }
    return right.sharedFairValueMm - left.sharedFairValueMm;
  });
  const displayRows = sortedRows.slice(0, 24);
  borrowerCrowdingTable.innerHTML = displayRows.length
    ? displayRows
        .map(
          (row) => `
            <tr>
              <td>${row.issuer}</td>
              <td>${row.industry}</td>
              <td>${row.bdcCount}</td>
              <td>$${Number(row.sharedFairValueMm).toFixed(1)}m</td>
              <td>${(row.holders || [])
                .map(
                  (holder) =>
                    `<button type="button" class="screen-link borrower-holder-link" data-screen-target="${holder.bdcName}">${holder.ticker}</button>`
                )
                .join(" ")}</td>
            </tr>
          `
        )
        .join("")
    : `
        <tr>
          <td colspan="5">No crowded borrowers match the current search.</td>
        </tr>
      `;

  borrowerSearchCount.textContent = `${sortedRows.length} crowded borrowers match the current filter`;
  borrowerCrowdingNote.textContent = data.borrowerCrowdingOverview.coverageNote;
}

function initBorrowerSearch() {
  const sourceRows = data.borrowerCrowdingOverview.searchRows || [];
  renderBorrowerCrowding(sourceRows);
  const rerender = () => {
    const query = borrowerSearchInput?.value.trim().toLowerCase() || "";
    if (!query) {
      renderBorrowerCrowding(sourceRows);
      return;
    }
    const filtered = sourceRows.filter((row) => {
      const holderBlob = (row.holders || []).map((holder) => `${holder.ticker} ${holder.bdcName}`).join(" ");
      const haystack = `${row.issuer} ${row.industry} ${row.holderTickers} ${holderBlob}`.toLowerCase();
      return haystack.includes(query);
    });
    renderBorrowerCrowding(filtered);
  };

  borrowerSearchInput?.addEventListener("input", rerender);
  borrowerHolderFilter?.addEventListener("change", rerender);
  borrowerSortSelect?.addEventListener("change", rerender);
}

function initViewSwitch() {
  viewSwitch.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-view]");
    if (!button) return;

    currentView = button.dataset.view;
    viewSwitch.querySelectorAll("button").forEach((node) => node.classList.remove("is-active"));
    button.classList.add("is-active");
    renderExposure(currentView);
  });
}

function renderBdcOptions() {
  bdcSelect.innerHTML = data.publicBdcProfiles
    .map(
      (profile) => `
        <option value="${profile.bdcName}">
          ${profile.ticker} / ${profile.bdcName}
        </option>
      `
    )
    .join("");
}

function defaultProfileName() {
  const ranked = [...data.publicBdcProfiles].sort((left, right) => {
    const leftScore =
      (left.rollforwardProfile?.recentEvents?.length || 0) * 10 +
      (left.documentationLmtProfile?.matchCases?.length || 0) * 8 +
      (left.maturityProfile?.topMaturities?.length || 0) * 5 +
      (left.positions?.length || 0) +
      (left.sectorExposure?.length || 0);
    const rightScore =
      (right.rollforwardProfile?.recentEvents?.length || 0) * 10 +
      (right.documentationLmtProfile?.matchCases?.length || 0) * 8 +
      (right.maturityProfile?.topMaturities?.length || 0) * 5 +
      (right.positions?.length || 0) +
      (right.sectorExposure?.length || 0);
    return rightScore - leftScore;
  });

  return ranked[0]?.bdcName || data.publicBdcProfiles[0]?.bdcName;
}

function renderProfileMiniGrid(profile) {
  profileMiniGrid.innerHTML = profile.profileMiniCards
    .map(
      (card) => `
        <article class="mini-metric">
          <p class="eyebrow">${card.label}</p>
          <strong>${card.value}</strong>
          <p>${card.note}</p>
        </article>
      `
    )
    .join("");
}

function listMarkup(items, fallback) {
  const rows = items.length ? items : [fallback];
  return rows.map((item) => `<li>${item}</li>`).join("");
}

function renderWorkbenchPerspective(profile) {
  const assessment = profile.screenAssessment || {};
  const views = {
    bull: {
      label: "Bull View",
      title: "Why the market may be too negative",
      summary: "Use this view to test whether the visible credit read is cleaner than the discount implies.",
      items: assessment.bullPoints || [],
      fallback: "No clear bull case emerges from the current visible data.",
    },
    bear: {
      label: "Bear View",
      title: "Why the discount may be deserved",
      summary: "Use this view to pressure-test whether the current discount is really a quality problem rather than a sentiment problem.",
      items: assessment.bearPoints || [],
      fallback: "No single visible stress signal dominates the current static read.",
    },
    "need-proof": {
      label: "Need Proof",
      title: "What still needs validation before taking risk",
      summary: "This is the last-mile checklist before turning a screen into a real underwriting view.",
      items: assessment.needProofPoints || [],
      fallback: "The next step is filing-level verification against same-strategy peers.",
    },
  };
  const selected = views[currentWorkbenchTab] || views.bull;

  workbenchViewLabel.textContent = selected.label;
  workbenchViewTitle.textContent = selected.title;
  workbenchViewSummary.textContent = selected.summary;
  workbenchViewList.innerHTML = listMarkup(selected.items, selected.fallback);
}

function activateWorkbenchTab(tabName) {
  currentWorkbenchTab = tabName;
  workbenchViewNav?.querySelectorAll("[data-workbench-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.workbenchTab === tabName);
  });
  if (currentWorkbenchProfile) {
    renderWorkbenchPerspective(currentWorkbenchProfile);
  }
}

function initWorkbenchTabs() {
  workbenchViewNav?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-workbench-tab]");
    if (!button) return;
    activateWorkbenchTab(button.dataset.workbenchTab);
  });

  activateWorkbenchTab("bull");
}

function renderWorkbench(profile) {
  currentWorkbenchProfile = profile;

  const assessment = profile.screenAssessment || {};
  const valuation = profile.valuationProfile?.snapshot || {};
  const earnings = profile.earningsQuality?.snapshot || {};
  const dividendCoverage = profile.dividendCoverageProfile?.snapshot || {};
  const maturity = profile.maturityProfile?.snapshot || {};
  const history = profile.rollforwardProfile?.snapshot || {};
  const docs = profile.documentationLmtProfile?.snapshot || {};
  const crowding = profile.crowdingProfile?.snapshot || {};

  let headline = "Mixed read: the discount exists, but the proof still needs work";
  let summary =
    "This name has enough signal to underwrite, but not enough to trust the chart alone. Use the Bull / Bear / Need Proof switch before deciding whether the market is wrong.";

  if (assessment.bucket === "Potentially Mispriced") {
    headline = "The static read says this deserves real underwriting time";
    summary =
      "This is not a buy call. It is a stronger claim: the current discount looks wider than the visible stress picture alone would justify.";
  } else if (assessment.bucket === "Cheapness Trap Risk") {
    headline = "The discount is real, but so are the visible stress signals";
    summary =
      "Start from the bear case here. The current data already show enough pressure that cheapness alone is not a thesis.";
  } else if (assessment.bucket === "Not Obviously Cheap") {
    headline = "Quality may be present, but the market is not giving you enough discount yet";
    summary =
      "This may still be a solid lender, but the current static build does not show a large valuation mismatch versus visible quality.";
  }

  const chips = [
    `Bucket: ${assessment.bucket || "Pending"}`,
    `Shortlist score: ${assessment.shortlistScore !== null && assessment.shortlistScore !== undefined ? `${assessment.shortlistScore.toFixed(1)} / 10` : "Pending"}`,
    `Confidence: ${assessment.dataConfidence || "Pending"}`,
    `P / NAV: ${valuation.priceToNav !== null && valuation.priceToNav !== undefined ? formatMultiple(valuation.priceToNav) : "Pending"}`,
    `Discount: ${valuation.discountToNavPct !== null && valuation.discountToNavPct !== undefined ? compactPct(valuation.discountToNavPct) : "Pending"}`,
    `Top sector: ${profile.topSectorName} ${compactPct(profile.topSectorSharePct)}`,
    `PIK: ${earnings.pikSharePct !== null && earnings.pikSharePct !== undefined ? compactPct(earnings.pikSharePct) : "Pending"}`,
    `Ex-PIK cover: ${dividendCoverage.exPikCoverageRatio !== null && dividendCoverage.exPikCoverageRatio !== undefined ? `${dividendCoverage.exPikCoverageRatio.toFixed(2)}x` : "Pending"}`,
    `12m wall: ${maturity.wall12mPct !== null && maturity.wall12mPct !== undefined ? compactPct(maturity.wall12mPct) : "Pending"}`,
  ];

  const bucketChips = [
    `Peer gap: ${assessment.relativeStrategyDiscountPct !== null && assessment.relativeStrategyDiscountPct !== undefined ? formatGapPts(assessment.relativeStrategyDiscountPct) : "Pending"}`,
    `Yield: ${valuation.dividendYieldPct !== null && valuation.dividendYieldPct !== undefined ? compactPct(valuation.dividendYieldPct) : "Pending"}`,
    `Extension-like: ${history.extensionLikeSharePct !== null && history.extensionLikeSharePct !== undefined ? compactPct(history.extensionLikeSharePct) : "Pending"}`,
    `Overlap: ${crowding.overlapSharePct !== null && crowding.overlapSharePct !== undefined ? compactPct(crowding.overlapSharePct) : "Pending"}`,
    `Docs / LMT: ${compactPct(docs.matchedSharePct || 0)}`,
  ];

  workbenchHeadline.textContent = headline;
  workbenchSummary.textContent = summary;
  workbenchChipRow.innerHTML = chips.map((chip) => `<span class="workbench-chip">${chip}</span>`).join("");
  workbenchBucket.textContent = assessment.bucket || "Pending";
  workbenchBucketNote.textContent = assessment.headline || "No screening read is attached yet.";
  workbenchBucketChips.innerHTML = bucketChips.map((chip) => `<span class="workbench-chip">${chip}</span>`).join("");
  renderWorkbenchPerspective(profile);
}

function renderBdcSectorBars(profile) {
  const rows = profile.sectorExposure || [];
  const max = rows.length ? rows[0].fairValueBn : 1;

  bdcSectorBars.innerHTML = rows.length
    ? rows
        .map(
          (row) => `
            <div class="bar-row">
              <div class="bar-meta">
                <span>${titleCase(row.industry)}</span>
                <span>${formatBillions(row.fairValueBn)} / ${row.sharePct}%</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${(row.fairValueBn / max) * 100}%"></div>
              </div>
            </div>
          `
        )
        .join("")
    : `<p class="profile-note">Sector concentration will appear here once the selected BDC has enough labeled rows in the standardized extract.</p>`;
}

function renderBdcRiskGrid(profile) {
  bdcRiskGrid.innerHTML = profile.riskPillars
    .map(
      (pillar) => `
        <article class="risk-pillar-card">
          <div class="card-headline">
            <h4>${pillar.name}</h4>
            <span class="${stageClass(pillar.stage.tone)}">${pillar.stage.label}</span>
          </div>
          <strong>${pillar.headline}</strong>
          <p>${pillar.detail}</p>
          <ul>
            ${pillar.metrics.map((metric) => `<li>${metric}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderBdcTrendTable(profile) {
  const rows = profile.trendRows || [];
  bdcTrendNote.textContent =
    "Trend rows combine the public BDC concentration panel with the historical maturity panel where structured coverage exists.";

  if (!rows.length) {
    bdcTrendTable.innerHTML = `
      <tr>
        <td colspan="5">No historical trend rows are attached yet for this BDC.</td>
      </tr>
    `;
    return;
  }

  bdcTrendTable.innerHTML = rows
    .map(
      (row) => `
        <tr>
          <td>${row.period}</td>
          <td>${row.topSector}</td>
          <td>${compactPct(row.top3SectorSharePct)}</td>
          <td>${row.sectorHhi || "Pending"}</td>
          <td>${row.wall12mSharePct !== null && row.wall12mSharePct !== undefined ? compactPct(row.wall12mSharePct) : "Pending"}</td>
        </tr>
      `
    )
    .join("");
}

function renderBdcCrowdingTable(profile) {
  const rows = profile.crowdingRows || [];
  bdcCrowdingNote.textContent = profile.crowdingProfile?.detail || "";

  if (!rows.length) {
    bdcCrowdingTable.innerHTML = `
      <tr>
        <td colspan="5">No overlapping public-BDC borrower is visible for this name in the current extract.</td>
      </tr>
    `;
    return;
  }

  bdcCrowdingTable.innerHTML = rows
    .map(
      (row) => `
        <tr>
          <td>${row.issuer}</td>
          <td>${row.industry}</td>
          <td>${row.holderCount}</td>
          <td>$${Number(row.ownFairValueMm).toFixed(1)}m</td>
          <td>${row.otherTickers}</td>
        </tr>
      `
    )
    .join("");
}

function renderBdcMaturityTable(profile) {
  const rows = profile.maturityProfile.topMaturities || [];
  bdcMaturityNote.textContent = profile.maturityProfile.detail;

  if (!rows.length) {
    bdcMaturityTable.innerHTML = `
      <tr>
        <td colspan="3">No structured near-term maturity rows are available yet for this BDC in the current static extract.</td>
      </tr>
    `;
    return;
  }

  bdcMaturityTable.innerHTML = rows
    .map(
      (row) => `
        <tr>
          <td>${row.label}</td>
          <td>${row.maturityDate}</td>
          <td>${formatMillions(row.fairValueMm)}</td>
        </tr>
      `
    )
    .join("");
}

function renderBdcRollforwardTable(profile) {
  const rows = profile.rollforwardProfile.recentEvents || [];
  bdcRollforwardNote.textContent = profile.rollforwardProfile.detail;

  if (!rows.length) {
    bdcRollforwardTable.innerHTML = `
      <tr>
        <td colspan="6">No linked roll-forward events are available yet for this BDC in the current historical engine.</td>
      </tr>
    `;
    return;
  }

  bdcRollforwardTable.innerHTML = rows
    .map(
      (row) => `
        <tr>
          <td>${row.label}</td>
          <td>${row.window}</td>
          <td>${row.outcome}</td>
          <td>${row.fairValueDisplay}</td>
          <td>${row.deltaDisplay}</td>
          <td>${row.confidence}</td>
        </tr>
      `
    )
    .join("");
}

function renderBdcDocumentationTable(profile) {
  const rows = profile.documentationLmtProfile.matchCases || [];
  bdcDocumentationNote.textContent = profile.documentationLmtProfile.detail;

  if (!rows.length) {
    bdcDocumentationTable.innerHTML = `
      <tr>
        <td colspan="5">No current watchlist intersections are available for this BDC in the visible borrower extract.</td>
      </tr>
    `;
    return;
  }

  bdcDocumentationTable.innerHTML = rows
    .map(
      (row) => `
        <tr>
          <td>${row.issuer}</td>
          <td>${row.caseType}</td>
          <td>${row.eventDate}</td>
          <td>${row.recoveryHit}</td>
          <td>${row.source}</td>
        </tr>
      `
    )
    .join("");
}

function renderBdcProfile(name) {
  const profile = data.publicBdcProfiles.find((item) => item.bdcName === name);
  if (!profile) return;

  profileTicker.textContent = profile.ticker;
  profileName.textContent = profile.bdcName;
  profileStrategy.textContent = titleCase(profile.strategyTag);
  profileVisibleFv.textContent = formatBillions(profile.visibleFairValueBn);

  renderWorkbench(profile);
  renderProfileMiniGrid(profile);
  renderBdcSectorBars(profile);
  renderBdcRiskGrid(profile);
  renderBdcTrendTable(profile);
  renderBdcCrowdingTable(profile);
  renderBdcMaturityTable(profile);
  renderBdcRollforwardTable(profile);
  renderBdcDocumentationTable(profile);

  positionsTable.innerHTML = profile.positions
    .map(
      (position) => `
        <tr>
          <td>${position.issuer}</td>
          <td>${position.industry}</td>
          <td>${formatMillions(position.fairValue)}</td>
          <td>${position.cost ? formatMillions(position.cost) : "--"}</td>
        </tr>
      `
    )
    .join("");

  if (!profile.positions.length) {
    positionsTable.innerHTML = `
      <tr>
        <td colspan="4">No borrower-level rows are available yet for this BDC in the current static extract.</td>
      </tr>
    `;
  }
}

function initBdcExplorer() {
  renderBdcOptions();
  const initialName = defaultProfileName();
  if (initialName) {
    bdcSelect.value = initialName;
    renderBdcProfile(initialName);
  }
  bdcSelect.addEventListener("change", () => renderBdcProfile(bdcSelect.value));
}

function initScreenLinks() {
  [screeningShortlistTable, screeningWatchlistTable, screeningPotentialTable, screeningStressTable, screeningRankedTable, borrowerCrowdingTable].forEach((table) => {
    table?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-screen-target]");
      if (!button) return;
      const targetName = button.dataset.screenTarget;
      if (!targetName) return;
      bdcSelect.value = targetName;
      renderBdcProfile(targetName);
      activateTab("explorer");
    });
  });
}

function renderMethod() {
  methodGrid.innerHTML = data.methodNotes
    .map(
      (note, index) => `
        <article class="method-card">
          <strong>0${index + 1}</strong>
          <p>${note}</p>
        </article>
      `
    )
    .join("");
}

function boot() {
  document.querySelector(".topbar")?.classList.add("is-visible");
  renderDefinitions();
  renderRoadmap();
  renderChangeFeed();
  renderProductPhilosophy();
  renderStats();
  renderHeadlines();
  renderArchitecture();
  renderEarningsQuality();
  renderDividendCoverage();
  renderMaturityOverview();
  renderRollforwardOverview();
  renderDocumentationOverview();
  renderScreeningOverview();
  renderExposure(currentView);
  renderMarketTrends();
  initViewSwitch();
  initBorrowerSearch();
  initBdcExplorer();
  initScreenLinks();
  initExplorerTabs();
  initWorkbenchTabs();
  renderMethod();
  initTabs();
}

boot();
