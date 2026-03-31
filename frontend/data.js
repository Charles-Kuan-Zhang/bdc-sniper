window.BDC_DATA = {
  "meta": {
    "title": "BDC Sniper",
    "latestBatchLabel": "SEC February 2026 batch, mostly period-end 2025-12-31",
    "note": "A public BDC mispricing workbench built from SEC filings, borrower overlap, stress signals, and market discounts. The point is not to show cheap names. The point is to judge whether the discount is deserved."
  },
  "homepageFocus": {
    "dataset": {
      "title": "Dataset",
      "body": "A U.S. BDC risk dataset built from SEC structured filings, combining listed-universe classification, borrower-level current extracts, historical filing panels, and normalized sector, maturity, and earnings-quality layers.",
      "bullets": [
        "Primary user target: public-markets investors underwriting listed BDC discounts",
        "Core analysis layer: public BDCs, with retail non-traded BDCs used as market context",
        "Current static build now includes crowding, trend, dividend coverage proxy, and filing-cycle change signals"
      ]
    },
    "purpose": {
      "title": "Purpose",
      "body": "Use this product to interpret public BDC discounts through cross-BDC private-credit evidence, not just through quote tables.",
      "bullets": [
        "Separate crowded risk from genuine credit damage",
        "Move from market map into a conviction-ranked public BDC shortlist",
        "Pressure-test a cheap name before mistaking yield for safety"
      ]
    }
  },
  "stats": {
    "latestFilers": 53,
    "publicClassified": 32,
    "retailNonTradedClassified": 3,
    "privateExcluded": 17,
    "uncertainReview": 1,
    "borrowerPositions": 1347,
    "publicBorrowerPositions": 1264
  },
  "headlines": [
    {
      "title": "Why This Exists",
      "value": "Interpret discounts, not just display them",
      "detail": "The product only matters if it tells the user when the market is wrong versus when the market is early but right."
    },
    {
      "title": "Current Crowded Risk Bucket",
      "value": "Software",
      "detail": "Still the largest normalized latest-batch sector pocket across the visible public BDC map"
    },
    {
      "title": "Potential Edge Count",
      "value": "1",
      "detail": "Current public BDC names that still look cheap after visible stress, overlap, and coverage checks"
    }
  ],
  "productRoadmap": [
    {
      "title": "Borrower Search + Crowding",
      "status": {
        "label": "Live now",
        "tone": "live"
      },
      "summary": "Make overlap visible across listed lenders so the product can explain crowded risk, not just display holdings.",
      "liveNow": [
        "Cross-BDC crowded borrower table",
        "Searchable borrower surface",
        "Single-name overlap read"
      ]
    },
    {
      "title": "Trend Layer",
      "status": {
        "label": "Live now",
        "tone": "live"
      },
      "summary": "Turn latest-batch snapshots into a time series so concentration and refinance pressure can be judged as trends, not points.",
      "liveNow": [
        "Public market sector concentration trend",
        "Latest versus prior sector-share deltas",
        "Single-name concentration and maturity trend rows"
      ]
    },
    {
      "title": "Dividend Cover ex-PIK",
      "status": {
        "label": "Partial",
        "tone": "partial"
      },
      "summary": "A discount cannot be called safe income if reported earnings do not cover the payout after adjusting for non-cash PIK dependence.",
      "liveNow": [
        "NII per share extraction or derivation",
        "Ex-PIK coverage proxy",
        "Coverage flags in screening and single-name review"
      ]
    },
    {
      "title": "Change Feed",
      "status": {
        "label": "Partial",
        "tone": "partial"
      },
      "summary": "Give users a reason to return by surfacing what actually changed, instead of making them reread the same dashboard.",
      "liveNow": [
        "Static filing-cycle delta feed",
        "Price moves versus latest reported market price",
        "Crowding and maturity movers"
      ]
    },
    {
      "title": "Screen Explanations",
      "status": {
        "label": "Live now",
        "tone": "live"
      },
      "summary": "Every bucket needs evidence. The product should explain why a name looks cheap, risky, or still unproven.",
      "liveNow": [
        "Bucket-level underwriting views",
        "Evidence-aware row explanations",
        "Single-name Bull / Bear / Need Proof workflow"
      ]
    }
  ],
  "productPhilosophy": [
    {
      "title": "Productized Information",
      "summary": "The output should be a usable decision surface, not a nicer report."
    },
    {
      "title": "Progressive Disclosure",
      "summary": "Show context first, then let the viewer drill from market map into screening and underwriting."
    },
    {
      "title": "Differentiated Perspective",
      "summary": "The value is not raw BDC data. The value is the point of view on crowding, quality, and refinance behavior."
    },
    {
      "title": "Need Proof",
      "summary": "Human judgment still owns the last mile, so the product must separate edge, risk, and what still needs validation."
    }
  ],
  "changeFeedOverview": {
    "summaryCards": [
      {
        "label": "Change Feed",
        "value": "4",
        "detail": "Current static signals that give the user a reason to come back"
      },
      {
        "label": "Latest Compare",
        "value": "2025-12-31 vs 2025-09-30",
        "detail": "Filing-to-filing where batch deltas exist"
      }
    ],
    "items": [
      {
        "tag": "Market",
        "title": "Financials moved the most in the latest filing cycle",
        "detail": "Latest public share is 11.15% with a +2.0 pts change versus the prior batch."
      },
      {
        "tag": "Crowding",
        "title": "Mission Critical Group is the largest shared borrower",
        "detail": "Held by 3 public BDCs with $138.7m shared visible fair value."
      },
      {
        "tag": "Price",
        "title": "TRIN has sold off the most versus its latest reported market price",
        "detail": "Current price $14.37 versus latest reported market price $25000.00, a -99.94% move."
      },
      {
        "tag": "Refi",
        "title": "GSBD saw the biggest latest 12m-wall increase",
        "detail": "Its covered 12m wall moved to 12.23% in 2025-12-31, a +6.8 pts shift versus the prior batch."
      }
    ],
    "coverageNote": "This is a static first-cut change feed, not a true weekly backend yet. It combines filing-cycle sector deltas, crowded borrowers, price moves versus reported filing-period market price, and maturity-wall movers."
  },
  "marketTrendOverview": {
    "summaryCards": [
      {
        "label": "Trend Batches",
        "value": "5",
        "detail": "Quarterly public BDC snapshots from 2025q1 to 2026_02"
      },
      {
        "label": "Latest Top Sector",
        "value": "Software",
        "detail": "18.69% share in 2025-12-31"
      },
      {
        "label": "Top Sector Delta",
        "value": "+1.8 pts",
        "detail": "Latest batch versus prior batch share change"
      },
      {
        "label": "Top 3 Share Delta",
        "value": "+0.4 pts",
        "detail": "Latest batch versus prior batch concentration change"
      }
    ],
    "timelineRows": [
      {
        "label": "2024-12-31",
        "batchLabel": "2025q1",
        "topSector": "Software",
        "topSectorSharePct": 19.463,
        "top3SectorSharePct": 46.0003,
        "sectorHhi": 1113.0
      },
      {
        "label": "2025-03-31",
        "batchLabel": "2025_05",
        "topSector": "Software",
        "topSectorSharePct": 18.0581,
        "top3SectorSharePct": 48.2084,
        "sectorHhi": 1133.6
      },
      {
        "label": "2025-06-30",
        "batchLabel": "2025_08",
        "topSector": "Software",
        "topSectorSharePct": 17.4696,
        "top3SectorSharePct": 46.4696,
        "sectorHhi": 1088.7
      },
      {
        "label": "2025-09-30",
        "batchLabel": "2025_11",
        "topSector": "Software",
        "topSectorSharePct": 16.8767,
        "top3SectorSharePct": 46.5142,
        "sectorHhi": 1088.9
      },
      {
        "label": "2025-12-31",
        "batchLabel": "2026_02",
        "topSector": "Software",
        "topSectorSharePct": 18.6871,
        "top3SectorSharePct": 46.9104,
        "sectorHhi": 1134.0
      }
    ],
    "changeRows": [
      {
        "industry": "Financials",
        "latestShare": "11.15%",
        "delta": "+2.0 pts"
      },
      {
        "industry": "Industrials",
        "latestShare": "11.56%",
        "delta": "-1.9 pts"
      },
      {
        "industry": "Software",
        "latestShare": "18.69%",
        "delta": "+1.8 pts"
      },
      {
        "industry": "Technology",
        "latestShare": "4.84%",
        "delta": "-1.4 pts"
      },
      {
        "industry": "Consumer Staples",
        "latestShare": "2.67%",
        "delta": "-0.9 pts"
      },
      {
        "industry": "Consumer",
        "latestShare": "7.09%",
        "delta": "+0.6 pts"
      },
      {
        "industry": "Healthcare",
        "latestShare": "16.67%",
        "delta": "+0.5 pts"
      },
      {
        "industry": "Other",
        "latestShare": "6.10%",
        "delta": "-0.5 pts"
      }
    ],
    "coverageNote": "Trend rows are built from public BDC SOI data across 2025q1 through 2026_02, re-running industry normalization on each batch. This is the first live historical concentration layer, not yet the full 10-year panel."
  },
  "borrowerCrowdingOverview": {
    "summaryCards": [
      {
        "label": "Crowded Borrowers",
        "value": "137",
        "detail": "Visible current issuers held by at least two public BDCs"
      },
      {
        "label": "Shared Visible FV",
        "value": "13.33%",
        "detail": "Share of public visible borrower fair value in overlapping names"
      },
      {
        "label": "3+ Holder Names",
        "value": "16",
        "detail": "Current visible issuers held by at least three public BDCs"
      },
      {
        "label": "Largest Shared Borrower",
        "value": "Mission Critical Group",
        "detail": "3 public holders / $138.7m shared FV"
      }
    ],
    "leaderRows": [
      {
        "issuer": "Mission Critical Group",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 138.69,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 96.13
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 29.17
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 13.38
          }
        ],
        "issuerKey": "mission critical group"
      },
      {
        "issuer": "BP Loenbro Holdings Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 106.48,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 66.82
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 21.32
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 18.34
          }
        ],
        "issuerKey": "bp loenbro"
      },
      {
        "issuer": "Implus Footcare LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 103.79,
        "holderTickers": "ARCC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 82.2
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 11.28
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 10.31
          }
        ],
        "issuerKey": "implus footcare"
      },
      {
        "issuer": "ITA Holdings Group LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 96.06,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 54.35
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 33.36
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 8.34
          }
        ],
        "issuerKey": "ita group"
      },
      {
        "issuer": "Logix Acquisition Company LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 70.1,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 46.34
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 21.58
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 2.19
          }
        ],
        "issuerKey": "logix"
      },
      {
        "issuer": "Ignite Visibility LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 66.94,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 41.93
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 15.63
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 9.38
          }
        ],
        "issuerKey": "ignite visibility"
      },
      {
        "issuer": "ArborWorks LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 51.27,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 29.82
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 15.84
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 5.61
          }
        ],
        "issuerKey": "arborworks"
      },
      {
        "issuer": "Island Pump and Tank LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 50.9,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 37.73
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 6.59
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.59
          }
        ],
        "issuerKey": "island pump and tank"
      },
      {
        "issuer": "Escalent Inc",
        "industry": "Professional Services",
        "bdcCount": 3,
        "sharedFairValueMm": 46.91,
        "holderTickers": "MAIN, MFIC, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 27.78
          },
          {
            "bdcName": "MIDCAP FINANCIAL INVESTMENT CORP",
            "ticker": "MFIC",
            "fairValueMm": 11.82
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 7.31
          }
        ],
        "issuerKey": "escalent"
      },
      {
        "issuer": "Bond Brand Loyalty ULC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 44.93,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 20.35
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 15.07
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 9.51
          }
        ],
        "issuerKey": "bond brand loyalty ulc"
      },
      {
        "issuer": "ATS Operating LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 39.33,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 21.0
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 16.09
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.24
          }
        ],
        "issuerKey": "ats operating"
      },
      {
        "issuer": "Microbe Formulas LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 39.13,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 24.88
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 11.25
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 3.0
          }
        ],
        "issuerKey": "microbe formulas"
      }
    ],
    "searchRows": [
      {
        "issuer": "Mission Critical Group",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 138.69,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 96.13
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 29.17
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 13.38
          }
        ],
        "issuerKey": "mission critical group"
      },
      {
        "issuer": "BP Loenbro Holdings Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 106.48,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 66.82
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 21.32
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 18.34
          }
        ],
        "issuerKey": "bp loenbro"
      },
      {
        "issuer": "Implus Footcare LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 103.79,
        "holderTickers": "ARCC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 82.2
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 11.28
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 10.31
          }
        ],
        "issuerKey": "implus footcare"
      },
      {
        "issuer": "ITA Holdings Group LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 96.06,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 54.35
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 33.36
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 8.34
          }
        ],
        "issuerKey": "ita group"
      },
      {
        "issuer": "Logix Acquisition Company LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 70.1,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 46.34
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 21.58
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 2.19
          }
        ],
        "issuerKey": "logix"
      },
      {
        "issuer": "Ignite Visibility LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 66.94,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 41.93
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 15.63
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 9.38
          }
        ],
        "issuerKey": "ignite visibility"
      },
      {
        "issuer": "ArborWorks LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 51.27,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 29.82
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 15.84
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 5.61
          }
        ],
        "issuerKey": "arborworks"
      },
      {
        "issuer": "Island Pump and Tank LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 50.9,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 37.73
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 6.59
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.59
          }
        ],
        "issuerKey": "island pump and tank"
      },
      {
        "issuer": "Escalent Inc",
        "industry": "Professional Services",
        "bdcCount": 3,
        "sharedFairValueMm": 46.91,
        "holderTickers": "MAIN, MFIC, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 27.78
          },
          {
            "bdcName": "MIDCAP FINANCIAL INVESTMENT CORP",
            "ticker": "MFIC",
            "fairValueMm": 11.82
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 7.31
          }
        ],
        "issuerKey": "escalent"
      },
      {
        "issuer": "Bond Brand Loyalty ULC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 44.93,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 20.35
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 15.07
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 9.51
          }
        ],
        "issuerKey": "bond brand loyalty ulc"
      },
      {
        "issuer": "ATS Operating LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 39.33,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 21.0
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 16.09
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.24
          }
        ],
        "issuerKey": "ats operating"
      },
      {
        "issuer": "Microbe Formulas LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 39.13,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 24.88
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 11.25
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 3.0
          }
        ],
        "issuerKey": "microbe formulas"
      },
      {
        "issuer": "KMS LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 23.45,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 10.47
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 8.38
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 4.59
          }
        ],
        "issuerKey": "kms"
      },
      {
        "issuer": "Dynamic Communities LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 20.07,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 9.7
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 5.19
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 5.18
          }
        ],
        "issuerKey": "dynamic communities"
      },
      {
        "issuer": "U S TelePacific Corp",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 7.88,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 4.0
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.75
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 1.14
          }
        ],
        "issuerKey": "telepacific"
      },
      {
        "issuer": "Student Resource Center LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 3,
        "sharedFairValueMm": 4.68,
        "holderTickers": "CSWC, MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.46
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 2.22
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 0.0
          }
        ],
        "issuerKey": "student resource center"
      },
      {
        "issuer": "Gamber-Johnson Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 230.91,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 184.73
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 46.18
          }
        ],
        "issuerKey": "gamber johnson"
      },
      {
        "issuer": "Flame King Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 150.79,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 120.63
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 30.16
          }
        ],
        "issuerKey": "flame king"
      },
      {
        "issuer": "PetVet Care Centers LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 141.2,
        "holderTickers": "ARCC, NMFC",
        "holders": [
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 114.2
          },
          {
            "bdcName": "NEW MOUNTAIN FINANCE CORP",
            "ticker": "NMFC",
            "fairValueMm": 27.0
          }
        ],
        "issuerKey": "petvet care centers"
      },
      {
        "issuer": "GRT Rubber Technologies LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 134.32,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 90.0
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 44.32
          }
        ],
        "issuerKey": "grt rubber technologies"
      },
      {
        "issuer": "Cody Pools Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 122.12,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 99.96
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 22.16
          }
        ],
        "issuerKey": "cody pools"
      },
      {
        "issuer": "Creative Foam Corporation",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 122.08,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 94.89
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 27.19
          }
        ],
        "issuerKey": "creative foam"
      },
      {
        "issuer": "SI East LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 115.05,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 86.29
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 28.76
          }
        ],
        "issuerKey": "si east"
      },
      {
        "issuer": "South Coast Terminals Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 104.62,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 64.81
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 39.81
          }
        ],
        "issuerKey": "south coast terminals"
      },
      {
        "issuer": "Chamberlin Holding LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 102.15,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 81.72
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 20.43
          }
        ],
        "issuerKey": "chamberlin"
      },
      {
        "issuer": "Hawk Ridge Systems LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 93.64,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 76.17
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 17.48
          }
        ],
        "issuerKey": "hawk ridge systems"
      },
      {
        "issuer": "Victory Energy Operations LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 83.57,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 72.11
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 11.46
          }
        ],
        "issuerKey": "victory energy operations"
      },
      {
        "issuer": "Centre Technologies Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 83.5,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 66.8
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 16.7
          }
        ],
        "issuerKey": "centre technologies"
      },
      {
        "issuer": "UniTek Global Services Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 82.57,
        "holderTickers": "MAIN, NMFC",
        "holders": [
          {
            "bdcName": "NEW MOUNTAIN FINANCE CORP",
            "ticker": "NMFC",
            "fairValueMm": 73.18
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 9.39
          }
        ],
        "issuerKey": "unitek global services"
      },
      {
        "issuer": "IG Investor LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 80.87,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 64.69
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 16.18
          }
        ],
        "issuerKey": "ig investor"
      },
      {
        "issuer": "ZRG Partners LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 80.28,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 71.4
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 8.88
          }
        ],
        "issuerKey": "zrg partners"
      },
      {
        "issuer": "Electro Technical Industries LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 77.7,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 52.23
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 25.47
          }
        ],
        "issuerKey": "electro technical industries"
      },
      {
        "issuer": "Xenon Arc Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 75.25,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 71.18
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 4.07
          }
        ],
        "issuerKey": "xenon arc"
      },
      {
        "issuer": "MCT Purchaserco Holding Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 71.73,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 46.49
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 25.24
          }
        ],
        "issuerKey": "mct purchaserco"
      },
      {
        "issuer": "Richardson Sales Solutions",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 71.37,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 56.07
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 15.3
          }
        ],
        "issuerKey": "richardson sales solutions"
      },
      {
        "issuer": "Nello Industries Investco LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 69.25,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 55.4
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 13.85
          }
        ],
        "issuerKey": "nello industries investco"
      },
      {
        "issuer": "Auria Space LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 68.33,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 55.7
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 12.63
          }
        ],
        "issuerKey": "auria space"
      },
      {
        "issuer": "Royal Cup Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 68.2,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 55.67
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 12.53
          }
        ],
        "issuerKey": "royal cup"
      },
      {
        "issuer": "Coregistics Buyer LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 64.47,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 50.81
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 13.66
          }
        ],
        "issuerKey": "coregistics buyer"
      },
      {
        "issuer": "Vitesse Systems",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 63.9,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 49.38
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 14.52
          }
        ],
        "issuerKey": "vitesse systems"
      },
      {
        "issuer": "UPS Intermediate LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 63.69,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 44.1
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 19.59
          }
        ],
        "issuerKey": "ups intermediate"
      },
      {
        "issuer": "Titan Meter Midco Corp",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 63.31,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 45.73
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 17.58
          }
        ],
        "issuerKey": "titan meter"
      },
      {
        "issuer": "UBM AcquireCo LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 62.93,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 50.34
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 12.59
          }
        ],
        "issuerKey": "ubm"
      },
      {
        "issuer": "Pinnacle TopCo LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 59.55,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 47.64
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 11.91
          }
        ],
        "issuerKey": "pinnacle"
      },
      {
        "issuer": "Iron-Main Investments LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 59.01,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 47.25
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 11.76
          }
        ],
        "issuerKey": "iron main investments"
      },
      {
        "issuer": "FCC Intermediate Holdco LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 57.87,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 46.3
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 11.57
          }
        ],
        "issuerKey": "fcc intermediate holdco"
      },
      {
        "issuer": "CenterPeak Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 56.94,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 51.25
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 5.69
          }
        ],
        "issuerKey": "centerpeak"
      },
      {
        "issuer": "Event Holdco LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 56.04,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 51.73
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 4.31
          }
        ],
        "issuerKey": "event holdco"
      },
      {
        "issuer": "Hornblower Sub LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 55.29,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 36.86
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 18.43
          }
        ],
        "issuerKey": "hornblower sub"
      },
      {
        "issuer": "Channel Partners Intermediateco LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 54.4,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 49.82
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 4.58
          }
        ],
        "issuerKey": "channel partners intermediateco"
      },
      {
        "issuer": "Direct Marketing Solutions Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 54.38,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 44.63
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 9.76
          }
        ],
        "issuerKey": "direct marketing solutions"
      },
      {
        "issuer": "GradeEight Corp",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 53.16,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 36.29
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 16.87
          }
        ],
        "issuerKey": "gradeeight"
      },
      {
        "issuer": "Computer Data Source LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 52.7,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 28.75
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 23.96
          }
        ],
        "issuerKey": "computer data source"
      },
      {
        "issuer": "Airo Purchaser Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 51.96,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 28.7
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 23.27
          }
        ],
        "issuerKey": "airo purchaser"
      },
      {
        "issuer": "MRI Software LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 47.65,
        "holderTickers": "ARCC, NMFC",
        "holders": [
          {
            "bdcName": "NEW MOUNTAIN FINANCE CORP",
            "ticker": "NMFC",
            "fairValueMm": 37.45
          },
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 10.2
          }
        ],
        "issuerKey": "mri software"
      },
      {
        "issuer": "MonitorUS Holding LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 47.35,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 36.78
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 10.57
          }
        ],
        "issuerKey": "monitorus"
      },
      {
        "issuer": "JTI Electrical & Mechanical LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 47.32,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 43.68
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 3.64
          }
        ],
        "issuerKey": "jti electrical mechanical"
      },
      {
        "issuer": "NuStep LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 47.19,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 37.75
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 9.44
          }
        ],
        "issuerKey": "nustep"
      },
      {
        "issuer": "Winter Services LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 45.8,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 25.44
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 20.35
          }
        ],
        "issuerKey": "winter services"
      },
      {
        "issuer": "VVS Holdco LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 45.22,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 36.2
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 9.03
          }
        ],
        "issuerKey": "vvs holdco"
      },
      {
        "issuer": "Kickhaefer Manufacturing Company LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 44.3,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 35.44
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 8.86
          }
        ],
        "issuerKey": "kickhaefer manufacturing"
      },
      {
        "issuer": "Orttech Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 43.52,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 34.82
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 8.7
          }
        ],
        "issuerKey": "orttech"
      },
      {
        "issuer": "Obra Capital Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 42.44,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 29.24
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 13.2
          }
        ],
        "issuerKey": "obra capital"
      },
      {
        "issuer": "Connect Telecommunications Solutions Holdings Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 40.79,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 36.75
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 4.04
          }
        ],
        "issuerKey": "connect telecommunications solutions"
      },
      {
        "issuer": "JorVet Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 38.05,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 34.25
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 3.8
          }
        ],
        "issuerKey": "jorvet"
      },
      {
        "issuer": "Garyline LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 37.7,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 29.06
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 8.64
          }
        ],
        "issuerKey": "garyline"
      },
      {
        "issuer": "Metalforming Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 35.34,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 32.92
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.42
          }
        ],
        "issuerKey": "metalforming"
      },
      {
        "issuer": "DMA Industries LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 34.95,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 27.96
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.99
          }
        ],
        "issuerKey": "dma industries"
      },
      {
        "issuer": "Viper Bidco Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 34.86,
        "holderTickers": "ARCC, NMFC",
        "holders": [
          {
            "bdcName": "NEW MOUNTAIN FINANCE CORP",
            "ticker": "NMFC",
            "fairValueMm": 18.36
          },
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 16.5
          }
        ],
        "issuerKey": "viper"
      },
      {
        "issuer": "TEC Services LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 34.06,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 31.77
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.29
          }
        ],
        "issuerKey": "tec services"
      },
      {
        "issuer": "Slick Innovations LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 33.57,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 26.84
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.73
          }
        ],
        "issuerKey": "slick innovations"
      },
      {
        "issuer": "Trantech Radiator Topco LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 33.32,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 26.66
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.66
          }
        ],
        "issuerKey": "trantech radiator"
      },
      {
        "issuer": "Elgin AcquireCo LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 33.22,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 31.19
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.03
          }
        ],
        "issuerKey": "elgin"
      },
      {
        "issuer": "Invincible Boat Company LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 33.13,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 16.57
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 16.57
          }
        ],
        "issuerKey": "invincible boat"
      },
      {
        "issuer": "CRC Evans USA Bidco Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 32.88,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 30.86
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.02
          }
        ],
        "issuerKey": "crc evans usa"
      },
      {
        "issuer": "Clad-Rex Steel LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 32.25,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 25.8
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.45
          }
        ],
        "issuerKey": "clad rex steel"
      },
      {
        "issuer": "Colonial Electric Company LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 32.01,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 25.61
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.41
          }
        ],
        "issuerKey": "colonial electric"
      },
      {
        "issuer": "Insight Borrower Corporation",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 31.85,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 17.1
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 14.75
          }
        ],
        "issuerKey": "insight"
      },
      {
        "issuer": "Shout Factory LLC",
        "industry": "Entertainment",
        "bdcCount": 2,
        "sharedFairValueMm": 31.43,
        "holderTickers": "ARCC, MFIC",
        "holders": [
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 18.2
          },
          {
            "bdcName": "MIDCAP FINANCIAL INVESTMENT CORP",
            "ticker": "MFIC",
            "fairValueMm": 13.23
          }
        ],
        "issuerKey": "shout factory"
      },
      {
        "issuer": "GFG Group LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 31.25,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 24.99
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.25
          }
        ],
        "issuerKey": "gfg group"
      },
      {
        "issuer": "Mills Fleet Farm Group LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 30.75,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 17.02
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 13.73
          }
        ],
        "issuerKey": "mills fleet farm group"
      },
      {
        "issuer": "Compass Systems & Sales LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 30.16,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 24.13
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.04
          }
        ],
        "issuerKey": "compass systems sales"
      },
      {
        "issuer": "Career Team Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 29.85,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 26.88
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.97
          }
        ],
        "issuerKey": "career team"
      },
      {
        "issuer": "Infinity X1 Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 29.17,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 23.31
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 5.87
          }
        ],
        "issuerKey": "infinity x1"
      },
      {
        "issuer": "Integral Energy Services",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 28.67,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 15.45
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 13.22
          }
        ],
        "issuerKey": "integral energy services"
      },
      {
        "issuer": "Adams Publishing Group LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 28.14,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 25.14
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 3.0
          }
        ],
        "issuerKey": "adams publishing group"
      },
      {
        "issuer": "Bettercloud Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 28.0,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 21.71
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.3
          }
        ],
        "issuerKey": "bettercloud"
      },
      {
        "issuer": "AVEX Aviation Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 27.64,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 24.27
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 3.37
          }
        ],
        "issuerKey": "avex aviation"
      },
      {
        "issuer": "PrimeFlight Aviation Services",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 27.58,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 16.16
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 11.42
          }
        ],
        "issuerKey": "primeflight aviation services"
      },
      {
        "issuer": "RA Outdoors LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 26.62,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 13.54
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 13.08
          }
        ],
        "issuerKey": "ra outdoors"
      },
      {
        "issuer": "Digital Products Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 26.47,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 21.17
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 5.29
          }
        ],
        "issuerKey": "digital products"
      },
      {
        "issuer": "Align Precision Group LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 26.28,
        "holderTickers": "ARCC, BXSL",
        "holders": [
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 14.6
          },
          {
            "bdcName": "BLACKSTONE SECURED LENDING FUND",
            "ticker": "BXSL",
            "fairValueMm": 11.68
          }
        ],
        "issuerKey": "align precision group"
      },
      {
        "issuer": "Behavior Development Group Holdings",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 25.95,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 16.22
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 9.73
          }
        ],
        "issuerKey": "behavior development group"
      },
      {
        "issuer": "Watterson Brands LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 25.42,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 22.23
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 3.19
          }
        ],
        "issuerKey": "watterson brands"
      },
      {
        "issuer": "AGS American Glass Services Acquisition LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 24.84,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 14.37
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 10.47
          }
        ],
        "issuerKey": "ags american glass services"
      },
      {
        "issuer": "American Nuts LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 24.4,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 18.99
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 5.41
          }
        ],
        "issuerKey": "american nuts"
      },
      {
        "issuer": "BDB Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 24.02,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 14.41
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 9.61
          }
        ],
        "issuerKey": "bdb"
      },
      {
        "issuer": "IG Parent Corporation",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 23.02,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 14.98
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 8.04
          }
        ],
        "issuerKey": "ig"
      },
      {
        "issuer": "Alcresta Therapeutics Inc",
        "industry": "Pharmaceuticals",
        "bdcCount": 2,
        "sharedFairValueMm": 22.6,
        "holderTickers": "ARCC, MFIC",
        "holders": [
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 13.2
          },
          {
            "bdcName": "MIDCAP FINANCIAL INVESTMENT CORP",
            "ticker": "MFIC",
            "fairValueMm": 9.4
          }
        ],
        "issuerKey": "alcresta therapeutics"
      },
      {
        "issuer": "Rug Doctor LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 22.28,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 11.72
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 10.55
          }
        ],
        "issuerKey": "rug doctor"
      },
      {
        "issuer": "SPAU Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 21.06,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 16.04
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 5.03
          }
        ],
        "issuerKey": "spau"
      },
      {
        "issuer": "Batjer TopCo LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 20.77,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 18.7
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.08
          }
        ],
        "issuerKey": "batjer"
      },
      {
        "issuer": "Mini Melts of America LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 20.0,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 12.1
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 7.9
          }
        ],
        "issuerKey": "mini melts of america"
      },
      {
        "issuer": "Inspire Aesthetics Management LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 19.02,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 10.89
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 8.13
          }
        ],
        "issuerKey": "inspire aesthetics"
      },
      {
        "issuer": "Brightwood Capital Fund Investments",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 18.41,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 11.06
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 7.34
          }
        ],
        "issuerKey": "brightwood capital fund investments"
      },
      {
        "issuer": "Firebird Acquisition Corp Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 17.78,
        "holderTickers": "ARCC, NMFC",
        "holders": [
          {
            "bdcName": "NEW MOUNTAIN FINANCE CORP",
            "ticker": "NMFC",
            "fairValueMm": 10.08
          },
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 7.7
          }
        ],
        "issuerKey": "firebird"
      },
      {
        "issuer": "Mai Capital Management Intermediate LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 17.64,
        "holderTickers": "ARCC, NMFC",
        "holders": [
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 15.6
          },
          {
            "bdcName": "NEW MOUNTAIN FINANCE CORP",
            "ticker": "NMFC",
            "fairValueMm": 2.04
          }
        ],
        "issuerKey": "mai capital intermediate"
      },
      {
        "issuer": "Core Transformers",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 17.28,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 10.62
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 6.66
          }
        ],
        "issuerKey": "core transformers"
      },
      {
        "issuer": "CQ Fluency LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 17.06,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 10.24
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.83
          }
        ],
        "issuerKey": "cq fluency"
      },
      {
        "issuer": "Wash & Wax Systems LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 16.75,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 14.74
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.01
          }
        ],
        "issuerKey": "wash wax systems"
      },
      {
        "issuer": "Urgent DSO LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 16.29,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 13.03
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 3.26
          }
        ],
        "issuerKey": "urgent dso"
      },
      {
        "issuer": "World Micro Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 15.58,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 13.69
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 1.88
          }
        ],
        "issuerKey": "world micro"
      },
      {
        "issuer": "Robbins Bros Jewelry Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 15.51,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 13.97
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 1.55
          }
        ],
        "issuerKey": "robbins bros jewelry"
      },
      {
        "issuer": "B-O-F Corporation",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 13.89,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 8.06
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 5.83
          }
        ],
        "issuerKey": "b-o-f corporation"
      },
      {
        "issuer": "Jackmont Hospitality Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 13.59,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 9.06
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 4.53
          }
        ],
        "issuerKey": "jackmont hospitality"
      },
      {
        "issuer": "MoneyThumb Acquisition LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 13.23,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 10.61
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.62
          }
        ],
        "issuerKey": "moneythumb"
      },
      {
        "issuer": "Convey Health Solutions Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 13.22,
        "holderTickers": "ARCC, NMFC",
        "holders": [
          {
            "bdcName": "NEW MOUNTAIN FINANCE CORP",
            "ticker": "NMFC",
            "fairValueMm": 11.52
          },
          {
            "bdcName": "ARES CAPITAL CORP",
            "ticker": "ARCC",
            "fairValueMm": 1.7
          }
        ],
        "issuerKey": "convey health solutions"
      },
      {
        "issuer": "American Health Staffing Group Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 12.6,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 7.0
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 5.6
          }
        ],
        "issuerKey": "american health staffing group"
      },
      {
        "issuer": "Analytical Systems Keco Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 12.52,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 10.01
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.5
          }
        ],
        "issuerKey": "analytical systems keco"
      },
      {
        "issuer": "AAC Holdings Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 12.09,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 8.99
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 3.1
          }
        ],
        "issuerKey": "aac"
      },
      {
        "issuer": "Brewer Crane Holdings LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 11.01,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 8.81
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.2
          }
        ],
        "issuerKey": "brewer crane"
      },
      {
        "issuer": "Roof Opco LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 10.85,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 6.03
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 4.82
          }
        ],
        "issuerKey": "roof opco"
      },
      {
        "issuer": "OnPoint Industrial Services LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 9.16,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 5.24
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 3.93
          }
        ],
        "issuerKey": "onpoint industrial services"
      },
      {
        "issuer": "The Affiliati Network LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 8.39,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 6.71
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 1.68
          }
        ],
        "issuerKey": "the affiliati network"
      },
      {
        "issuer": "GULF PACIFIC ACQUISITION LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 7.87,
        "holderTickers": "CSWC, MAIN",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 3.96
          },
          {
            "bdcName": "CAPITAL SOUTHWEST CORP",
            "ticker": "CSWC",
            "fairValueMm": 3.91
          }
        ],
        "issuerKey": "gulf pacific"
      },
      {
        "issuer": "Volusion LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 7.16,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 5.01
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.15
          }
        ],
        "issuerKey": "volusion"
      },
      {
        "issuer": "Joerns Healthcare LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 6.5,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 3.55
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.95
          }
        ],
        "issuerKey": "joerns healthcare"
      },
      {
        "issuer": "Datacom LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 5.38,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 4.84
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 0.54
          }
        ],
        "issuerKey": "datacom"
      },
      {
        "issuer": "Tedder Industries LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 4.74,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 3.79
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 0.95
          }
        ],
        "issuerKey": "tedder industries"
      },
      {
        "issuer": "Interface Security Systems L L C",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 4.16,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 2.08
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 2.08
          }
        ],
        "issuerKey": "interface security systems"
      },
      {
        "issuer": "Boccella Precast Products LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 3.84,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 3.08
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 0.76
          }
        ],
        "issuerKey": "boccella precast products"
      },
      {
        "issuer": "HDC HW Intermediate Holdings",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 3.55,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 2.27
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 1.28
          }
        ],
        "issuerKey": "hdc hw intermediate"
      },
      {
        "issuer": "Isagenix International LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 0.89,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 0.46
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 0.43
          }
        ],
        "issuerKey": "isagenix international"
      },
      {
        "issuer": "Bluestem Brands Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 0.87,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 0.45
          },
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 0.42
          }
        ],
        "issuerKey": "bluestem brands"
      },
      {
        "issuer": "Berry Aviation Inc",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 0.0,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 0.0
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 0.0
          }
        ],
        "issuerKey": "berry aviation"
      },
      {
        "issuer": "Buca C LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 0.0,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 0.0
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 0.0
          }
        ],
        "issuerKey": "buca"
      },
      {
        "issuer": "DTE Enterprises LLC",
        "industry": "Unlabeled in current extract",
        "bdcCount": 2,
        "sharedFairValueMm": 0.0,
        "holderTickers": "MAIN, MSIF",
        "holders": [
          {
            "bdcName": "MAIN STREET CAPITAL CORP",
            "ticker": "MAIN",
            "fairValueMm": 0.0
          },
          {
            "bdcName": "MSC INCOME FUND, INC.",
            "ticker": "MSIF",
            "fairValueMm": 0.0
          }
        ],
        "issuerKey": "dte enterprises"
      }
    ],
    "coverageNote": "Borrower crowding is built from the current borrower-level public BDC extract using alias-normalized issuer keys, so common financing-entity suffixes no longer need an exact string match. It is already useful for overlap triage, but it is still limited to issuers visible in the normalized latest-batch position table."
  },
  "riskArchitecture": [
    {
      "name": "Portfolio Concentration",
      "stage": {
        "label": "Live now",
        "tone": "live"
      },
      "summary": "Crowding and concentration are already measurable in the current static build.",
      "metrics": [
        "Sector exposure",
        "Top sector share",
        "Top 10 visible borrower share",
        "Cross-BDC crowding score"
      ]
    },
    {
      "name": "Loan Economics",
      "stage": {
        "label": "Partial",
        "tone": "partial"
      },
      "summary": "We need cleaner instrument-level normalization to make lien, spread, and rate mix usable.",
      "metrics": [
        "First-lien / second-lien mix",
        "Cash-pay vs PIK",
        "Floating vs fixed",
        "All-in spread / yield"
      ]
    },
    {
      "name": "Earnings Quality",
      "stage": {
        "label": "Partial",
        "tone": "partial"
      },
      "summary": "Latest-batch PIK share is now available for 21 public BDCs and some form of non-accrual disclosure is available for 10.",
      "metrics": [
        "Median public PIK share: 7.18%",
        "Positive non-accrual flags: 9",
        "PIK income share",
        "Non-accrual fair value / cost / count"
      ]
    },
    {
      "name": "Borrower Credit Quality",
      "stage": {
        "label": "Next build",
        "tone": "next"
      },
      "summary": "Borrower leverage and coverage are critical to separate stable portfolios from fragile ones.",
      "metrics": [
        "Net leverage",
        "Interest coverage",
        "Tail cohort share",
        "EBITDA / earnings trend"
      ]
    },
    {
      "name": "Maturity And Refinance Risk",
      "stage": {
        "label": "Partial",
        "tone": "partial"
      },
      "summary": "Latest-batch structured maturity dates are usable for 13 public BDCs, with 10 names above the 50% coverage threshold. Historical roll-forward history is now linked for 13 public BDCs.",
      "metrics": [
        "Median qualified 12m wall: 7.45%",
        "Median qualified 24m wall: 19.99%",
        "Median extension-like share: 13.64%",
        "Median still near-term share: 46.09%"
      ]
    },
    {
      "name": "Documentation Quality",
      "stage": {
        "label": "Partial",
        "tone": "partial"
      },
      "summary": "Market-level documentation signals are now live, including 9 curated research markers and a 3-name current watchlist overlay.",
      "metrics": [
        "1,000+ private-credit agreements reviewed",
        "22 BSL-to-private crossovers reviewed",
        "Maintenance-covenant prevalence still matters most below the upper middle market",
        "Single-name output remains a watchlist overlay, not a covenant audit"
      ]
    },
    {
      "name": "Distress And LMT Risk",
      "stage": {
        "label": "Partial",
        "tone": "partial"
      },
      "summary": "Market-level SD and LMT indicators are now live, and current borrower intersections with known cases are visible in the single-name workbench.",
      "metrics": [
        "Median SD duration: 10 days",
        "Repeat SD share: 27%",
        "Direct-lending implied recoveries: 56 pts vs. 57 pts in BSL",
        "Current public watchlist matches: 3"
      ]
    },
    {
      "name": "Valuation And Mispricing",
      "stage": {
        "label": "Next build",
        "tone": "next"
      },
      "summary": "The final screen should combine portfolio quality, earnings quality, and market discount.",
      "metrics": [
        "Price / NAV",
        "Dividend cover ex-PIK",
        "Loan mark trend",
        "Strategy-adjusted peer discount"
      ]
    }
  ],
  "earningsQualityOverview": {
    "summaryCards": [
      {
        "label": "Public PIK Coverage",
        "value": "23 / 32",
        "detail": "Public BDCs with a latest-batch PIK field"
      },
      {
        "label": "Public Non-Accrual Coverage",
        "value": "10 / 32",
        "detail": "Public BDCs with a latest-batch non-accrual field"
      },
      {
        "label": "Median Reported PIK Share",
        "value": "7.18%",
        "detail": "Across 21 public BDCs with a reported or derived share"
      },
      {
        "label": "Positive Non-Accrual Flags",
        "value": "9",
        "detail": "Public BDCs with a positive non-accrual metric in the latest batch"
      }
    ],
    "pikLeaders": [
      {
        "ticker": "FSK",
        "bdcName": "FS KKR CAPITAL CORP",
        "value": "14.80%",
        "detail": "of gross investment income"
      },
      {
        "ticker": "BCSF",
        "bdcName": "BAIN CAPITAL SPECIALTY FINANCE, INC.",
        "value": "12.40%",
        "detail": "derived from reported PIK and income proxy"
      },
      {
        "ticker": "OTF",
        "bdcName": "BLUE OWL TECHNOLOGY FINANCE CORP.",
        "value": "11.85%",
        "detail": "derived from reported PIK and income proxy"
      },
      {
        "ticker": "BBDC",
        "bdcName": "BARINGS BDC, INC.",
        "value": "10.90%",
        "detail": "of gross investment income"
      },
      {
        "ticker": "HTGC",
        "bdcName": "HERCULES CAPITAL, INC.",
        "value": "10.50%",
        "detail": "derived from reported PIK and income proxy"
      },
      {
        "ticker": "OBDC",
        "bdcName": "BLUE OWL CAPITAL CORP",
        "value": "9.90%",
        "detail": "of investment income"
      }
    ],
    "nonAccrualLeaders": [
      {
        "ticker": "ARCC",
        "bdcName": "ARES CAPITAL CORP",
        "value": "1.20%",
        "detail": "of fair value"
      },
      {
        "ticker": "PSEC",
        "bdcName": "PROSPECT CAPITAL CORP",
        "value": "0.70%",
        "detail": "of total assets"
      },
      {
        "ticker": "PSBD",
        "bdcName": "PALMER SQUARE CAPITAL BDC INC.",
        "value": "0.09%",
        "detail": "of fair value"
      },
      {
        "ticker": "CGBD",
        "bdcName": "CARLYLE SECURED LENDING, INC.",
        "value": "$30.5m",
        "detail": "reported non-accrual fair value"
      },
      {
        "ticker": "MSDL",
        "bdcName": "MORGAN STANLEY DIRECT LENDING FUND",
        "value": "$60.4m",
        "detail": "reported non-accrual cost"
      },
      {
        "ticker": "TRIN",
        "bdcName": "TRINITY CAPITAL INC.",
        "value": "$20.7m",
        "detail": "reported non-accrual cost"
      }
    ],
    "coverageNote": "Latest-batch earnings quality is built from SEC num.tsv facts. Direct percentage tags are used when disclosed; otherwise PIK share is derived from reported PIK income and the largest unsegmented current-period income fact.",
    "pikShareCount": 21,
    "pikShareMedian": 7.18,
    "nonAccrualCoverageCount": 10,
    "positiveNonAccrualCount": 9,
    "maxPikLeader": {
      "ticker": "FSK",
      "bdcName": "FS KKR CAPITAL CORP",
      "value": "14.80%",
      "detail": "of gross investment income"
    },
    "maxNonAccrualLeader": {
      "ticker": "ARCC",
      "bdcName": "ARES CAPITAL CORP",
      "value": "1.20%",
      "detail": "of fair value"
    }
  },
  "dividendCoverageOverview": {
    "summaryCards": [
      {
        "label": "Ex-PIK Coverage Rows",
        "value": "19 / 32",
        "detail": "Public BDCs with a current ex-PIK coverage proxy"
      },
      {
        "label": "Median Ex-PIK Cover",
        "value": "0.93x",
        "detail": "Across public BDCs with NII, distribution, and PIK inputs"
      },
      {
        "label": "Covered",
        "value": "2",
        "detail": "Names screening above 1.05x on the current proxy"
      },
      {
        "label": "Under-Covered",
        "value": "12",
        "detail": "Names screening below 0.95x on the current proxy"
      }
    ],
    "strongRows": [
      {
        "bdcName": "PROSPECT CAPITAL CORP",
        "ticker": "PSEC",
        "value": "1.21x",
        "detail": "NII/share $0.36 | distribution/share $0.27 | PIK 9.16%"
      },
      {
        "bdcName": "SIXTH STREET SPECIALTY LENDING, INC.",
        "ticker": "TSLX",
        "value": "1.05x",
        "detail": "NII/share $2.29 | distribution/share $2.05 | PIK 5.70%"
      },
      {
        "bdcName": "ARES CAPITAL CORP",
        "ticker": "ARCC",
        "value": "1.01x",
        "detail": "NII/share $2.09 | distribution/share $1.92 | PIK 7.18%"
      },
      {
        "bdcName": "GLADSTONE CAPITAL CORP",
        "ticker": "GLAD",
        "value": "1.00x",
        "detail": "NII/share $0.50 | distribution/share $0.45 | PIK 9.39%"
      },
      {
        "bdcName": "NEW MOUNTAIN FINANCE CORP",
        "ticker": "NMFC",
        "value": "1.00x",
        "detail": "NII/share $1.28 | distribution/share $1.17 | PIK 9.23%"
      },
      {
        "bdcName": "PALMER SQUARE CAPITAL BDC INC.",
        "ticker": "PSBD",
        "value": "0.99x",
        "detail": "NII/share $1.66 | distribution/share $1.66 | PIK 1.32%"
      }
    ],
    "weakRows": [
      {
        "bdcName": "PENNANTPARK FLOATING RATE CAPITAL LTD.",
        "ticker": "PFLT",
        "value": "0.18x",
        "detail": "NII/share $0.06 | distribution/share $0.31 | PIK 2.32%"
      },
      {
        "bdcName": "BAIN CAPITAL SPECIALTY FINANCE, INC.",
        "ticker": "BCSF",
        "value": "0.32x",
        "detail": "NII/share $1.93 | distribution/share $5.35 | PIK 12.40%"
      },
      {
        "bdcName": "FS KKR CAPITAL CORP",
        "ticker": "FSK",
        "value": "0.73x",
        "detail": "NII/share $2.41 | distribution/share $2.80 | PIK 14.80%"
      },
      {
        "bdcName": "BLUE OWL TECHNOLOGY FINANCE CORP.",
        "ticker": "OTF",
        "value": "0.75x",
        "detail": "NII/share $1.27 | distribution/share $1.49 | PIK 11.85%"
      },
      {
        "bdcName": "CARLYLE SECURED LENDING, INC.",
        "ticker": "CGBD",
        "value": "0.84x",
        "detail": "NII/share $1.52 | distribution/share $1.65 | PIK 9.04%"
      },
      {
        "bdcName": "BARINGS BDC, INC.",
        "ticker": "BBDC",
        "value": "0.87x",
        "detail": "NII/share $1.16 | distribution/share $1.19 | PIK 10.90%"
      }
    ],
    "coverageNote": "Dividend coverage is now a first-pass live proxy. Direct NII / share tags are used when available; otherwise NII per share is derived from NetInvestmentIncome and weighted-average or common shares. Ex-PIK coverage then applies the latest PIK share to that reported NII / share, so this is directional rather than audited cash coverage."
  },
  "maturityOverview": {
    "summaryCards": [
      {
        "label": "Public Maturity Coverage",
        "value": "13 / 31",
        "detail": "Public BDCs with any structured maturity-tagged instrument fair value"
      },
      {
        "label": "Coverage-Qualified Names",
        "value": "10 / 31",
        "detail": "Public BDCs with at least 50% maturity coverage by extracted instrument fair value"
      },
      {
        "label": "Median Qualified 12m Wall",
        "value": "7.45%",
        "detail": "As a share of maturity-tagged fair value"
      },
      {
        "label": "Median Qualified 24m Wall",
        "value": "19.99%",
        "detail": "As a share of maturity-tagged fair value"
      }
    ],
    "high12mWall": [
      {
        "ticker": "PNNT",
        "bdcName": "PENNANTPARK INVESTMENT CORP",
        "value": "20.19%",
        "detail": "coverage 77.28%"
      },
      {
        "ticker": "SLRC",
        "bdcName": "SLR INVESTMENT CORP.",
        "value": "12.94%",
        "detail": "coverage 63.25%"
      },
      {
        "ticker": "GSBD",
        "bdcName": "GOLDMAN SACHS BDC, INC.",
        "value": "12.23%",
        "detail": "coverage 98.58%"
      },
      {
        "ticker": "TCPC",
        "bdcName": "BLACKROCK TCP CAPITAL CORP.",
        "value": "9.07%",
        "detail": "coverage 89.99%"
      },
      {
        "ticker": "PFLT",
        "bdcName": "PENNANTPARK FLOATING RATE CAPITAL LTD.",
        "value": "7.61%",
        "detail": "coverage 85.16%"
      },
      {
        "ticker": "TRIN",
        "bdcName": "TRINITY CAPITAL INC.",
        "value": "7.29%",
        "detail": "coverage 52.91%"
      }
    ],
    "high24mWall": [
      {
        "ticker": "PNNT",
        "bdcName": "PENNANTPARK INVESTMENT CORP",
        "value": "42.82%",
        "detail": "coverage 77.28%"
      },
      {
        "ticker": "SLRC",
        "bdcName": "SLR INVESTMENT CORP.",
        "value": "41.29%",
        "detail": "coverage 63.25%"
      },
      {
        "ticker": "GSBD",
        "bdcName": "GOLDMAN SACHS BDC, INC.",
        "value": "34.67%",
        "detail": "coverage 98.58%"
      },
      {
        "ticker": "TCPC",
        "bdcName": "BLACKROCK TCP CAPITAL CORP.",
        "value": "25.35%",
        "detail": "coverage 89.99%"
      },
      {
        "ticker": "PFLT",
        "bdcName": "PENNANTPARK FLOATING RATE CAPITAL LTD.",
        "value": "20.44%",
        "detail": "coverage 85.16%"
      },
      {
        "ticker": "CCAP",
        "bdcName": "CRESCENT CAPITAL BDC, INC.",
        "value": "19.55%",
        "detail": "coverage 92.72%"
      }
    ],
    "coverageNote": "Latest-batch maturity and refinance pressure is derived from current-period SOI rows with positive economics and a structured Investment Maturity Date. Leaderboards are limited to names with at least 50% maturity coverage by extracted instrument fair value.",
    "coveredCount": 13,
    "qualifiedCount": 10,
    "medianCoveragePct": 87.58,
    "median12mWallPct": 7.45,
    "median24mWallPct": 19.99
  },
  "rollforwardOverview": {
    "summaryCards": [
      {
        "label": "Names With Linked History",
        "value": "13",
        "detail": "Public BDCs with at least one linked near-term roll-forward event from 2025q1 to 2026_02"
      },
      {
        "label": "Linked Near-Term Events",
        "value": "920",
        "detail": "Across $8.0bn of historically near-term fair value"
      },
      {
        "label": "Median Extension-Like Share",
        "value": "13.64%",
        "detail": "Extension plus extension-and-repricing as a share of historically near-term fair value"
      },
      {
        "label": "Median Still Near-Term Share",
        "value": "46.09%",
        "detail": "Historically near-term fair value that still remained near-term one quarter later"
      }
    ],
    "extensionLeaders": [
      {
        "ticker": "PSBD",
        "bdcName": "PALMER SQUARE CAPITAL BDC INC.",
        "value": "34.54%",
        "detail": "13 events linked / avg extension 3.45y"
      },
      {
        "ticker": "BCSF",
        "bdcName": "BAIN CAPITAL SPECIALTY FINANCE, INC.",
        "value": "30.60%",
        "detail": "36 events linked / avg extension 2.02y"
      },
      {
        "ticker": "CCAP",
        "bdcName": "CRESCENT CAPITAL BDC, INC.",
        "value": "27.13%",
        "detail": "53 events linked / avg extension 1.92y"
      },
      {
        "ticker": "TCPC",
        "bdcName": "BLACKROCK TCP CAPITAL CORP.",
        "value": "26.35%",
        "detail": "68 events linked / avg extension 2.12y"
      },
      {
        "ticker": "FDUS",
        "bdcName": "FIDUS INVESTMENT CORP",
        "value": "18.70%",
        "detail": "32 events linked / avg extension 1.36y"
      },
      {
        "ticker": "MFIC",
        "bdcName": "MIDCAP FINANCIAL INVESTMENT CORP",
        "value": "14.97%",
        "detail": "91 events linked / avg extension 1.83y"
      }
    ],
    "remainsLeaders": [
      {
        "ticker": "MSDL",
        "bdcName": "MORGAN STANLEY DIRECT LENDING FUND",
        "value": "100.00%",
        "detail": "2 events linked"
      },
      {
        "ticker": "FDUS",
        "bdcName": "FIDUS INVESTMENT CORP",
        "value": "63.55%",
        "detail": "32 events linked"
      },
      {
        "ticker": "TCPC",
        "bdcName": "BLACKROCK TCP CAPITAL CORP.",
        "value": "60.93%",
        "detail": "68 events linked"
      },
      {
        "ticker": "PNNT",
        "bdcName": "PENNANTPARK INVESTMENT CORP",
        "value": "54.49%",
        "detail": "155 events linked"
      },
      {
        "ticker": "BCSF",
        "bdcName": "BAIN CAPITAL SPECIALTY FINANCE, INC.",
        "value": "53.95%",
        "detail": "36 events linked"
      },
      {
        "ticker": "GSBD",
        "bdcName": "GOLDMAN SACHS BDC, INC.",
        "value": "49.62%",
        "detail": "43 events linked"
      }
    ],
    "coverageNote": "Roll-forward history links adjacent SEC BDC SOI batches from 2025q1 through 2026_02. Exact normalized base-key matches are treated as high-confidence; fuzzy matches are demoted to rolled-to-new-instrument rather than assumed to be a clean extension.",
    "coveredCount": 13,
    "eventCount": 920,
    "medianExtensionLikeSharePct": 13.64,
    "medianRemainsSharePct": 46.09,
    "medianAvgExtensionYears": 1.86
  },
  "documentationLmtOverview": {
    "summaryCards": [
      {
        "label": "Agreement Review Base",
        "value": "1,000+",
        "detail": "S&P reviewed more than 1,000 private-credit agreements and found most include at least one financial maintenance covenant."
      },
      {
        "label": "Median SD Duration",
        "value": "10 days",
        "detail": "Companies downgraded to SD since the start of 2022 stayed there for a median of 10 days before rerating."
      },
      {
        "label": "Repeat SD Share",
        "value": "27%",
        "detail": "About 27% of rerated issuers later experienced a second default or selective default."
      },
      {
        "label": "Public Watchlist Matches",
        "value": "3 / 32",
        "detail": "$58.9m of current visible fair value across matched names"
      }
    ],
    "signalRows": [
      {
        "label": "Reviewed private-credit agreements",
        "value": "1,000+",
        "detail": "S&P reviewed more than 1,000 private-credit agreements and found most include at least one financial maintenance covenant.",
        "source": "S&P Documentation, Flexible Structuring Continue To Reign In Private Credit (2024-09-17)"
      },
      {
        "label": "BSL-to-private crossover sample",
        "value": "22",
        "detail": "S&P reviewed 22 companies that refinanced from the broadly syndicated loan market into private credit and concluded private-credit agreements tend to tighten in these crossovers.",
        "source": "S&P Documentation, Flexible Structuring Continue To Reign In Private Credit (2024-09-17)"
      },
      {
        "label": "Median selective-default duration",
        "value": "10 days",
        "detail": "Companies downgraded to SD since the start of 2022 stayed there for a median of 10 days before rerating.",
        "source": "S&P Distressed Exchanges Underpin Rise In North American Selective Defaults (2024-10-28)"
      },
      {
        "label": "Rerated to CCC category",
        "value": "85%",
        "detail": "About 85% of issuers downgraded to SD were rerated to the CCC category.",
        "source": "S&P Distressed Exchanges Underpin Rise In North American Selective Defaults (2024-10-28)"
      },
      {
        "label": "Repeat default or SD share",
        "value": "27%",
        "detail": "About 27% of rerated issuers later experienced a second default or selective default.",
        "source": "S&P Distressed Exchanges Underpin Rise In North American Selective Defaults (2024-10-28)"
      },
      {
        "label": "Sectors driving selective defaults",
        "value": "37%+",
        "detail": "Healthcare plus media, entertainment, and leisure drove over 37% of selective defaults since the start of 2022.",
        "source": "S&P Distressed Exchanges Underpin Rise In North American Selective Defaults (2024-10-28)"
      },
      {
        "label": "Top restructuring drivers",
        "value": "Maturity extension + cash-to-PIK",
        "detail": "S&P identified maturity extensions and transitions from cash-pay to PIK as the most recurring drivers of SD downgrades since 2022.",
        "source": "S&P Distressed Exchanges Underpin Rise In North American Selective Defaults (2024-10-28)"
      },
      {
        "label": "Implied direct-lending recoveries",
        "value": "56 pts",
        "detail": "Morgan Stanley cited KBRA data showing direct-lending implied recoveries around 56 points versus 57 points for BSL loans.",
        "source": "Morgan Stanley Private Credit Tracker 3Q 2024 (2024-10-29)"
      },
      {
        "label": "S&P credit-estimate default rate",
        "value": "4.3%",
        "detail": "Morgan Stanley cited S&P middle-market credit-estimate defaults easing from about 4.9% in 3Q23 to 4.3% in 3Q24.",
        "source": "Morgan Stanley Private Credit Tracker 3Q 2024 (2024-10-29)"
      }
    ],
    "exposureLeaders": [
      {
        "ticker": "NMFC",
        "bdcName": "NEW MOUNTAIN FINANCE CORP",
        "value": "0.76%",
        "detail": "2 cases / top match TMK Hawk Parent, Corp. / worst hit -55 pts"
      },
      {
        "ticker": "ARCC",
        "bdcName": "ARES CAPITAL CORP",
        "value": "0.17%",
        "detail": "1 cases / top match Pluralsight, Inc. / worst hit Watchlist only"
      },
      {
        "ticker": "MFIC",
        "bdcName": "MIDCAP FINANCIAL INVESTMENT CORP",
        "value": "0.01%",
        "detail": "1 cases / top match Mitel Networks / worst hit -45 pts"
      }
    ],
    "coverageNote": "Documentation and LMT uses a market-level research overlay plus a current BDC watchlist intersection. The market signals come from selected S&P, Morgan Stanley, and related private-credit research. Single-name outputs show current borrower intersections with known LMT / selective-default cases, not a covenant-by-covenant audit.",
    "matchedBdcCount": 3,
    "matchedTotalFairValue": 58867000.0,
    "signalCount": 9
  },
  "screeningOverview": {
    "summaryCards": [
      {
        "label": "Live Valuation Rows",
        "value": "32",
        "detail": "Public BDCs with price-to-NAV attached"
      },
      {
        "label": "Median P / NAV",
        "value": "0.73x",
        "detail": "Across current public BDC valuation rows"
      },
      {
        "label": "Priority Shortlist",
        "value": "9",
        "detail": "Medium or high confidence names worth real underwriting time now"
      },
      {
        "label": "Potential Edge Count",
        "value": "1",
        "detail": "Current static names that look cheap without obvious dominant stress"
      },
      {
        "label": "Speculative Watchlist",
        "value": "1",
        "detail": "High-scoring but low-confidence names kept separate from the priority list"
      },
      {
        "label": "Needs Proof Or Worse",
        "value": "25",
        "detail": "Discounted names where the visible stress read is mixed or bad"
      }
    ],
    "shortlistRows": [
      {
        "ticker": "GLAD",
        "bdcName": "GLADSTONE CAPITAL CORP",
        "strategy": "lower middle market",
        "priceToNav": 0.81,
        "discountPct": 18.74,
        "dividendYieldPct": 2.62,
        "relativeStrategyDiscountPct": 6.67,
        "bucket": "Potentially Mispriced",
        "headline": "Cheap versus NAV and peers, without obvious visible stress dominating the read",
        "shortlistScore": 9,
        "dataConfidence": "Medium",
        "evidence": [
          "The stock trades at a 18.74% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 6.7 pts on P/NAV."
        ]
      },
      {
        "ticker": "CCAP",
        "bdcName": "CRESCENT CAPITAL BDC, INC.",
        "strategy": "diversified direct lending",
        "priceToNav": 0.65,
        "discountPct": 35.03,
        "dividendYieldPct": 14.75,
        "relativeStrategyDiscountPct": 6.31,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 9,
        "dataConfidence": "High",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Yield is elevated at 14.75%, so payout quality still needs dividend-coverage validation."
        ]
      },
      {
        "ticker": "OCSL",
        "bdcName": "OAKTREE SPECIALTY LENDING CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.69,
        "discountPct": 31.23,
        "dividendYieldPct": null,
        "relativeStrategyDiscountPct": 2.51,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 9,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "NCDL",
        "bdcName": "NUVEEN CHURCHILL DIRECT LENDING CORP.",
        "strategy": "upper middle market",
        "priceToNav": 0.73,
        "discountPct": 27.2,
        "dividendYieldPct": 14.73,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 8,
        "dataConfidence": "Medium",
        "evidence": [
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ]
      },
      {
        "ticker": "PFLT",
        "bdcName": "PENNANTPARK FLOATING RATE CAPITAL LTD.",
        "strategy": "senior secured direct lending",
        "priceToNav": 0.74,
        "discountPct": 25.64,
        "dividendYieldPct": 3.97,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 8,
        "dataConfidence": "High",
        "evidence": [
          "The next step is still filing-level verification on borrower quality and terms."
        ]
      },
      {
        "ticker": "GSBD",
        "bdcName": "GOLDMAN SACHS BDC, INC.",
        "strategy": "diversified direct lending",
        "priceToNav": 0.72,
        "discountPct": 28.48,
        "dividendYieldPct": null,
        "relativeStrategyDiscountPct": -0.24,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 8,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "NMFC",
        "bdcName": "NEW MOUNTAIN FINANCE CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.66,
        "discountPct": 33.85,
        "dividendYieldPct": 15.35,
        "relativeStrategyDiscountPct": 5.13,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 7,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "OTF",
        "bdcName": "BLUE OWL TECHNOLOGY FINANCE CORP.",
        "strategy": "technology lending",
        "priceToNav": 0.72,
        "discountPct": 27.64,
        "dividendYieldPct": 11.88,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 7,
        "dataConfidence": "Medium",
        "evidence": [
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ]
      },
      {
        "ticker": "OBDC",
        "bdcName": "BLUE OWL CAPITAL CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.74,
        "discountPct": 26.47,
        "dividendYieldPct": 14.33,
        "relativeStrategyDiscountPct": -2.25,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 7,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Structured maturity coverage is still too thin to make a hard refinance call."
        ]
      }
    ],
    "watchlistRows": [
      {
        "ticker": "MSIF",
        "bdcName": "MSC INCOME FUND, INC.",
        "strategy": "lower middle market",
        "priceToNav": 0.77,
        "discountPct": 22.97,
        "dividendYieldPct": 11.79,
        "relativeStrategyDiscountPct": 10.9,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 8,
        "dataConfidence": "Low",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      }
    ],
    "potentialRows": [
      {
        "ticker": "GLAD",
        "bdcName": "GLADSTONE CAPITAL CORP",
        "strategy": "lower middle market",
        "priceToNav": 0.81,
        "discountPct": 18.74,
        "dividendYieldPct": 2.62,
        "relativeStrategyDiscountPct": 6.67,
        "bucket": "Potentially Mispriced",
        "headline": "Cheap versus NAV and peers, without obvious visible stress dominating the read",
        "shortlistScore": 9,
        "dataConfidence": "Medium",
        "evidence": [
          "The stock trades at a 18.74% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 6.7 pts on P/NAV."
        ]
      }
    ],
    "stressRows": [
      {
        "ticker": "PSEC",
        "bdcName": "PROSPECT CAPITAL CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.4,
        "discountPct": 59.58,
        "dividendYieldPct": 10.76,
        "relativeStrategyDiscountPct": 30.86,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 6,
        "dataConfidence": "Medium",
        "evidence": [
          "The discount is extreme enough that the market is likely pricing more than a simple sentiment gap.",
          "The latest extract includes a positive non-accrual flag."
        ]
      },
      {
        "ticker": "FSK",
        "bdcName": "FS KKR CAPITAL CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.48,
        "discountPct": 52.37,
        "dividendYieldPct": 28.14,
        "relativeStrategyDiscountPct": 23.65,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 5,
        "dataConfidence": "Medium",
        "evidence": [
          "The discount is extreme enough that the market is likely pricing more than a simple sentiment gap.",
          "Reported PIK share is elevated at 14.80%."
        ]
      },
      {
        "ticker": "TCPC",
        "bdcName": "BLACKROCK TCP CAPITAL CORP.",
        "strategy": "diversified direct lending",
        "priceToNav": 0.5,
        "discountPct": 49.93,
        "dividendYieldPct": 31.64,
        "relativeStrategyDiscountPct": 21.21,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 5,
        "dataConfidence": "Medium",
        "evidence": [
          "The discount is extreme enough that the market is likely pricing more than a simple sentiment gap.",
          "The 24m wall reaches 25.35%, so refinancing still matters soon."
        ]
      },
      {
        "ticker": "PFX",
        "bdcName": "PHENIXFIN CORP",
        "strategy": "specialty credit",
        "priceToNav": 0.52,
        "discountPct": 47.92,
        "dividendYieldPct": null,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 6,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "PNNT",
        "bdcName": "PENNANTPARK INVESTMENT CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.63,
        "discountPct": 37.43,
        "dividendYieldPct": 5.48,
        "relativeStrategyDiscountPct": 8.71,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 4,
        "dataConfidence": "High",
        "evidence": [
          "The latest extract includes a positive non-accrual flag.",
          "The 12m maturity wall is meaningful at 20.19% of covered fair value."
        ]
      },
      {
        "ticker": "CCAP",
        "bdcName": "CRESCENT CAPITAL BDC, INC.",
        "strategy": "diversified direct lending",
        "priceToNav": 0.65,
        "discountPct": 35.03,
        "dividendYieldPct": 14.75,
        "relativeStrategyDiscountPct": 6.31,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 9,
        "dataConfidence": "High",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Yield is elevated at 14.75%, so payout quality still needs dividend-coverage validation."
        ]
      },
      {
        "ticker": "PSBD",
        "bdcName": "PALMER SQUARE CAPITAL BDC INC.",
        "strategy": "asset based specialty credit",
        "priceToNav": 0.65,
        "discountPct": 34.88,
        "dividendYieldPct": 17.17,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 6,
        "dataConfidence": "High",
        "evidence": [
          "The latest extract includes a positive non-accrual flag.",
          "Historical near-term pressure was mostly extended rather than cleared (34.54% extension-like vs 2.09% repaid / exited)."
        ]
      },
      {
        "ticker": "NMFC",
        "bdcName": "NEW MOUNTAIN FINANCE CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.66,
        "discountPct": 33.85,
        "dividendYieldPct": 15.35,
        "relativeStrategyDiscountPct": 5.13,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 7,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "OCSL",
        "bdcName": "OAKTREE SPECIALTY LENDING CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.69,
        "discountPct": 31.23,
        "dividendYieldPct": null,
        "relativeStrategyDiscountPct": 2.51,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 9,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "CGBD",
        "bdcName": "CARLYLE SECURED LENDING, INC.",
        "strategy": "diversified direct lending",
        "priceToNav": 0.69,
        "discountPct": 30.57,
        "dividendYieldPct": 14.61,
        "relativeStrategyDiscountPct": 1.85,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 4,
        "dataConfidence": "Medium",
        "evidence": [
          "The latest extract includes a positive non-accrual flag.",
          "Ex-PIK dividend coverage proxy is weak at 0.84x."
        ]
      }
    ],
    "rankedRows": [
      {
        "ticker": "PSEC",
        "bdcName": "PROSPECT CAPITAL CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.4,
        "discountPct": 59.58,
        "dividendYieldPct": 10.76,
        "relativeStrategyDiscountPct": 30.86,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 6,
        "dataConfidence": "Medium",
        "evidence": [
          "The discount is extreme enough that the market is likely pricing more than a simple sentiment gap.",
          "The latest extract includes a positive non-accrual flag."
        ]
      },
      {
        "ticker": "FSK",
        "bdcName": "FS KKR CAPITAL CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.48,
        "discountPct": 52.37,
        "dividendYieldPct": 28.14,
        "relativeStrategyDiscountPct": 23.65,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 5,
        "dataConfidence": "Medium",
        "evidence": [
          "The discount is extreme enough that the market is likely pricing more than a simple sentiment gap.",
          "Reported PIK share is elevated at 14.80%."
        ]
      },
      {
        "ticker": "TCPC",
        "bdcName": "BLACKROCK TCP CAPITAL CORP.",
        "strategy": "diversified direct lending",
        "priceToNav": 0.5,
        "discountPct": 49.93,
        "dividendYieldPct": 31.64,
        "relativeStrategyDiscountPct": 21.21,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 5,
        "dataConfidence": "Medium",
        "evidence": [
          "The discount is extreme enough that the market is likely pricing more than a simple sentiment gap.",
          "The 24m wall reaches 25.35%, so refinancing still matters soon."
        ]
      },
      {
        "ticker": "MSIF",
        "bdcName": "MSC INCOME FUND, INC.",
        "strategy": "lower middle market",
        "priceToNav": 0.77,
        "discountPct": 22.97,
        "dividendYieldPct": 11.79,
        "relativeStrategyDiscountPct": 10.9,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 8,
        "dataConfidence": "Low",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "PNNT",
        "bdcName": "PENNANTPARK INVESTMENT CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.63,
        "discountPct": 37.43,
        "dividendYieldPct": 5.48,
        "relativeStrategyDiscountPct": 8.71,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 4,
        "dataConfidence": "High",
        "evidence": [
          "The latest extract includes a positive non-accrual flag.",
          "The 12m maturity wall is meaningful at 20.19% of covered fair value."
        ]
      },
      {
        "ticker": "GLAD",
        "bdcName": "GLADSTONE CAPITAL CORP",
        "strategy": "lower middle market",
        "priceToNav": 0.81,
        "discountPct": 18.74,
        "dividendYieldPct": 2.62,
        "relativeStrategyDiscountPct": 6.67,
        "bucket": "Potentially Mispriced",
        "headline": "Cheap versus NAV and peers, without obvious visible stress dominating the read",
        "shortlistScore": 9,
        "dataConfidence": "Medium",
        "evidence": [
          "The stock trades at a 18.74% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 6.7 pts on P/NAV."
        ]
      },
      {
        "ticker": "CCAP",
        "bdcName": "CRESCENT CAPITAL BDC, INC.",
        "strategy": "diversified direct lending",
        "priceToNav": 0.65,
        "discountPct": 35.03,
        "dividendYieldPct": 14.75,
        "relativeStrategyDiscountPct": 6.31,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 9,
        "dataConfidence": "High",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Yield is elevated at 14.75%, so payout quality still needs dividend-coverage validation."
        ]
      },
      {
        "ticker": "NMFC",
        "bdcName": "NEW MOUNTAIN FINANCE CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.66,
        "discountPct": 33.85,
        "dividendYieldPct": 15.35,
        "relativeStrategyDiscountPct": 5.13,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 7,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "TRIN",
        "bdcName": "TRINITY CAPITAL INC.",
        "strategy": "venture growth lending",
        "priceToNav": 1.07,
        "discountPct": -7.08,
        "dividendYieldPct": 14.2,
        "relativeStrategyDiscountPct": 5.0,
        "bucket": "Not Obviously Cheap",
        "headline": "The name may be solid, but the current market discount is not large enough on this static view",
        "shortlistScore": 5,
        "dataConfidence": "High",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "MSDL",
        "bdcName": "MORGAN STANLEY DIRECT LENDING FUND",
        "strategy": "upper middle market",
        "priceToNav": 0.7,
        "discountPct": 30.36,
        "dividendYieldPct": 14.17,
        "relativeStrategyDiscountPct": 3.16,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 7,
        "dataConfidence": "High",
        "evidence": [
          "The latest extract includes a positive non-accrual flag.",
          "100.00% of observed near-term positions stayed near-term one quarter later."
        ]
      },
      {
        "ticker": "OCSL",
        "bdcName": "OAKTREE SPECIALTY LENDING CORP",
        "strategy": "diversified direct lending",
        "priceToNav": 0.69,
        "discountPct": 31.23,
        "dividendYieldPct": null,
        "relativeStrategyDiscountPct": 2.51,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 9,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "CGBD",
        "bdcName": "CARLYLE SECURED LENDING, INC.",
        "strategy": "diversified direct lending",
        "priceToNav": 0.69,
        "discountPct": 30.57,
        "dividendYieldPct": 14.61,
        "relativeStrategyDiscountPct": 1.85,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 4,
        "dataConfidence": "Medium",
        "evidence": [
          "The latest extract includes a positive non-accrual flag.",
          "Ex-PIK dividend coverage proxy is weak at 0.84x."
        ]
      },
      {
        "ticker": "BCSF",
        "bdcName": "BAIN CAPITAL SPECIALTY FINANCE, INC.",
        "strategy": "diversified direct lending",
        "priceToNav": 0.71,
        "discountPct": 28.96,
        "dividendYieldPct": 43.71,
        "relativeStrategyDiscountPct": 0.24,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 6,
        "dataConfidence": "High",
        "evidence": [
          "Reported PIK share is elevated at 12.40%.",
          "Ex-PIK dividend coverage proxy is weak at 0.32x."
        ]
      },
      {
        "ticker": "PFX",
        "bdcName": "PHENIXFIN CORP",
        "strategy": "specialty credit",
        "priceToNav": 0.52,
        "discountPct": 47.92,
        "dividendYieldPct": null,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 6,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "PSBD",
        "bdcName": "PALMER SQUARE CAPITAL BDC INC.",
        "strategy": "asset based specialty credit",
        "priceToNav": 0.65,
        "discountPct": 34.88,
        "dividendYieldPct": 17.17,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "shortlistScore": 6,
        "dataConfidence": "High",
        "evidence": [
          "The latest extract includes a positive non-accrual flag.",
          "Historical near-term pressure was mostly extended rather than cleared (34.54% extension-like vs 2.09% repaid / exited)."
        ]
      },
      {
        "ticker": "OTF",
        "bdcName": "BLUE OWL TECHNOLOGY FINANCE CORP.",
        "strategy": "technology lending",
        "priceToNav": 0.72,
        "discountPct": 27.64,
        "dividendYieldPct": 11.88,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 7,
        "dataConfidence": "Medium",
        "evidence": [
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ]
      },
      {
        "ticker": "NCDL",
        "bdcName": "NUVEEN CHURCHILL DIRECT LENDING CORP.",
        "strategy": "upper middle market",
        "priceToNav": 0.73,
        "discountPct": 27.2,
        "dividendYieldPct": 14.73,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 8,
        "dataConfidence": "Medium",
        "evidence": [
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ]
      },
      {
        "ticker": "PFLT",
        "bdcName": "PENNANTPARK FLOATING RATE CAPITAL LTD.",
        "strategy": "senior secured direct lending",
        "priceToNav": 0.74,
        "discountPct": 25.64,
        "dividendYieldPct": 3.97,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 8,
        "dataConfidence": "High",
        "evidence": [
          "The next step is still filing-level verification on borrower quality and terms."
        ]
      },
      {
        "ticker": "FDUS",
        "bdcName": "FIDUS INVESTMENT CORP",
        "strategy": "lower middle market",
        "priceToNav": 0.88,
        "discountPct": 12.07,
        "dividendYieldPct": 12.51,
        "relativeStrategyDiscountPct": 0.0,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 6,
        "dataConfidence": "High",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      },
      {
        "ticker": "GSBD",
        "bdcName": "GOLDMAN SACHS BDC, INC.",
        "strategy": "diversified direct lending",
        "priceToNav": 0.72,
        "discountPct": 28.48,
        "dividendYieldPct": null,
        "relativeStrategyDiscountPct": -0.24,
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "shortlistScore": 8,
        "dataConfidence": "Medium",
        "evidence": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ]
      }
    ],
    "coverageNote": "Valuation uses the latest reported NAV per share from SEC structured filings plus a current public market price snapshot from stockanalysis.com pages. Priority shortlist rows require at least medium visible-data confidence; cheap-looking low-confidence names are pushed into a separate watchlist until the data layer is stronger."
  },
  "screeningFramework": {
    "title": "What could qualify as potentially mispriced",
    "bullets": [
      "A BDC with manageable concentration, conservative marks, and cleaner earnings quality than peers, yet a deeper market discount than its fundamentals justify.",
      "A lender exposed to crowded sectors, but with better borrower quality, stronger documentation, and lower latent stress than the market assumes.",
      "A name where market sentiment is weak, but non-accruals, PIK dependence, maturity pressure, and liability-management vulnerability remain better than strategy peers."
    ]
  },
  "sectorViews": {
    "non_traded_retail": [
      {
        "industry": "healthcare",
        "fairValue": 3.75,
        "cost": 3.72,
        "bdcCount": 2,
        "rowCount": 14,
        "sharePct": 21.51
      },
      {
        "industry": "software",
        "fairValue": 3.37,
        "cost": 3.35,
        "bdcCount": 2,
        "rowCount": 3,
        "sharePct": 19.33
      },
      {
        "industry": "industrials",
        "fairValue": 2.47,
        "cost": 2.47,
        "bdcCount": 2,
        "rowCount": 24,
        "sharePct": 14.17
      },
      {
        "industry": "financials",
        "fairValue": 2.22,
        "cost": 2.2,
        "bdcCount": 2,
        "rowCount": 12,
        "sharePct": 12.74
      },
      {
        "industry": "consumer",
        "fairValue": 1.97,
        "cost": 1.96,
        "bdcCount": 2,
        "rowCount": 10,
        "sharePct": 11.3
      },
      {
        "industry": "business_services",
        "fairValue": 1.36,
        "cost": 1.37,
        "bdcCount": 2,
        "rowCount": 7,
        "sharePct": 7.8
      },
      {
        "industry": "consumer_staples",
        "fairValue": 0.88,
        "cost": 0.89,
        "bdcCount": 2,
        "rowCount": 8,
        "sharePct": 5.05
      },
      {
        "industry": "media_telecom",
        "fairValue": 0.4,
        "cost": 0.4,
        "bdcCount": 2,
        "rowCount": 4,
        "sharePct": 2.29
      },
      {
        "industry": "technology",
        "fairValue": 0.34,
        "cost": 0.34,
        "bdcCount": 2,
        "rowCount": 2,
        "sharePct": 1.95
      },
      {
        "industry": "other",
        "fairValue": 0.26,
        "cost": 0.26,
        "bdcCount": 2,
        "rowCount": 7,
        "sharePct": 1.49
      },
      {
        "industry": "materials",
        "fairValue": 0.22,
        "cost": 0.22,
        "bdcCount": 2,
        "rowCount": 4,
        "sharePct": 1.26
      },
      {
        "industry": "energy_utilities",
        "fairValue": 0.09,
        "cost": 0.09,
        "bdcCount": 2,
        "rowCount": 4,
        "sharePct": 0.52
      },
      {
        "industry": "real_estate",
        "fairValue": 0.07,
        "cost": 0.07,
        "bdcCount": 2,
        "rowCount": 3,
        "sharePct": 0.4
      },
      {
        "industry": "funds_jvs",
        "fairValue": 0.03,
        "cost": 0.03,
        "bdcCount": 1,
        "rowCount": 1,
        "sharePct": 0.17
      }
    ],
    "public_traded": [
      {
        "industry": "software",
        "fairValue": 26.47,
        "cost": 22.6,
        "bdcCount": 17,
        "rowCount": 23,
        "sharePct": 18.69
      },
      {
        "industry": "healthcare",
        "fairValue": 23.6,
        "cost": 19.13,
        "bdcCount": 25,
        "rowCount": 76,
        "sharePct": 16.67
      },
      {
        "industry": "industrials",
        "fairValue": 16.37,
        "cost": 13.43,
        "bdcCount": 26,
        "rowCount": 152,
        "sharePct": 11.56
      },
      {
        "industry": "financials",
        "fairValue": 15.79,
        "cost": 13.62,
        "bdcCount": 21,
        "rowCount": 45,
        "sharePct": 11.15
      },
      {
        "industry": "business_services",
        "fairValue": 14.41,
        "cost": 12.08,
        "bdcCount": 19,
        "rowCount": 41,
        "sharePct": 10.18
      },
      {
        "industry": "consumer",
        "fairValue": 10.04,
        "cost": 9.67,
        "bdcCount": 23,
        "rowCount": 53,
        "sharePct": 7.09
      },
      {
        "industry": "other",
        "fairValue": 8.64,
        "cost": 7.08,
        "bdcCount": 27,
        "rowCount": 151,
        "sharePct": 6.1
      },
      {
        "industry": "technology",
        "fairValue": 6.85,
        "cost": 7.0,
        "bdcCount": 21,
        "rowCount": 37,
        "sharePct": 4.84
      },
      {
        "industry": "funds_jvs",
        "fairValue": 4.74,
        "cost": 4.73,
        "bdcCount": 9,
        "rowCount": 11,
        "sharePct": 3.35
      },
      {
        "industry": "media_telecom",
        "fairValue": 4.19,
        "cost": 3.43,
        "bdcCount": 22,
        "rowCount": 49,
        "sharePct": 2.96
      },
      {
        "industry": "consumer_staples",
        "fairValue": 3.78,
        "cost": 3.51,
        "bdcCount": 21,
        "rowCount": 44,
        "sharePct": 2.67
      },
      {
        "industry": "real_estate",
        "fairValue": 2.32,
        "cost": 1.92,
        "bdcCount": 14,
        "rowCount": 21,
        "sharePct": 1.64
      },
      {
        "industry": "materials",
        "fairValue": 2.23,
        "cost": 1.83,
        "bdcCount": 20,
        "rowCount": 28,
        "sharePct": 1.57
      },
      {
        "industry": "energy_utilities",
        "fairValue": 2.18,
        "cost": 1.93,
        "bdcCount": 22,
        "rowCount": 38,
        "sharePct": 1.54
      }
    ],
    "combined": [
      {
        "industry": "software",
        "fairValue": 29.84,
        "cost": 25.96,
        "sharePct": 18.76
      },
      {
        "industry": "healthcare",
        "fairValue": 27.36,
        "cost": 22.85,
        "sharePct": 17.2
      },
      {
        "industry": "industrials",
        "fairValue": 18.84,
        "cost": 15.91,
        "sharePct": 11.84
      },
      {
        "industry": "financials",
        "fairValue": 18.02,
        "cost": 15.82,
        "sharePct": 11.33
      },
      {
        "industry": "business_services",
        "fairValue": 15.77,
        "cost": 13.45,
        "sharePct": 9.92
      },
      {
        "industry": "consumer",
        "fairValue": 12.01,
        "cost": 11.62,
        "sharePct": 7.55
      },
      {
        "industry": "other",
        "fairValue": 8.89,
        "cost": 7.34,
        "sharePct": 5.59
      },
      {
        "industry": "technology",
        "fairValue": 7.19,
        "cost": 7.34,
        "sharePct": 4.52
      },
      {
        "industry": "funds_jvs",
        "fairValue": 4.77,
        "cost": 4.76,
        "sharePct": 3.0
      },
      {
        "industry": "consumer_staples",
        "fairValue": 4.67,
        "cost": 4.4,
        "sharePct": 2.93
      },
      {
        "industry": "media_telecom",
        "fairValue": 4.59,
        "cost": 3.83,
        "sharePct": 2.89
      },
      {
        "industry": "materials",
        "fairValue": 2.45,
        "cost": 2.05,
        "sharePct": 1.54
      },
      {
        "industry": "real_estate",
        "fairValue": 2.4,
        "cost": 1.99,
        "sharePct": 1.51
      },
      {
        "industry": "energy_utilities",
        "fairValue": 2.27,
        "cost": 2.01,
        "sharePct": 1.43
      }
    ]
  },
  "publicBdcProfiles": [
    {
      "bdcName": "ARES CAPITAL CORP",
      "ticker": "ARCC",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 24.28,
      "visibleBorrowerCount": 372,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.89x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "11.03%",
          "note": "Gap vs same-strategy median: -17.7 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "23.85% share"
        },
        {
          "label": "Sector HHI",
          "value": "1101.0",
          "note": "23 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "25.45%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "372",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "1.21%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "10",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "7.18%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "1.20%",
          "note": "of fair value"
        },
        {
          "label": "Ex-PIK Cover",
          "value": "1.01x",
          "note": "tight"
        },
        {
          "label": "NII / Share",
          "value": "$2.09",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.17%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "1",
          "note": "Known LMT / SD cases in the current extract"
        }
      ],
      "topBorrowerSharePct": 10.03,
      "top10VisibleSharePct": 25.45,
      "sectorTotalFairValueBn": 29.48,
      "topSectorName": "software",
      "topSectorSharePct": 23.85,
      "sectorHhi": 1101.0,
      "sectorCount": 23,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 7.03,
          "sharePct": 23.85
        },
        {
          "industry": "financials",
          "fairValueBn": 3.66,
          "sharePct": 12.43
        },
        {
          "industry": "healthcare",
          "fairValueBn": 3.33,
          "sharePct": 11.31
        },
        {
          "industry": "business_services",
          "fairValueBn": 2.78,
          "sharePct": 9.42
        },
        {
          "industry": "consumer",
          "fairValueBn": 1.66,
          "sharePct": 5.64
        },
        {
          "industry": "financials",
          "fairValueBn": 1.52,
          "sharePct": 5.16
        },
        {
          "industry": "consumer",
          "fairValueBn": 1.42,
          "sharePct": 4.83
        },
        {
          "industry": "industrials",
          "fairValueBn": 1.35,
          "sharePct": 4.58
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "1.21% of visible FV sits in borrowers also held by other public BDCs",
        "detail": "Use this to separate idiosyncratic positions from crowding that may unwind across multiple listed lenders at once. Overlap now uses alias-normalized borrower keys rather than exact issuer strings only.",
        "metrics": [
          "Shared visible FV: 1.21%",
          "Shared borrowers: 10",
          "3+ holder borrowers: 1",
          "Top shared borrower: Implus Footcare LLC (3 holders)"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "1.21%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "10",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [
          {
            "issuer": "Implus Footcare LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 103.79,
            "ownFairValueMm": 82.2,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "PetVet Care Centers LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 141.2,
            "ownFairValueMm": 114.2,
            "otherTickers": "NMFC"
          },
          {
            "issuer": "Shout Factory LLC",
            "industry": "Entertainment",
            "holderCount": 2,
            "sharedFairValueMm": 31.43,
            "ownFairValueMm": 18.2,
            "otherTickers": "MFIC"
          },
          {
            "issuer": "Viper Bidco Inc",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 34.86,
            "ownFairValueMm": 16.5,
            "otherTickers": "NMFC"
          },
          {
            "issuer": "Mai Capital Management Intermediate LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 17.64,
            "ownFairValueMm": 15.6,
            "otherTickers": "NMFC"
          },
          {
            "issuer": "Align Precision Group LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 26.28,
            "ownFairValueMm": 14.6,
            "otherTickers": "BXSL"
          },
          {
            "issuer": "Alcresta Therapeutics Inc",
            "industry": "Pharmaceuticals",
            "holderCount": 2,
            "sharedFairValueMm": 22.6,
            "ownFairValueMm": 13.2,
            "otherTickers": "MFIC"
          },
          {
            "issuer": "MRI Software LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 47.65,
            "ownFairValueMm": 10.2,
            "otherTickers": "NMFC"
          },
          {
            "issuer": "Firebird Acquisition Corp Inc",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 17.78,
            "ownFairValueMm": 7.7,
            "otherTickers": "NMFC"
          },
          {
            "issuer": "Convey Health Solutions Inc",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 13.22,
            "ownFairValueMm": 1.7,
            "otherTickers": "NMFC"
          }
        ],
        "snapshot": {
          "overlapSharePct": 1.21,
          "sharedBorrowerCount": 10,
          "threePlusBorrowerCount": 1
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 7.18% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 7.18%",
          "PIK income: $219.0m",
          "Non-accrual: 1.20%",
          "Non-accrual count: 0"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "7.18%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "1.20%",
            "note": "of fair value"
          }
        ],
        "nonAccrualHeadline": "Non-accrual at 1.20% of fair value",
        "snapshot": {
          "pikSharePct": 7.18,
          "pikIncomeUsd": 219000000.0,
          "nonAccrualPct": 1.2,
          "hasPositiveNonAccrual": true
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 1.01x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $2.09",
          "Reported distribution / share: $1.92",
          "Reported cover: 1.09x",
          "Ex-PIK NII proxy / share: $1.94",
          "Ex-PIK cover proxy: 1.01x",
          "PIK share input: 7.18%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "1.01x",
            "note": "tight"
          },
          {
            "label": "NII / Share",
            "value": "$2.09",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.09,
          "exPikCoverageRatio": 1.01,
          "status": "tight"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Watchlist live",
          "tone": "partial"
        },
        "headline": "1 current watchlist issuers / 0.17% of visible fair value",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Matched issuers: 1",
          "Matched cases: 1",
          "High-impact cases: 0",
          "Matched fair value: $40.1m",
          "Visible FV share: 0.17%",
          "Worst observed recovery hit: Watchlist only"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.17%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "1",
            "note": "Known LMT / SD cases in the current extract"
          }
        ],
        "matchCases": [
          {
            "issuer": "Pluralsight, Inc.",
            "caseType": "Private-credit restructuring",
            "eventDate": "2024-01-01",
            "recoveryHit": "Watchlist only",
            "source": "Debt Explorer Pluralsight case study"
          }
        ],
        "snapshot": {
          "matchedSharePct": 0.17,
          "matchedIssuers": 1,
          "matchedCases": 1,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 23.85% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 25.45%",
            "Top visible borrower: 10.03%",
            "Sector HHI: 1101.0",
            "Cross-BDC overlap share: 1.21%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 7.18% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 7.18%",
            "PIK income: $219.0m",
            "Non-accrual: 1.20%",
            "Non-accrual count: 0"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 1.01x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $2.09",
            "Reported distribution / share: $1.92",
            "Reported cover: 1.09x",
            "Ex-PIK NII proxy / share: $1.94",
            "Ex-PIK cover proxy: 1.01x",
            "PIK share input: 7.18%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Watchlist live",
            "tone": "partial"
          },
          "headline": "1 current watchlist issuers / 0.17% of visible fair value",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Matched issuers: 1",
            "Matched cases: 1",
            "High-impact cases: 0",
            "Matched fair value: $40.1m",
            "Visible FV share: 0.17%",
            "Worst observed recovery hit: Watchlist only"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.89x / 11.03% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $17.74",
            "NAV / share: $19.94",
            "Discount to NAV: 11.03%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: -17.7 pts",
            "Gap vs broad BDC median: -15.7 pts",
            "Indicative reported-distribution yield: 10.82%"
          ]
        }
      ],
      "crowdingRows": [
        {
          "issuer": "Implus Footcare LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 103.79,
          "ownFairValueMm": 82.2,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "PetVet Care Centers LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 141.2,
          "ownFairValueMm": 114.2,
          "otherTickers": "NMFC"
        },
        {
          "issuer": "Shout Factory LLC",
          "industry": "Entertainment",
          "holderCount": 2,
          "sharedFairValueMm": 31.43,
          "ownFairValueMm": 18.2,
          "otherTickers": "MFIC"
        },
        {
          "issuer": "Viper Bidco Inc",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 34.86,
          "ownFairValueMm": 16.5,
          "otherTickers": "NMFC"
        },
        {
          "issuer": "Mai Capital Management Intermediate LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 17.64,
          "ownFairValueMm": 15.6,
          "otherTickers": "NMFC"
        },
        {
          "issuer": "Align Precision Group LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 26.28,
          "ownFairValueMm": 14.6,
          "otherTickers": "BXSL"
        },
        {
          "issuer": "Alcresta Therapeutics Inc",
          "industry": "Pharmaceuticals",
          "holderCount": 2,
          "sharedFairValueMm": 22.6,
          "ownFairValueMm": 13.2,
          "otherTickers": "MFIC"
        },
        {
          "issuer": "MRI Software LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 47.65,
          "ownFairValueMm": 10.2,
          "otherTickers": "NMFC"
        },
        {
          "issuer": "Firebird Acquisition Corp Inc",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 17.78,
          "ownFairValueMm": 7.7,
          "otherTickers": "NMFC"
        },
        {
          "issuer": "Convey Health Solutions Inc",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 13.22,
          "ownFairValueMm": 1.7,
          "otherTickers": "NMFC"
        }
      ],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Software",
          "topSectorSharePct": 24.49,
          "top3SectorSharePct": 54.9,
          "sectorHhi": 1344.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Software",
          "topSectorSharePct": 23.85,
          "top3SectorSharePct": 55.44,
          "sectorHhi": 1372.0,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [
        {
          "issuer": "Ivy Hill Asset Management L P",
          "industry": "Unlabeled in current extract",
          "fairValue": 2433.9,
          "cost": 2231.0,
          "rowCount": 1
        },
        {
          "issuer": "Senior Direct Lending Program LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 1117.0,
          "cost": 1103.3,
          "rowCount": 1
        },
        {
          "issuer": "Denali Intermediate Holdings Inc and Denali Parent Holdings L P",
          "industry": "Unlabeled in current extract",
          "fairValue": 381.1,
          "cost": 385.1,
          "rowCount": 1
        },
        {
          "issuer": "High Street Buyer Inc and High Street Holdco LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 372.5,
          "cost": 339.0,
          "rowCount": 1
        },
        {
          "issuer": "Symplr Software Inc and Symplr Software Intermediate Holdings Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 341.9,
          "cost": 405.8,
          "rowCount": 1
        },
        {
          "issuer": "Digicert Inc Dcert Buyer Inc DCert Preferred Holdings Inc and Destiny Digital Holdings L P",
          "industry": "Unlabeled in current extract",
          "fairValue": 335.0,
          "cost": 362.4,
          "rowCount": 1
        },
        {
          "issuer": "Cornerstone OnDemand Inc and Sunshine Software Holdings Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 319.9,
          "cost": 353.7,
          "rowCount": 1
        },
        {
          "issuer": "AthenaHealth Group Inc Minerva Holdco Inc and BCPE Co-Invest LP",
          "industry": "Unlabeled in current extract",
          "fairValue": 316.8,
          "cost": 311.8,
          "rowCount": 1
        },
        {
          "issuer": "Neptune Bidco US Inc and Elliott Metron Co-Investor Aggregator L P",
          "industry": "Unlabeled in current extract",
          "fairValue": 299.9,
          "cost": 291.7,
          "rowCount": 1
        },
        {
          "issuer": "Plaskolite PPC Intermediate II LLC and Plaskolite PPC Blocker LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 261.4,
          "cost": 267.2,
          "rowCount": 1
        },
        {
          "issuer": "Himalaya TopCo LLC and BCPE Hyperlink Holdings",
          "industry": "Unlabeled in current extract",
          "fairValue": 253.3,
          "cost": 255.8,
          "rowCount": 1
        },
        {
          "issuer": "Banyan Software Holdings LLC and Banyan Software Intermediate Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 252.0,
          "cost": 253.0,
          "rowCount": 1
        },
        {
          "issuer": "Centralsquare Technologies LLC and Supermoose Newco Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 251.9,
          "cost": 251.9,
          "rowCount": 1
        },
        {
          "issuer": "Adonis Bidco Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 246.5,
          "cost": 246.5,
          "rowCount": 1
        },
        {
          "issuer": "Apex Clean Energy TopCo LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 245.0,
          "cost": 146.0,
          "rowCount": 1
        },
        {
          "issuer": "LHS Borrower LLC and LH Equity Investors L P and Leaf Home LLC and GC Fund IV Blocker LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 239.8,
          "cost": 241.3,
          "rowCount": 1
        },
        {
          "issuer": "Silk Holdings III Corp and Silk Holdings I Corp",
          "industry": "Unlabeled in current extract",
          "fairValue": 238.5,
          "cost": 219.5,
          "rowCount": 1
        },
        {
          "issuer": "eCapital Finance Corp",
          "industry": "Unlabeled in current extract",
          "fairValue": 223.6,
          "cost": 221.5,
          "rowCount": 1
        },
        {
          "issuer": "FEH Group LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 221.1,
          "cost": 187.1,
          "rowCount": 1
        },
        {
          "issuer": "Creek Parent Inc and Creek Feeder L P",
          "industry": "Unlabeled in current extract",
          "fairValue": 217.2,
          "cost": 214.0,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 11.03% discount to the latest reported NAV.",
          "Cross-BDC overlap looks contained at 1.21% of visible borrower fair value.",
          "Visible concentration is not extreme: top sector share is 23.85% and sector HHI is 1101.0.",
          "Indicative reported-distribution yield is 10.82%."
        ],
        "bearPoints": [
          "It already trades richer than the same-strategy median by 17.7 pts.",
          "The latest extract includes a positive non-accrual flag.",
          "Visible borrowers intersect with 1 known LMT / distress case(s), covering 0.17% of visible fair value."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ],
        "riskScore": 3,
        "qualityPoints": 1,
        "valuationPoints": 0,
        "shortlistScore": 2,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": -17.69,
        "relativeBroadDiscountPct": -15.69
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.89x / 11.03% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $17.74",
          "NAV / share: $19.94",
          "Discount to NAV: 11.03%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: -17.7 pts",
          "Gap vs broad BDC median: -15.7 pts",
          "Indicative reported-distribution yield: 10.82%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.89x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "11.03%",
            "note": "Gap vs same-strategy median: -17.7 pts"
          }
        ],
        "snapshot": {
          "price": 17.74,
          "navPerShare": 19.94,
          "priceToNav": 0.89,
          "discountToNavPct": 11.03,
          "dividendYieldPct": 10.82,
          "relativeStrategyDiscountPct": -17.69,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "MIDCAP FINANCIAL INVESTMENT CORP",
      "ticker": "MFIC",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 5.5,
      "visibleBorrowerCount": 200,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.77x",
          "note": "Cheapness Trap Risk"
        },
        {
          "label": "Discount To NAV",
          "value": "22.71%",
          "note": "Gap vs same-strategy median: -6.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "15.25% share"
        },
        {
          "label": "Sector HHI",
          "value": "502.2",
          "note": "49 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "57.93%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "200",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.63%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "3",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "6.27%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.94x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$1.52",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "33.56%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "26.22%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "14.97%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "34.28%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.01%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "1",
          "note": "Known LMT / SD cases in the current extract"
        }
      ],
      "topBorrowerSharePct": 50.06,
      "top10VisibleSharePct": 57.93,
      "sectorTotalFairValueBn": 4.36,
      "topSectorName": "software",
      "topSectorSharePct": 15.25,
      "sectorHhi": 502.2,
      "sectorCount": 49,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 0.66,
          "sharePct": 15.25
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.29,
          "sharePct": 6.58
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.22,
          "sharePct": 5.14
        },
        {
          "industry": "media_telecom",
          "fairValueBn": 0.21,
          "sharePct": 4.83
        },
        {
          "industry": "technology",
          "fairValueBn": 0.21,
          "sharePct": 4.81
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.2,
          "sharePct": 4.69
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.16,
          "sharePct": 3.66
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.15,
          "sharePct": 3.41
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "0.63% of visible FV sits in borrowers also held by other public BDCs",
        "detail": "Use this to separate idiosyncratic positions from crowding that may unwind across multiple listed lenders at once. Overlap now uses alias-normalized borrower keys rather than exact issuer strings only.",
        "metrics": [
          "Shared visible FV: 0.63%",
          "Shared borrowers: 3",
          "3+ holder borrowers: 1",
          "Top shared borrower: Escalent Inc (3 holders)"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.63%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "3",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [
          {
            "issuer": "Escalent Inc",
            "industry": "Professional Services",
            "holderCount": 3,
            "sharedFairValueMm": 46.91,
            "ownFairValueMm": 11.82,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "Shout Factory LLC",
            "industry": "Entertainment",
            "holderCount": 2,
            "sharedFairValueMm": 31.43,
            "ownFairValueMm": 13.23,
            "otherTickers": "ARCC"
          },
          {
            "issuer": "Alcresta Therapeutics Inc",
            "industry": "Pharmaceuticals",
            "holderCount": 2,
            "sharedFairValueMm": 22.6,
            "ownFairValueMm": 9.4,
            "otherTickers": "ARCC"
          }
        ],
        "snapshot": {
          "overlapSharePct": 0.63,
          "sharedBorrowerCount": 3,
          "threePlusBorrowerCount": 1
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 6.27% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 6.27%",
          "PIK income: $20.1m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "6.27%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 6.27,
          "pikIncomeUsd": 20104000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.94x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.52",
          "Reported distribution / share: $1.52",
          "Reported cover: 1.00x",
          "Ex-PIK NII proxy / share: $1.43",
          "Ex-PIK cover proxy: 0.94x",
          "PIK share input: 6.27%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.94x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$1.52",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.0,
          "exPikCoverageRatio": 0.94,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 11.54% / 24m wall 26.22% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 33.56% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 33.56%",
          "12m wall: 11.54%",
          "24m wall: 26.22%",
          "Weighted avg maturity: 3.39y",
          "Matured / past due: 0.23%",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "33.56%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "26.22%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Health Care Equipment & Supplies Compass Health Roscoe Medical, Inc First Lien Secured Debt -...",
            "fullLabel": "Health Care Equipment & Supplies Compass Health Roscoe Medical, Inc First Lien Secured Debt - Term Loan P+525, 2.00% Floor Maturity Date 04/11/25",
            "maturityDate": "2025-04-11",
            "fairValueMm": 6.97,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Health Care Equipment & Supplies Compass Health Roscoe Medical, Inc First Lien Secured Debt -...",
            "fullLabel": "Health Care Equipment & Supplies Compass Health Roscoe Medical, Inc First Lien Secured Debt - Revolver P+525, 2.00% Floor Maturity Date 04/11/25",
            "maturityDate": "2025-04-11",
            "fairValueMm": 0.12,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Software Simeio Simeio Group Holdings, Inc. First Lien Secured Debt - Term Loan 11.06% Maturi...",
            "fullLabel": "Software Simeio Simeio Group Holdings, Inc. First Lien Secured Debt - Term Loan 11.06% Maturity Date 02/02/26",
            "maturityDate": "2026-02-02",
            "fairValueMm": 6.14,
            "bucket": "within_12m"
          },
          {
            "label": "Software Simeio Simeio Group Holdings, Inc. First Lien Secured Debt - Revolver 11.06% Maturit...",
            "fullLabel": "Software Simeio Simeio Group Holdings, Inc. First Lien Secured Debt - Revolver 11.06% Maturity Date 02/02/26",
            "maturityDate": "2026-02-02",
            "fairValueMm": 0.67,
            "bucket": "within_12m"
          },
          {
            "label": "Interactive Media & Services Securus Technologies Holdings, Inc. Aventiv Technologies, LLC (f...",
            "fullLabel": "Interactive Media & Services Securus Technologies Holdings, Inc. Aventiv Technologies, LLC (fka Securus Technologies Holdings, LLC) First Lien Secured Debt - Term Loan SOFR+1026, 1.00% Floor Maturity date - 03/25/26",
            "maturityDate": "2026-03-25",
            "fairValueMm": 2.32,
            "bucket": "within_12m"
          },
          {
            "label": "Interactive Media & Services Securus Technologies Holdings, Inc. Aventiv Technologies, LLC (f...",
            "fullLabel": "Interactive Media & Services Securus Technologies Holdings, Inc. Aventiv Technologies, LLC (fka Securus Technologies Holdings, LLC) Second Lien Secured Debt - Term Loan 12.98% Maturity date - 03/25/26",
            "maturityDate": "2026-03-25",
            "fairValueMm": 0.0,
            "bucket": "within_12m"
          },
          {
            "label": "Health Care Providers & Services LucidHealth Premier Imaging, LLC First Lien Secured Debt Ter...",
            "fullLabel": "Health Care Providers & Services LucidHealth Premier Imaging, LLC First Lien Secured Debt Term Loan SOFR+426 Cash plus 2.00% PIK, 1.00% Floor Maturity Date 03/31/26",
            "maturityDate": "2026-03-31",
            "fairValueMm": 6.26,
            "bucket": "within_12m"
          },
          {
            "label": "Health Care Providers & Services LucidHealth Premier Imaging, LLC First Lien Secured Debt Del...",
            "fullLabel": "Health Care Providers & Services LucidHealth Premier Imaging, LLC First Lien Secured Debt Delayed Draw SOFR+426 Cash plus 2.00% PIK, 1.00% Floor Maturity Date 03/31/26",
            "maturityDate": "2026-03-31",
            "fairValueMm": 1.68,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 33.56,
          "wall12mPct": 11.54,
          "wall24mPct": 26.22,
          "maturedPct": 0.23
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "14.97% extension-like / 17.46% repaid-exited / 34.28% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 91",
          "Historically near-term fair value: $1.4bn",
          "Extension-like share: 14.97%",
          "Any repricing share: 5.39%",
          "Repaid / exited share: 17.46%",
          "Still near-term share: 34.28%",
          "Avg extension delta: 1.83y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "14.97%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "34.28%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Media ChyronHego Corporation ChyronHego US Holding Corporation First Li...",
            "fullLabel": "Media ChyronHego Corporation ChyronHego US Holding Corporation First Lien Secured Debt - Revolver SOFR+600, 1.75% Floor Maturity Date 6/30/26",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$120.6m",
            "deltaDisplay": "term 2.75y / spread 9 bps",
            "confidence": "High"
          },
          {
            "label": "Diversified Consumer Services US Legal Support USLS Acquisition, Inc. F...",
            "fullLabel": "Diversified Consumer Services US Legal Support USLS Acquisition, Inc. First Lien Secured Debt - Delayed Draw SOFR+590, 1.00% Floor Maturity Date 05/31/26",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$34.2m",
            "deltaDisplay": "term -0.25y / spread -24 bps",
            "confidence": "High"
          },
          {
            "label": "Financial Services AML Rightsource Gabriel Partners, LLC First Lien Sec...",
            "fullLabel": "Financial Services AML Rightsource Gabriel Partners, LLC First Lien Secured Debt - Delayed Draw SOFR+195 Cash plus 4.45% PIK, 1.00% Floor Maturity Date 09/21/26",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Rolled forward with limited change",
            "fairValueDisplay": "$31.6m",
            "deltaDisplay": "term 0.08y",
            "confidence": "High"
          },
          {
            "label": "Electronic Equipment, Instruments & Components Pro Vigil Pro-Vigil Hold...",
            "fullLabel": "Electronic Equipment, Instruments & Components Pro Vigil Pro-Vigil Holding Company, LLC First Lien Secured Debt - Delayed Draw SOFR+585 Cash plus 2.75% PIK, 1.00% Floor Maturity Date 06/30/26",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$30.7m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Electrical Equipment US MetalCo Holdings US MetalCo Holdings LLC Common...",
            "fullLabel": "Electrical Equipment US MetalCo Holdings US MetalCo Holdings LLC Common Equity - Class A-1 Common",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repaid or exited",
            "fairValueDisplay": "$29.6m",
            "deltaDisplay": "No material delta extracted",
            "confidence": "Low"
          },
          {
            "label": "Passenger Airlines Merx Aviation Finance, LLC Merx Aviation Finance, LL...",
            "fullLabel": "Passenger Airlines Merx Aviation Finance, LLC Merx Aviation Finance, LLC Common Equity - Membership Interests",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$26.1m",
            "deltaDisplay": "term 0.75y",
            "confidence": "High"
          },
          {
            "label": "Diversified Consumer Services Clarus Commerce Marlin DTC-LS Midco 2, LL...",
            "fullLabel": "Diversified Consumer Services Clarus Commerce Marlin DTC-LS Midco 2, LLC First Lien Secured Debt - Term Loan SOFR+660, 1.00% Floor Maturity Date 07/01/26",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$20.5m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Insurance PGM Holdings Corporation First Lien Secured Debt - Revolver S...",
            "fullLabel": "Insurance PGM Holdings Corporation First Lien Secured Debt - Revolver SOFR+615, 1.00% Floor Maturity date - 06/02/26",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Rolled to new instrument",
            "fairValueDisplay": "$19.2m",
            "deltaDisplay": "No material delta extracted",
            "confidence": "Medium"
          }
        ],
        "snapshot": {
          "eventCount": 91,
          "extensionLikeSharePct": 14.97,
          "repricedAnySharePct": 5.39,
          "repaidSharePct": 17.46,
          "remainsSharePct": 34.28,
          "avgExtensionYears": 1.83
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Watchlist live",
          "tone": "partial"
        },
        "headline": "1 current watchlist issuers / 0.01% of visible fair value",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Matched issuers: 1",
          "Matched cases: 1",
          "High-impact cases: 1",
          "Matched fair value: $0.7m",
          "Visible FV share: 0.01%",
          "Worst observed recovery hit: -45 pts"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.01%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "1",
            "note": "Known LMT / SD cases in the current extract"
          }
        ],
        "matchCases": [
          {
            "issuer": "Mitel Networks",
            "caseType": "Priming / uptier",
            "eventDate": "2022-11-01",
            "recoveryHit": "-45 pts",
            "source": "S&P Demystifying Loan Liability Management Transactions"
          }
        ],
        "snapshot": {
          "matchedSharePct": 0.01,
          "matchedIssuers": 1,
          "matchedCases": 1,
          "highImpactCases": 1,
          "worstRecoveryChangePct": -45.0
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 15.25% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 57.93%",
            "Top visible borrower: 50.06%",
            "Sector HHI: 502.2",
            "Cross-BDC overlap share: 0.63%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 6.27% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 6.27%",
            "PIK income: $20.1m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.94x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.52",
            "Reported distribution / share: $1.52",
            "Reported cover: 1.00x",
            "Ex-PIK NII proxy / share: $1.43",
            "Ex-PIK cover proxy: 0.94x",
            "PIK share input: 6.27%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 11.54% / 24m wall 26.22% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 33.56% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 33.56%",
            "12m wall: 11.54%",
            "24m wall: 26.22%",
            "Weighted avg maturity: 3.39y",
            "Matured / past due: 0.23%",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "14.97% extension-like / 17.46% repaid-exited / 34.28% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 91",
            "Historically near-term fair value: $1.4bn",
            "Extension-like share: 14.97%",
            "Any repricing share: 5.39%",
            "Repaid / exited share: 17.46%",
            "Still near-term share: 34.28%",
            "Avg extension delta: 1.83y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Watchlist live",
            "tone": "partial"
          },
          "headline": "1 current watchlist issuers / 0.01% of visible fair value",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Matched issuers: 1",
            "Matched cases: 1",
            "High-impact cases: 1",
            "Matched fair value: $0.7m",
            "Visible FV share: 0.01%",
            "Worst observed recovery hit: -45 pts"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.77x / 22.71% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $10.96",
            "NAV / share: $14.18",
            "Discount to NAV: 22.71%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: -6.0 pts",
            "Gap vs broad BDC median: -4.0 pts",
            "Indicative reported-distribution yield: 13.87%"
          ]
        }
      ],
      "crowdingRows": [
        {
          "issuer": "Escalent Inc",
          "industry": "Professional Services",
          "holderCount": 3,
          "sharedFairValueMm": 46.91,
          "ownFairValueMm": 11.82,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "Shout Factory LLC",
          "industry": "Entertainment",
          "holderCount": 2,
          "sharedFairValueMm": 31.43,
          "ownFairValueMm": 13.23,
          "otherTickers": "ARCC"
        },
        {
          "issuer": "Alcresta Therapeutics Inc",
          "industry": "Pharmaceuticals",
          "holderCount": 2,
          "sharedFairValueMm": 22.6,
          "ownFairValueMm": 9.4,
          "otherTickers": "ARCC"
        }
      ],
      "trendRows": [
        {
          "period": "2025-06-30",
          "topSector": "Industrials",
          "topSectorSharePct": 18.3,
          "top3SectorSharePct": 49.52,
          "sectorHhi": 1223.1,
          "wall12mSharePct": 12.46,
          "wall24mSharePct": 26.85
        },
        {
          "period": "2025-09-30",
          "topSector": "Healthcare",
          "topSectorSharePct": 19.57,
          "top3SectorSharePct": 50.16,
          "sectorHhi": 1228.4,
          "wall12mSharePct": 13.14,
          "wall24mSharePct": 30.07
        },
        {
          "period": "2025-12-31",
          "topSector": "Industrials",
          "topSectorSharePct": 19.21,
          "top3SectorSharePct": 51.65,
          "sectorHhi": 1248.3,
          "wall12mSharePct": 11.54,
          "wall24mSharePct": 26.22
        }
      ],
      "positions": [
        {
          "issuer": "Co Investment Holdings",
          "industry": "Unlabeled in current extract",
          "fairValue": 2754.95,
          "cost": 2856.36,
          "rowCount": 1
        },
        {
          "issuer": "Chyron Hego Corporation",
          "industry": "Media",
          "fairValue": 138.42,
          "cost": 131.15,
          "rowCount": 1
        },
        {
          "issuer": "LashCo",
          "industry": "Personal Care Products",
          "fairValue": 44.98,
          "cost": 47.25,
          "rowCount": 1
        },
        {
          "issuer": "Definiti LLC",
          "industry": "Financial Services",
          "fairValue": 40.12,
          "cost": 40.65,
          "rowCount": 2
        },
        {
          "issuer": "Medical Guardian",
          "industry": "Health Care Equipment & Supplies",
          "fairValue": 35.81,
          "cost": 35.58,
          "rowCount": 1
        },
        {
          "issuer": "US Legal Support",
          "industry": "Diversified Consumer Services",
          "fairValue": 35.7,
          "cost": 34.98,
          "rowCount": 1
        },
        {
          "issuer": "Club Car Wash",
          "industry": "Diversified Consumer Services",
          "fairValue": 34.77,
          "cost": 34.68,
          "rowCount": 1
        },
        {
          "issuer": "Berner Foods",
          "industry": "Food Products",
          "fairValue": 34.71,
          "cost": 35.03,
          "rowCount": 1
        },
        {
          "issuer": "Lending Point",
          "industry": "Consumer Finance",
          "fairValue": 34.15,
          "cost": 53.82,
          "rowCount": 1
        },
        {
          "issuer": "Thomas Scientific",
          "industry": "Health Care Providers & Services",
          "fairValue": 34.0,
          "cost": 35.09,
          "rowCount": 1
        },
        {
          "issuer": "VikingCloud",
          "industry": "IT Services",
          "fairValue": 32.53,
          "cost": 32.37,
          "rowCount": 1
        },
        {
          "issuer": "A V A D L L C",
          "industry": "Electronic Equipment, Instruments Components",
          "fairValue": 32.06,
          "cost": 35.96,
          "rowCount": 1
        },
        {
          "issuer": "Heniff And Superior",
          "industry": "Ground Transportation",
          "fairValue": 30.89,
          "cost": 31.16,
          "rowCount": 1
        },
        {
          "issuer": "Pro Vigil",
          "industry": "Electronic Equipment, Instruments Components",
          "fairValue": 30.89,
          "cost": 31.59,
          "rowCount": 1
        },
        {
          "issuer": "Carbonfree Chemicals SPE I LLC",
          "industry": "Chemicals",
          "fairValue": 30.7,
          "cost": 69.0,
          "rowCount": 1
        },
        {
          "issuer": "Zephyr Buyer L P",
          "industry": "Software",
          "fairValue": 30.33,
          "cost": 29.81,
          "rowCount": 1
        },
        {
          "issuer": "FingerPaint Marketing",
          "industry": "Media",
          "fairValue": 29.76,
          "cost": 29.66,
          "rowCount": 1
        },
        {
          "issuer": "Turkey Hill",
          "industry": "Consumer Staples Distribution & Retail",
          "fairValue": 29.34,
          "cost": 29.9,
          "rowCount": 1
        },
        {
          "issuer": "Litify",
          "industry": "Software",
          "fairValue": 29.02,
          "cost": 28.73,
          "rowCount": 1
        },
        {
          "issuer": "High Street Insurance",
          "industry": "Insurance",
          "fairValue": 28.82,
          "cost": 28.76,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "bullPoints": [
          "The stock trades at a 22.71% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "A real share of prior pressure was cleared, with 17.46% repaid / exited.",
          "Cross-BDC overlap looks contained at 0.63% of visible borrower fair value."
        ],
        "bearPoints": [
          "It already trades richer than the same-strategy median by 6.0 pts.",
          "Ex-PIK dividend coverage proxy is weak at 0.94x.",
          "The 12m maturity wall is meaningful at 11.54% of covered fair value.",
          "The 24m wall reaches 26.22%, so refinancing still matters soon."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Yield is elevated at 13.87%, so payout quality still needs dividend-coverage validation."
        ],
        "riskScore": 5,
        "qualityPoints": 3,
        "valuationPoints": 1,
        "shortlistScore": 4,
        "dataCoverageCount": 6,
        "dataConfidence": "High",
        "relativeStrategyDiscountPct": -6.01,
        "relativeBroadDiscountPct": -4.01
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.77x / 22.71% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $10.96",
          "NAV / share: $14.18",
          "Discount to NAV: 22.71%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: -6.0 pts",
          "Gap vs broad BDC median: -4.0 pts",
          "Indicative reported-distribution yield: 13.87%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.77x",
            "note": "Cheapness Trap Risk"
          },
          {
            "label": "Discount To NAV",
            "value": "22.71%",
            "note": "Gap vs same-strategy median: -6.0 pts"
          }
        ],
        "snapshot": {
          "price": 10.96,
          "navPerShare": 14.18,
          "priceToNav": 0.77,
          "discountToNavPct": 22.71,
          "dividendYieldPct": 13.87,
          "relativeStrategyDiscountPct": -6.01,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": "Mar 30, 2026, 4:00 PM EDT - Market closed"
        }
      }
    },
    {
      "bdcName": "MAIN STREET CAPITAL CORP",
      "ticker": "MAIN",
      "strategyTag": "lower_middle_market",
      "visibleFairValueBn": 5.01,
      "visibleBorrowerCount": 168,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "1.55x",
          "note": "Not Obviously Cheap"
        },
        {
          "label": "Discount To NAV",
          "value": "-54.97%",
          "note": "Gap vs same-strategy median: -67.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "Pending fuller sector map",
          "note": "Pending fuller sector map"
        },
        {
          "label": "Sector HHI",
          "value": "0.0",
          "note": "0 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "21.83%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "168",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "78.87%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "128",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$4.10",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 3.69,
      "top10VisibleSharePct": 21.83,
      "sectorTotalFairValueBn": 0.0,
      "topSectorName": "Pending fuller sector map",
      "topSectorSharePct": 0.0,
      "sectorHhi": 0.0,
      "sectorCount": 0,
      "sectorExposure": [],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "78.87% of visible FV sits in borrowers also held by other public BDCs",
        "detail": "Use this to separate idiosyncratic positions from crowding that may unwind across multiple listed lenders at once. Overlap now uses alias-normalized borrower keys rather than exact issuer strings only.",
        "metrics": [
          "Shared visible FV: 78.87%",
          "Shared borrowers: 128",
          "3+ holder borrowers: 16",
          "Top shared borrower: Mission Critical Group (3 holders)"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "78.87%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "128",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [
          {
            "issuer": "Mission Critical Group",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 138.69,
            "ownFairValueMm": 96.13,
            "otherTickers": "CSWC, MSIF"
          },
          {
            "issuer": "BP Loenbro Holdings Inc",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 106.48,
            "ownFairValueMm": 66.82,
            "otherTickers": "CSWC, MSIF"
          },
          {
            "issuer": "Logix Acquisition Company LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 70.1,
            "ownFairValueMm": 46.34,
            "otherTickers": "CSWC, MSIF"
          },
          {
            "issuer": "ITA Holdings Group LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 96.06,
            "ownFairValueMm": 33.36,
            "otherTickers": "CSWC, MSIF"
          },
          {
            "issuer": "ArborWorks LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 51.27,
            "ownFairValueMm": 29.82,
            "otherTickers": "CSWC, MSIF"
          },
          {
            "issuer": "Escalent Inc",
            "industry": "Professional Services",
            "holderCount": 3,
            "sharedFairValueMm": 46.91,
            "ownFairValueMm": 27.78,
            "otherTickers": "MFIC, MSIF"
          },
          {
            "issuer": "Microbe Formulas LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 39.13,
            "ownFairValueMm": 24.88,
            "otherTickers": "CSWC, MSIF"
          },
          {
            "issuer": "ATS Operating LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 39.33,
            "ownFairValueMm": 16.09,
            "otherTickers": "CSWC, MSIF"
          },
          {
            "issuer": "Bond Brand Loyalty ULC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 44.93,
            "ownFairValueMm": 15.07,
            "otherTickers": "CSWC, MSIF"
          },
          {
            "issuer": "Implus Footcare LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 103.79,
            "ownFairValueMm": 11.28,
            "otherTickers": "ARCC, MSIF"
          },
          {
            "issuer": "Ignite Visibility LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 66.94,
            "ownFairValueMm": 9.38,
            "otherTickers": "CSWC, MSIF"
          },
          {
            "issuer": "KMS LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 23.45,
            "ownFairValueMm": 8.38,
            "otherTickers": "CSWC, MSIF"
          }
        ],
        "snapshot": {
          "overlapSharePct": 78.87,
          "sharedBorrowerCount": 128,
          "threePlusBorrowerCount": 16
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No latest-batch PIK share extracted yet",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: Pending",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": null,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported NII covers distribution at 0.97x before PIK adjustment",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $4.10",
          "Reported distribution / share: $4.23",
          "Reported cover: 0.97x",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$4.10",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.97,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "Current sector concentration pending fuller extraction",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 21.83%",
            "Top visible borrower: 3.69%",
            "Sector HHI: 0.0",
            "Cross-BDC overlap share: 78.87%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "lower middle market",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No latest-batch PIK share extracted yet",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: Pending",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported NII covers distribution at 0.97x before PIK adjustment",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $4.10",
            "Reported distribution / share: $4.23",
            "Reported cover: 0.97x",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 1.55x / -54.97% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $51.65",
            "NAV / share: $33.33",
            "Discount to NAV: -54.97%",
            "Same-strategy median P / NAV: 0.88x",
            "Gap vs same-strategy median: -67.0 pts",
            "Gap vs broad BDC median: -81.7 pts",
            "Indicative reported-distribution yield: 8.19%"
          ]
        }
      ],
      "crowdingRows": [
        {
          "issuer": "Mission Critical Group",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 138.69,
          "ownFairValueMm": 96.13,
          "otherTickers": "CSWC, MSIF"
        },
        {
          "issuer": "BP Loenbro Holdings Inc",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 106.48,
          "ownFairValueMm": 66.82,
          "otherTickers": "CSWC, MSIF"
        },
        {
          "issuer": "Logix Acquisition Company LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 70.1,
          "ownFairValueMm": 46.34,
          "otherTickers": "CSWC, MSIF"
        },
        {
          "issuer": "ITA Holdings Group LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 96.06,
          "ownFairValueMm": 33.36,
          "otherTickers": "CSWC, MSIF"
        },
        {
          "issuer": "ArborWorks LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 51.27,
          "ownFairValueMm": 29.82,
          "otherTickers": "CSWC, MSIF"
        },
        {
          "issuer": "Escalent Inc",
          "industry": "Professional Services",
          "holderCount": 3,
          "sharedFairValueMm": 46.91,
          "ownFairValueMm": 27.78,
          "otherTickers": "MFIC, MSIF"
        },
        {
          "issuer": "Microbe Formulas LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 39.13,
          "ownFairValueMm": 24.88,
          "otherTickers": "CSWC, MSIF"
        },
        {
          "issuer": "ATS Operating LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 39.33,
          "ownFairValueMm": 16.09,
          "otherTickers": "CSWC, MSIF"
        },
        {
          "issuer": "Bond Brand Loyalty ULC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 44.93,
          "ownFairValueMm": 15.07,
          "otherTickers": "CSWC, MSIF"
        },
        {
          "issuer": "Implus Footcare LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 103.79,
          "ownFairValueMm": 11.28,
          "otherTickers": "ARCC, MSIF"
        },
        {
          "issuer": "Ignite Visibility LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 66.94,
          "ownFairValueMm": 9.38,
          "otherTickers": "CSWC, MSIF"
        },
        {
          "issuer": "KMS LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 23.45,
          "ownFairValueMm": 8.38,
          "otherTickers": "CSWC, MSIF"
        }
      ],
      "trendRows": [],
      "positions": [
        {
          "issuer": "Gamber-Johnson Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 184.73,
          "cost": 88.52,
          "rowCount": 1
        },
        {
          "issuer": "Bolder Panther Group LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 132.24,
          "cost": 114.8,
          "rowCount": 1
        },
        {
          "issuer": "Flame King Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 120.63,
          "cost": 75.81,
          "rowCount": 1
        },
        {
          "issuer": "OMi Topco LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 106.9,
          "cost": 30.04,
          "rowCount": 1
        },
        {
          "issuer": "Cody Pools Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 99.96,
          "cost": 42.57,
          "rowCount": 1
        },
        {
          "issuer": "Mission Critical Group",
          "industry": "Unlabeled in current extract",
          "fairValue": 96.13,
          "cost": 80.28,
          "rowCount": 1
        },
        {
          "issuer": "Creative Foam Corporation",
          "industry": "Unlabeled in current extract",
          "fairValue": 94.89,
          "cost": 93.76,
          "rowCount": 1
        },
        {
          "issuer": "GRT Rubber Technologies LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 90.0,
          "cost": 56.66,
          "rowCount": 1
        },
        {
          "issuer": "SI East LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 86.29,
          "cost": 70.53,
          "rowCount": 1
        },
        {
          "issuer": "Chamberlin Holding LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 81.72,
          "cost": 54.95,
          "rowCount": 1
        },
        {
          "issuer": "Trinity Medical Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 80.44,
          "cost": 80.44,
          "rowCount": 1
        },
        {
          "issuer": "Hawk Ridge Systems LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 76.17,
          "cost": 51.48,
          "rowCount": 1
        },
        {
          "issuer": "Victory Energy Operations LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 72.11,
          "cost": 71.2,
          "rowCount": 1
        },
        {
          "issuer": "ZRG Partners LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 71.4,
          "cost": 70.28,
          "rowCount": 1
        },
        {
          "issuer": "Xenon Arc Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 71.18,
          "cost": 70.53,
          "rowCount": 1
        },
        {
          "issuer": "BP Loenbro Holdings Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 66.82,
          "cost": 58.75,
          "rowCount": 1
        },
        {
          "issuer": "Centre Technologies Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 66.8,
          "cost": 30.44,
          "rowCount": 1
        },
        {
          "issuer": "South Coast Terminals Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 64.81,
          "cost": 64.27,
          "rowCount": 1
        },
        {
          "issuer": "IG Investor LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 64.69,
          "cost": 50.87,
          "rowCount": 1
        },
        {
          "issuer": "Richardson Sales Solutions",
          "industry": "Unlabeled in current extract",
          "fairValue": 56.07,
          "cost": 55.12,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Not Obviously Cheap",
        "headline": "The name may be solid, but the current market discount is not large enough on this static view",
        "bullPoints": [
          "No positive non-accrual flag appears in the latest structured extract.",
          "No current borrower overlap was found against the known LMT / distress watchlist.",
          "Visible concentration is not extreme: top sector share is 0.00% and sector HHI is 0.0.",
          "Indicative reported-distribution yield is 8.19%."
        ],
        "bearPoints": [
          "It already trades richer than the same-strategy median by 67.0 pts.",
          "78.87% of visible borrower fair value overlaps with other public BDCs."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ],
        "riskScore": 1,
        "qualityPoints": 1,
        "valuationPoints": -2,
        "shortlistScore": 1,
        "dataCoverageCount": 2,
        "dataConfidence": "Low",
        "relativeStrategyDiscountPct": -67.04,
        "relativeBroadDiscountPct": -81.69
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 1.55x / -54.97% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $51.65",
          "NAV / share: $33.33",
          "Discount to NAV: -54.97%",
          "Same-strategy median P / NAV: 0.88x",
          "Gap vs same-strategy median: -67.0 pts",
          "Gap vs broad BDC median: -81.7 pts",
          "Indicative reported-distribution yield: 8.19%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "1.55x",
            "note": "Not Obviously Cheap"
          },
          {
            "label": "Discount To NAV",
            "value": "-54.97%",
            "note": "Gap vs same-strategy median: -67.0 pts"
          }
        ],
        "snapshot": {
          "price": 51.65,
          "navPerShare": 33.33,
          "priceToNav": 1.55,
          "discountToNavPct": -54.97,
          "dividendYieldPct": 8.19,
          "relativeStrategyDiscountPct": -67.04,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "NEW MOUNTAIN FINANCE CORP",
      "ticker": "NMFC",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 2.38,
      "visibleBorrowerCount": 77,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.66x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "33.85%",
          "note": "Gap vs same-strategy median: 5.1 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "19.2% share"
        },
        {
          "label": "Sector HHI",
          "value": "1283.9",
          "note": "15 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "41.99%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "77",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "7.56%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "7",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "9.23%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "1.00x",
          "note": "tight"
        },
        {
          "label": "NII / Share",
          "value": "$1.28",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.76%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "2",
          "note": "Known LMT / SD cases in the current extract"
        }
      ],
      "topBorrowerSharePct": 6.73,
      "top10VisibleSharePct": 41.99,
      "sectorTotalFairValueBn": 2.74,
      "topSectorName": "software",
      "topSectorSharePct": 19.2,
      "sectorHhi": 1283.9,
      "sectorCount": 15,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 0.53,
          "sharePct": 19.2
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.52,
          "sharePct": 18.84
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.46,
          "sharePct": 16.91
        },
        {
          "industry": "funds_jvs",
          "fairValueBn": 0.28,
          "sharePct": 10.05
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.19,
          "sharePct": 7.03
        },
        {
          "industry": "technology",
          "fairValueBn": 0.17,
          "sharePct": 6.28
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.16,
          "sharePct": 5.78
        },
        {
          "industry": "other",
          "fairValueBn": 0.12,
          "sharePct": 4.32
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "7.56% of visible FV sits in borrowers also held by other public BDCs",
        "detail": "Use this to separate idiosyncratic positions from crowding that may unwind across multiple listed lenders at once. Overlap now uses alias-normalized borrower keys rather than exact issuer strings only.",
        "metrics": [
          "Shared visible FV: 7.56%",
          "Shared borrowers: 7",
          "3+ holder borrowers: 0",
          "Top shared borrower: UniTek Global Services Inc (2 holders)"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "7.56%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "7",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [
          {
            "issuer": "UniTek Global Services Inc",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 82.57,
            "ownFairValueMm": 73.18,
            "otherTickers": "MAIN"
          },
          {
            "issuer": "MRI Software LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 47.65,
            "ownFairValueMm": 37.45,
            "otherTickers": "ARCC"
          },
          {
            "issuer": "PetVet Care Centers LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 141.2,
            "ownFairValueMm": 27.0,
            "otherTickers": "ARCC"
          },
          {
            "issuer": "Viper Bidco Inc",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 34.86,
            "ownFairValueMm": 18.36,
            "otherTickers": "ARCC"
          },
          {
            "issuer": "Convey Health Solutions Inc",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 13.22,
            "ownFairValueMm": 11.52,
            "otherTickers": "ARCC"
          },
          {
            "issuer": "Firebird Acquisition Corp Inc",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 17.78,
            "ownFairValueMm": 10.08,
            "otherTickers": "ARCC"
          },
          {
            "issuer": "Mai Capital Management Intermediate LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 17.64,
            "ownFairValueMm": 2.04,
            "otherTickers": "ARCC"
          }
        ],
        "snapshot": {
          "overlapSharePct": 7.56,
          "sharedBorrowerCount": 7,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 9.23% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 9.23%",
          "PIK income: $30.2m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "9.23%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 9.23,
          "pikIncomeUsd": 30202000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 1.00x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.28",
          "Reported distribution / share: $1.17",
          "Reported cover: 1.10x",
          "Ex-PIK NII proxy / share: $1.17",
          "Ex-PIK cover proxy: 1.00x",
          "PIK share input: 9.23%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "1.00x",
            "note": "tight"
          },
          {
            "label": "NII / Share",
            "value": "$1.28",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.1,
          "exPikCoverageRatio": 1.0,
          "status": "tight"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Watchlist live",
          "tone": "partial"
        },
        "headline": "1 current watchlist issuers / 0.76% of visible fair value",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Matched issuers: 1",
          "Matched cases: 2",
          "High-impact cases: 2",
          "Matched fair value: $18.1m",
          "Visible FV share: 0.76%",
          "Worst observed recovery hit: -55 pts"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.76%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "2",
            "note": "Known LMT / SD cases in the current extract"
          }
        ],
        "matchCases": [
          {
            "issuer": "TMK Hawk Parent, Corp.",
            "caseType": "Priming / uptier",
            "eventDate": "2020-09-01",
            "recoveryHit": "-55 pts",
            "source": "S&P Demystifying Loan Liability Management Transactions"
          },
          {
            "issuer": "TMK Hawk Parent, Corp.",
            "caseType": "Priming / uptier",
            "eventDate": "2022-07-01",
            "recoveryHit": "-30 pts",
            "source": "S&P Demystifying Loan Liability Management Transactions"
          }
        ],
        "snapshot": {
          "matchedSharePct": 0.76,
          "matchedIssuers": 1,
          "matchedCases": 2,
          "highImpactCases": 2,
          "worstRecoveryChangePct": -55.0
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 19.2% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 41.99%",
            "Top visible borrower: 6.73%",
            "Sector HHI: 1283.9",
            "Cross-BDC overlap share: 7.56%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 9.23% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 9.23%",
            "PIK income: $30.2m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 1.00x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.28",
            "Reported distribution / share: $1.17",
            "Reported cover: 1.10x",
            "Ex-PIK NII proxy / share: $1.17",
            "Ex-PIK cover proxy: 1.00x",
            "PIK share input: 9.23%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Watchlist live",
            "tone": "partial"
          },
          "headline": "1 current watchlist issuers / 0.76% of visible fair value",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Matched issuers: 1",
            "Matched cases: 2",
            "High-impact cases: 2",
            "Matched fair value: $18.1m",
            "Visible FV share: 0.76%",
            "Worst observed recovery hit: -55 pts"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.66x / 33.85% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $7.62",
            "NAV / share: $11.52",
            "Discount to NAV: 33.85%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: 5.1 pts",
            "Gap vs broad BDC median: 7.1 pts",
            "Indicative reported-distribution yield: 15.35%"
          ]
        }
      ],
      "crowdingRows": [
        {
          "issuer": "UniTek Global Services Inc",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 82.57,
          "ownFairValueMm": 73.18,
          "otherTickers": "MAIN"
        },
        {
          "issuer": "MRI Software LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 47.65,
          "ownFairValueMm": 37.45,
          "otherTickers": "ARCC"
        },
        {
          "issuer": "PetVet Care Centers LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 141.2,
          "ownFairValueMm": 27.0,
          "otherTickers": "ARCC"
        },
        {
          "issuer": "Viper Bidco Inc",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 34.86,
          "ownFairValueMm": 18.36,
          "otherTickers": "ARCC"
        },
        {
          "issuer": "Convey Health Solutions Inc",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 13.22,
          "ownFairValueMm": 11.52,
          "otherTickers": "ARCC"
        },
        {
          "issuer": "Firebird Acquisition Corp Inc",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 17.78,
          "ownFairValueMm": 10.08,
          "otherTickers": "ARCC"
        },
        {
          "issuer": "Mai Capital Management Intermediate LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 17.64,
          "ownFairValueMm": 2.04,
          "otherTickers": "ARCC"
        }
      ],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Software",
          "topSectorSharePct": 27.44,
          "top3SectorSharePct": 59.78,
          "sectorHhi": 1511.9,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Software",
          "topSectorSharePct": 27.53,
          "top3SectorSharePct": 59.66,
          "sectorHhi": 1514.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Software",
          "topSectorSharePct": 26.98,
          "top3SectorSharePct": 59.42,
          "sectorHhi": 1497.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Software",
          "topSectorSharePct": 27.89,
          "top3SectorSharePct": 60.34,
          "sectorHhi": 1541.0,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Software",
          "topSectorSharePct": 19.2,
          "top3SectorSharePct": 54.95,
          "sectorHhi": 1298.3,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [
        {
          "issuer": "NMFC Senior Loan Program III LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 160.0,
          "cost": 200.0,
          "rowCount": 3
        },
        {
          "issuer": "New Benevis Topco LLC And New Benevis Holdco Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 154.46,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "New Benevis Holdco Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 124.02,
          "cost": 123.62,
          "rowCount": 1
        },
        {
          "issuer": "NMFC Senior Loan Program IV LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 112.4,
          "cost": 143.0,
          "rowCount": 3
        },
        {
          "issuer": "NM NL Holdings L P",
          "industry": "Unlabeled in current extract",
          "fairValue": 106.1,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "AAH Topco LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 83.56,
          "cost": 83.46,
          "rowCount": 1
        },
        {
          "issuer": "UniTek Global Services Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 73.18,
          "cost": 127.33,
          "rowCount": 2
        },
        {
          "issuer": "New Permian Holdco Inc And New Permian Holdco L L C",
          "industry": "Unlabeled in current extract",
          "fairValue": 63.83,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Associations Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 63.52,
          "cost": 63.21,
          "rowCount": 1
        },
        {
          "issuer": "GC Waves Holdings Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 57.15,
          "cost": 56.92,
          "rowCount": 1
        },
        {
          "issuer": "Einstein Parent Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 55.03,
          "cost": 55.09,
          "rowCount": 1
        },
        {
          "issuer": "iCIMS Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 51.92,
          "cost": 53.08,
          "rowCount": 1
        },
        {
          "issuer": "New Permian Holdco L L C",
          "industry": "Unlabeled in current extract",
          "fairValue": 51.83,
          "cost": 51.83,
          "rowCount": 1
        },
        {
          "issuer": "GS Acquisitionco Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 51.27,
          "cost": 51.2,
          "rowCount": 1
        },
        {
          "issuer": "Infogain Corporation",
          "industry": "Unlabeled in current extract",
          "fairValue": 42.67,
          "cost": 42.44,
          "rowCount": 1
        },
        {
          "issuer": "Deca Dental Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 42.42,
          "cost": 43.39,
          "rowCount": 1
        },
        {
          "issuer": "Foreside Financial Group LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 41.3,
          "cost": 41.15,
          "rowCount": 1
        },
        {
          "issuer": "TVG-Edmentum Holdings LLC And Edmentum Ultimate Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 40.37,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Foundational Education Group Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 39.34,
          "cost": 39.06,
          "rowCount": 1
        },
        {
          "issuer": "MRI Software LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 37.45,
          "cost": 37.41,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 33.85% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 5.1 pts on P/NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 7.56% of visible borrower fair value."
        ],
        "bearPoints": [
          "Visible borrowers intersect with 2 known LMT / distress case(s), covering 0.76% of visible fair value.",
          "2 matched case(s) sit in the high-impact recovery bucket."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ],
        "riskScore": 3,
        "qualityPoints": 2,
        "valuationPoints": 4,
        "shortlistScore": 7,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": 5.13,
        "relativeBroadDiscountPct": 7.14
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.66x / 33.85% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $7.62",
          "NAV / share: $11.52",
          "Discount to NAV: 33.85%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: 5.1 pts",
          "Gap vs broad BDC median: 7.1 pts",
          "Indicative reported-distribution yield: 15.35%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.66x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "33.85%",
            "note": "Gap vs same-strategy median: 5.1 pts"
          }
        ],
        "snapshot": {
          "price": 7.62,
          "navPerShare": 11.52,
          "priceToNav": 0.66,
          "discountToNavPct": 33.85,
          "dividendYieldPct": 15.35,
          "relativeStrategyDiscountPct": 5.13,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": "Mar 30, 2026, 4:00 PM EDT - Market closed"
        }
      }
    },
    {
      "bdcName": "CAPITAL SOUTHWEST CORP",
      "ticker": "CSWC",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 1.65,
      "visibleBorrowerCount": 116,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "1.28x",
          "note": "Not Obviously Cheap"
        },
        {
          "label": "Discount To NAV",
          "value": "-28.24%",
          "note": "Gap vs same-strategy median: -57.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "healthcare",
          "note": "12.31% share"
        },
        {
          "label": "Sector HHI",
          "value": "599.8",
          "note": "29 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "24.54%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "116",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "14.92%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "15",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$1.81",
          "note": "reported nii per share before taxes"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 3.3,
      "top10VisibleSharePct": 24.54,
      "sectorTotalFairValueBn": 2.07,
      "topSectorName": "healthcare",
      "topSectorSharePct": 12.31,
      "sectorHhi": 599.8,
      "sectorCount": 29,
      "sectorExposure": [
        {
          "industry": "healthcare",
          "fairValueBn": 0.25,
          "sharePct": 12.31
        },
        {
          "industry": "other",
          "fairValueBn": 0.19,
          "sharePct": 9.28
        },
        {
          "industry": "media_telecom",
          "fairValueBn": 0.19,
          "sharePct": 9.13
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.18,
          "sharePct": 8.7
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.12,
          "sharePct": 5.92
        },
        {
          "industry": "consumer_staples",
          "fairValueBn": 0.12,
          "sharePct": 5.82
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.09,
          "sharePct": 4.57
        },
        {
          "industry": "financials",
          "fairValueBn": 0.08,
          "sharePct": 3.95
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "14.92% of visible FV sits in borrowers also held by other public BDCs",
        "detail": "Use this to separate idiosyncratic positions from crowding that may unwind across multiple listed lenders at once. Overlap now uses alias-normalized borrower keys rather than exact issuer strings only.",
        "metrics": [
          "Shared visible FV: 14.92%",
          "Shared borrowers: 15",
          "3+ holder borrowers: 14",
          "Top shared borrower: ITA Holdings Group LLC (3 holders)"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "14.92%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "15",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [
          {
            "issuer": "ITA Holdings Group LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 96.06,
            "ownFairValueMm": 54.35,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "Ignite Visibility LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 66.94,
            "ownFairValueMm": 41.93,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "Island Pump and Tank LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 50.9,
            "ownFairValueMm": 37.73,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "ATS Operating LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 39.33,
            "ownFairValueMm": 21.0,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "Bond Brand Loyalty ULC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 44.93,
            "ownFairValueMm": 20.35,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "BP Loenbro Holdings Inc",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 106.48,
            "ownFairValueMm": 18.34,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "Mission Critical Group",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 138.69,
            "ownFairValueMm": 13.38,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "Microbe Formulas LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 39.13,
            "ownFairValueMm": 11.25,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "Dynamic Communities LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 20.07,
            "ownFairValueMm": 9.7,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "ArborWorks LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 51.27,
            "ownFairValueMm": 5.61,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "KMS LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 23.45,
            "ownFairValueMm": 4.59,
            "otherTickers": "MAIN, MSIF"
          },
          {
            "issuer": "Logix Acquisition Company LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 70.1,
            "ownFairValueMm": 2.19,
            "otherTickers": "MAIN, MSIF"
          }
        ],
        "snapshot": {
          "overlapSharePct": 14.92,
          "sharedBorrowerCount": 15,
          "threePlusBorrowerCount": 14
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No latest-batch PIK share extracted yet",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: Pending",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": null,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported NII covers distribution at 0.94x before PIK adjustment",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.81",
          "Reported distribution / share: $1.92",
          "Reported cover: 0.94x",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$1.81",
            "note": "reported nii per share before taxes"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.94,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "healthcare 12.31% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 24.54%",
            "Top visible borrower: 3.3%",
            "Sector HHI: 599.8",
            "Cross-BDC overlap share: 14.92%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No latest-batch PIK share extracted yet",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: Pending",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported NII covers distribution at 0.94x before PIK adjustment",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.81",
            "Reported distribution / share: $1.92",
            "Reported cover: 0.94x",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 1.28x / -28.24% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $21.48",
            "NAV / share: $16.75",
            "Discount to NAV: -28.24%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: -57.0 pts",
            "Gap vs broad BDC median: -55.0 pts",
            "Indicative reported-distribution yield: 8.94%"
          ]
        }
      ],
      "crowdingRows": [
        {
          "issuer": "ITA Holdings Group LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 96.06,
          "ownFairValueMm": 54.35,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "Ignite Visibility LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 66.94,
          "ownFairValueMm": 41.93,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "Island Pump and Tank LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 50.9,
          "ownFairValueMm": 37.73,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "ATS Operating LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 39.33,
          "ownFairValueMm": 21.0,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "Bond Brand Loyalty ULC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 44.93,
          "ownFairValueMm": 20.35,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "BP Loenbro Holdings Inc",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 106.48,
          "ownFairValueMm": 18.34,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "Mission Critical Group",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 138.69,
          "ownFairValueMm": 13.38,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "Microbe Formulas LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 39.13,
          "ownFairValueMm": 11.25,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "Dynamic Communities LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 20.07,
          "ownFairValueMm": 9.7,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "ArborWorks LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 51.27,
          "ownFairValueMm": 5.61,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "KMS LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 23.45,
          "ownFairValueMm": 4.59,
          "otherTickers": "MAIN, MSIF"
        },
        {
          "issuer": "Logix Acquisition Company LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 70.1,
          "ownFairValueMm": 2.19,
          "otherTickers": "MAIN, MSIF"
        }
      ],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 19.88,
          "top3SectorSharePct": 54.15,
          "sectorHhi": 1338.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 18.34,
          "top3SectorSharePct": 50.84,
          "sectorHhi": 1303.8,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Healthcare",
          "topSectorSharePct": 17.9,
          "top3SectorSharePct": 49.25,
          "sectorHhi": 1291.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Healthcare",
          "topSectorSharePct": 18.1,
          "top3SectorSharePct": 49.79,
          "sectorHhi": 1309.5,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 19.97,
          "top3SectorSharePct": 50.47,
          "sectorHhi": 1349.0,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [
        {
          "issuer": "ITA Holdings Group LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 54.35,
          "cost": 52.28,
          "rowCount": 1
        },
        {
          "issuer": "FOOD PHARMA SUBSIDIARY HOLDINGS LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 42.59,
          "cost": 42.27,
          "rowCount": 1
        },
        {
          "issuer": "IGNITE VISIBILITY LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 41.93,
          "cost": 41.62,
          "rowCount": 1
        },
        {
          "issuer": "CLUTCH INC",
          "industry": "Unlabeled in current extract",
          "fairValue": 41.59,
          "cost": 41.54,
          "rowCount": 1
        },
        {
          "issuer": "Winter Services Operations LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 40.8,
          "cost": 40.27,
          "rowCount": 1
        },
        {
          "issuer": "ITA HOLDINGS GROUP LLC Equity Investments",
          "industry": "Unlabeled in current extract",
          "fairValue": 40.76,
          "cost": 5.83,
          "rowCount": 1
        },
        {
          "issuer": "ISLAND PUMP AND TANK LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 37.73,
          "cost": 39.67,
          "rowCount": 1
        },
        {
          "issuer": "Tru Fragrance & Beauty LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 35.97,
          "cost": 35.43,
          "rowCount": 1
        },
        {
          "issuer": "SUREKAP LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 34.36,
          "cost": 37.91,
          "rowCount": 1
        },
        {
          "issuer": "NEUROPSYCHIATRIC HOSPITALS LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 33.71,
          "cost": 33.59,
          "rowCount": 1
        },
        {
          "issuer": "LGM PHARMA LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 33.67,
          "cost": 33.45,
          "rowCount": 1
        },
        {
          "issuer": "Revo Brands INC",
          "industry": "Unlabeled in current extract",
          "fairValue": 31.63,
          "cost": 33.11,
          "rowCount": 1
        },
        {
          "issuer": "SERVERLIFT LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 30.5,
          "cost": 30.24,
          "rowCount": 1
        },
        {
          "issuer": "FS VECTOR LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 30.0,
          "cost": 29.63,
          "rowCount": 1
        },
        {
          "issuer": "GRAVITIQ LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 28.58,
          "cost": 26.99,
          "rowCount": 1
        },
        {
          "issuer": "360 QUOTE TOPCO LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 28.55,
          "cost": 28.39,
          "rowCount": 1
        },
        {
          "issuer": "VP MOVE PURCHASER INC",
          "industry": "Unlabeled in current extract",
          "fairValue": 28.21,
          "cost": 28.29,
          "rowCount": 1
        },
        {
          "issuer": "Air Conditioning Specialist Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 28.21,
          "cost": 28.22,
          "rowCount": 1
        },
        {
          "issuer": "C&M CONVEYOR INC",
          "industry": "Unlabeled in current extract",
          "fairValue": 28.13,
          "cost": 28.49,
          "rowCount": 1
        },
        {
          "issuer": "AMERICAN PET RESORT LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 27.98,
          "cost": 27.98,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Not Obviously Cheap",
        "headline": "The name may be solid, but the current market discount is not large enough on this static view",
        "bullPoints": [
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 14.92% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist.",
          "Visible concentration is not extreme: top sector share is 12.31% and sector HHI is 599.8."
        ],
        "bearPoints": [
          "It already trades richer than the same-strategy median by 57.0 pts."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ],
        "riskScore": 0,
        "qualityPoints": 2,
        "valuationPoints": -2,
        "shortlistScore": 3,
        "dataCoverageCount": 2,
        "dataConfidence": "Low",
        "relativeStrategyDiscountPct": -56.96,
        "relativeBroadDiscountPct": -54.95
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 1.28x / -28.24% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $21.48",
          "NAV / share: $16.75",
          "Discount to NAV: -28.24%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: -57.0 pts",
          "Gap vs broad BDC median: -55.0 pts",
          "Indicative reported-distribution yield: 8.94%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "1.28x",
            "note": "Not Obviously Cheap"
          },
          {
            "label": "Discount To NAV",
            "value": "-28.24%",
            "note": "Gap vs same-strategy median: -57.0 pts"
          }
        ],
        "snapshot": {
          "price": 21.48,
          "navPerShare": 16.75,
          "priceToNav": 1.28,
          "discountToNavPct": -28.24,
          "dividendYieldPct": 8.94,
          "relativeStrategyDiscountPct": -56.96,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "TRINITY CAPITAL INC.",
      "ticker": "TRIN",
      "strategyTag": "venture_growth_lending",
      "visibleFairValueBn": 1.36,
      "visibleBorrowerCount": 79,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "1.07x",
          "note": "Not Obviously Cheap"
        },
        {
          "label": "Discount To NAV",
          "value": "-7.08%",
          "note": "Gap vs same-strategy median: 5.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "financials",
          "note": "14.31% share"
        },
        {
          "label": "Sector HHI",
          "value": "714.2",
          "note": "25 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "41.99%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "79",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "$20.7m",
          "note": "reported non-accrual cost"
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$2.08",
          "note": "reported nii per share"
        },
        {
          "label": "Maturity Coverage",
          "value": "52.91%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "18.89%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "0.52%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "46.09%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 6.33,
      "top10VisibleSharePct": 41.99,
      "sectorTotalFairValueBn": 2.55,
      "topSectorName": "financials",
      "topSectorSharePct": 14.31,
      "sectorHhi": 714.2,
      "sectorCount": 25,
      "sectorExposure": [
        {
          "industry": "financials",
          "fairValueBn": 0.37,
          "sharePct": 14.31
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.24,
          "sharePct": 9.48
        },
        {
          "industry": "software",
          "fairValueBn": 0.22,
          "sharePct": 8.73
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.22,
          "sharePct": 8.67
        },
        {
          "industry": "other",
          "fairValueBn": 0.18,
          "sharePct": 7.04
        },
        {
          "industry": "other",
          "fairValueBn": 0.17,
          "sharePct": 6.79
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.15,
          "sharePct": 5.89
        },
        {
          "industry": "real_estate",
          "fairValueBn": 0.13,
          "sharePct": 5.0
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No latest-batch PIK share extracted yet",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: Pending",
          "Non-accrual: $20.7m",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "$20.7m",
            "note": "reported non-accrual cost"
          }
        ],
        "nonAccrualHeadline": "Reported non-accrual cost $20.7m",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": null,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": true
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported NII covers distribution at 1.02x before PIK adjustment",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $2.08",
          "Reported distribution / share: $2.04",
          "Reported cover: 1.02x",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$2.08",
            "note": "reported nii per share"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.02,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 7.29% / 24m wall 18.89% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 52.91% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 52.91%",
          "12m wall: 7.29%",
          "24m wall: 18.89%",
          "Weighted avg maturity: 3.53y",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "52.91%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "18.89%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Portfolio Company Debt Securities- United States Finance and Insurance Slope Tech, Inc. Type...",
            "fullLabel": "Portfolio Company Debt Securities- United States Finance and Insurance Slope Tech, Inc. Type of Investment Secured Loan Investment Date October 5, 2022 Maturity Date February 27, 2026 Interest Rate Variable interest rate SOFR 1 Month Term + 11.8% or Floor",
            "maturityDate": "2026-02-27",
            "fairValueMm": 4.36,
            "bucket": "within_12m"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Education Technology Yellowbrick Learning, I...",
            "fullLabel": "Portfolio Company Debt Securities- United States Education Technology Yellowbrick Learning, Inc. Type of Investment Secured Loan Investment Date February 1, 2021 Maturity Date March 1, 2026 Interest Rate Fixed interest rate 2.0%",
            "maturityDate": "2026-03-01",
            "fairValueMm": 6.92,
            "bucket": "within_12m"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Education Technology Yellowbrick Learning, I...",
            "fullLabel": "Portfolio Company Debt Securities- United States Education Technology Yellowbrick Learning, Inc. Type of Investment Secured Loan Investment Date August 10, 2021 Maturity Date March 1, 2026 Interest Rate Fixed interest rate 2.0%",
            "maturityDate": "2026-03-01",
            "fairValueMm": 2.31,
            "bucket": "within_12m"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Artificial Intelligence & Automation Applied...",
            "fullLabel": "Portfolio Company Debt Securities- United States Artificial Intelligence & Automation Applied Digital Corporation Type of Investment Equipment Financing Investment Date March 25, 2024 Maturity Date March 1, 2026 Interest Rate Fixed interest rate 19.0%",
            "maturityDate": "2026-03-01",
            "fairValueMm": 1.55,
            "bucket": "within_12m"
          },
          {
            "label": "Portfolio Company Warrant Investments- United States Healthcare Technology Hospitalists Now,...",
            "fullLabel": "Portfolio Company Warrant Investments- United States Healthcare Technology Hospitalists Now, Inc. Type of Investment Warrant Investment Date January 16, 2020 Expiration Date March 30, 2026 Series Preferred Series D-2",
            "maturityDate": "2026-03-30",
            "fairValueMm": 0.02,
            "bucket": "within_12m"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Transportation Technology NextCar Holding Co...",
            "fullLabel": "Portfolio Company Debt Securities- United States Transportation Technology NextCar Holding Company, Inc. Type of Investment Secured Loan Investment Date November 4, 2025 Maturity Date March 31, 2026 Interest Rate Fixed interest rate 10.0%",
            "maturityDate": "2026-03-31",
            "fairValueMm": 1.93,
            "bucket": "within_12m"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Connectivity Vertical Communications, Inc. T...",
            "fullLabel": "Portfolio Company Debt Securities- United States Connectivity Vertical Communications, Inc. Type of Investment Secured Loan Investment Date July 16, 2025 Maturity Date March 31, 2026 Interest Rate Fixed interest rate 11.5%",
            "maturityDate": "2026-03-31",
            "fairValueMm": 0.8,
            "bucket": "within_12m"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Connectivity Vertical Communications, Inc. T...",
            "fullLabel": "Portfolio Company Debt Securities- United States Connectivity Vertical Communications, Inc. Type of Investment Secured Loan Investment Date September 9, 2025 Maturity Date March 31, 2026 Interest Rate Fixed interest rate 11.5%",
            "maturityDate": "2026-03-31",
            "fairValueMm": 0.4,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 52.91,
          "wall12mPct": 7.29,
          "wall24mPct": 18.89,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "0.52% extension-like / 16.44% repaid-exited / 46.09% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 161",
          "Historically near-term fair value: $412.4m",
          "Extension-like share: 0.52%",
          "Any repricing share: 0.00%",
          "Repaid / exited share: 16.44%",
          "Still near-term share: 46.09%",
          "Avg extension delta: 2.06y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "0.52%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "46.09%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Portfolio Company Debt Securities- United States Real Estate Technology...",
            "fullLabel": "Portfolio Company Debt Securities- United States Real Estate Technology Maxwell Financial Labs, Inc. Type of Investment Secured Loan Investment Date September 30, 2021 Maturity Date July 1, 2026 Interest Rate Variable interest rate Prime + 6.8% or Floor r",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$14.3m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Artificial Intelligenc...",
            "fullLabel": "Portfolio Company Debt Securities- United States Artificial Intelligence & Automation Cirrascale Cloud Services, LLC Type of Investment Equipment Financing Investment Date June 27, 2024 Maturity Date September 1, 2026 Interest Rate Fixed interest rate 12.",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$11.7m",
            "deltaDisplay": "term -0.24y",
            "confidence": "High"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Finance and Insurance...",
            "fullLabel": "Portfolio Company Debt Securities- United States Finance and Insurance Busbot, Inc. Type of Investment Secured Loan Investment Date April 1, 2024 Maturity Date October 1, 2026 Interest Rate Variable interest rate SOFR 1 Month Term + 11.5%",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repaid or exited",
            "fairValueDisplay": "$10.2m",
            "deltaDisplay": "No material delta extracted",
            "confidence": "Low"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Artificial Intelligenc...",
            "fullLabel": "Portfolio Company Debt Securities- United States Artificial Intelligence & Automation Applied Digital Corporation Type of Investment Equipment Financing Investment Date April 24, 2024 Maturity Date April 1, 2026 Interest Rate Fixed interest rate 19.0%",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$9.0m",
            "deltaDisplay": "term -0.22y",
            "confidence": "High"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Biotechnology Pendulum...",
            "fullLabel": "Portfolio Company Debt Securities- United States Biotechnology Pendulum Therapeutics, Inc. Type of Investment Secured Loan Investment Date February 1, 2024 Maturity Date July 1, 2026 Interest Rate Variable interest rate Prime + 6.8% or Floor rate 10.0%",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$5.9m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Food and Agriculture T...",
            "fullLabel": "Portfolio Company Debt Securities- United States Food and Agriculture Technologies DrinkPak, LLC Type of Investment Equipment Financing Investment Date February 17, 2023 Maturity Date September 1, 2026 Interest Rate Fixed interest rate 12.9%",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$5.2m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Biotechnology Pendulum...",
            "fullLabel": "Portfolio Company Debt Securities- United States Biotechnology Pendulum Therapeutics, Inc. Type of Investment Secured Loan Investment Date June 17, 2022 Maturity Date July 1, 2026 Interest Rate Variable interest rate Prime + 6.8% or Floor rate 10.0%",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$5.0m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Portfolio Company Debt Securities- United States Biotechnology Pendulum...",
            "fullLabel": "Portfolio Company Debt Securities- United States Biotechnology Pendulum Therapeutics, Inc. Type of Investment Secured Loan Investment Date May 6, 2022 Maturity Date July 1, 2026 Interest Rate Variable interest rate Prime + 6.8% or Floor rate 10.0%",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$5.0m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          }
        ],
        "snapshot": {
          "eventCount": 161,
          "extensionLikeSharePct": 0.52,
          "repricedAnySharePct": 0.0,
          "repaidSharePct": 16.44,
          "remainsSharePct": 46.09,
          "avgExtensionYears": 2.06
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "financials 14.31% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 41.99%",
            "Top visible borrower: 6.33%",
            "Sector HHI: 714.2",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "venture growth lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No latest-batch PIK share extracted yet",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: Pending",
            "Non-accrual: $20.7m",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported NII covers distribution at 1.02x before PIK adjustment",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $2.08",
            "Reported distribution / share: $2.04",
            "Reported cover: 1.02x",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 7.29% / 24m wall 18.89% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 52.91% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 52.91%",
            "12m wall: 7.29%",
            "24m wall: 18.89%",
            "Weighted avg maturity: 3.53y",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "0.52% extension-like / 16.44% repaid-exited / 46.09% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 161",
            "Historically near-term fair value: $412.4m",
            "Extension-like share: 0.52%",
            "Any repricing share: 0.00%",
            "Repaid / exited share: 16.44%",
            "Still near-term share: 46.09%",
            "Avg extension delta: 2.06y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 1.07x / -7.08% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $14.37",
            "NAV / share: $13.42",
            "Discount to NAV: -7.08%",
            "Same-strategy median P / NAV: 1.12x",
            "Gap vs same-strategy median: 5.0 pts",
            "Gap vs broad BDC median: -33.8 pts",
            "Indicative reported-distribution yield: 14.20%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2025-06-30",
          "topSector": "Other",
          "topSectorSharePct": 28.67,
          "top3SectorSharePct": 71.61,
          "sectorHhi": 2036.6,
          "wall12mSharePct": 6.15,
          "wall24mSharePct": 25.02
        },
        {
          "period": "2025-09-30",
          "topSector": "Other",
          "topSectorSharePct": 30.33,
          "top3SectorSharePct": 72.74,
          "sectorHhi": 2095.5,
          "wall12mSharePct": 5.21,
          "wall24mSharePct": 18.96
        },
        {
          "period": "2025-12-31",
          "topSector": "Other",
          "topSectorSharePct": 30.48,
          "top3SectorSharePct": 72.68,
          "sectorHhi": 2112.0,
          "wall12mSharePct": 7.29,
          "wall24mSharePct": 18.89
        }
      ],
      "positions": [
        {
          "issuer": "Commonwealth Fusion Systems L L C",
          "industry": "Green Technology",
          "fairValue": 86.37,
          "cost": 85.86,
          "rowCount": 1
        },
        {
          "issuer": "Tilt Finance Inc",
          "industry": "Finance And Insurance",
          "fairValue": 70.78,
          "cost": 59.83,
          "rowCount": 2
        },
        {
          "issuer": "Astranis Space Technology Corporation",
          "industry": "Space Technology",
          "fairValue": 66.16,
          "cost": 55.69,
          "rowCount": 3
        },
        {
          "issuer": "Cellares Corporation",
          "industry": "Other Healthcare Services",
          "fairValue": 60.53,
          "cost": 59.78,
          "rowCount": 1
        },
        {
          "issuer": "Uveye Inc",
          "industry": "Transportation Technology",
          "fairValue": 58.63,
          "cost": 58.23,
          "rowCount": 1
        },
        {
          "issuer": "Metabolon Inc",
          "industry": "Other Healthcare Services",
          "fairValue": 53.25,
          "cost": 52.78,
          "rowCount": 2
        },
        {
          "issuer": "Uniphore Technologies Inc",
          "industry": "Artificial Intelligence And Automation Member",
          "fairValue": 49.63,
          "cost": 49.2,
          "rowCount": 2
        },
        {
          "issuer": "Vital Connect Inc",
          "industry": "Medical Devices",
          "fairValue": 44.52,
          "cost": 43.5,
          "rowCount": 1
        },
        {
          "issuer": "CMR Surgical Limited",
          "industry": "Medical Devices",
          "fairValue": 42.13,
          "cost": 41.02,
          "rowCount": 2
        },
        {
          "issuer": "SOCi Inc",
          "industry": "SaaS",
          "fairValue": 40.96,
          "cost": 41.62,
          "rowCount": 1
        },
        {
          "issuer": "AST and Science LLC",
          "industry": "Connectivity",
          "fairValue": 39.92,
          "cost": 39.5,
          "rowCount": 1
        },
        {
          "issuer": "Xytech Systems LLC",
          "industry": "SaaS",
          "fairValue": 38.74,
          "cost": 38.85,
          "rowCount": 1
        },
        {
          "issuer": "Neurolens Inc",
          "industry": "Medical Devices",
          "fairValue": 35.56,
          "cost": 35.16,
          "rowCount": 1
        },
        {
          "issuer": "Beam Technologies Inc",
          "industry": "Finance And Insurance",
          "fairValue": 34.03,
          "cost": 34.02,
          "rowCount": 2
        },
        {
          "issuer": "Lightforce Orthodontics Inc",
          "industry": "Medical Devices",
          "fairValue": 33.77,
          "cost": 33.15,
          "rowCount": 2
        },
        {
          "issuer": "T M R W Life Sciences Inc",
          "industry": "Healthcare Technology",
          "fairValue": 29.93,
          "cost": 31.61,
          "rowCount": 2
        },
        {
          "issuer": "Pendulum Therapeutics Inc",
          "industry": "Biotechnology",
          "fairValue": 28.59,
          "cost": 28.02,
          "rowCount": 2
        },
        {
          "issuer": "Form Energy Inc",
          "industry": "Green Technology",
          "fairValue": 27.54,
          "cost": 27.16,
          "rowCount": 1
        },
        {
          "issuer": "Maple Raptor Acquisition Inc",
          "industry": "Real Estate Technology",
          "fairValue": 27.26,
          "cost": 26.73,
          "rowCount": 1
        },
        {
          "issuer": "Edeniq Inc",
          "industry": "Green Technology",
          "fairValue": 26.04,
          "cost": 0.01,
          "rowCount": 2
        }
      ],
      "screenAssessment": {
        "bucket": "Not Obviously Cheap",
        "headline": "The name may be solid, but the current market discount is not large enough on this static view",
        "bullPoints": [
          "It is cheaper than the same-strategy median by 5.0 pts on P/NAV.",
          "The 12m maturity wall looks manageable at 7.29%.",
          "A real share of prior pressure was cleared, with 16.44% repaid / exited.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value."
        ],
        "bearPoints": [
          "The latest extract includes a positive non-accrual flag."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Yield is elevated at 14.20%, so payout quality still needs dividend-coverage validation.",
          "Versus the broad public BDC median, the P/NAV gap is 33.8 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 3,
        "qualityPoints": 2,
        "valuationPoints": 1,
        "shortlistScore": 5,
        "dataCoverageCount": 5,
        "dataConfidence": "High",
        "relativeStrategyDiscountPct": 5.0,
        "relativeBroadDiscountPct": -33.79
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 1.07x / -7.08% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $14.37",
          "NAV / share: $13.42",
          "Discount to NAV: -7.08%",
          "Same-strategy median P / NAV: 1.12x",
          "Gap vs same-strategy median: 5.0 pts",
          "Gap vs broad BDC median: -33.8 pts",
          "Indicative reported-distribution yield: 14.20%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "1.07x",
            "note": "Not Obviously Cheap"
          },
          {
            "label": "Discount To NAV",
            "value": "-7.08%",
            "note": "Gap vs same-strategy median: 5.0 pts"
          }
        ],
        "snapshot": {
          "price": 14.37,
          "navPerShare": 13.42,
          "priceToNav": 1.07,
          "discountToNavPct": -7.08,
          "dividendYieldPct": 14.2,
          "relativeStrategyDiscountPct": 5.0,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "MSC INCOME FUND, INC.",
      "ticker": "MSIF",
      "strategyTag": "lower_middle_market",
      "visibleFairValueBn": 1.29,
      "visibleBorrowerCount": 126,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.77x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "22.97%",
          "note": "Gap vs same-strategy median: 10.9 pts"
        },
        {
          "label": "Top Sector",
          "value": "Pending fuller sector map",
          "note": "Pending fuller sector map"
        },
        {
          "label": "Sector HHI",
          "value": "0.0",
          "note": "0 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "25.04%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "126",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "100.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "126",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$1.41",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 3.59,
      "top10VisibleSharePct": 25.04,
      "sectorTotalFairValueBn": 0.0,
      "topSectorName": "Pending fuller sector map",
      "topSectorSharePct": 0.0,
      "sectorHhi": 0.0,
      "sectorCount": 0,
      "sectorExposure": [],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "100.0% of visible FV sits in borrowers also held by other public BDCs",
        "detail": "Use this to separate idiosyncratic positions from crowding that may unwind across multiple listed lenders at once. Overlap now uses alias-normalized borrower keys rather than exact issuer strings only.",
        "metrics": [
          "Shared visible FV: 100.00%",
          "Shared borrowers: 126",
          "3+ holder borrowers: 16",
          "Top shared borrower: Mission Critical Group (3 holders)"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "100.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "126",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [
          {
            "issuer": "Mission Critical Group",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 138.69,
            "ownFairValueMm": 29.17,
            "otherTickers": "CSWC, MAIN"
          },
          {
            "issuer": "Logix Acquisition Company LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 70.1,
            "ownFairValueMm": 21.58,
            "otherTickers": "CSWC, MAIN"
          },
          {
            "issuer": "BP Loenbro Holdings Inc",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 106.48,
            "ownFairValueMm": 21.32,
            "otherTickers": "CSWC, MAIN"
          },
          {
            "issuer": "ArborWorks LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 51.27,
            "ownFairValueMm": 15.84,
            "otherTickers": "CSWC, MAIN"
          },
          {
            "issuer": "Ignite Visibility LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 66.94,
            "ownFairValueMm": 15.63,
            "otherTickers": "CSWC, MAIN"
          },
          {
            "issuer": "KMS LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 23.45,
            "ownFairValueMm": 10.47,
            "otherTickers": "CSWC, MAIN"
          },
          {
            "issuer": "Implus Footcare LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 103.79,
            "ownFairValueMm": 10.31,
            "otherTickers": "ARCC, MAIN"
          },
          {
            "issuer": "Bond Brand Loyalty ULC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 44.93,
            "ownFairValueMm": 9.51,
            "otherTickers": "CSWC, MAIN"
          },
          {
            "issuer": "ITA Holdings Group LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 96.06,
            "ownFairValueMm": 8.34,
            "otherTickers": "CSWC, MAIN"
          },
          {
            "issuer": "Escalent Inc",
            "industry": "Professional Services",
            "holderCount": 3,
            "sharedFairValueMm": 46.91,
            "ownFairValueMm": 7.31,
            "otherTickers": "MAIN, MFIC"
          },
          {
            "issuer": "Island Pump and Tank LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 50.9,
            "ownFairValueMm": 6.59,
            "otherTickers": "CSWC, MAIN"
          },
          {
            "issuer": "Dynamic Communities LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 3,
            "sharedFairValueMm": 20.07,
            "ownFairValueMm": 5.19,
            "otherTickers": "CSWC, MAIN"
          }
        ],
        "snapshot": {
          "overlapSharePct": 100.0,
          "sharedBorrowerCount": 126,
          "threePlusBorrowerCount": 16
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No latest-batch PIK share extracted yet",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: Pending",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": null,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported NII covers distribution at 0.98x before PIK adjustment",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.41",
          "Reported distribution / share: $1.44",
          "Reported cover: 0.98x",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$1.41",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.98,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "Current sector concentration pending fuller extraction",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 25.04%",
            "Top visible borrower: 3.59%",
            "Sector HHI: 0.0",
            "Cross-BDC overlap share: 100.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "lower middle market",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No latest-batch PIK share extracted yet",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: Pending",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported NII covers distribution at 0.98x before PIK adjustment",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.41",
            "Reported distribution / share: $1.44",
            "Reported cover: 0.98x",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.77x / 22.97% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $12.21",
            "NAV / share: $15.85",
            "Discount to NAV: 22.97%",
            "Same-strategy median P / NAV: 0.88x",
            "Gap vs same-strategy median: 10.9 pts",
            "Gap vs broad BDC median: -3.7 pts",
            "Indicative reported-distribution yield: 11.79%"
          ]
        }
      ],
      "crowdingRows": [
        {
          "issuer": "Mission Critical Group",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 138.69,
          "ownFairValueMm": 29.17,
          "otherTickers": "CSWC, MAIN"
        },
        {
          "issuer": "Logix Acquisition Company LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 70.1,
          "ownFairValueMm": 21.58,
          "otherTickers": "CSWC, MAIN"
        },
        {
          "issuer": "BP Loenbro Holdings Inc",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 106.48,
          "ownFairValueMm": 21.32,
          "otherTickers": "CSWC, MAIN"
        },
        {
          "issuer": "ArborWorks LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 51.27,
          "ownFairValueMm": 15.84,
          "otherTickers": "CSWC, MAIN"
        },
        {
          "issuer": "Ignite Visibility LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 66.94,
          "ownFairValueMm": 15.63,
          "otherTickers": "CSWC, MAIN"
        },
        {
          "issuer": "KMS LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 23.45,
          "ownFairValueMm": 10.47,
          "otherTickers": "CSWC, MAIN"
        },
        {
          "issuer": "Implus Footcare LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 103.79,
          "ownFairValueMm": 10.31,
          "otherTickers": "ARCC, MAIN"
        },
        {
          "issuer": "Bond Brand Loyalty ULC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 44.93,
          "ownFairValueMm": 9.51,
          "otherTickers": "CSWC, MAIN"
        },
        {
          "issuer": "ITA Holdings Group LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 96.06,
          "ownFairValueMm": 8.34,
          "otherTickers": "CSWC, MAIN"
        },
        {
          "issuer": "Escalent Inc",
          "industry": "Professional Services",
          "holderCount": 3,
          "sharedFairValueMm": 46.91,
          "ownFairValueMm": 7.31,
          "otherTickers": "MAIN, MFIC"
        },
        {
          "issuer": "Island Pump and Tank LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 50.9,
          "ownFairValueMm": 6.59,
          "otherTickers": "CSWC, MAIN"
        },
        {
          "issuer": "Dynamic Communities LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 3,
          "sharedFairValueMm": 20.07,
          "ownFairValueMm": 5.19,
          "otherTickers": "CSWC, MAIN"
        }
      ],
      "trendRows": [],
      "positions": [
        {
          "issuer": "Gamber-Johnson Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 46.18,
          "cost": 22.08,
          "rowCount": 1
        },
        {
          "issuer": "GRT Rubber Technologies LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 44.32,
          "cost": 27.88,
          "rowCount": 1
        },
        {
          "issuer": "South Coast Terminals Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 39.81,
          "cost": 39.72,
          "rowCount": 1
        },
        {
          "issuer": "Flame King Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 30.16,
          "cost": 18.81,
          "rowCount": 1
        },
        {
          "issuer": "Mission Critical Group",
          "industry": "Unlabeled in current extract",
          "fairValue": 29.17,
          "cost": 22.6,
          "rowCount": 1
        },
        {
          "issuer": "SI East LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 28.76,
          "cost": 23.51,
          "rowCount": 1
        },
        {
          "issuer": "Creative Foam Corporation",
          "industry": "Unlabeled in current extract",
          "fairValue": 27.19,
          "cost": 26.83,
          "rowCount": 1
        },
        {
          "issuer": "Electro Technical Industries LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 25.47,
          "cost": 24.69,
          "rowCount": 1
        },
        {
          "issuer": "Winter Services LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 25.44,
          "cost": 25.26,
          "rowCount": 1
        },
        {
          "issuer": "MCT Purchaserco Holding Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 25.24,
          "cost": 25.24,
          "rowCount": 1
        },
        {
          "issuer": "Computer Data Source LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 23.96,
          "cost": 25.12,
          "rowCount": 1
        },
        {
          "issuer": "Airo Purchaser Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 23.27,
          "cost": 23.17,
          "rowCount": 1
        },
        {
          "issuer": "Cody Pools Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 22.16,
          "cost": 7.84,
          "rowCount": 1
        },
        {
          "issuer": "Logix Acquisition Company LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 21.58,
          "cost": 21.3,
          "rowCount": 1
        },
        {
          "issuer": "BP Loenbro Holdings Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 21.32,
          "cost": 18.26,
          "rowCount": 1
        },
        {
          "issuer": "Chamberlin Holding LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 20.43,
          "cost": 13.64,
          "rowCount": 1
        },
        {
          "issuer": "UPS Intermediate LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 19.59,
          "cost": 19.42,
          "rowCount": 1
        },
        {
          "issuer": "Hornblower Sub LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 18.43,
          "cost": 18.53,
          "rowCount": 1
        },
        {
          "issuer": "Titan Meter Midco Corp",
          "industry": "Unlabeled in current extract",
          "fairValue": 17.58,
          "cost": 17.13,
          "rowCount": 1
        },
        {
          "issuer": "Hawk Ridge Systems LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 17.48,
          "cost": 11.3,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 22.97% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 10.9 pts on P/NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "No current borrower overlap was found against the known LMT / distress watchlist."
        ],
        "bearPoints": [
          "100.00% of visible borrower fair value overlaps with other public BDCs."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ],
        "riskScore": 1,
        "qualityPoints": 1,
        "valuationPoints": 5,
        "shortlistScore": 8,
        "dataCoverageCount": 2,
        "dataConfidence": "Low",
        "relativeStrategyDiscountPct": 10.9,
        "relativeBroadDiscountPct": -3.74
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.77x / 22.97% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $12.21",
          "NAV / share: $15.85",
          "Discount to NAV: 22.97%",
          "Same-strategy median P / NAV: 0.88x",
          "Gap vs same-strategy median: 10.9 pts",
          "Gap vs broad BDC median: -3.7 pts",
          "Indicative reported-distribution yield: 11.79%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.77x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "22.97%",
            "note": "Gap vs same-strategy median: 10.9 pts"
          }
        ],
        "snapshot": {
          "price": 12.21,
          "navPerShare": 15.85,
          "priceToNav": 0.77,
          "discountToNavPct": 22.97,
          "dividendYieldPct": 11.79,
          "relativeStrategyDiscountPct": 10.9,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": "Mar 30, 2026, 4:00 PM EDT - Market closed"
        }
      }
    },
    {
      "bdcName": "FIDUS INVESTMENT CORP",
      "ticker": "FDUS",
      "strategyTag": "lower_middle_market",
      "visibleFairValueBn": 1.07,
      "visibleBorrowerCount": 73,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.88x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "12.07%",
          "note": "Gap vs same-strategy median: 0.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "other",
          "note": "11.93% share"
        },
        {
          "label": "Sector HHI",
          "value": "771.8",
          "note": "17 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "29.57%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "73",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "6.97%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Maturity Coverage",
          "value": "49.21%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "26.58%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "18.70%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "63.55%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 3.59,
      "top10VisibleSharePct": 29.57,
      "sectorTotalFairValueBn": 0.61,
      "topSectorName": "other",
      "topSectorSharePct": 11.93,
      "sectorHhi": 771.8,
      "sectorCount": 17,
      "sectorExposure": [
        {
          "industry": "other",
          "fairValueBn": 0.07,
          "sharePct": 11.93
        },
        {
          "industry": "energy_utilities",
          "fairValueBn": 0.07,
          "sharePct": 11.5
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.07,
          "sharePct": 10.84
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.05,
          "sharePct": 8.0
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.05,
          "sharePct": 7.93
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.05,
          "sharePct": 7.58
        },
        {
          "industry": "other",
          "fairValueBn": 0.04,
          "sharePct": 6.52
        },
        {
          "industry": "other",
          "fairValueBn": 0.04,
          "sharePct": 5.73
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 6.97% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 6.97%",
          "PIK income: $10.9m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "6.97%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 6.97,
          "pikIncomeUsd": 10866000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "Dividend coverage proxy is still pending",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: Pending",
          "Reported distribution / share: $2.15",
          "Reported cover: Pending",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: 6.97%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "Pending",
            "note": "Pending"
          }
        ],
        "snapshot": {
          "coverageRatio": null,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 11.46% / 24m wall 26.58% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 49.21% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 49.21%",
          "12m wall: 11.46%",
          "24m wall: 26.58%",
          "Weighted avg maturity: 2.93y",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "49.21%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "26.58%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Non-control/Non-affiliate Investments Acendre Midco, Inc. Information Technology Services Fir...",
            "fullLabel": "Non-control/Non-affiliate Investments Acendre Midco, Inc. Information Technology Services First Lien Debt Rate Cash 12.50% Rate PIK 1.25% Investment date 10/6/2021 Maturity 3/31/2026 Principal Amount 13,055",
            "maturityDate": "2026-03-31",
            "fairValueMm": 13.05,
            "bucket": "within_12m"
          },
          {
            "label": "Non-control/Non-affiliate Investments Acendre Midco, Inc. Information Technology Services Fir...",
            "fullLabel": "Non-control/Non-affiliate Investments Acendre Midco, Inc. Information Technology Services First Lien Debt Rate Cash 12.50% Rate PIK 1.25% Investment date 10/6/2021 Maturity 3/31/2026",
            "maturityDate": "2026-03-31",
            "fairValueMm": 5.74,
            "bucket": "within_12m"
          },
          {
            "label": "Non-control/Non-affiliate Investments Acendre Midco, Inc. Information Technology Services Rev...",
            "fullLabel": "Non-control/Non-affiliate Investments Acendre Midco, Inc. Information Technology Services Revolving Loan Rate Cash 12.50% Rate PIK 1.25% Investment date 10/6/2021 Maturity 3/31/2026",
            "maturityDate": "2026-03-31",
            "fairValueMm": 1.01,
            "bucket": "within_12m"
          },
          {
            "label": "Non-control/Non-affiliate Investments ISI PSG Holdings, LLC (dba Incentive Solutions, Inc.) B...",
            "fullLabel": "Non-control/Non-affiliate Investments ISI PSG Holdings, LLC (dba Incentive Solutions, Inc.) Business Services First Lien Debt Variable Index Spread (S + 7.50%) / (0.50%) Variable Index Floor 7.82%/0.00% Investment date 6/30/2021 Maturity 4/5/2026",
            "maturityDate": "2026-04-05",
            "fairValueMm": 9.81,
            "bucket": "within_12m"
          },
          {
            "label": "Non-control/Non-affiliate Investments ISI PSG Holdings, LLC (dba Incentive Solutions, Inc.) B...",
            "fullLabel": "Non-control/Non-affiliate Investments ISI PSG Holdings, LLC (dba Incentive Solutions, Inc.) Business Services First Lien Debt Variable Index Spread (S + 7.50%) / (0.50%) Variable Index Floor 11.32%/0.00% Investment date 4/5/2021 Maturity 4/5/2026",
            "maturityDate": "2026-04-05",
            "fairValueMm": 9.46,
            "bucket": "within_12m"
          },
          {
            "label": "Non-control/Non-affiliate Investments Haematologic Technologies, Inc. Healthcare Services Fir...",
            "fullLabel": "Non-control/Non-affiliate Investments Haematologic Technologies, Inc. Healthcare Services First Lien Debt Variable Index Spread (S + 5.25%) Variable Index Floor (3.00%) Rate Cash 9.49% Rate PIK 3.00% Investment date 10/11/2019 Maturity 6/30/2026",
            "maturityDate": "2026-06-30",
            "fairValueMm": 6.38,
            "bucket": "within_12m"
          },
          {
            "label": "Non-control/Non-affiliate Investments Dealerbuilt Acquisition, LLC Information Technology Ser...",
            "fullLabel": "Non-control/Non-affiliate Investments Dealerbuilt Acquisition, LLC Information Technology Services First Lien Debt Variable Index Spread (S + 5.75%) Variable Index Floor (4.00%) Rate Cash 9.75% Rate PIK 1.00% Investment date 7/21/2023 Maturity 7/21/2026",
            "maturityDate": "2026-07-21",
            "fairValueMm": 13.77,
            "bucket": "within_12m"
          },
          {
            "label": "Non-control/Non-affiliate Investments MBS Opco, LLC (dba Marketron) Information Technology Se...",
            "fullLabel": "Non-control/Non-affiliate Investments MBS Opco, LLC (dba Marketron) Information Technology Services First Lien Debt Variable Index Spread (S + 8.50%) / (1.50%) Variable Index Floor 12.75%/0.00% Investment date 9/29/2022 Maturity 9/28/2026",
            "maturityDate": "2026-09-28",
            "fairValueMm": 27.0,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 49.21,
          "wall12mPct": 11.46,
          "wall24mPct": 26.58,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "18.70% extension-like / 4.66% repaid-exited / 63.55% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 32",
          "Historically near-term fair value: $346.6m",
          "Extension-like share: 18.70%",
          "Any repricing share: 5.14%",
          "Repaid / exited share: 4.66%",
          "Still near-term share: 63.55%",
          "Avg extension delta: 1.36y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "18.70%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "63.55%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Non-control/Non-affiliate Investments MBS Opco, LLC (dba Marketron) Inf...",
            "fullLabel": "Non-control/Non-affiliate Investments MBS Opco, LLC (dba Marketron) Information Technology Services First Lien Debt Variable Index Spread (S+8.50%) Variable Index Floor (1.50%) Rate Cash 13.05% Rate PIK 0.00% Investment date 9/29/2022 Maturity 9/28/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$27.0m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Non-control/Non-affiliate Investments ISI PSG Holdings, LLC (dba Incent...",
            "fullLabel": "Non-control/Non-affiliate Investments ISI PSG Holdings, LLC (dba Incentive Solutions, Inc.) Business Services Common Equity (256,964 units) Investment date 4/5/2021",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$20.6m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Non-control/Non-affiliate Investments Acendre Midco, Inc. Information T...",
            "fullLabel": "Non-control/Non-affiliate Investments Acendre Midco, Inc. Information Technology Services First Lien Debt Rate Cash 12.50% Rate PIK 1.25% Investment date 10/6/2021 Maturity 3/31/2026 Principal Amount 12,931",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$19.8m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Affiliate Investments Spectra A&D Acquisition, Inc. (fka FDS Avionics C...",
            "fullLabel": "Affiliate Investments Spectra A&D Acquisition, Inc. (fka FDS Avionics Corp.) Aerospace & Defense Manufacturing First Lien Debt Variable Index Spread (S + 6.00%) Variable Index Floor(1.00%) Rate Cash 10.26% Rate PIK 0.00% Investment date 2/12/2021 Maturity",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Rolled to new instrument",
            "fairValueDisplay": "$16.4m",
            "deltaDisplay": "term 1.24y",
            "confidence": "Medium"
          },
          {
            "label": "Non-control/Non-affiliate Investments Dealerbuilt Acquisition, LLC Info...",
            "fullLabel": "Non-control/Non-affiliate Investments Dealerbuilt Acquisition, LLC Information Technology Services First Lien Debt Variable Index Spread (S + 5.75%) Variable Index Floor (4.00%) Rate Cash 10.05% Rate PIK 1.00% Investment date 7/21/2023 Maturity 7/21/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$13.7m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Non-control/Non-affiliate Investments Tiger Calcium Services Inc. Trans...",
            "fullLabel": "Non-control/Non-affiliate Investments Tiger Calcium Services Inc. Transportation services Second Lien Debt Rate Cash 13.00% Rate PIK 0.00% Investment date 12/21/2022 Maturity 7/31/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repaid or exited",
            "fairValueDisplay": "$12.6m",
            "deltaDisplay": "No material delta extracted",
            "confidence": "Low"
          },
          {
            "label": "on-control/Non-affiliate Investments Wonderware Holdings, LLC (dba CORE...",
            "fullLabel": "on-control/Non-affiliate Investments Wonderware Holdings, LLC (dba CORE Business Technologies) Information Technology Services First Lien Debt Variable Index Spread (S + 7.00%) Variable Index Floor (1.00%) Rate Cash 11.43% Rate PIK 0.00% Investment date",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Rolled to new instrument",
            "fairValueDisplay": "$8.3m",
            "deltaDisplay": "term 2.29y / spread -200 bps",
            "confidence": "Medium"
          },
          {
            "label": "Non-control/Non-affiliate Investments 2KDirect, Inc. (dba iPromote) Inf...",
            "fullLabel": "Non-control/Non-affiliate Investments 2KDirect, Inc. (dba iPromote) Information Technology Services First Lien Debt Variable Index Spread (S+8.00%) Variable Index Floor (0.50%) Rate Cash 12.444% Rate PIK 0.00% Investment date 6/25/2021 Maturity 6/25/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$8.1m",
            "deltaDisplay": "term 1.01y",
            "confidence": "High"
          }
        ],
        "snapshot": {
          "eventCount": 32,
          "extensionLikeSharePct": 18.7,
          "repricedAnySharePct": 5.14,
          "repaidSharePct": 4.66,
          "remainsSharePct": 63.55,
          "avgExtensionYears": 1.36
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "other 11.93% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 29.57%",
            "Top visible borrower: 3.59%",
            "Sector HHI: 771.8",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "lower middle market",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 6.97% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 6.97%",
            "PIK income: $10.9m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Dividend coverage proxy is still pending",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: Pending",
            "Reported distribution / share: $2.15",
            "Reported cover: Pending",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: 6.97%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 11.46% / 24m wall 26.58% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 49.21% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 49.21%",
            "12m wall: 11.46%",
            "24m wall: 26.58%",
            "Weighted avg maturity: 2.93y",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "18.70% extension-like / 4.66% repaid-exited / 63.55% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 32",
            "Historically near-term fair value: $346.6m",
            "Extension-like share: 18.70%",
            "Any repricing share: 5.14%",
            "Repaid / exited share: 4.66%",
            "Still near-term share: 63.55%",
            "Avg extension delta: 1.36y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.88x / 12.07% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $17.19",
            "NAV / share: $19.55",
            "Discount to NAV: 12.07%",
            "Same-strategy median P / NAV: 0.88x",
            "Gap vs same-strategy median: 0.0 pts",
            "Gap vs broad BDC median: -14.6 pts",
            "Indicative reported-distribution yield: 12.51%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2025-06-30",
          "topSector": "Other",
          "topSectorSharePct": 38.47,
          "top3SectorSharePct": 76.49,
          "sectorHhi": 2425.1,
          "wall12mSharePct": 8.13,
          "wall24mSharePct": 25.95
        },
        {
          "period": "2025-09-30",
          "topSector": "Other",
          "topSectorSharePct": 36.69,
          "top3SectorSharePct": 77.7,
          "sectorHhi": 2374.3,
          "wall12mSharePct": 13.29,
          "wall24mSharePct": 28.6
        },
        {
          "period": "2025-12-31",
          "topSector": "Other",
          "topSectorSharePct": 35.98,
          "top3SectorSharePct": 76.28,
          "sectorHhi": 2326.5,
          "wall12mSharePct": 11.46,
          "wall24mSharePct": 26.58
        }
      ],
      "positions": [
        {
          "issuer": "InductiveHealth Informatics LLC",
          "industry": "Healthcare Services",
          "fairValue": 38.39,
          "cost": 38.03,
          "rowCount": 1
        },
        {
          "issuer": "Fishbowl Solutions LLC",
          "industry": "Information Technology Services",
          "fairValue": 35.06,
          "cost": 34.99,
          "rowCount": 1
        },
        {
          "issuer": "American AllWaste LLC",
          "industry": "Environmental Industries",
          "fairValue": 33.94,
          "cost": 29.77,
          "rowCount": 1
        },
        {
          "issuer": "GMP HVAC LLC",
          "industry": "Utilities Services",
          "fairValue": 31.35,
          "cost": 30.65,
          "rowCount": 1
        },
        {
          "issuer": "Spectra A&D Acquisition Inc",
          "industry": "Aerospace and Defense Manufacturing",
          "fairValue": 31.2,
          "cost": 35.54,
          "rowCount": 1
        },
        {
          "issuer": "Detechtion Holdings LLC",
          "industry": "Information Technology Services",
          "fairValue": 31.06,
          "cost": 31.07,
          "rowCount": 1
        },
        {
          "issuer": "Barefoot Mosquito and Pest Control LLC",
          "industry": "Consumer Services",
          "fairValue": 30.91,
          "cost": 33.81,
          "rowCount": 1
        },
        {
          "issuer": "Service Power Inc [Member",
          "industry": "Information Technology Services",
          "fairValue": 30.04,
          "cost": 29.83,
          "rowCount": 1
        },
        {
          "issuer": "DealerBuilt Acquisition LLC",
          "industry": "Information Technology Services",
          "fairValue": 27.31,
          "cost": 27.23,
          "rowCount": 1
        },
        {
          "issuer": "Hub Acquisition Sub LLC",
          "industry": "Promotional Products",
          "fairValue": 26.84,
          "cost": 25.2,
          "rowCount": 1
        },
        {
          "issuer": "Applegate Greenfiber Intermediate Inc",
          "industry": "Building Products Manufacturing",
          "fairValue": 26.49,
          "cost": 22.41,
          "rowCount": 1
        },
        {
          "issuer": "Brightmore Brands LLC",
          "industry": "Retail Sectors",
          "fairValue": 26.45,
          "cost": 25.46,
          "rowCount": 1
        },
        {
          "issuer": "Donovan Food Brokerage LLC",
          "industry": "Business Services",
          "fairValue": 25.9,
          "cost": 24.84,
          "rowCount": 1
        },
        {
          "issuer": "White Label Communication LLC",
          "industry": "Information Technology Services",
          "fairValue": 24.9,
          "cost": 24.76,
          "rowCount": 1
        },
        {
          "issuer": "Diversified Search LLC",
          "industry": "Business Services",
          "fairValue": 23.71,
          "cost": 24.69,
          "rowCount": 1
        },
        {
          "issuer": "APM Intermediate Holdings LLC",
          "industry": "Building Products Manufacturing",
          "fairValue": 22.07,
          "cost": 21.85,
          "rowCount": 1
        },
        {
          "issuer": "QED Technologies International Inc",
          "industry": "Component Manufacturing",
          "fairValue": 21.67,
          "cost": 18.95,
          "rowCount": 1
        },
        {
          "issuer": "Acendre Midco Inc",
          "industry": "Information Technology Services",
          "fairValue": 20.81,
          "cost": 20.89,
          "rowCount": 1
        },
        {
          "issuer": "True Environmental Inc",
          "industry": "Business Services",
          "fairValue": 20.2,
          "cost": 20.33,
          "rowCount": 1
        },
        {
          "issuer": "NWS Technologies LLC",
          "industry": "Utilities Services",
          "fairValue": 19.96,
          "cost": 19.13,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 12.07% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist."
        ],
        "bearPoints": [
          "The 12m maturity wall is meaningful at 11.46% of covered fair value.",
          "The 24m wall reaches 26.58%, so refinancing still matters soon.",
          "63.55% of observed near-term positions stayed near-term one quarter later."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Yield is elevated at 12.51%, so payout quality still needs dividend-coverage validation.",
          "Versus the broad public BDC median, the P/NAV gap is 14.6 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 3,
        "qualityPoints": 2,
        "valuationPoints": 2,
        "shortlistScore": 6,
        "dataCoverageCount": 5,
        "dataConfidence": "High",
        "relativeStrategyDiscountPct": 0.0,
        "relativeBroadDiscountPct": -14.64
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.88x / 12.07% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $17.19",
          "NAV / share: $19.55",
          "Discount to NAV: 12.07%",
          "Same-strategy median P / NAV: 0.88x",
          "Gap vs same-strategy median: 0.0 pts",
          "Gap vs broad BDC median: -14.6 pts",
          "Indicative reported-distribution yield: 12.51%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.88x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "12.07%",
            "note": "Gap vs same-strategy median: 0.0 pts"
          }
        ],
        "snapshot": {
          "price": 17.19,
          "navPerShare": 19.55,
          "priceToNav": 0.88,
          "discountToNavPct": 12.07,
          "dividendYieldPct": 12.51,
          "relativeStrategyDiscountPct": 0.0,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "BAIN CAPITAL SPECIALTY FINANCE, INC.",
      "ticker": "BCSF",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.6,
      "visibleBorrowerCount": 12,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.71x",
          "note": "Cheapness Trap Risk"
        },
        {
          "label": "Discount To NAV",
          "value": "28.96%",
          "note": "Gap vs same-strategy median: 0.2 pts"
        },
        {
          "label": "Top Sector",
          "value": "healthcare",
          "note": "10.61% share"
        },
        {
          "label": "Sector HHI",
          "value": "458.3",
          "note": "43 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "100.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "12",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "12.40%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.32x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$1.93",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "79.94%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "14.16%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "30.60%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "53.95%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 38.84,
      "top10VisibleSharePct": 100.0,
      "sectorTotalFairValueBn": 4.59,
      "topSectorName": "healthcare",
      "topSectorSharePct": 10.61,
      "sectorHhi": 458.3,
      "sectorCount": 43,
      "sectorExposure": [
        {
          "industry": "healthcare",
          "fairValueBn": 0.49,
          "sharePct": 10.61
        },
        {
          "industry": "funds_jvs",
          "fairValueBn": 0.4,
          "sharePct": 8.7
        },
        {
          "industry": "technology",
          "fairValueBn": 0.27,
          "sharePct": 5.91
        },
        {
          "industry": "other",
          "fairValueBn": 0.25,
          "sharePct": 5.53
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.24,
          "sharePct": 5.23
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.24,
          "sharePct": 5.13
        },
        {
          "industry": "financials",
          "fairValueBn": 0.22,
          "sharePct": 4.86
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.21,
          "sharePct": 4.58
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 12.40% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 12.40%",
          "PIK income: $33.9m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "12.40%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 12.4,
          "pikIncomeUsd": 33881000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.32x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.93",
          "Reported distribution / share: $5.35",
          "Reported cover: 0.36x",
          "Ex-PIK NII proxy / share: $1.69",
          "Ex-PIK cover proxy: 0.32x",
          "PIK share input: 12.40%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.32x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$1.93",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.36,
          "exPikCoverageRatio": 0.32,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 3.03% / 24m wall 14.16% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 79.94% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 79.94%",
          "12m wall: 3.03%",
          "24m wall: 14.16%",
          "Weighted avg maturity: 3.72y",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "79.94%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "14.16%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Non-Controlled/Affiliate Investments Consumer Goods: Durable Walker Edison First Lien Senior...",
            "fullLabel": "Non-Controlled/Affiliate Investments Consumer Goods: Durable Walker Edison First Lien Senior Secured Loan - Delayed Draw Maturity Date 2/2/2026",
            "maturityDate": "2026-02-02",
            "fairValueMm": 0.29,
            "bucket": "within_12m"
          },
          {
            "label": "Non-controlled/Non-Affiliated Investments Healthcare & Pharmaceuticals Premier Imaging, LLC F...",
            "fullLabel": "Non-controlled/Non-Affiliated Investments Healthcare & Pharmaceuticals Premier Imaging, LLC First Lien Senior Secured Loan SOFR Spread 4.31% (1.95% PIK) Interest Rate 9.93% Maturity Date 3/31/2026",
            "maturityDate": "2026-03-31",
            "fairValueMm": 7.28,
            "bucket": "within_12m"
          },
          {
            "label": "Non-controlled/Non-Affiliated Investments Healthcare & Pharmaceuticals Premier Imaging, LLC F...",
            "fullLabel": "Non-controlled/Non-Affiliated Investments Healthcare & Pharmaceuticals Premier Imaging, LLC First Lien Senior Secured Loan - Delayed Draw SOFR Spread 4.31% (1.95% PIK) Interest Rate 9.93% Maturity Date 3/31/2026",
            "maturityDate": "2026-03-31",
            "fairValueMm": 1.95,
            "bucket": "within_12m"
          },
          {
            "label": "Australian Dollar Media: Advertising, Printing & Publishing T G I Sport Bidco Pty Ltd First L...",
            "fullLabel": "Australian Dollar Media: Advertising, Printing & Publishing T G I Sport Bidco Pty Ltd First Lien Senior Secured Loan BBSY Spread 7.00% Interest Rate 10.60% Maturity Date 4/30/2026",
            "maturityDate": "2026-04-30",
            "fairValueMm": 6.49,
            "bucket": "within_12m"
          },
          {
            "label": "Australian Dollar Media: Advertising, Printing & Publishing T G I Sport Bidco Pty Ltd First L...",
            "fullLabel": "Australian Dollar Media: Advertising, Printing & Publishing T G I Sport Bidco Pty Ltd First Lien Senior Secured Loan - Delayed Draw SOFR Spread 7.11% Interest Rate 10.83% Maturity Date 4/30/2026",
            "maturityDate": "2026-04-30",
            "fairValueMm": 2.72,
            "bucket": "within_12m"
          },
          {
            "label": "Non-controlled/Non-Affiliated Investments Media: Advertising, Printing & Publishing TGI Sport...",
            "fullLabel": "Non-controlled/Non-Affiliated Investments Media: Advertising, Printing & Publishing TGI Sport Bidco Pty Ltd First Lien Senior Secured Loan - Delayed Draw SOFR Spread 7.11% Interest Rate 10.83% Maturity Date 4/30/2026",
            "maturityDate": "2026-04-30",
            "fairValueMm": 0.07,
            "bucket": "within_12m"
          },
          {
            "label": "Non-controlled/Non-Affiliated Investments Media: Advertising, Printing & Publishing TGI Sport...",
            "fullLabel": "Non-controlled/Non-Affiliated Investments Media: Advertising, Printing & Publishing TGI Sport Bidco Pty Ltd First Lien Senior Secured Loan BBSY Spread 7.00% Interest Rate 10.60% Maturity Date 4/30/2026",
            "maturityDate": "2026-04-30",
            "fairValueMm": 0.07,
            "bucket": "within_12m"
          },
          {
            "label": "Non-controlled/Non-Affiliated Investments High Tech Industries Eleven Software First Lien Sen...",
            "fullLabel": "Non-controlled/Non-Affiliated Investments High Tech Industries Eleven Software First Lien Senior Secured Loan - Revolver SOFR Spread 8.10% Interest Rate 11.82% Maturity Date 9/25/2026",
            "maturityDate": "2026-09-25",
            "fairValueMm": 1.49,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 79.94,
          "wall12mPct": 3.03,
          "wall24mPct": 14.16,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "30.60% extension-like / 2.79% repaid-exited / 53.95% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 36",
          "Historically near-term fair value: $551.3m",
          "Extension-like share: 30.60%",
          "Any repricing share: 14.48%",
          "Repaid / exited share: 2.79%",
          "Still near-term share: 53.95%",
          "Avg extension delta: 2.02y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "30.60%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "53.95%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Consumer Goods: Non-Durable Solaray, LLC First Lien Senior Secured Loan...",
            "fullLabel": "Consumer Goods: Non-Durable Solaray, LLC First Lien Senior Secured Loan SOFR Spread 6.85% Interest Rate 10.98% Maturity Date 12/15/2025",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$61.0m",
            "deltaDisplay": "term 2.25y / rate -30 bps",
            "confidence": "High"
          },
          {
            "label": "Non-controlled/Non-Affiliated Investments Media: Diversified & Producti...",
            "fullLabel": "Non-controlled/Non-Affiliated Investments Media: Diversified & Production Efficient Collaborative Retail Marketing Company, LLC First Lien Senior Secured Loan - Revolver SOFR Spread 6.61% Interest Rate 10.93% Maturity Date 9/30/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$26.4m",
            "deltaDisplay": "term 0.03y / rate -34 bps",
            "confidence": "High"
          },
          {
            "label": "Non-controlled/Non-Affiliated Investments Healthcare & Pharmaceuticals...",
            "fullLabel": "Non-controlled/Non-Affiliated Investments Healthcare & Pharmaceuticals Premier Imaging, LLC First Lien Senior Secured Loan - Delayed Draw SOFR Spread 4.22% (2.04% PIK) Interest Rate 10.26% Maturity Date 3/31/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$9.3m",
            "deltaDisplay": "term -0.25y / rate -33 bps / spread 9 bps",
            "confidence": "High"
          },
          {
            "label": "Non-controlled/Non-Affiliated Investments Healthcare & Pharmaceutic Gre...",
            "fullLabel": "Non-controlled/Non-Affiliated Investments Healthcare & Pharmaceutic Great Expressions Dental Center PC First Lien Senior Secured Loan SOFR Spread 1.15% (3.00% PIK) Interest Rate 8.15% Maturity Date 9/30/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Rolled to new instrument",
            "fairValueDisplay": "$9.2m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "Medium"
          },
          {
            "label": "Australian Dollar Media: Advertising, Printing & Publishing T G I Sport...",
            "fullLabel": "Australian Dollar Media: Advertising, Printing & Publishing T G I Sport Bidco Pty Ltd First Lien Senior Secured Loan - Delayed Draw SOFR Spread 7.11% Interest Rate 11.47% Maturity Date 4/30/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$9.1m",
            "deltaDisplay": "term -0.25y / rate -18 bps",
            "confidence": "High"
          },
          {
            "label": "Non-controlled/Non-Affiliated Investments High Tech Industries Eleven S...",
            "fullLabel": "Non-controlled/Non-Affiliated Investments High Tech Industries Eleven Software First Lien Senior Secured Loan - Revolver SOFR Spread 8.10% Interest Rate 12.26% Maturity Date 9/25/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$1.5m",
            "deltaDisplay": "term -0.25y / rate -34 bps",
            "confidence": "High"
          },
          {
            "label": "Non-Controlled/Affiliate Investments Consumer Goods: Durable Walker Edi...",
            "fullLabel": "Non-Controlled/Affiliate Investments Consumer Goods: Durable Walker Edison First Lien Senior Secured Loan - Delayed Draw Spread 10.00% Interest Rate 10.00% Maturity Date 2/2/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$0.3m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Non-controlled/Non-Affiliated Investments Media: Advertising, Printing...",
            "fullLabel": "Non-controlled/Non-Affiliated Investments Media: Advertising, Printing & Publishing TGI Sport Bidco Pty Ltd First Lien Senior Secured Loan - Delayed Draw SOFR Spread 7.11% Interest Rate 11.47% Maturity Date 4/30/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$0.1m",
            "deltaDisplay": "term -0.26y / rate -29 bps",
            "confidence": "High"
          }
        ],
        "snapshot": {
          "eventCount": 36,
          "extensionLikeSharePct": 30.6,
          "repricedAnySharePct": 14.48,
          "repaidSharePct": 2.79,
          "remainsSharePct": 53.95,
          "avgExtensionYears": 2.02
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "healthcare 10.61% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 100.0%",
            "Top visible borrower: 38.84%",
            "Sector HHI: 458.3",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 12.40% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 12.40%",
            "PIK income: $33.9m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.32x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.93",
            "Reported distribution / share: $5.35",
            "Reported cover: 0.36x",
            "Ex-PIK NII proxy / share: $1.69",
            "Ex-PIK cover proxy: 0.32x",
            "PIK share input: 12.40%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 3.03% / 24m wall 14.16% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 79.94% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 79.94%",
            "12m wall: 3.03%",
            "24m wall: 14.16%",
            "Weighted avg maturity: 3.72y",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "30.60% extension-like / 2.79% repaid-exited / 53.95% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 36",
            "Historically near-term fair value: $551.3m",
            "Extension-like share: 30.60%",
            "Any repricing share: 14.48%",
            "Repaid / exited share: 2.79%",
            "Still near-term share: 53.95%",
            "Avg extension delta: 2.02y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.71x / 28.96% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $12.24",
            "NAV / share: $17.23",
            "Discount to NAV: 28.96%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: 0.2 pts",
            "Gap vs broad BDC median: 2.2 pts",
            "Indicative reported-distribution yield: 43.71%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Industrials",
          "topSectorSharePct": 28.97,
          "top3SectorSharePct": 62.86,
          "sectorHhi": 1782.3,
          "wall12mSharePct": 5.29,
          "wall24mSharePct": 13.11
        },
        {
          "period": "2025-03-31",
          "topSector": "Industrials",
          "topSectorSharePct": 27.58,
          "top3SectorSharePct": 59.33,
          "sectorHhi": 1644.5,
          "wall12mSharePct": 3.28,
          "wall24mSharePct": 11.49
        },
        {
          "period": "2025-06-30",
          "topSector": "Industrials",
          "topSectorSharePct": 23.12,
          "top3SectorSharePct": 55.73,
          "sectorHhi": 1390.5,
          "wall12mSharePct": 2.21,
          "wall24mSharePct": 9.05
        },
        {
          "period": "2025-09-30",
          "topSector": "Industrials",
          "topSectorSharePct": 26.71,
          "top3SectorSharePct": 54.64,
          "sectorHhi": 1433.5,
          "wall12mSharePct": 2.7,
          "wall24mSharePct": 9.67
        },
        {
          "period": "2025-12-31",
          "topSector": "Industrials",
          "topSectorSharePct": 25.65,
          "top3SectorSharePct": 59.14,
          "sectorHhi": 1486.4,
          "wall12mSharePct": 3.03,
          "wall24mSharePct": 14.16
        }
      ],
      "positions": [
        {
          "issuer": "International Senior Loan Program LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 234.28,
          "cost": 0.0,
          "rowCount": 2
        },
        {
          "issuer": "Bain Capital Senior Loan Program LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 164.77,
          "cost": 0.0,
          "rowCount": 3
        },
        {
          "issuer": "Legacy Corporate Lending HoldCo LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 70.03,
          "cost": 0.0,
          "rowCount": 2
        },
        {
          "issuer": "Gale Aviation Offshore Co",
          "industry": "Unlabeled in current extract",
          "fairValue": 55.76,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Lightning Holdings B LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 47.42,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Ansett Aviation Training",
          "industry": "Unlabeled in current extract",
          "fairValue": 18.38,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "BCC Jetstream Holdings Aviation Off I LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 7.54,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "BCC Jetstream Holdings Aviation On II LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 4.58,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Walker Edison Five",
          "industry": "Unlabeled in current extract",
          "fairValue": 0.29,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Parcel 2 Go",
          "industry": "Unlabeled in current extract",
          "fairValue": 0.06,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Surrey Bidco Limited",
          "industry": "Unlabeled in current extract",
          "fairValue": 0.02,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "SG Global Midco Limited",
          "industry": "Unlabeled in current extract",
          "fairValue": 0.0,
          "cost": 0.0,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "bullPoints": [
          "The stock trades at a 28.96% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "The 12m maturity wall looks manageable at 3.03%.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value."
        ],
        "bearPoints": [
          "Reported PIK share is elevated at 12.40%.",
          "Ex-PIK dividend coverage proxy is weak at 0.32x.",
          "Historical near-term pressure was mostly extended rather than cleared (30.60% extension-like vs 2.79% repaid / exited).",
          "53.95% of observed near-term positions stayed near-term one quarter later."
        ],
        "needProofPoints": [
          "Yield is elevated at 43.71%, so payout quality still needs dividend-coverage validation."
        ],
        "riskScore": 5,
        "qualityPoints": 3,
        "valuationPoints": 3,
        "shortlistScore": 6,
        "dataCoverageCount": 6,
        "dataConfidence": "High",
        "relativeStrategyDiscountPct": 0.24,
        "relativeBroadDiscountPct": 2.24
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.71x / 28.96% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $12.24",
          "NAV / share: $17.23",
          "Discount to NAV: 28.96%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: 0.2 pts",
          "Gap vs broad BDC median: 2.2 pts",
          "Indicative reported-distribution yield: 43.71%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.71x",
            "note": "Cheapness Trap Risk"
          },
          {
            "label": "Discount To NAV",
            "value": "28.96%",
            "note": "Gap vs same-strategy median: 0.2 pts"
          }
        ],
        "snapshot": {
          "price": 12.24,
          "navPerShare": 17.23,
          "priceToNav": 0.71,
          "discountToNavPct": 28.96,
          "dividendYieldPct": 43.71,
          "relativeStrategyDiscountPct": 0.24,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": "Mar 30, 2026, 4:00 PM EDT - Market closed"
        }
      }
    },
    {
      "bdcName": "BARINGS BDC, INC.",
      "ticker": "BBDC",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.48,
      "visibleBorrowerCount": 13,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.73x",
          "note": "Cheapness Trap Risk"
        },
        {
          "label": "Discount To NAV",
          "value": "26.96%",
          "note": "Gap vs same-strategy median: -1.8 pts"
        },
        {
          "label": "Top Sector",
          "value": "other",
          "note": "17.66% share"
        },
        {
          "label": "Sector HHI",
          "value": "777.1",
          "note": "31 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "98.21%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "13",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "10.90%",
          "note": "of gross investment income"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.87x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$1.16",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 31.94,
      "top10VisibleSharePct": 98.21,
      "sectorTotalFairValueBn": 1.26,
      "topSectorName": "other",
      "topSectorSharePct": 17.66,
      "sectorHhi": 777.1,
      "sectorCount": 31,
      "sectorExposure": [
        {
          "industry": "other",
          "fairValueBn": 0.22,
          "sharePct": 17.66
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.14,
          "sharePct": 10.86
        },
        {
          "industry": "financials",
          "fairValueBn": 0.13,
          "sharePct": 10.38
        },
        {
          "industry": "technology",
          "fairValueBn": 0.12,
          "sharePct": 9.41
        },
        {
          "industry": "other",
          "fairValueBn": 0.07,
          "sharePct": 5.72
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.07,
          "sharePct": 5.32
        },
        {
          "industry": "media_telecom",
          "fairValueBn": 0.05,
          "sharePct": 3.87
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.04,
          "sharePct": 3.22
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 10.90% of gross investment income",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 10.90%",
          "PIK income: $30.3m",
          "Non-accrual: Pending",
          "Non-accrual count: 7"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "10.90%",
            "note": "of gross investment income"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 10.9,
          "pikIncomeUsd": 30327000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": true
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.87x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.16",
          "Reported distribution / share: $1.19",
          "Reported cover: 0.97x",
          "Ex-PIK NII proxy / share: $1.03",
          "Ex-PIK cover proxy: 0.87x",
          "PIK share input: 10.90%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.87x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$1.16",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.97,
          "exPikCoverageRatio": 0.87,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "other 17.66% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 98.21%",
            "Top visible borrower: 31.94%",
            "Sector HHI: 777.1",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 10.90% of gross investment income",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 10.90%",
            "PIK income: $30.3m",
            "Non-accrual: Pending",
            "Non-accrual count: 7"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.87x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.16",
            "Reported distribution / share: $1.19",
            "Reported cover: 0.97x",
            "Ex-PIK NII proxy / share: $1.03",
            "Ex-PIK cover proxy: 0.87x",
            "PIK share input: 10.90%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.73x / 26.96% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $8.10",
            "NAV / share: $11.09",
            "Discount to NAV: 26.96%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: -1.8 pts",
            "Gap vs broad BDC median: 0.2 pts",
            "Indicative reported-distribution yield: 14.69%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Other",
          "topSectorSharePct": 35.27,
          "top3SectorSharePct": 59.01,
          "sectorHhi": 1819.3,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Industrials",
          "topSectorSharePct": 22.61,
          "top3SectorSharePct": 64.85,
          "sectorHhi": 1608.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Other",
          "topSectorSharePct": 22.69,
          "top3SectorSharePct": 65.04,
          "sectorHhi": 1616.5,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Industrials",
          "topSectorSharePct": 23.02,
          "top3SectorSharePct": 65.78,
          "sectorHhi": 1639.8,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Other",
          "topSectorSharePct": 31.98,
          "top3SectorSharePct": 58.32,
          "sectorHhi": 1686.7,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [
        {
          "issuer": "Eclipse Business Capital LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 153.99,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Rocade Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 95.71,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Security Holdings B V",
          "industry": "Unlabeled in current extract",
          "fairValue": 68.83,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Coastal Marina Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 43.2,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Jocassee Partners LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 37.99,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Skyvault Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 21.36,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Celebration Bidco LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 17.39,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Sierra Senior Loan Strategy JV I LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 16.4,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "MVC Automotive Group GmbH",
          "industry": "Unlabeled in current extract",
          "fairValue": 14.14,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Waccamaw River LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 4.49,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Thompson Rivers LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 4.27,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Zeppelin Bidco Limited",
          "industry": "Unlabeled in current extract",
          "fairValue": 2.65,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Biolam",
          "industry": "Unlabeled in current extract",
          "fairValue": 1.73,
          "cost": 0.0,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "bullPoints": [
          "The stock trades at a 26.96% discount to the latest reported NAV.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist.",
          "Visible concentration is not extreme: top sector share is 17.66% and sector HHI is 777.1."
        ],
        "bearPoints": [
          "Reported PIK share is elevated at 10.90%.",
          "The latest extract includes a positive non-accrual flag.",
          "Ex-PIK dividend coverage proxy is weak at 0.87x."
        ],
        "needProofPoints": [
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.",
          "Yield is elevated at 14.69%, so payout quality still needs dividend-coverage validation."
        ],
        "riskScore": 5,
        "qualityPoints": 1,
        "valuationPoints": 3,
        "shortlistScore": 3,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": -1.76,
        "relativeBroadDiscountPct": 0.24
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.73x / 26.96% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $8.10",
          "NAV / share: $11.09",
          "Discount to NAV: 26.96%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: -1.8 pts",
          "Gap vs broad BDC median: 0.2 pts",
          "Indicative reported-distribution yield: 14.69%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.73x",
            "note": "Cheapness Trap Risk"
          },
          {
            "label": "Discount To NAV",
            "value": "26.96%",
            "note": "Gap vs same-strategy median: -1.8 pts"
          }
        ],
        "snapshot": {
          "price": 8.1,
          "navPerShare": 11.09,
          "priceToNav": 0.73,
          "discountToNavPct": 26.96,
          "dividendYieldPct": 14.69,
          "relativeStrategyDiscountPct": -1.76,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": "Mar 30, 2026, 4:00 PM EDT - Market closed"
        }
      }
    },
    {
      "bdcName": "OAKTREE SPECIALTY LENDING CORP",
      "ticker": "OCSL",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.45,
      "visibleBorrowerCount": 5,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.69x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "31.23%",
          "note": "Gap vs same-strategy median: 2.5 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "17.44% share"
        },
        {
          "label": "Sector HHI",
          "value": "528.3",
          "note": "61 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "100.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "5",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "5.12%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$0.42",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 28.67,
      "top10VisibleSharePct": 100.0,
      "sectorTotalFairValueBn": 2.95,
      "topSectorName": "software",
      "topSectorSharePct": 17.44,
      "sectorHhi": 528.3,
      "sectorCount": 61,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 0.51,
          "sharePct": 17.44
        },
        {
          "industry": "funds_jvs",
          "fairValueBn": 0.19,
          "sharePct": 6.57
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.16,
          "sharePct": 5.39
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.14,
          "sharePct": 4.78
        },
        {
          "industry": "media_telecom",
          "fairValueBn": 0.14,
          "sharePct": 4.59
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.13,
          "sharePct": 4.49
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.1,
          "sharePct": 3.39
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.08,
          "sharePct": 2.83
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 5.12% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 5.12%",
          "PIK income: $3.9m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "5.12%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 5.12,
          "pikIncomeUsd": 3848000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "Dividend coverage proxy is still pending",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $0.42",
          "Reported distribution / share: Pending",
          "Reported cover: Pending",
          "Ex-PIK NII proxy / share: $0.40",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: 5.12%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$0.42",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": null,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 17.44% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 100.0%",
            "Top visible borrower: 28.67%",
            "Sector HHI: 528.3",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 5.12% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 5.12%",
            "PIK income: $3.9m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Dividend coverage proxy is still pending",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $0.42",
            "Reported distribution / share: Pending",
            "Reported cover: Pending",
            "Ex-PIK NII proxy / share: $0.40",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: 5.12%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.69x / 31.23% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $11.21",
            "NAV / share: $16.30",
            "Discount to NAV: 31.23%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: 2.5 pts",
            "Gap vs broad BDC median: 4.5 pts"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Software",
          "topSectorSharePct": 20.29,
          "top3SectorSharePct": 48.94,
          "sectorHhi": 1159.8,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Software",
          "topSectorSharePct": 19.38,
          "top3SectorSharePct": 49.78,
          "sectorHhi": 1184.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Software",
          "topSectorSharePct": 19.92,
          "top3SectorSharePct": 50.98,
          "sectorHhi": 1213.2,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Healthcare",
          "topSectorSharePct": 21.1,
          "top3SectorSharePct": 52.33,
          "sectorHhi": 1270.9,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 21.34,
          "top3SectorSharePct": 53.92,
          "sectorHhi": 1256.7,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [
        {
          "issuer": "SLF JV I LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 129.2,
          "cost": 54.8,
          "rowCount": 2
        },
        {
          "issuer": "SLF JV I",
          "industry": "Unlabeled in current extract",
          "fairValue": 120.9,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "SLF JV I Notes",
          "industry": "Unlabeled in current extract",
          "fairValue": 112.7,
          "cost": 112.7,
          "rowCount": 1
        },
        {
          "issuer": "Glick JV LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 43.9,
          "cost": 43.9,
          "rowCount": 1
        },
        {
          "issuer": "OCSI Glick JV LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 43.9,
          "cost": 53.5,
          "rowCount": 2
        }
      ],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 31.23% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist."
        ],
        "bearPoints": [
          "No severe visible stress flag dominates the current static read."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ],
        "riskScore": 0,
        "qualityPoints": 2,
        "valuationPoints": 3,
        "shortlistScore": 9,
        "dataCoverageCount": 3,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": 2.51,
        "relativeBroadDiscountPct": 4.52
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.69x / 31.23% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $11.21",
          "NAV / share: $16.30",
          "Discount to NAV: 31.23%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: 2.5 pts",
          "Gap vs broad BDC median: 4.5 pts"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.69x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "31.23%",
            "note": "Gap vs same-strategy median: 2.5 pts"
          }
        ],
        "snapshot": {
          "price": 11.21,
          "navPerShare": 16.3,
          "priceToNav": 0.69,
          "discountToNavPct": 31.23,
          "dividendYieldPct": null,
          "relativeStrategyDiscountPct": 2.51,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "PENNANTPARK FLOATING RATE CAPITAL LTD.",
      "ticker": "PFLT",
      "strategyTag": "senior_secured_direct_lending",
      "visibleFairValueBn": 0.37,
      "visibleBorrowerCount": 2,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.74x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "25.64%",
          "note": "Gap vs same-strategy median: 0.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "business services",
          "note": "9.78% share"
        },
        {
          "label": "Sector HHI",
          "value": "519.2",
          "note": "36 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "100.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "2",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "2.32%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.18x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$0.06",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "85.16%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "20.44%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "13.64%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "38.20%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 84.66,
      "top10VisibleSharePct": 100.0,
      "sectorTotalFairValueBn": 2.24,
      "topSectorName": "business services",
      "topSectorSharePct": 9.78,
      "sectorHhi": 519.2,
      "sectorCount": 36,
      "sectorExposure": [
        {
          "industry": "business_services",
          "fairValueBn": 0.22,
          "sharePct": 9.78
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.21,
          "sharePct": 9.5
        },
        {
          "industry": "media_telecom",
          "fairValueBn": 0.18,
          "sharePct": 7.88
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.15,
          "sharePct": 6.77
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.15,
          "sharePct": 6.6
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.12,
          "sharePct": 5.49
        },
        {
          "industry": "technology",
          "fairValueBn": 0.11,
          "sharePct": 4.79
        },
        {
          "industry": "other",
          "fairValueBn": 0.1,
          "sharePct": 4.4
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 2.32% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 2.32%",
          "PIK income: $1.6m",
          "Non-accrual: Pending",
          "Non-accrual count: 4"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "2.32%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 2.32,
          "pikIncomeUsd": 1627000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": true
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.18x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $0.06",
          "Reported distribution / share: $0.31",
          "Reported cover: 0.18x",
          "Ex-PIK NII proxy / share: $0.06",
          "Ex-PIK cover proxy: 0.18x",
          "PIK share input: 2.32%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.18x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$0.06",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.18,
          "exPikCoverageRatio": 0.18,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 7.61% / 24m wall 20.44% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 85.16% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 85.16%",
          "12m wall: 7.61%",
          "24m wall: 20.44%",
          "Weighted avg maturity: 3.47y",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "85.16%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "20.44%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "First Lien Secured Debt Issuer Name Inventus Power, Inc. Acquisition 7/11/2023 Maturity 01/15...",
            "fullLabel": "First Lien Secured Debt Issuer Name Inventus Power, Inc. Acquisition 7/11/2023 Maturity 01/15/2026 Industry Consumer Goods: Durable Current Coupon 11.33% Basis Point Spread Above Index SOFR+761",
            "maturityDate": "2026-01-15",
            "fairValueMm": 8.06,
            "bucket": "within_12m"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Inv...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Inventus Power, Inc. Acquisition 6/29/2023 Maturity 01/15/2026 Industry Electronic Equipment, Instruments, and Components Current Coupon 11.33% Basis Point Spread Ab",
            "maturityDate": "2026-01-15",
            "fairValueMm": 4.88,
            "bucket": "within_12m"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Inv...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Inventus Power, Inc. - Unfunded Revolver Acquisition 6/29/2023 Maturity 01/15/2026 Industry Electronic Equipment, Instruments, and Components",
            "maturityDate": "2026-01-15",
            "fairValueMm": 0.0,
            "bucket": "within_12m"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt MOR...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt MOREgroup Holdings, Inc. - Unfunded Term Loan Acquisition 1/9/2024 Maturity 01/16/2026 Industry Construction & Engineering",
            "maturityDate": "2026-01-16",
            "fairValueMm": 0.11,
            "bucket": "within_12m"
          },
          {
            "label": "First Lien Secured Debt Issuer Name Recteq, LLC Acquisition 2/24/2021 Maturity 01/29/2026 Ind...",
            "fullLabel": "First Lien Secured Debt Issuer Name Recteq, LLC Acquisition 2/24/2021 Maturity 01/29/2026 Industry Leisure Products Current Coupon 10.07% Basis Point Spread Above Index SOFR+640",
            "maturityDate": "2026-01-29",
            "fairValueMm": 4.76,
            "bucket": "within_12m"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Rec...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Recteq, LLC Acquisition 1/27/2021 Maturity 01/29/2026 Industry Leisure Products Current Coupon 10.07% Basis Point Spread Above Index 3M SOFR+ 640",
            "maturityDate": "2026-01-29",
            "fairValueMm": 3.81,
            "bucket": "within_12m"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Rec...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Recteq, LLC - Funded Revolver Acquisition 1/27/2021 Maturity 01/29/2026 Industry Leisure Products Current Coupon 9.84% Basis Point Spread Above Index 3M SOFR+ 625",
            "maturityDate": "2026-01-29",
            "fairValueMm": 0.58,
            "bucket": "within_12m"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Rec...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Recteq, LLC - Unfunded Revolver Acquisition 1/27/2021 Maturity 01/29/2026 Industry Leisure Products",
            "maturityDate": "2026-01-29",
            "fairValueMm": 0.0,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 85.16,
          "wall12mPct": 7.61,
          "wall24mPct": 20.44,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "13.64% extension-like / 13.76% repaid-exited / 38.20% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 176",
          "Historically near-term fair value: $976.2m",
          "Extension-like share: 13.64%",
          "Any repricing share: 18.86%",
          "Repaid / exited share: 13.76%",
          "Still near-term share: 38.20%",
          "Avg extension delta: 1.76y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "13.64%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "38.20%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "First Lien Secured Debt Issuer Name TPC US Parent, LLC Acquisition 4/11...",
            "fullLabel": "First Lien Secured Debt Issuer Name TPC US Parent, LLC Acquisition 4/11/2023 Maturity 11/24/2025 Industry Consumer Goods: Non-Durable Current Coupon 10.19% Basis Point Spread Above Index SOFR+590",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$16.2m",
            "deltaDisplay": "rate -30 bps",
            "confidence": "High"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Anteriad, LLC (f/k/a MeritDirect, LLC) Acquisition 5/21/2019 Maturity 06/30/2026 Industry Media Current Coupon 9.90% Basis Point Spread Above Index 3M SOFR+ 590",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$14.7m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "First Lien Secured Debt Issuer Name Blackhawk Industrial Distribution,...",
            "fullLabel": "First Lien Secured Debt Issuer Name Blackhawk Industrial Distribution, Inc. Acquisition 6/30/2022 Maturity 9/17/2026 Industry Distributors Current Coupon 9.4% Basis Point Spread Above Index SOFR+540",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$14.6m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt The Bluebird Group, LLC Acquisition 7/22/2021 Maturity 07/28/2026 Industry t Team Services Group, LLC Maturity 12/20/202 Industry Professional Services Current Coupo",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repaid or exited",
            "fairValueDisplay": "$13.6m",
            "deltaDisplay": "No material delta extracted",
            "confidence": "Low"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt HW Holdco, LLC Acquisition 1/09/2019 Maturity 05/11/2026 Industry Media Current Coupon 9.90% Basis Point Spread Above Index 3M SOFR+ 590",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$12.3m",
            "deltaDisplay": "term -0.25y / rate -28 bps",
            "confidence": "High"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt TPC US Parent, LLC Acquisition 11/15/2019 Maturity 11/24/2025 Industry Food Products Current Coupon 10.19% Basis Point Spread Above Index 3M SOFR+ 590",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$12.2m",
            "deltaDisplay": "No material delta extracted",
            "confidence": "High"
          },
          {
            "label": "First Lien Secured Debt Issuer Name Ad.net Acquisition, LLC Acquisition...",
            "fullLabel": "First Lien Secured Debt Issuer Name Ad.net Acquisition, LLC Acquisition 5/24/2021 Maturity 5/7/2026 Industry Media Current Coupon 10.26% Basis Point Spread Above Index SOFR+626",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$11.6m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Compex Legal Services, Inc. Acquisition 1/27/2020 Maturity 02/07/2026 Industry Professional Services Current Coupon 9.55% Basis Point Spread Above Index 3M SOFR+ 555",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Rolled to new instrument",
            "fairValueDisplay": "$10.7m",
            "deltaDisplay": "term 4.25y / rate -83 bps / spread -5500 bps",
            "confidence": "Medium"
          }
        ],
        "snapshot": {
          "eventCount": 176,
          "extensionLikeSharePct": 13.64,
          "repricedAnySharePct": 18.86,
          "repaidSharePct": 13.76,
          "remainsSharePct": 38.2,
          "avgExtensionYears": 1.76
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "business services 9.78% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 100.0%",
            "Top visible borrower: 84.66%",
            "Sector HHI: 519.2",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "senior secured direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 2.32% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 2.32%",
            "PIK income: $1.6m",
            "Non-accrual: Pending",
            "Non-accrual count: 4"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.18x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $0.06",
            "Reported distribution / share: $0.31",
            "Reported cover: 0.18x",
            "Ex-PIK NII proxy / share: $0.06",
            "Ex-PIK cover proxy: 0.18x",
            "PIK share input: 2.32%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 7.61% / 24m wall 20.44% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 85.16% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 85.16%",
            "12m wall: 7.61%",
            "24m wall: 20.44%",
            "Weighted avg maturity: 3.47y",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "13.64% extension-like / 13.76% repaid-exited / 38.20% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 176",
            "Historically near-term fair value: $976.2m",
            "Extension-like share: 13.64%",
            "Any repricing share: 18.86%",
            "Repaid / exited share: 13.76%",
            "Still near-term share: 38.20%",
            "Avg extension delta: 1.76y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.74x / 25.64% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $7.80",
            "NAV / share: $10.49",
            "Discount to NAV: 25.64%",
            "Same-strategy median P / NAV: 0.74x",
            "Gap vs same-strategy median: 0.0 pts",
            "Gap vs broad BDC median: -1.1 pts",
            "Indicative reported-distribution yield: 3.97%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2025-06-30",
          "topSector": "Industrials",
          "topSectorSharePct": 22.67,
          "top3SectorSharePct": 55.61,
          "sectorHhi": 1514.3,
          "wall12mSharePct": 6.12,
          "wall24mSharePct": 17.04
        },
        {
          "period": "2025-09-30",
          "topSector": "Industrials",
          "topSectorSharePct": 24.38,
          "top3SectorSharePct": 59.06,
          "sectorHhi": 1556.0,
          "wall12mSharePct": 7.18,
          "wall24mSharePct": 17.58
        },
        {
          "period": "2025-12-31",
          "topSector": "Industrials",
          "topSectorSharePct": 24.44,
          "top3SectorSharePct": 56.85,
          "sectorHhi": 1534.5,
          "wall12mSharePct": 7.61,
          "wall24mSharePct": 20.44
        }
      ],
      "positions": [
        {
          "issuer": "Pennant Park Senior Secured Loan Fund I L L C",
          "industry": "Unlabeled in current extract",
          "fairValue": 310.34,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Pennant Park Senior Secured Loan Fund II L L C",
          "industry": "Unlabeled in current extract",
          "fairValue": 56.23,
          "cost": 0.0,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 25.64% discount to the latest reported NAV.",
          "Reported PIK share is contained at 2.32%.",
          "The 12m maturity wall looks manageable at 7.61%.",
          "A real share of prior pressure was cleared, with 13.76% repaid / exited."
        ],
        "bearPoints": [
          "The latest extract includes a positive non-accrual flag.",
          "Ex-PIK dividend coverage proxy is weak at 0.18x."
        ],
        "needProofPoints": [
          "The next step is still filing-level verification on borrower quality and terms."
        ],
        "riskScore": 3,
        "qualityPoints": 3,
        "valuationPoints": 3,
        "shortlistScore": 8,
        "dataCoverageCount": 6,
        "dataConfidence": "High",
        "relativeStrategyDiscountPct": 0.0,
        "relativeBroadDiscountPct": -1.08
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.74x / 25.64% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $7.80",
          "NAV / share: $10.49",
          "Discount to NAV: 25.64%",
          "Same-strategy median P / NAV: 0.74x",
          "Gap vs same-strategy median: 0.0 pts",
          "Gap vs broad BDC median: -1.1 pts",
          "Indicative reported-distribution yield: 3.97%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.74x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "25.64%",
            "note": "Gap vs same-strategy median: 0.0 pts"
          }
        ],
        "snapshot": {
          "price": 7.8,
          "navPerShare": 10.49,
          "priceToNav": 0.74,
          "discountToNavPct": 25.64,
          "dividendYieldPct": 3.97,
          "relativeStrategyDiscountPct": 0.0,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "CARLYLE SECURED LENDING, INC.",
      "ticker": "CGBD",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.23,
      "visibleBorrowerCount": 2,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.69x",
          "note": "Cheapness Trap Risk"
        },
        {
          "label": "Discount To NAV",
          "value": "30.57%",
          "note": "Gap vs same-strategy median: 1.9 pts"
        },
        {
          "label": "Top Sector",
          "value": "healthcare",
          "note": "19.37% share"
        },
        {
          "label": "Sector HHI",
          "value": "880.5",
          "note": "30 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "100.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "2",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "9.04%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "$30.5m",
          "note": "reported non-accrual fair value"
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.84x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$1.52",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 54.43,
      "top10VisibleSharePct": 100.0,
      "sectorTotalFairValueBn": 2.46,
      "topSectorName": "healthcare",
      "topSectorSharePct": 19.37,
      "sectorHhi": 880.5,
      "sectorCount": 30,
      "sectorExposure": [
        {
          "industry": "healthcare",
          "fairValueBn": 0.48,
          "sharePct": 19.37
        },
        {
          "industry": "software",
          "fairValueBn": 0.3,
          "sharePct": 12.01
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.2,
          "sharePct": 8.05
        },
        {
          "industry": "financials",
          "fairValueBn": 0.19,
          "sharePct": 7.82
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.19,
          "sharePct": 7.59
        },
        {
          "industry": "funds_jvs",
          "fairValueBn": 0.16,
          "sharePct": 6.64
        },
        {
          "industry": "technology",
          "fairValueBn": 0.16,
          "sharePct": 6.46
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.12,
          "sharePct": 4.94
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 9.04% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 9.04%",
          "PIK income: $23.1m",
          "Non-accrual: $30.5m",
          "Non-accrual count: 2"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "9.04%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "$30.5m",
            "note": "reported non-accrual fair value"
          }
        ],
        "nonAccrualHeadline": "Reported non-accrual fair value $30.5m",
        "snapshot": {
          "pikSharePct": 9.04,
          "pikIncomeUsd": 23115000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": true
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.84x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.52",
          "Reported distribution / share: $1.65",
          "Reported cover: 0.92x",
          "Ex-PIK NII proxy / share: $1.38",
          "Ex-PIK cover proxy: 0.84x",
          "PIK share input: 9.04%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.84x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$1.52",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.92,
          "exPikCoverageRatio": 0.84,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "healthcare 19.37% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 100.0%",
            "Top visible borrower: 54.43%",
            "Sector HHI: 880.5",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 9.04% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 9.04%",
            "PIK income: $23.1m",
            "Non-accrual: $30.5m",
            "Non-accrual count: 2"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.84x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.52",
            "Reported distribution / share: $1.65",
            "Reported cover: 0.92x",
            "Ex-PIK NII proxy / share: $1.38",
            "Ex-PIK cover proxy: 0.84x",
            "PIK share input: 9.04%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.69x / 30.57% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $11.29",
            "NAV / share: $16.26",
            "Discount to NAV: 30.57%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: 1.9 pts",
            "Gap vs broad BDC median: 3.9 pts",
            "Indicative reported-distribution yield: 14.61%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Funds Jvs",
          "topSectorSharePct": 13.67,
          "top3SectorSharePct": 39.97,
          "sectorHhi": 984.3,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Industrials",
          "topSectorSharePct": 13.71,
          "top3SectorSharePct": 40.41,
          "sectorHhi": 973.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Healthcare",
          "topSectorSharePct": 15.41,
          "top3SectorSharePct": 40.24,
          "sectorHhi": 1010.9,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Healthcare",
          "topSectorSharePct": 17.9,
          "top3SectorSharePct": 43.89,
          "sectorHhi": 1079.8,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 19.37,
          "top3SectorSharePct": 46.56,
          "sectorHhi": 1133.9,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [
        {
          "issuer": "Middle Market Credit Fund LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 123.11,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Align Precision and SPF",
          "industry": "Unlabeled in current extract",
          "fairValue": 103.06,
          "cost": 0.0,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "bullPoints": [
          "The stock trades at a 30.57% discount to the latest reported NAV.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist.",
          "Visible concentration is not extreme: top sector share is 19.37% and sector HHI is 880.5."
        ],
        "bearPoints": [
          "The latest extract includes a positive non-accrual flag.",
          "Ex-PIK dividend coverage proxy is weak at 0.84x."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.",
          "Yield is elevated at 14.61%, so payout quality still needs dividend-coverage validation."
        ],
        "riskScore": 4,
        "qualityPoints": 1,
        "valuationPoints": 3,
        "shortlistScore": 4,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": 1.85,
        "relativeBroadDiscountPct": 3.85
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.69x / 30.57% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $11.29",
          "NAV / share: $16.26",
          "Discount to NAV: 30.57%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: 1.9 pts",
          "Gap vs broad BDC median: 3.9 pts",
          "Indicative reported-distribution yield: 14.61%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.69x",
            "note": "Cheapness Trap Risk"
          },
          {
            "label": "Discount To NAV",
            "value": "30.57%",
            "note": "Gap vs same-strategy median: 1.9 pts"
          }
        ],
        "snapshot": {
          "price": 11.29,
          "navPerShare": 16.26,
          "priceToNav": 0.69,
          "discountToNavPct": 30.57,
          "dividendYieldPct": 14.61,
          "relativeStrategyDiscountPct": 1.85,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "PHENIXFIN CORP",
      "ticker": "PFX",
      "strategyTag": "specialty_credit",
      "visibleFairValueBn": 0.16,
      "visibleBorrowerCount": 7,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.52x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "47.92%",
          "note": "Gap vs same-strategy median: 0.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "other",
          "note": "16.55% share"
        },
        {
          "label": "Sector HHI",
          "value": "1208.3",
          "note": "13 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "100.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "7",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "$0.0m",
          "note": "reported non-accrual fair value"
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$1.06",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "9.41%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "3.11%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "0.00%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "0.00%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 30.9,
      "top10VisibleSharePct": 100.0,
      "sectorTotalFairValueBn": 0.3,
      "topSectorName": "other",
      "topSectorSharePct": 16.55,
      "sectorHhi": 1208.3,
      "sectorCount": 13,
      "sectorExposure": [
        {
          "industry": "other",
          "fairValueBn": 0.05,
          "sharePct": 16.55
        },
        {
          "industry": "financials",
          "fairValueBn": 0.05,
          "sharePct": 16.35
        },
        {
          "industry": "real_estate",
          "fairValueBn": 0.05,
          "sharePct": 15.88
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.03,
          "sharePct": 11.62
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.03,
          "sharePct": 10.19
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.03,
          "sharePct": 9.28
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.02,
          "sharePct": 6.19
        },
        {
          "industry": "technology",
          "fairValueBn": 0.02,
          "sharePct": 5.99
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK income $0.2m",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: $0.2m",
          "Non-accrual: $0.0m",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "$0.0m",
            "note": "reported non-accrual fair value"
          }
        ],
        "nonAccrualHeadline": "Reported non-accrual fair value $0.0m",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": 234383.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "Dividend coverage proxy is still pending",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.06",
          "Reported distribution / share: Pending",
          "Reported cover: Pending",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$1.06",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": null,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall Pending / 24m wall 3.11% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 9.41% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 9.41%",
          "12m wall: Pending",
          "24m wall: 3.11%",
          "Weighted avg maturity: 3.80y",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "9.41%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "3.11%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Non-Controlled/Non-Affiliated Investments - Innovate Corp. - Construction & Building - Senior...",
            "fullLabel": "Non-Controlled/Non-Affiliated Investments - Innovate Corp. - Construction & Building - Senior Secured Notes",
            "maturityDate": "2027-02-01",
            "fairValueMm": 3.91,
            "bucket": "within_24m"
          }
        ],
        "snapshot": {
          "coveragePct": 9.41,
          "wall12mPct": null,
          "wall24mPct": 3.11,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "0.00% extension-like / 0.00% repaid-exited / 0.00% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 2",
          "Historically near-term fair value: $6.5m",
          "Extension-like share: 0.00%",
          "Any repricing share: 0.00%",
          "Repaid / exited share: 0.00%",
          "Still near-term share: 0.00%",
          "Avg extension delta: Pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "0.00%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "0.00%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Non-Controlled/Non-Affiliated Investments - Innovate Corp. - Constructi...",
            "fullLabel": "Non-Controlled/Non-Affiliated Investments - Innovate Corp. - Construction & Building - Senior Secured Notes",
            "window": "2025-06-30 -> 2025-12-31",
            "outcome": "Rolled forward with limited change",
            "fairValueDisplay": "$3.8m",
            "deltaDisplay": "term 0.50y",
            "confidence": "High"
          },
          {
            "label": "Non-Controlled/Non-Affiliated Investments - CB&L Associates Holdco I, L...",
            "fullLabel": "Non-Controlled/Non-Affiliated Investments - CB&L Associates Holdco I, LLC - Real Estate - First Lien Term Loan",
            "window": "2025-06-30 -> 2025-12-31",
            "outcome": "Rolled to new instrument",
            "fairValueDisplay": "$2.8m",
            "deltaDisplay": "term 2.77y",
            "confidence": "Medium"
          }
        ],
        "snapshot": {
          "eventCount": 2,
          "extensionLikeSharePct": 0.0,
          "repricedAnySharePct": 0.0,
          "repaidSharePct": 0.0,
          "remainsSharePct": 0.0,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "other 16.55% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 100.0%",
            "Top visible borrower: 30.9%",
            "Sector HHI: 1208.3",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "specialty credit",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK income $0.2m",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: $0.2m",
            "Non-accrual: $0.0m",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Dividend coverage proxy is still pending",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.06",
            "Reported distribution / share: Pending",
            "Reported cover: Pending",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall Pending / 24m wall 3.11% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 9.41% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 9.41%",
            "12m wall: Pending",
            "24m wall: 3.11%",
            "Weighted avg maturity: 3.80y",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "0.00% extension-like / 0.00% repaid-exited / 0.00% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 2",
            "Historically near-term fair value: $6.5m",
            "Extension-like share: 0.00%",
            "Any repricing share: 0.00%",
            "Repaid / exited share: 0.00%",
            "Still near-term share: 0.00%",
            "Avg extension delta: Pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.52x / 47.92% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $40.58",
            "NAV / share: $77.92",
            "Discount to NAV: 47.92%",
            "Same-strategy median P / NAV: 0.52x",
            "Gap vs same-strategy median: 0.0 pts",
            "Gap vs broad BDC median: 21.2 pts"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Other",
          "topSectorSharePct": 17.8,
          "top3SectorSharePct": 49.34,
          "sectorHhi": 1400.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Other",
          "topSectorSharePct": 30.28,
          "top3SectorSharePct": 63.48,
          "sectorHhi": 1833.3,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Consumer",
          "topSectorSharePct": 22.97,
          "top3SectorSharePct": 59.08,
          "sectorHhi": 1689.9,
          "wall12mSharePct": 4.73,
          "wall24mSharePct": 25.47
        },
        {
          "period": "2025-12-31",
          "topSector": "Industrials",
          "topSectorSharePct": 22.19,
          "top3SectorSharePct": 58.82,
          "sectorHhi": 1726.1,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 3.11
        }
      ],
      "positions": [
        {
          "issuer": "NSGCaptive Inc One Member",
          "industry": "Unlabeled in current extract",
          "fairValue": 48.32,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "Flex FINLLCMember",
          "industry": "Unlabeled in current extract",
          "fairValue": 36.43,
          "cost": 0.0,
          "rowCount": 1
        },
        {
          "issuer": "NVTNLLCMember",
          "industry": "Unlabeled in current extract",
          "fairValue": 18.31,
          "cost": 0.0,
          "rowCount": 2
        },
        {
          "issuer": "ECCCapital Corp Member",
          "industry": "Unlabeled in current extract",
          "fairValue": 16.66,
          "cost": 0.0,
          "rowCount": 2
        },
        {
          "issuer": "MBPrecision Investment Holdings LLCMember",
          "industry": "Unlabeled in current extract",
          "fairValue": 13.78,
          "cost": 0.0,
          "rowCount": 5
        },
        {
          "issuer": "Advocates For Disabled Vets LLCdba Reps For Vets Member",
          "industry": "Unlabeled in current extract",
          "fairValue": 11.94,
          "cost": 0.0,
          "rowCount": 2
        },
        {
          "issuer": "FSTHoldings Parent LLCMember",
          "industry": "Unlabeled in current extract",
          "fairValue": 10.96,
          "cost": 0.0,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 47.92% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist."
        ],
        "bearPoints": [
          "The discount is extreme enough that the market is likely pricing more than a simple sentiment gap."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Versus the broad public BDC median, the P/NAV gap is 21.2 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 2,
        "qualityPoints": 2,
        "valuationPoints": 2,
        "shortlistScore": 6,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": 0.0,
        "relativeBroadDiscountPct": 21.2
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.52x / 47.92% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $40.58",
          "NAV / share: $77.92",
          "Discount to NAV: 47.92%",
          "Same-strategy median P / NAV: 0.52x",
          "Gap vs same-strategy median: 0.0 pts",
          "Gap vs broad BDC median: 21.2 pts"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.52x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "47.92%",
            "note": "Gap vs same-strategy median: 0.0 pts"
          }
        ],
        "snapshot": {
          "price": 40.58,
          "navPerShare": 77.92,
          "priceToNav": 0.52,
          "discountToNavPct": 47.92,
          "dividendYieldPct": null,
          "relativeStrategyDiscountPct": 0.0,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "HERCULES CAPITAL, INC.",
      "ticker": "HTGC",
      "strategyTag": "venture_growth_lending",
      "visibleFairValueBn": 0.13,
      "visibleBorrowerCount": 6,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "1.17x",
          "note": "Not Obviously Cheap"
        },
        {
          "label": "Discount To NAV",
          "value": "-17.07%",
          "note": "Gap vs same-strategy median: -5.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "24.11% share"
        },
        {
          "label": "Sector HHI",
          "value": "1689.9",
          "note": "23 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "100.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "6",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "10.50%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.92x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$1.93",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 49.01,
      "top10VisibleSharePct": 100.0,
      "sectorTotalFairValueBn": 4.51,
      "topSectorName": "software",
      "topSectorSharePct": 24.11,
      "sectorHhi": 1689.9,
      "sectorCount": 23,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 1.09,
          "sharePct": 24.11
        },
        {
          "industry": "healthcare",
          "fairValueBn": 1.04,
          "sharePct": 23.04
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.84,
          "sharePct": 18.58
        },
        {
          "industry": "software",
          "fairValueBn": 0.47,
          "sharePct": 10.46
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.45,
          "sharePct": 9.96
        },
        {
          "industry": "other",
          "fairValueBn": 0.14,
          "sharePct": 3.11
        },
        {
          "industry": "financials",
          "fairValueBn": 0.11,
          "sharePct": 2.35
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.08,
          "sharePct": 1.71
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 10.50% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 10.50%",
          "PIK income: $55.9m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "10.50%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 10.5,
          "pikIncomeUsd": 55923000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.92x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.93",
          "Reported distribution / share: $1.88",
          "Reported cover: 1.02x",
          "Ex-PIK NII proxy / share: $1.72",
          "Ex-PIK cover proxy: 0.92x",
          "PIK share input: 10.50%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.92x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$1.93",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.02,
          "exPikCoverageRatio": 0.92,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 24.11% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 100.0%",
            "Top visible borrower: 49.01%",
            "Sector HHI: 1689.9",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "venture growth lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 10.50% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 10.50%",
            "PIK income: $55.9m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.92x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.93",
            "Reported distribution / share: $1.88",
            "Reported cover: 1.02x",
            "Ex-PIK NII proxy / share: $1.72",
            "Ex-PIK cover proxy: 0.92x",
            "PIK share input: 10.50%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 1.17x / -17.07% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $14.20",
            "NAV / share: $12.13",
            "Discount to NAV: -17.07%",
            "Same-strategy median P / NAV: 1.12x",
            "Gap vs same-strategy median: -5.0 pts",
            "Gap vs broad BDC median: -43.8 pts",
            "Indicative reported-distribution yield: 13.24%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 49.0,
          "top3SectorSharePct": 88.97,
          "sectorHhi": 3439.0,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 45.93,
          "top3SectorSharePct": 86.75,
          "sectorHhi": 3253.2,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 43.85,
          "top3SectorSharePct": 88.62,
          "sectorHhi": 3289.3,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [
        {
          "issuer": "Gibraltar Acquisition LLC",
          "industry": "Diversified Financial Services",
          "fairValue": 62.22,
          "cost": 70.71,
          "rowCount": 7
        },
        {
          "issuer": "Hercules Adviser L L C",
          "industry": "Diversified Financial Services",
          "fairValue": 43.27,
          "cost": 12.04,
          "rowCount": 4
        },
        {
          "issuer": "Phathom Pharmaceuticals Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 11.9,
          "cost": 11.6,
          "rowCount": 1
        },
        {
          "issuer": "Tectura Corporation",
          "industry": "Consumer And Business Services",
          "fairValue": 9.34,
          "cost": 22.41,
          "rowCount": 8
        },
        {
          "issuer": "Coronado Aesthetics L L C",
          "industry": "Medical Devices And Equipment",
          "fairValue": 0.22,
          "cost": 0.25,
          "rowCount": 5
        },
        {
          "issuer": "Black Crow AI Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 0.0,
          "cost": 0.0,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Not Obviously Cheap",
        "headline": "The name may be solid, but the current market discount is not large enough on this static view",
        "bullPoints": [
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist.",
          "Visible concentration is not extreme: top sector share is 24.11% and sector HHI is 1689.9."
        ],
        "bearPoints": [
          "Reported PIK share is elevated at 10.50%.",
          "Ex-PIK dividend coverage proxy is weak at 0.92x."
        ],
        "needProofPoints": [
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.",
          "Yield is elevated at 13.24%, so payout quality still needs dividend-coverage validation.",
          "Versus the broad public BDC median, the P/NAV gap is 43.8 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 2,
        "qualityPoints": 2,
        "valuationPoints": 0,
        "shortlistScore": 4,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": -4.99,
        "relativeBroadDiscountPct": -43.79
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 1.17x / -17.07% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $14.20",
          "NAV / share: $12.13",
          "Discount to NAV: -17.07%",
          "Same-strategy median P / NAV: 1.12x",
          "Gap vs same-strategy median: -5.0 pts",
          "Gap vs broad BDC median: -43.8 pts",
          "Indicative reported-distribution yield: 13.24%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "1.17x",
            "note": "Not Obviously Cheap"
          },
          {
            "label": "Discount To NAV",
            "value": "-17.07%",
            "note": "Gap vs same-strategy median: -5.0 pts"
          }
        ],
        "snapshot": {
          "price": 14.2,
          "navPerShare": 12.13,
          "priceToNav": 1.17,
          "discountToNavPct": -17.07,
          "dividendYieldPct": 13.24,
          "relativeStrategyDiscountPct": -4.99,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "BLACKSTONE SECURED LENDING FUND",
      "ticker": "BXSL",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.04,
      "visibleBorrowerCount": 3,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.88x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "11.63%",
          "note": "Gap vs same-strategy median: -17.1 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "21.31% share"
        },
        {
          "label": "Sector HHI",
          "value": "934.8",
          "note": "33 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "100.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "3",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "29.35%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "1",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$3.30",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 57.29,
      "top10VisibleSharePct": 100.0,
      "sectorTotalFairValueBn": 13.67,
      "topSectorName": "software",
      "topSectorSharePct": 21.31,
      "sectorHhi": 934.8,
      "sectorCount": 33,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 2.91,
          "sharePct": 21.31
        },
        {
          "industry": "business_services",
          "fairValueBn": 1.37,
          "sharePct": 10.0
        },
        {
          "industry": "healthcare",
          "fairValueBn": 1.33,
          "sharePct": 9.74
        },
        {
          "industry": "financials",
          "fairValueBn": 1.32,
          "sharePct": 9.62
        },
        {
          "industry": "business_services",
          "fairValueBn": 1.14,
          "sharePct": 8.31
        },
        {
          "industry": "technology",
          "fairValueBn": 0.79,
          "sharePct": 5.75
        },
        {
          "industry": "technology",
          "fairValueBn": 0.6,
          "sharePct": 4.36
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.59,
          "sharePct": 4.32
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "29.35% of visible FV sits in borrowers also held by other public BDCs",
        "detail": "Use this to separate idiosyncratic positions from crowding that may unwind across multiple listed lenders at once. Overlap now uses alias-normalized borrower keys rather than exact issuer strings only.",
        "metrics": [
          "Shared visible FV: 29.35%",
          "Shared borrowers: 1",
          "3+ holder borrowers: 0",
          "Top shared borrower: Align Precision Group LLC (2 holders)"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "29.35%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "1",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [
          {
            "issuer": "Align Precision Group LLC",
            "industry": "Unlabeled in current extract",
            "holderCount": 2,
            "sharedFairValueMm": 26.28,
            "ownFairValueMm": 11.68,
            "otherTickers": "ARCC"
          }
        ],
        "snapshot": {
          "overlapSharePct": 29.35,
          "sharedBorrowerCount": 1,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No latest-batch PIK share extracted yet",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: Pending",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": null,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported NII covers distribution at 1.07x before PIK adjustment",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $3.30",
          "Reported distribution / share: $3.08",
          "Reported cover: 1.07x",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$3.30",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.07,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 21.31% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 100.0%",
            "Top visible borrower: 57.29%",
            "Sector HHI: 934.8",
            "Cross-BDC overlap share: 29.35%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No latest-batch PIK share extracted yet",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: Pending",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported NII covers distribution at 1.07x before PIK adjustment",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $3.30",
            "Reported distribution / share: $3.08",
            "Reported cover: 1.07x",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.88x / 11.63% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $23.79",
            "NAV / share: $26.92",
            "Discount to NAV: 11.63%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: -17.1 pts",
            "Gap vs broad BDC median: -15.1 pts",
            "Indicative reported-distribution yield: 12.95%"
          ]
        }
      ],
      "crowdingRows": [
        {
          "issuer": "Align Precision Group LLC",
          "industry": "Unlabeled in current extract",
          "holderCount": 2,
          "sharedFairValueMm": 26.28,
          "ownFairValueMm": 11.68,
          "otherTickers": "ARCC"
        }
      ],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Software",
          "topSectorSharePct": 21.43,
          "top3SectorSharePct": 58.75,
          "sectorHhi": 1526.8,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Software",
          "topSectorSharePct": 21.64,
          "top3SectorSharePct": 57.53,
          "sectorHhi": 1502.2,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Software",
          "topSectorSharePct": 21.22,
          "top3SectorSharePct": 57.21,
          "sectorHhi": 1507.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Software",
          "topSectorSharePct": 21.02,
          "top3SectorSharePct": 56.92,
          "sectorHhi": 1505.3,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Software",
          "topSectorSharePct": 21.31,
          "top3SectorSharePct": 56.41,
          "sectorHhi": 1507.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [
        {
          "issuer": "Material Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 22.8,
          "cost": 0.0,
          "rowCount": 2
        },
        {
          "issuer": "Align Precision Group LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 11.68,
          "cost": 0.0,
          "rowCount": 3
        },
        {
          "issuer": "Blackstone Donegal Holdings LP",
          "industry": "Unlabeled in current extract",
          "fairValue": 5.32,
          "cost": 0.0,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 11.63% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "No current borrower overlap was found against the known LMT / distress watchlist.",
          "Visible concentration is not extreme: top sector share is 21.31% and sector HHI is 934.8."
        ],
        "bearPoints": [
          "It already trades richer than the same-strategy median by 17.1 pts."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ],
        "riskScore": 0,
        "qualityPoints": 1,
        "valuationPoints": 0,
        "shortlistScore": 4,
        "dataCoverageCount": 2,
        "dataConfidence": "Low",
        "relativeStrategyDiscountPct": -17.09,
        "relativeBroadDiscountPct": -15.09
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.88x / 11.63% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $23.79",
          "NAV / share: $26.92",
          "Discount to NAV: 11.63%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: -17.1 pts",
          "Gap vs broad BDC median: -15.1 pts",
          "Indicative reported-distribution yield: 12.95%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.88x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "11.63%",
            "note": "Gap vs same-strategy median: -17.1 pts"
          }
        ],
        "snapshot": {
          "price": 23.79,
          "navPerShare": 26.92,
          "priceToNav": 0.88,
          "discountToNavPct": 11.63,
          "dividendYieldPct": 12.95,
          "relativeStrategyDiscountPct": -17.09,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "GLADSTONE INVESTMENT CORPORATIONDE",
      "ticker": "GAIN",
      "strategyTag": "lower_middle_market",
      "visibleFairValueBn": 0.02,
      "visibleBorrowerCount": 2,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.95x",
          "note": "Not Obviously Cheap"
        },
        {
          "label": "Discount To NAV",
          "value": "5.35%",
          "note": "Gap vs same-strategy median: -6.7 pts"
        },
        {
          "label": "Top Sector",
          "value": "other",
          "note": "15.87% share"
        },
        {
          "label": "Sector HHI",
          "value": "1064.4",
          "note": "16 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "100.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "2",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$0.17",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 100.0,
      "top10VisibleSharePct": 100.0,
      "sectorTotalFairValueBn": 1.23,
      "topSectorName": "other",
      "topSectorSharePct": 15.87,
      "sectorHhi": 1064.4,
      "sectorCount": 16,
      "sectorExposure": [
        {
          "industry": "other",
          "fairValueBn": 0.19,
          "sharePct": 15.87
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.18,
          "sharePct": 14.44
        },
        {
          "industry": "other",
          "fairValueBn": 0.17,
          "sharePct": 13.55
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.14,
          "sharePct": 11.78
        },
        {
          "industry": "energy_utilities",
          "fairValueBn": 0.12,
          "sharePct": 10.16
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.1,
          "sharePct": 8.47
        },
        {
          "industry": "real_estate",
          "fairValueBn": 0.07,
          "sharePct": 5.81
        },
        {
          "industry": "other",
          "fairValueBn": 0.07,
          "sharePct": 5.5
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No latest-batch PIK share extracted yet",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: Pending",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": null,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported NII covers distribution at 0.14x before PIK adjustment",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $0.17",
          "Reported distribution / share: $1.21",
          "Reported cover: 0.14x",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$0.17",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.14,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "other 15.87% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 100.0%",
            "Top visible borrower: 100.0%",
            "Sector HHI: 1064.4",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "lower middle market",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No latest-batch PIK share extracted yet",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: Pending",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported NII covers distribution at 0.14x before PIK adjustment",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $0.17",
            "Reported distribution / share: $1.21",
            "Reported cover: 0.14x",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.95x / 5.35% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $14.15",
            "NAV / share: $14.95",
            "Discount to NAV: 5.35%",
            "Same-strategy median P / NAV: 0.88x",
            "Gap vs same-strategy median: -6.7 pts",
            "Gap vs broad BDC median: -21.4 pts",
            "Indicative reported-distribution yield: 8.55%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Other",
          "topSectorSharePct": 40.85,
          "top3SectorSharePct": 78.48,
          "sectorHhi": 2491.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Other",
          "topSectorSharePct": 44.76,
          "top3SectorSharePct": 74.76,
          "sectorHhi": 2707.9,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Other",
          "topSectorSharePct": 43.28,
          "top3SectorSharePct": 73.62,
          "sectorHhi": 2570.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Other",
          "topSectorSharePct": 39.6,
          "top3SectorSharePct": 74.25,
          "sectorHhi": 2513.5,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Other",
          "topSectorSharePct": 37.32,
          "top3SectorSharePct": 74.18,
          "sectorHhi": 2380.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [
        {
          "issuer": "B+T Group Acquisition Inc Diligent Delivery Systems and Edge Adhesives Holdings Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 18.9,
          "cost": 40.3,
          "rowCount": 1
        },
        {
          "issuer": "PSI Molded Plastics Inc",
          "industry": "Unlabeled in current extract",
          "fairValue": 0.0,
          "cost": 10.6,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Not Obviously Cheap",
        "headline": "The name may be solid, but the current market discount is not large enough on this static view",
        "bullPoints": [
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist.",
          "Visible concentration is not extreme: top sector share is 15.87% and sector HHI is 1064.4."
        ],
        "bearPoints": [
          "It already trades richer than the same-strategy median by 6.7 pts."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ],
        "riskScore": 0,
        "qualityPoints": 2,
        "valuationPoints": -2,
        "shortlistScore": 3,
        "dataCoverageCount": 2,
        "dataConfidence": "Low",
        "relativeStrategyDiscountPct": -6.72,
        "relativeBroadDiscountPct": -21.37
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.95x / 5.35% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $14.15",
          "NAV / share: $14.95",
          "Discount to NAV: 5.35%",
          "Same-strategy median P / NAV: 0.88x",
          "Gap vs same-strategy median: -6.7 pts",
          "Gap vs broad BDC median: -21.4 pts",
          "Indicative reported-distribution yield: 8.55%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.95x",
            "note": "Not Obviously Cheap"
          },
          {
            "label": "Discount To NAV",
            "value": "5.35%",
            "note": "Gap vs same-strategy median: -6.7 pts"
          }
        ],
        "snapshot": {
          "price": 14.15,
          "navPerShare": 14.95,
          "priceToNav": 0.95,
          "discountToNavPct": 5.35,
          "dividendYieldPct": 8.55,
          "relativeStrategyDiscountPct": -6.72,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "GLADSTONE CAPITAL CORP",
      "ticker": "GLAD",
      "strategyTag": "lower_middle_market",
      "visibleFairValueBn": 0.01,
      "visibleBorrowerCount": 1,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.81x",
          "note": "Potentially Mispriced"
        },
        {
          "label": "Discount To NAV",
          "value": "18.74%",
          "note": "Gap vs same-strategy median: 6.7 pts"
        },
        {
          "label": "Top Sector",
          "value": "healthcare",
          "note": "31.42% share"
        },
        {
          "label": "Sector HHI",
          "value": "1869.3",
          "note": "16 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "100.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "1",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "9.39%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "1.00x",
          "note": "tight"
        },
        {
          "label": "NII / Share",
          "value": "$0.50",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 100.0,
      "top10VisibleSharePct": 100.0,
      "sectorTotalFairValueBn": 0.92,
      "topSectorName": "healthcare",
      "topSectorSharePct": 31.42,
      "sectorHhi": 1869.3,
      "sectorCount": 16,
      "sectorExposure": [
        {
          "industry": "healthcare",
          "fairValueBn": 0.29,
          "sharePct": 31.42
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.2,
          "sharePct": 22.13
        },
        {
          "industry": "other",
          "fairValueBn": 0.15,
          "sharePct": 16.0
        },
        {
          "industry": "consumer_staples",
          "fairValueBn": 0.08,
          "sharePct": 8.49
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.05,
          "sharePct": 5.45
        },
        {
          "industry": "other",
          "fairValueBn": 0.03,
          "sharePct": 3.26
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.03,
          "sharePct": 2.88
        },
        {
          "industry": "consumer_staples",
          "fairValueBn": 0.02,
          "sharePct": 2.48
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 9.39% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 9.39%",
          "PIK income: $2.3m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "9.39%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 9.39,
          "pikIncomeUsd": 2301000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 1.00x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $0.50",
          "Reported distribution / share: $0.45",
          "Reported cover: 1.11x",
          "Ex-PIK NII proxy / share: $0.45",
          "Ex-PIK cover proxy: 1.00x",
          "PIK share input: 9.39%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "1.00x",
            "note": "tight"
          },
          {
            "label": "NII / Share",
            "value": "$0.50",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.11,
          "exPikCoverageRatio": 1.0,
          "status": "tight"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "healthcare 31.42% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 100.0%",
            "Top visible borrower: 100.0%",
            "Sector HHI: 1869.3",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "lower middle market",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 9.39% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 9.39%",
            "PIK income: $2.3m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 1.00x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $0.50",
            "Reported distribution / share: $0.45",
            "Reported cover: 1.11x",
            "Ex-PIK NII proxy / share: $0.45",
            "Ex-PIK cover proxy: 1.00x",
            "PIK share input: 9.39%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.81x / 18.74% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $17.17",
            "NAV / share: $21.13",
            "Discount to NAV: 18.74%",
            "Same-strategy median P / NAV: 0.88x",
            "Gap vs same-strategy median: 6.7 pts",
            "Gap vs broad BDC median: -8.0 pts",
            "Indicative reported-distribution yield: 2.62%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Industrials",
          "topSectorSharePct": 38.14,
          "top3SectorSharePct": 86.38,
          "sectorHhi": 2752.2,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Industrials",
          "topSectorSharePct": 40.61,
          "top3SectorSharePct": 84.81,
          "sectorHhi": 2849.2,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Healthcare",
          "topSectorSharePct": 35.68,
          "top3SectorSharePct": 89.54,
          "sectorHhi": 2934.1,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Industrials",
          "topSectorSharePct": 32.79,
          "top3SectorSharePct": 88.39,
          "sectorHhi": 2729.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Industrials",
          "topSectorSharePct": 32.47,
          "top3SectorSharePct": 86.57,
          "sectorHhi": 2679.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [
        {
          "issuer": "B+T Group Acquisition Inc Edge Adhesives Holdings Inc And WB Xcel Holdings LLC",
          "industry": "Unlabeled in current extract",
          "fairValue": 13.2,
          "cost": 28.8,
          "rowCount": 1
        }
      ],
      "screenAssessment": {
        "bucket": "Potentially Mispriced",
        "headline": "Cheap versus NAV and peers, without obvious visible stress dominating the read",
        "bullPoints": [
          "The stock trades at a 18.74% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 6.7 pts on P/NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value."
        ],
        "bearPoints": [
          "Visible concentration is high, with healthcare at 31.42% and sector HHI 1869.3."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated."
        ],
        "riskScore": 1,
        "qualityPoints": 2,
        "valuationPoints": 4,
        "shortlistScore": 9,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": 6.67,
        "relativeBroadDiscountPct": -7.97
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.81x / 18.74% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $17.17",
          "NAV / share: $21.13",
          "Discount to NAV: 18.74%",
          "Same-strategy median P / NAV: 0.88x",
          "Gap vs same-strategy median: 6.7 pts",
          "Gap vs broad BDC median: -8.0 pts",
          "Indicative reported-distribution yield: 2.62%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.81x",
            "note": "Potentially Mispriced"
          },
          {
            "label": "Discount To NAV",
            "value": "18.74%",
            "note": "Gap vs same-strategy median: 6.7 pts"
          }
        ],
        "snapshot": {
          "price": 17.17,
          "navPerShare": 21.13,
          "priceToNav": 0.81,
          "discountToNavPct": 18.74,
          "dividendYieldPct": 2.62,
          "relativeStrategyDiscountPct": 6.67,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "BLACKROCK TCP CAPITAL CORP.",
      "ticker": "TCPC",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.50x",
          "note": "Cheapness Trap Risk"
        },
        {
          "label": "Discount To NAV",
          "value": "49.93%",
          "note": "Gap vs same-strategy median: 21.2 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "15.05% share"
        },
        {
          "label": "Sector HHI",
          "value": "701.1",
          "note": "32 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$1.28",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "89.99%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "25.35%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "26.35%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "60.93%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 1.46,
      "topSectorName": "software",
      "topSectorSharePct": 15.05,
      "sectorHhi": 701.1,
      "sectorCount": 32,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 0.22,
          "sharePct": 15.05
        },
        {
          "industry": "software",
          "fairValueBn": 0.19,
          "sharePct": 13.31
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.13,
          "sharePct": 8.99
        },
        {
          "industry": "financials",
          "fairValueBn": 0.11,
          "sharePct": 7.18
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.08,
          "sharePct": 5.16
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.07,
          "sharePct": 4.96
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.05,
          "sharePct": 3.75
        },
        {
          "industry": "other",
          "fairValueBn": 0.05,
          "sharePct": 3.52
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK income $21.9m",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: $21.9m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": 21891981.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported NII covers distribution at 1.15x before PIK adjustment",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.28",
          "Reported distribution / share: $1.12",
          "Reported cover: 1.15x",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$1.28",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.15,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 9.07% / 24m wall 25.35% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 89.99% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 89.99%",
          "12m wall: 9.07%",
          "24m wall: 25.35%",
          "Weighted avg maturity: 3.09y",
          "Matured / past due: 0.01%",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "89.99%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "25.35%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Controlled Affiliates, Gordon Brothers Finance Company, Unsecured Term Loan, SOFR +11%, 1% SO...",
            "fullLabel": "Controlled Affiliates, Gordon Brothers Finance Company, Unsecured Term Loan, SOFR +11%, 1% SOFR Floor, due 10/31/2021",
            "maturityDate": "2021-10-31",
            "fairValueMm": 0.13,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Debt Investments Automobiles ALCV Purchaser, Inc. (AutoLenders) Sr Secured Revolver Ref SOFR(...",
            "fullLabel": "Debt Investments Automobiles ALCV Purchaser, Inc. (AutoLenders) Sr Secured Revolver Ref SOFR(Q) Floor 1.00% Spread 7.01% Total Coupon 10.68% Maturity 2/25/2026",
            "maturityDate": "2026-02-25",
            "fairValueMm": 0.45,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments Real Estate Management and Development Greystone Affordable Housing Initiati...",
            "fullLabel": "Debt Investments Real Estate Management and Development Greystone Affordable Housing Initiatives, LLC First Lien Delayed Draw Term Loan Ref SOFR(S) Floor 1.25% Spread 6.43% Total Coupon 10.63% Maturity 3/2/2026",
            "maturityDate": "2026-03-02",
            "fairValueMm": 6.4,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments Health Care Technology CareATC, Inc. First Lien Term Loan Ref SOFR(Q) Floor...",
            "fullLabel": "Debt Investments Health Care Technology CareATC, Inc. First Lien Term Loan Ref SOFR(Q) Floor 1.00% Spread 7.35% Total Coupon 11.05% Maturity 3/14/2026",
            "maturityDate": "2026-03-14",
            "fairValueMm": 20.63,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments Automobiles ALCV Purchaser, Inc. (AutoLenders) First Lien Term Loan Ref SOFR...",
            "fullLabel": "Debt Investments Automobiles ALCV Purchaser, Inc. (AutoLenders) First Lien Term Loan Ref SOFR(Q) Floor 1.00% Spread 7.01% Total Coupon 10.68% Maturity 3/31/2026",
            "maturityDate": "2026-03-31",
            "fairValueMm": 7.4,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments Diversified Financial Services Gordon Brothers Finance Company Unsecured Deb...",
            "fullLabel": "Debt Investments Diversified Financial Services Gordon Brothers Finance Company Unsecured Debt Ref LIBOR(A) Floor 1.00% Spread 11.00% Total Coupon 14.60% Maturity 6/3/2026",
            "maturityDate": "2026-06-03",
            "fairValueMm": 0.13,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments Specialty Retail Hanna Andersson, LLC First Lien Term Loan Ref SOFR(Q) Floor...",
            "fullLabel": "Debt Investments Specialty Retail Hanna Andersson, LLC First Lien Term Loan Ref SOFR(Q) Floor 1.00% Spread 6.35% Total Coupon 10.19% Maturity 7/2/2026",
            "maturityDate": "2026-07-02",
            "fairValueMm": 9.95,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments Media Terraboost Media Operating Company, LLC First Lien Term Loan Ref SOFR(...",
            "fullLabel": "Debt Investments Media Terraboost Media Operating Company, LLC First Lien Term Loan Ref SOFR(Q) Floor 1.00% Spread 5.98% Cash + 0.67% PIK Total Coupon 10.32% Maturity 8/23/2026",
            "maturityDate": "2026-08-23",
            "fairValueMm": 13.09,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 89.99,
          "wall12mPct": 9.07,
          "wall24mPct": 25.35,
          "maturedPct": 0.01
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "26.35% extension-like / 3.28% repaid-exited / 60.93% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 68",
          "Historically near-term fair value: $947.9m",
          "Extension-like share: 26.35%",
          "Any repricing share: 8.28%",
          "Repaid / exited share: 3.28%",
          "Still near-term share: 60.93%",
          "Avg extension delta: 2.12y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "26.35%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "60.93%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Controlled Affiliates, 36th Street Capital Partners Holdings, LLC, Seni...",
            "fullLabel": "Controlled Affiliates, 36th Street Capital Partners Holdings, LLC, Senior Note, 12%, due 11/30/25",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$59.8m",
            "deltaDisplay": "term 4.75y",
            "confidence": "High"
          },
          {
            "label": "Debt Investments Diversified Financial Services 36th Street Capital Par...",
            "fullLabel": "Debt Investments Diversified Financial Services 36th Street Capital Partners Holdings, LLC Senior Note Ref Fixed Floor 12.00% Spread 0.00% Total Coupon 12.00% Maturity 11/30/2025",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$59.8m",
            "deltaDisplay": "term 4.75y",
            "confidence": "High"
          },
          {
            "label": "Debt Investments Health Care Technology CareATC, Inc. First Lien Term L...",
            "fullLabel": "Debt Investments Health Care Technology CareATC, Inc. First Lien Term Loan Ref SOFR(Q) Floor 1.00% Spread 7.35% Total Coupon 11.38% Maturity 3/14/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$20.8m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "Debt Investments Media Terraboost Media Operating Company, LLC First Li...",
            "fullLabel": "Debt Investments Media Terraboost Media Operating Company, LLC First Lien Term Loan Ref SOFR (Q) Floor 0.00% Spread 6.65% Cash +1.31% PIK Total Coupon 11.95% Maturity 8/23/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repriced only",
            "fairValueDisplay": "$13.3m",
            "deltaDisplay": "term -0.25y / rate -163 bps",
            "confidence": "High"
          },
          {
            "label": "Debt Investments Specialty Retail Hanna Andersson, LLC First Lien Term...",
            "fullLabel": "Debt Investments Specialty Retail Hanna Andersson, LLC First Lien Term Loan Ref SOFR(Q) Floor 1.00% Spread 6.35% Total Coupon 10.66% Maturity 7/2/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$10.3m",
            "deltaDisplay": "term -0.25y / rate -47 bps",
            "confidence": "High"
          },
          {
            "label": "Debt Investments Insurance IT Parent, LLC First Lien Term Loan Ref SOFR...",
            "fullLabel": "Debt Investments Insurance IT Parent, LLC First Lien Term Loan Ref SOFR(A) Floor 1.00% Spread 5.60% Total Coupon 9.92% Maturity 10/1/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$9.7m",
            "deltaDisplay": "term 0.54y / rate -41 bps",
            "confidence": "High"
          },
          {
            "label": "Debt Investments Diversified Financial Services Libra Solutions Interme...",
            "fullLabel": "Debt Investments Diversified Financial Services Libra Solutions Intermediate Holdco, LLC et al (fka Oasis Financial, LLC) Second Lien Term Loan Ref SOFR(M) Floor 1.00% Spread 8.62% Total Coupon 12.78% Maturity 1/5/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$9.5m",
            "deltaDisplay": "term 2.42y / rate -45 bps",
            "confidence": "High"
          },
          {
            "label": "Debt Investments Automobiles ALCV Purchaser, Inc. (AutoLenders) First L...",
            "fullLabel": "Debt Investments Automobiles ALCV Purchaser, Inc. (AutoLenders) First Lien Term Loan Ref SOFR(Q) Floor 1.00% Spread 7.01% Total Coupon 11.01% Maturity 2/25/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$7.5m",
            "deltaDisplay": "term -0.16y / rate -33 bps",
            "confidence": "High"
          }
        ],
        "snapshot": {
          "eventCount": 68,
          "extensionLikeSharePct": 26.35,
          "repricedAnySharePct": 8.28,
          "repaidSharePct": 3.28,
          "remainsSharePct": 60.93,
          "avgExtensionYears": 2.12
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 15.05% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 701.1",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK income $21.9m",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: $21.9m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported NII covers distribution at 1.15x before PIK adjustment",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.28",
            "Reported distribution / share: $1.12",
            "Reported cover: 1.15x",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 9.07% / 24m wall 25.35% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 89.99% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 89.99%",
            "12m wall: 9.07%",
            "24m wall: 25.35%",
            "Weighted avg maturity: 3.09y",
            "Matured / past due: 0.01%",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "26.35% extension-like / 3.28% repaid-exited / 60.93% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 68",
            "Historically near-term fair value: $947.9m",
            "Extension-like share: 26.35%",
            "Any repricing share: 8.28%",
            "Repaid / exited share: 3.28%",
            "Still near-term share: 60.93%",
            "Avg extension delta: 2.12y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.50x / 49.93% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $3.54",
            "NAV / share: $7.07",
            "Discount to NAV: 49.93%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: 21.2 pts",
            "Gap vs broad BDC median: 23.2 pts",
            "Indicative reported-distribution yield: 31.64%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2025-06-30",
          "topSector": "Software",
          "topSectorSharePct": 28.09,
          "top3SectorSharePct": 59.55,
          "sectorHhi": 1576.5,
          "wall12mSharePct": 14.68,
          "wall24mSharePct": 34.48
        },
        {
          "period": "2025-09-30",
          "topSector": "Software",
          "topSectorSharePct": 27.31,
          "top3SectorSharePct": 58.05,
          "sectorHhi": 1528.3,
          "wall12mSharePct": 12.52,
          "wall24mSharePct": 31.53
        },
        {
          "period": "2025-12-31",
          "topSector": "Software",
          "topSectorSharePct": 28.36,
          "top3SectorSharePct": 59.75,
          "sectorHhi": 1597.3,
          "wall12mSharePct": 9.07,
          "wall24mSharePct": 25.35
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "bullPoints": [
          "The stock trades at a 49.93% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 21.2 pts on P/NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "The 12m maturity wall looks manageable at 9.07%."
        ],
        "bearPoints": [
          "The discount is extreme enough that the market is likely pricing more than a simple sentiment gap.",
          "The 24m wall reaches 25.35%, so refinancing still matters soon.",
          "60.93% of observed near-term positions stayed near-term one quarter later."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Yield is elevated at 31.64%, so payout quality still needs dividend-coverage validation.",
          "Versus the broad public BDC median, the P/NAV gap is 23.2 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 5,
        "qualityPoints": 2,
        "valuationPoints": 4,
        "shortlistScore": 5,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": 21.21,
        "relativeBroadDiscountPct": 23.21
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.50x / 49.93% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $3.54",
          "NAV / share: $7.07",
          "Discount to NAV: 49.93%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: 21.2 pts",
          "Gap vs broad BDC median: 23.2 pts",
          "Indicative reported-distribution yield: 31.64%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.50x",
            "note": "Cheapness Trap Risk"
          },
          {
            "label": "Discount To NAV",
            "value": "49.93%",
            "note": "Gap vs same-strategy median: 21.2 pts"
          }
        ],
        "snapshot": {
          "price": 3.54,
          "navPerShare": 7.07,
          "priceToNav": 0.5,
          "discountToNavPct": 49.93,
          "dividendYieldPct": 31.64,
          "relativeStrategyDiscountPct": 21.21,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": "Mar 30, 2026, 4:00 PM EDT - Market closed"
        }
      }
    },
    {
      "bdcName": "BLUE OWL CAPITAL CORP",
      "ticker": "OBDC",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.74x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "26.47%",
          "note": "Gap vs same-strategy median: -2.2 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "11.47% share"
        },
        {
          "label": "Sector HHI",
          "value": "539.2",
          "note": "31 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "9.90%",
          "note": "of investment income"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.93x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$1.61",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 16.13,
      "topSectorName": "software",
      "topSectorSharePct": 11.47,
      "sectorHhi": 539.2,
      "sectorCount": 31,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 1.85,
          "sharePct": 11.47
        },
        {
          "industry": "healthcare",
          "fairValueBn": 1.49,
          "sharePct": 9.23
        },
        {
          "industry": "financials",
          "fairValueBn": 1.04,
          "sharePct": 6.42
        },
        {
          "industry": "technology",
          "fairValueBn": 1.03,
          "sharePct": 6.39
        },
        {
          "industry": "funds_jvs",
          "fairValueBn": 1.01,
          "sharePct": 6.29
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.87,
          "sharePct": 5.37
        },
        {
          "industry": "consumer_staples",
          "fairValueBn": 0.83,
          "sharePct": 5.12
        },
        {
          "industry": "real_estate",
          "fairValueBn": 0.75,
          "sharePct": 4.66
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 9.90% of investment income",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 9.90%",
          "PIK income: $177.7m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "9.90%",
            "note": "of investment income"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 9.9,
          "pikIncomeUsd": 177744000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.93x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.61",
          "Reported distribution / share: $1.56",
          "Reported cover: 1.03x",
          "Ex-PIK NII proxy / share: $1.45",
          "Ex-PIK cover proxy: 0.93x",
          "PIK share input: 9.90%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.93x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$1.61",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.03,
          "exPikCoverageRatio": 0.93,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 11.47% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 539.2",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 9.90% of investment income",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 9.90%",
            "PIK income: $177.7m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.93x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.61",
            "Reported distribution / share: $1.56",
            "Reported cover: 1.03x",
            "Ex-PIK NII proxy / share: $1.45",
            "Ex-PIK cover proxy: 0.93x",
            "PIK share input: 9.90%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.74x / 26.47% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $10.89",
            "NAV / share: $14.81",
            "Discount to NAV: 26.47%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: -2.2 pts",
            "Gap vs broad BDC median: -0.2 pts",
            "Indicative reported-distribution yield: 14.33%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 11.4,
          "top3SectorSharePct": 33.66,
          "sectorHhi": 898.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 13.29,
          "top3SectorSharePct": 37.66,
          "sectorHhi": 961.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Healthcare",
          "topSectorSharePct": 14.38,
          "top3SectorSharePct": 39.11,
          "sectorHhi": 972.1,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Healthcare",
          "topSectorSharePct": 14.64,
          "top3SectorSharePct": 38.81,
          "sectorHhi": 969.2,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 15.07,
          "top3SectorSharePct": 38.45,
          "sectorHhi": 956.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 26.47% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist."
        ],
        "bearPoints": [
          "Ex-PIK dividend coverage proxy is weak at 0.93x."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.",
          "Yield is elevated at 14.33%, so payout quality still needs dividend-coverage validation."
        ],
        "riskScore": 2,
        "qualityPoints": 2,
        "valuationPoints": 3,
        "shortlistScore": 7,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": -2.25,
        "relativeBroadDiscountPct": -0.24
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.74x / 26.47% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $10.89",
          "NAV / share: $14.81",
          "Discount to NAV: 26.47%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: -2.2 pts",
          "Gap vs broad BDC median: -0.2 pts",
          "Indicative reported-distribution yield: 14.33%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.74x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "26.47%",
            "note": "Gap vs same-strategy median: -2.2 pts"
          }
        ],
        "snapshot": {
          "price": 10.89,
          "navPerShare": 14.81,
          "priceToNav": 0.74,
          "discountToNavPct": 26.47,
          "dividendYieldPct": 14.33,
          "relativeStrategyDiscountPct": -2.25,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "BLUE OWL TECHNOLOGY FINANCE CORP.",
      "ticker": "OTF",
      "strategyTag": "technology_lending",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.72x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "27.64%",
          "note": "Gap vs same-strategy median: 0.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "17.93% share"
        },
        {
          "label": "Sector HHI",
          "value": "935.7",
          "note": "39 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "11.85%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.75x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$1.27",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 14.13,
      "topSectorName": "software",
      "topSectorSharePct": 17.93,
      "sectorHhi": 935.7,
      "sectorCount": 39,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 2.53,
          "sharePct": 17.93
        },
        {
          "industry": "healthcare",
          "fairValueBn": 1.98,
          "sharePct": 14.04
        },
        {
          "industry": "software",
          "fairValueBn": 1.94,
          "sharePct": 13.76
        },
        {
          "industry": "financials",
          "fairValueBn": 1.4,
          "sharePct": 9.93
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.87,
          "sharePct": 6.18
        },
        {
          "industry": "financials",
          "fairValueBn": 0.63,
          "sharePct": 4.48
        },
        {
          "industry": "technology",
          "fairValueBn": 0.6,
          "sharePct": 4.27
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.49,
          "sharePct": 3.45
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 11.85% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 11.85%",
          "PIK income: $135.7m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "11.85%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 11.85,
          "pikIncomeUsd": 135715000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.75x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.27",
          "Reported distribution / share: $1.49",
          "Reported cover: 0.85x",
          "Ex-PIK NII proxy / share: $1.12",
          "Ex-PIK cover proxy: 0.75x",
          "PIK share input: 11.85%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.75x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$1.27",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.85,
          "exPikCoverageRatio": 0.75,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 17.93% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 935.7",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "technology lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 11.85% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 11.85%",
            "PIK income: $135.7m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.75x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.27",
            "Reported distribution / share: $1.49",
            "Reported cover: 0.85x",
            "Ex-PIK NII proxy / share: $1.12",
            "Ex-PIK cover proxy: 0.75x",
            "PIK share input: 11.85%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.72x / 27.64% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $12.54",
            "NAV / share: $17.33",
            "Discount to NAV: 27.64%",
            "Same-strategy median P / NAV: 0.72x",
            "Gap vs same-strategy median: 0.0 pts",
            "Gap vs broad BDC median: 0.9 pts",
            "Indicative reported-distribution yield: 11.88%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Software",
          "topSectorSharePct": 37.55,
          "top3SectorSharePct": 66.56,
          "sectorHhi": 2039.9,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Software",
          "topSectorSharePct": 36.31,
          "top3SectorSharePct": 71.66,
          "sectorHhi": 2102.8,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Software",
          "topSectorSharePct": 34.1,
          "top3SectorSharePct": 71.24,
          "sectorHhi": 2010.8,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Software",
          "topSectorSharePct": 32.26,
          "top3SectorSharePct": 71.31,
          "sectorHhi": 1962.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Software",
          "topSectorSharePct": 31.69,
          "top3SectorSharePct": 70.28,
          "sectorHhi": 1910.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 27.64% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist."
        ],
        "bearPoints": [
          "Reported PIK share is elevated at 11.85%.",
          "Ex-PIK dividend coverage proxy is weak at 0.75x."
        ],
        "needProofPoints": [
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.",
          "Yield is elevated at 11.88%, so payout quality still needs dividend-coverage validation."
        ],
        "riskScore": 2,
        "qualityPoints": 2,
        "valuationPoints": 3,
        "shortlistScore": 7,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": 0.0,
        "relativeBroadDiscountPct": 0.92
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.72x / 27.64% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $12.54",
          "NAV / share: $17.33",
          "Discount to NAV: 27.64%",
          "Same-strategy median P / NAV: 0.72x",
          "Gap vs same-strategy median: 0.0 pts",
          "Gap vs broad BDC median: 0.9 pts",
          "Indicative reported-distribution yield: 11.88%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.72x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "27.64%",
            "note": "Gap vs same-strategy median: 0.0 pts"
          }
        ],
        "snapshot": {
          "price": 12.54,
          "navPerShare": 17.33,
          "priceToNav": 0.72,
          "discountToNavPct": 27.64,
          "dividendYieldPct": 11.88,
          "relativeStrategyDiscountPct": 0.0,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "CRESCENT CAPITAL BDC, INC.",
      "ticker": "CCAP",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.65x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "35.03%",
          "note": "Gap vs same-strategy median: 6.3 pts"
        },
        {
          "label": "Top Sector",
          "value": "healthcare",
          "note": "22.51% share"
        },
        {
          "label": "Sector HHI",
          "value": "1365.2",
          "note": "20 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "6.34%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.92x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$1.81",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "92.72%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "19.55%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "27.13%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "29.98%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 1.9,
      "topSectorName": "healthcare",
      "topSectorSharePct": 22.51,
      "sectorHhi": 1365.2,
      "sectorCount": 20,
      "sectorExposure": [
        {
          "industry": "healthcare",
          "fairValueBn": 0.43,
          "sharePct": 22.51
        },
        {
          "industry": "software",
          "fairValueBn": 0.32,
          "sharePct": 16.8
        },
        {
          "industry": "software",
          "fairValueBn": 0.32,
          "sharePct": 16.8
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.24,
          "sharePct": 12.7
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.14,
          "sharePct": 7.29
        },
        {
          "industry": "other",
          "fairValueBn": 0.09,
          "sharePct": 4.9
        },
        {
          "industry": "financials",
          "fairValueBn": 0.09,
          "sharePct": 4.72
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.07,
          "sharePct": 3.83
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 6.34% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 6.34%",
          "PIK income: $10.6m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "6.34%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 6.34,
          "pikIncomeUsd": 10609000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.92x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.81",
          "Reported distribution / share: $1.83",
          "Reported cover: 0.99x",
          "Ex-PIK NII proxy / share: $1.69",
          "Ex-PIK cover proxy: 0.92x",
          "PIK share input: 6.34%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.92x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$1.81",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.99,
          "exPikCoverageRatio": 0.92,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 4.68% / 24m wall 19.55% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 92.72% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 92.72%",
          "12m wall: 4.68%",
          "24m wall: 19.55%",
          "Weighted avg maturity: 3.37y",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "92.72%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "19.55%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Investments United States Debt Investments Retailing MeriCal, LLC Unitranche First Lien Term...",
            "fullLabel": "Investments United States Debt Investments Retailing MeriCal, LLC Unitranche First Lien Term Loan Maturity/Dissolution Date 01/2026",
            "maturityDate": "2026-01-31",
            "fairValueMm": 3.77,
            "bucket": "within_12m"
          },
          {
            "label": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic M...",
            "fullLabel": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic Management Consultants, LLC Investment Type Senior Secured First Lien Term Loan Maturity/ Dissolution Date 01/2026",
            "maturityDate": "2026-01-31",
            "fairValueMm": 2.54,
            "bucket": "within_12m"
          },
          {
            "label": "Investments United States Debt Investments Retailing MeriCal, LLC Investment Type Senior Secu...",
            "fullLabel": "Investments United States Debt Investments Retailing MeriCal, LLC Investment Type Senior Secured First Lien Revolver Maturity/Dissolution Date 01/2026",
            "maturityDate": "2026-01-31",
            "fairValueMm": 0.63,
            "bucket": "within_12m"
          },
          {
            "label": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic M...",
            "fullLabel": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic Management Consultants, LLC Investment Type Senior Secured First Lien Revolver Interest Term S + 225 (100 Floor) (plus 575 PIK) Interest Rate 11.82% Maturity/ Diss",
            "maturityDate": "2026-01-31",
            "fairValueMm": 0.57,
            "bucket": "within_12m"
          },
          {
            "label": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic M...",
            "fullLabel": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic Management Consultants, LLC Investment Type Senior Secured First Lien Revolver Maturity/ Dissolution Date 01/2026",
            "maturityDate": "2026-01-31",
            "fairValueMm": 0.37,
            "bucket": "within_12m"
          },
          {
            "label": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic M...",
            "fullLabel": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic Management Consultants, LLC Investment Type Senior Secured First Lien Term Loan Maturity/ Dissolution Date 01/2026 One",
            "maturityDate": "2026-01-31",
            "fairValueMm": 0.33,
            "bucket": "within_12m"
          },
          {
            "label": "Investments United States Debt Investments Health Care Equipment & Services Patriot Acquisiti...",
            "fullLabel": "Investments United States Debt Investments Health Care Equipment & Services Patriot Acquisition Topco S.A.R.L Investment Type Unitranche First Lien Term Loan Interest Term S + 475 (100 Floor) Interest Rate 8.59% Maturity/ Dissolution Date 01/2026",
            "maturityDate": "2026-01-31",
            "fairValueMm": 0.12,
            "bucket": "within_12m"
          },
          {
            "label": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic M...",
            "fullLabel": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic Management Consultants, LLC Investment Type Senior Secured First Lien Term Loan Maturity/ Dissolution Date 01/2026 Two",
            "maturityDate": "2026-01-31",
            "fairValueMm": 0.11,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 92.72,
          "wall12mPct": 4.68,
          "wall24mPct": 19.55,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "27.13% extension-like / 2.69% repaid-exited / 29.98% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 53",
          "Historically near-term fair value: $304.5m",
          "Extension-like share: 27.13%",
          "Any repricing share: 14.72%",
          "Repaid / exited share: 2.69%",
          "Still near-term share: 29.98%",
          "Avg extension delta: 1.92y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "27.13%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "29.98%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Investments United States Debt Investments Software & Services MRI Soft...",
            "fullLabel": "Investments United States Debt Investments Software & Services MRI Software LLC Investment Type Unitranche First Lien Delayed Draw Term Loan Interest Term S + 475, 75 Floor Interest Rate 8.75% Maturity/Dissolution Date 02/2027",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$20.9m",
            "deltaDisplay": "term 1.70y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "Investments United States Debt Investments Consumer Services Mario Purc...",
            "fullLabel": "Investments United States Debt Investments Consumer Services Mario Purchaser, LLC Investment Type Unitranche First Lien Delayed Draw Term Loan Interest Term S + 575, 100 Floor Interest Rate 10.01% Maturity/ Dissolution Date 04/2029",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$14.5m",
            "deltaDisplay": "term 2.19y / rate -18 bps",
            "confidence": "High"
          },
          {
            "label": "Investments United States Debt Investments Health Care Equipment & Serv...",
            "fullLabel": "Investments United States Debt Investments Health Care Equipment & Services GrapeTree Medical Staffing, LLC Investment Type Senior Secured First Lien Delayed Draw Term Loan Interest Term S + 550, 100 Floor Interest Rate 9.78% Maturity/ Dissolution Date 04",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Rolled to new instrument",
            "fairValueDisplay": "$8.5m",
            "deltaDisplay": "term 0.20y / rate 159 bps / spread -171 bps",
            "confidence": "Medium"
          },
          {
            "label": "Investments United States Debt Investments Health Care Equipment & Serv...",
            "fullLabel": "Investments United States Debt Investments Health Care Equipment & Services Omni Ophthalmic Management Consultants, LLC Investment Type Senior Secured First Lien Revolver Interest Term S + 800 (575 PIK), 100 Floor Interest Rate 12.40% Maturity/ Dissolutio",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repriced only",
            "fairValueDisplay": "$6.8m",
            "deltaDisplay": "term -0.25y / rate -58 bps / spread -575 bps",
            "confidence": "High"
          },
          {
            "label": "Investments United States Debt Investments Software & Services Winxnet...",
            "fullLabel": "Investments United States Debt Investments Software & Services Winxnet Holdings LLC Investment Type Unitranche First Lien Delayed Draw Term Loan Interest Term S + 550, 100 Floor Interest Rate 9.76% Maturity/Dissolution Date 06/2026 One",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$6.2m",
            "deltaDisplay": "term 0.25y / rate -38 bps / spread 7 bps",
            "confidence": "High"
          },
          {
            "label": "Investments United States Debt Investments Health Care Equipment & Serv...",
            "fullLabel": "Investments United States Debt Investments Health Care Equipment & Services Bayside Opco, LLC Investment Type Senior Secured First Lien Term Loan Interest Term S + 725 (100 Floor) Interest Rate 11.70% Maturity/ Dissolution Date 05/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$6.0m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "Investments United States Debt Investments Software & Services Belay In...",
            "fullLabel": "Investments United States Debt Investments Software & Services Belay Inc. Investment Type Senior Secured First Lien Term Loan Interest Term S + 500, 100 Floor Interest Rate 9.15% Maturity/ Dissolution Date 06/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$5.5m",
            "deltaDisplay": "term -0.25y / rate -43 bps",
            "confidence": "High"
          },
          {
            "label": "Investments United States Debt Investments Retailing Slickdeals Holding...",
            "fullLabel": "Investments United States Debt Investments Retailing Slickdeals Holdings, LLC Investment Type Unitranche First Lien Revolver Interest Term S + 625, 100 Floor Interest Rate 9.60% Maturity/Dissolution Date 06/2030",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended",
            "fairValueDisplay": "$5.1m",
            "deltaDisplay": "term 3.75y / rate -48 bps",
            "confidence": "High"
          }
        ],
        "snapshot": {
          "eventCount": 53,
          "extensionLikeSharePct": 27.13,
          "repricedAnySharePct": 14.72,
          "repaidSharePct": 2.69,
          "remainsSharePct": 29.98,
          "avgExtensionYears": 1.92
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "healthcare 22.51% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 1365.2",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 6.34% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 6.34%",
            "PIK income: $10.6m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.92x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.81",
            "Reported distribution / share: $1.83",
            "Reported cover: 0.99x",
            "Ex-PIK NII proxy / share: $1.69",
            "Ex-PIK cover proxy: 0.92x",
            "PIK share input: 6.34%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 4.68% / 24m wall 19.55% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 92.72% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 92.72%",
            "12m wall: 4.68%",
            "24m wall: 19.55%",
            "Weighted avg maturity: 3.37y",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "27.13% extension-like / 2.69% repaid-exited / 29.98% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 53",
            "Historically near-term fair value: $304.5m",
            "Extension-like share: 27.13%",
            "Any repricing share: 14.72%",
            "Repaid / exited share: 2.69%",
            "Still near-term share: 29.98%",
            "Avg extension delta: 1.92y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.65x / 35.03% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $12.41",
            "NAV / share: $19.10",
            "Discount to NAV: 35.03%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: 6.3 pts",
            "Gap vs broad BDC median: 8.3 pts",
            "Indicative reported-distribution yield: 14.75%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 30.61,
          "top3SectorSharePct": 66.92,
          "sectorHhi": 1885.5,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Healthcare",
          "topSectorSharePct": 32.05,
          "top3SectorSharePct": 67.43,
          "sectorHhi": 1924.1,
          "wall12mSharePct": 6.67,
          "wall24mSharePct": 17.39
        },
        {
          "period": "2025-06-30",
          "topSector": "Software",
          "topSectorSharePct": 32.51,
          "top3SectorSharePct": 74.72,
          "sectorHhi": 2226.9,
          "wall12mSharePct": 6.44,
          "wall24mSharePct": 19.09
        },
        {
          "period": "2025-09-30",
          "topSector": "Software",
          "topSectorSharePct": 32.66,
          "top3SectorSharePct": 74.67,
          "sectorHhi": 2227.2,
          "wall12mSharePct": 7.57,
          "wall24mSharePct": 21.82
        },
        {
          "period": "2025-12-31",
          "topSector": "Software",
          "topSectorSharePct": 33.59,
          "top3SectorSharePct": 72.63,
          "sectorHhi": 2170.6,
          "wall12mSharePct": 4.68,
          "wall24mSharePct": 19.55
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 35.03% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 6.3 pts on P/NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "The 12m maturity wall looks manageable at 4.68%."
        ],
        "bearPoints": [
          "Ex-PIK dividend coverage proxy is weak at 0.92x."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Yield is elevated at 14.75%, so payout quality still needs dividend-coverage validation.",
          "Versus the broad public BDC median, the P/NAV gap is 8.3 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 2,
        "qualityPoints": 3,
        "valuationPoints": 3,
        "shortlistScore": 9,
        "dataCoverageCount": 6,
        "dataConfidence": "High",
        "relativeStrategyDiscountPct": 6.31,
        "relativeBroadDiscountPct": 8.31
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.65x / 35.03% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $12.41",
          "NAV / share: $19.10",
          "Discount to NAV: 35.03%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: 6.3 pts",
          "Gap vs broad BDC median: 8.3 pts",
          "Indicative reported-distribution yield: 14.75%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.65x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "35.03%",
            "note": "Gap vs same-strategy median: 6.3 pts"
          }
        ],
        "snapshot": {
          "price": 12.41,
          "navPerShare": 19.1,
          "priceToNav": 0.65,
          "discountToNavPct": 35.03,
          "dividendYieldPct": 14.75,
          "relativeStrategyDiscountPct": 6.31,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": "Mar 30, 2026, 4:00 PM EDT - Market closed"
        }
      }
    },
    {
      "bdcName": "FS KKR CAPITAL CORP",
      "ticker": "FSK",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.48x",
          "note": "Cheapness Trap Risk"
        },
        {
          "label": "Discount To NAV",
          "value": "52.37%",
          "note": "Gap vs same-strategy median: 23.6 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "19.33% share"
        },
        {
          "label": "Sector HHI",
          "value": "1183.8",
          "note": "21 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "14.80%",
          "note": "of gross investment income"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.73x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$2.41",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 11.04,
      "topSectorName": "software",
      "topSectorSharePct": 19.33,
      "sectorHhi": 1183.8,
      "sectorCount": 21,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 2.13,
          "sharePct": 19.33
        },
        {
          "industry": "business_services",
          "fairValueBn": 1.73,
          "sharePct": 15.63
        },
        {
          "industry": "healthcare",
          "fairValueBn": 1.67,
          "sharePct": 15.11
        },
        {
          "industry": "industrials",
          "fairValueBn": 1.54,
          "sharePct": 13.97
        },
        {
          "industry": "financials",
          "fairValueBn": 0.84,
          "sharePct": 7.57
        },
        {
          "industry": "financials",
          "fairValueBn": 0.55,
          "sharePct": 4.95
        },
        {
          "industry": "media_telecom",
          "fairValueBn": 0.51,
          "sharePct": 4.6
        },
        {
          "industry": "other",
          "fairValueBn": 0.31,
          "sharePct": 2.77
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 14.80% of gross investment income",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 14.80%",
          "PIK income: $224.0m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "14.80%",
            "note": "of gross investment income"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 14.8,
          "pikIncomeUsd": 224000000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.73x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $2.41",
          "Reported distribution / share: $2.80",
          "Reported cover: 0.86x",
          "Ex-PIK NII proxy / share: $2.06",
          "Ex-PIK cover proxy: 0.73x",
          "PIK share input: 14.80%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.73x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$2.41",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.86,
          "exPikCoverageRatio": 0.73,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 19.33% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 1183.8",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 14.80% of gross investment income",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 14.80%",
            "PIK income: $224.0m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.73x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $2.41",
            "Reported distribution / share: $2.80",
            "Reported cover: 0.86x",
            "Ex-PIK NII proxy / share: $2.06",
            "Ex-PIK cover proxy: 0.73x",
            "PIK share input: 14.80%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.48x / 52.37% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $9.95",
            "NAV / share: $20.89",
            "Discount to NAV: 52.37%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: 23.6 pts",
            "Gap vs broad BDC median: 25.7 pts",
            "Indicative reported-distribution yield: 28.14%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Software",
          "topSectorSharePct": 18.03,
          "top3SectorSharePct": 50.81,
          "sectorHhi": 1350.7,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Software",
          "topSectorSharePct": 18.43,
          "top3SectorSharePct": 51.73,
          "sectorHhi": 1377.9,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Software",
          "topSectorSharePct": 19.4,
          "top3SectorSharePct": 52.73,
          "sectorHhi": 1392.2,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Software",
          "topSectorSharePct": 20.1,
          "top3SectorSharePct": 53.1,
          "sectorHhi": 1388.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Software",
          "topSectorSharePct": 19.33,
          "top3SectorSharePct": 53.0,
          "sectorHhi": 1410.1,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "bullPoints": [
          "The stock trades at a 52.37% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 23.6 pts on P/NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value."
        ],
        "bearPoints": [
          "The discount is extreme enough that the market is likely pricing more than a simple sentiment gap.",
          "Reported PIK share is elevated at 14.80%.",
          "Ex-PIK dividend coverage proxy is weak at 0.73x."
        ],
        "needProofPoints": [
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.",
          "Yield is elevated at 28.14%, so payout quality still needs dividend-coverage validation.",
          "Versus the broad public BDC median, the P/NAV gap is 25.7 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 5,
        "qualityPoints": 2,
        "valuationPoints": 4,
        "shortlistScore": 5,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": 23.65,
        "relativeBroadDiscountPct": 25.66
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.48x / 52.37% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $9.95",
          "NAV / share: $20.89",
          "Discount to NAV: 52.37%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: 23.6 pts",
          "Gap vs broad BDC median: 25.7 pts",
          "Indicative reported-distribution yield: 28.14%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.48x",
            "note": "Cheapness Trap Risk"
          },
          {
            "label": "Discount To NAV",
            "value": "52.37%",
            "note": "Gap vs same-strategy median: 23.6 pts"
          }
        ],
        "snapshot": {
          "price": 9.95,
          "navPerShare": 20.89,
          "priceToNav": 0.48,
          "discountToNavPct": 52.37,
          "dividendYieldPct": 28.14,
          "relativeStrategyDiscountPct": 23.65,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "GOLDMAN SACHS BDC, INC.",
      "ticker": "GSBD",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.72x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "28.48%",
          "note": "Gap vs same-strategy median: -0.2 pts"
        },
        {
          "label": "Top Sector",
          "value": "Pending fuller sector map",
          "note": "Pending fuller sector map"
        },
        {
          "label": "Sector HHI",
          "value": "0.0",
          "note": "0 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$1.61",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "98.58%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "34.67%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "12.40%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "49.62%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 0.0,
      "topSectorName": "Pending fuller sector map",
      "topSectorSharePct": 0.0,
      "sectorHhi": 0.0,
      "sectorCount": 0,
      "sectorExposure": [],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No latest-batch PIK share extracted yet",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: Pending",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": null,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "Dividend coverage proxy is still pending",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.61",
          "Reported distribution / share: Pending",
          "Reported cover: Pending",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$1.61",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": null,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 12.23% / 24m wall 34.67% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 98.58% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 98.58%",
          "12m wall: 12.23%",
          "24m wall: 34.67%",
          "Weighted avg maturity: 3.42y",
          "Matured / past due: 1.99%",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "98.58%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "34.67%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Investment Debt Investments 226.3% United States 214.3% 2nd Lien/Senior Secured Debt - 3.4% M...",
            "fullLabel": "Investment Debt Investments 226.3% United States 214.3% 2nd Lien/Senior Secured Debt - 3.4% MPI Engineered Technologies, LLC Industry Automobile Components Reference Rate and Spread S + 12.00% (Incl. 6.00% PIK) Initial Acquisition Date 01/15/20 Maturi",
            "maturityDate": "2025-11-17",
            "fairValueMm": 9.22,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% O...",
            "fullLabel": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% One GI LLC Industry Health Care Providers & Services Interest Rate 10.57% Reference Rate and Spread S + 6.75% Maturity 12/22/25",
            "maturityDate": "2025-12-22",
            "fairValueMm": 19.98,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% O...",
            "fullLabel": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% One GI LLC Industry Health Care Providers & Services Interest Rate 10.57% Reference Rate and Spread S + 6.75% Maturity 12/22/25 One",
            "maturityDate": "2025-12-22",
            "fairValueMm": 10.66,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% O...",
            "fullLabel": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% One GI LLC Industry Health Care Providers & Services Interest Rate 10.57% Reference Rate and Spread S + 6.75% Maturity 12/22/25 Two",
            "maturityDate": "2025-12-22",
            "fairValueMm": 8.21,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% O...",
            "fullLabel": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% One GI LLC Industry Health Care Providers & Services Interest Rate 10.57% Reference Rate and Spread S + 6.75% Maturity 12/22/25 Three",
            "maturityDate": "2025-12-22",
            "fairValueMm": 5.85,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% O...",
            "fullLabel": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% One GI LLC Industry Health Care Providers & Services Interest Rate 10.57% Reference Rate and Spread S + 6.75% Maturity 12/22/25 Four",
            "maturityDate": "2025-12-22",
            "fairValueMm": 3.29,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% P...",
            "fullLabel": "Investment Debt Investments 226.3% United States 214.3% 1st Lien/Senior Secured Debt 200.8% Premier Imaging, LLC (dba Lucid Health) Industry Health Care Providers & Services Interest Rate 9.93% Reference Rate and Spread S + 6.00% (Incl. 3.27% PIK) M",
            "maturityDate": "2026-03-31",
            "fairValueMm": 1.41,
            "bucket": "within_12m"
          },
          {
            "label": "Investment Debt Investments - 226.3% United States - 214.3% 1st Lien/Senior Secured Debt - 20...",
            "fullLabel": "Investment Debt Investments - 226.3% United States - 214.3% 1st Lien/Senior Secured Debt - 200.8% Bayside Opco, LLC (dba Pro-PT) Industry Health Care Equipment & Supplies Interest Rate 11.07% Reference Rate and Spread S + 7.25% Maturity 05/31/26",
            "maturityDate": "2026-05-31",
            "fairValueMm": 2.88,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 98.58,
          "wall12mPct": 12.23,
          "wall24mPct": 34.67,
          "maturedPct": 1.99
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "12.40% extension-like / 21.99% repaid-exited / 49.62% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 43",
          "Historically near-term fair value: $775.0m",
          "Extension-like share: 12.40%",
          "Any repricing share: 1.75%",
          "Repaid / exited share: 21.99%",
          "Still near-term share: 49.62%",
          "Avg extension delta: 1.86y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "12.40%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "49.62%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Investment Debt Investments 216.4% United States 205.6% 1st Lien/Senior...",
            "fullLabel": "Investment Debt Investments 216.4% United States 205.6% 1st Lien/Senior Secured Debt 195.3% One GI LLC Industry Health Care Providers & Services Interest Rate 11.01% Reference Rate and Spread S + 6.75% Maturity 12/22/25 Four",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$48.1m",
            "deltaDisplay": "term -0.25y / rate -44 bps",
            "confidence": "High"
          },
          {
            "label": "Investment Debt Investments - 216.4% United States - 205.6% 1st Lien/Se...",
            "fullLabel": "Investment Debt Investments - 216.4% United States - 205.6% 1st Lien/Senior Secured Debt - 195.3% Aria Systems, LLC Industry Financial Services Interest Rate 12.28% Reference Rate and Spread S + 8.00% Maturity 06/30/26",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$26.4m",
            "deltaDisplay": "term -0.25y / rate -45 bps",
            "confidence": "High"
          },
          {
            "label": "Investment Debt Investments 216.4% United States 205.6% 1st Lien/Senior...",
            "fullLabel": "Investment Debt Investments 216.4% United States 205.6% 1st Lien/Senior Secured Debt 195.3% Premier Imaging, LLC (dba Lucid Health) Industry Health Care Providers & Services Interest Rate 10.26% Reference Rate and Spread S + 6.00% Maturity 03/31/26",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$23.7m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "Investment Debt Investments - 216.4% United States 205.6% 1st Lien/Seni...",
            "fullLabel": "Investment Debt Investments - 216.4% United States 205.6% 1st Lien/Senior Secured Debt 195.3% GHA Buyer Inc. (dba Cedar Gate) Industry Health Care Technology Interest Rate 9.50% Reference Rate and Spread S + 5.50% Maturity 06/24/26 One",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repaid or exited",
            "fairValueDisplay": "$18.9m",
            "deltaDisplay": "No material delta extracted",
            "confidence": "Low"
          },
          {
            "label": "Investment Debt Investments 216.4% United States 205.6% 2nd Lien/Senior...",
            "fullLabel": "Investment Debt Investments 216.4% United States 205.6% 2nd Lien/Senior Secured Debt - 3.3% MPI Products LLC Industry Automobile Components Reference Rate and Spread 12.00% PIK Maturity 10/15/25",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Rolled to new instrument",
            "fairValueDisplay": "$13.5m",
            "deltaDisplay": "term -0.16y",
            "confidence": "Medium"
          },
          {
            "label": "Investment Debt Investments - 216.4% United States - 205.6% 1st Lien/Se...",
            "fullLabel": "Investment Debt Investments - 216.4% United States - 205.6% 1st Lien/Senior Secured Debt - 195.3% Elemica Parent, Inc. Industry Chemicals Interest Rate 9.83% Reference Rate and Spread S + 5.50% Maturity 09/18/26",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$10.8m",
            "deltaDisplay": "term -0.25y / rate -43 bps",
            "confidence": "High"
          },
          {
            "label": "Investment Debt Investments 216.4% United States 205.6% 1st Lien/Senior...",
            "fullLabel": "Investment Debt Investments 216.4% United States 205.6% 1st Lien/Senior Secured Debt 195.3% Bayside Opco, LLC (dba Pro-PT) Industry Health Care Providers & Services Interest Rate 0.00% Reference Rate and Spread S + 7.25% Maturity 05/31/26",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$3.8m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "Investment Debt Investments 216.4% United States 205.6% 1st Lien/Senior...",
            "fullLabel": "Investment Debt Investments 216.4% United States 205.6% 1st Lien/Senior Secured Debt 195.3% CFS Management, LLC (dba Center for Sight Management) Industry Health Care Providers & Services Interest Rate 12.76% Reference Rate and Spread S + 8.50% (Inc",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$1.9m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          }
        ],
        "snapshot": {
          "eventCount": 43,
          "extensionLikeSharePct": 12.4,
          "repricedAnySharePct": 1.75,
          "repaidSharePct": 21.99,
          "remainsSharePct": 49.62,
          "avgExtensionYears": 1.86
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "Current sector concentration pending fuller extraction",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 0.0",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No latest-batch PIK share extracted yet",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: Pending",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Dividend coverage proxy is still pending",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.61",
            "Reported distribution / share: Pending",
            "Reported cover: Pending",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 12.23% / 24m wall 34.67% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 98.58% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 98.58%",
            "12m wall: 12.23%",
            "24m wall: 34.67%",
            "Weighted avg maturity: 3.42y",
            "Matured / past due: 1.99%",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "12.40% extension-like / 21.99% repaid-exited / 49.62% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 43",
            "Historically near-term fair value: $775.0m",
            "Extension-like share: 12.40%",
            "Any repricing share: 1.75%",
            "Repaid / exited share: 21.99%",
            "Still near-term share: 49.62%",
            "Avg extension delta: 1.86y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.72x / 28.48% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $9.04",
            "NAV / share: $12.64",
            "Discount to NAV: 28.48%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: -0.2 pts",
            "Gap vs broad BDC median: 1.8 pts"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [],
      "positions": [],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 28.48% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "A real share of prior pressure was cleared, with 21.99% repaid / exited.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value."
        ],
        "bearPoints": [
          "The 12m maturity wall is meaningful at 12.23% of covered fair value.",
          "The 24m wall reaches 34.67%, so refinancing still matters soon."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review."
        ],
        "riskScore": 2,
        "qualityPoints": 3,
        "valuationPoints": 3,
        "shortlistScore": 8,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": -0.24,
        "relativeBroadDiscountPct": 1.77
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.72x / 28.48% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $9.04",
          "NAV / share: $12.64",
          "Discount to NAV: 28.48%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: -0.2 pts",
          "Gap vs broad BDC median: 1.8 pts"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.72x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "28.48%",
            "note": "Gap vs same-strategy median: -0.2 pts"
          }
        ],
        "snapshot": {
          "price": 9.04,
          "navPerShare": 12.64,
          "priceToNav": 0.72,
          "discountToNavPct": 28.48,
          "dividendYieldPct": null,
          "relativeStrategyDiscountPct": -0.24,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "GOLUB CAPITAL BDC, INC.",
      "ticker": "GBDC",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.85x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "14.76%",
          "note": "Gap vs same-strategy median: -14.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "23.05% share"
        },
        {
          "label": "Sector HHI",
          "value": "763.9",
          "note": "64 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "7.01%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.87x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$0.36",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 9.99,
      "topSectorName": "software",
      "topSectorSharePct": 23.05,
      "sectorHhi": 763.9,
      "sectorCount": 64,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 2.3,
          "sharePct": 23.05
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.64,
          "sharePct": 6.36
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.46,
          "sharePct": 4.63
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.44,
          "sharePct": 4.44
        },
        {
          "industry": "financials",
          "fairValueBn": 0.44,
          "sharePct": 4.38
        },
        {
          "industry": "financials",
          "fairValueBn": 0.44,
          "sharePct": 4.38
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.42,
          "sharePct": 4.18
        },
        {
          "industry": "technology",
          "fairValueBn": 0.36,
          "sharePct": 3.65
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 7.01% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 7.01%",
          "PIK income: $14.5m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "7.01%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 7.01,
          "pikIncomeUsd": 14519000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.87x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $0.36",
          "Reported distribution / share: $0.39",
          "Reported cover: 0.93x",
          "Ex-PIK NII proxy / share: $0.34",
          "Ex-PIK cover proxy: 0.87x",
          "PIK share input: 7.01%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.87x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$0.36",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.93,
          "exPikCoverageRatio": 0.87,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 23.05% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 763.9",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 7.01% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 7.01%",
            "PIK income: $14.5m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.87x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $0.36",
            "Reported distribution / share: $0.39",
            "Reported cover: 0.93x",
            "Ex-PIK NII proxy / share: $0.34",
            "Ex-PIK cover proxy: 0.87x",
            "PIK share input: 7.01%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.85x / 14.76% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $12.65",
            "NAV / share: $14.84",
            "Discount to NAV: 14.76%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: -14.0 pts",
            "Gap vs broad BDC median: -12.0 pts",
            "Indicative reported-distribution yield: 3.08%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Software",
          "topSectorSharePct": 23.06,
          "top3SectorSharePct": 52.54,
          "sectorHhi": 1300.8,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Software",
          "topSectorSharePct": 22.66,
          "top3SectorSharePct": 53.56,
          "sectorHhi": 1326.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Software",
          "topSectorSharePct": 22.63,
          "top3SectorSharePct": 52.7,
          "sectorHhi": 1323.0,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Software",
          "topSectorSharePct": 23.53,
          "top3SectorSharePct": 53.23,
          "sectorHhi": 1328.6,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Software",
          "topSectorSharePct": 23.05,
          "top3SectorSharePct": 53.37,
          "sectorHhi": 1325.2,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 14.76% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist."
        ],
        "bearPoints": [
          "It already trades richer than the same-strategy median by 14.0 pts.",
          "Ex-PIK dividend coverage proxy is weak at 0.87x."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.",
          "Versus the broad public BDC median, the P/NAV gap is 12.0 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 1,
        "qualityPoints": 2,
        "valuationPoints": 0,
        "shortlistScore": 5,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": -13.96,
        "relativeBroadDiscountPct": -11.96
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.85x / 14.76% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $12.65",
          "NAV / share: $14.84",
          "Discount to NAV: 14.76%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: -14.0 pts",
          "Gap vs broad BDC median: -12.0 pts",
          "Indicative reported-distribution yield: 3.08%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.85x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "14.76%",
            "note": "Gap vs same-strategy median: -14.0 pts"
          }
        ],
        "snapshot": {
          "price": 12.65,
          "navPerShare": 14.84,
          "priceToNav": 0.85,
          "discountToNavPct": 14.76,
          "dividendYieldPct": 3.08,
          "relativeStrategyDiscountPct": -13.96,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "MORGAN STANLEY DIRECT LENDING FUND",
      "ticker": "MSDL",
      "strategyTag": "upper_middle_market",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.70x",
          "note": "Cheapness Trap Risk"
        },
        {
          "label": "Discount To NAV",
          "value": "30.36%",
          "note": "Gap vs same-strategy median: 3.2 pts"
        },
        {
          "label": "Top Sector",
          "value": "software",
          "note": "20.21% share"
        },
        {
          "label": "Sector HHI",
          "value": "826.4",
          "note": "35 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "4.58%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "$60.4m",
          "note": "reported non-accrual cost"
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.98x",
          "note": "tight"
        },
        {
          "label": "NII / Share",
          "value": "$2.05",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "97.65%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "17.12%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "0.00%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "100.00%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 3.76,
      "topSectorName": "software",
      "topSectorSharePct": 20.21,
      "sectorHhi": 826.4,
      "sectorCount": 35,
      "sectorExposure": [
        {
          "industry": "software",
          "fairValueBn": 0.76,
          "sharePct": 20.21
        },
        {
          "industry": "financials",
          "fairValueBn": 0.4,
          "sharePct": 10.71
        },
        {
          "industry": "technology",
          "fairValueBn": 0.34,
          "sharePct": 8.96
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.29,
          "sharePct": 7.75
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.21,
          "sharePct": 5.51
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.2,
          "sharePct": 5.2
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.18,
          "sharePct": 4.92
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.14,
          "sharePct": 3.85
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 4.58% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 4.58%",
          "PIK income: $18.2m",
          "Non-accrual: $60.4m",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "4.58%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "$60.4m",
            "note": "reported non-accrual cost"
          }
        ],
        "nonAccrualHeadline": "Reported non-accrual cost $60.4m",
        "snapshot": {
          "pikSharePct": 4.58,
          "pikIncomeUsd": 18178000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": true
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.98x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $2.05",
          "Reported distribution / share: $2.00",
          "Reported cover: 1.02x",
          "Ex-PIK NII proxy / share: $1.96",
          "Ex-PIK cover proxy: 0.98x",
          "PIK share input: 4.58%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.98x",
            "note": "tight"
          },
          {
            "label": "NII / Share",
            "value": "$2.05",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.02,
          "exPikCoverageRatio": 0.98,
          "status": "tight"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 3.18% / 24m wall 17.12% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 97.65% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 97.65%",
          "12m wall: 3.18%",
          "24m wall: 17.12%",
          "Weighted avg maturity: 3.70y",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "97.65%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "17.12%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Investments-non-controlled/non-affiliated Debt Investments Automobiles Turbo Buyer, Inc. Inve...",
            "fullLabel": "Investments-non-controlled/non-affiliated Debt Investments Automobiles Turbo Buyer, Inc. Investment First Lien Debt Reference Rate and Spread S + 6.00% Interest Rate 9.82% Maturity Date 06/02/2026 One",
            "maturityDate": "2026-06-02",
            "fairValueMm": 37.08,
            "bucket": "within_12m"
          },
          {
            "label": "Investments-non-controlled/non-affiliated Debt Investments Automobiles Turbo Buyer, Inc. Inve...",
            "fullLabel": "Investments-non-controlled/non-affiliated Debt Investments Automobiles Turbo Buyer, Inc. Investment First Lien Debt Reference Rate and Spread S + 6.00% Interest Rate 9.82% Maturity Date 06/02/2026",
            "maturityDate": "2026-06-02",
            "fairValueMm": 36.9,
            "bucket": "within_12m"
          },
          {
            "label": "Investments-non-controlled/non-affiliated Debt Investments Health Care Providers & Services I...",
            "fullLabel": "Investments-non-controlled/non-affiliated Debt Investments Health Care Providers & Services Intelerad Medical Systems Incorporated Investment First Lien Debt Reference Rate and Spread S + 6.50% Interest Rate 10.49% Maturity Date 08/21/2026",
            "maturityDate": "2026-08-21",
            "fairValueMm": 0.48,
            "bucket": "within_12m"
          },
          {
            "label": "Investments-non-controlled/non-affiliated Debt Investments Health Care Providers & Services I...",
            "fullLabel": "Investments-non-controlled/non-affiliated Debt Investments Health Care Providers & Services Intelerad Medical Systems Incorporated Investment First Lien Debt Reference Rate and Spread S + 6.50% Interest Rate 10.49% Maturity Date 08/21/2026 One",
            "maturityDate": "2026-08-21",
            "fairValueMm": 0.03,
            "bucket": "within_12m"
          },
          {
            "label": "Investments-non-controlled/non-affiliated Debt Investments Interactive Media & Services Spect...",
            "fullLabel": "Investments-non-controlled/non-affiliated Debt Investments Interactive Media & Services Spectrio, LLC Investment First Lien Debt Reference Rate and Spread S + 6.00% Interest Rate 9.82% Maturity Date 12/09/2026",
            "maturityDate": "2026-12-09",
            "fairValueMm": 26.26,
            "bucket": "within_12m"
          },
          {
            "label": "Investments-non-controlled/non-affiliated Debt Investments Interactive Media & Services Spect...",
            "fullLabel": "Investments-non-controlled/non-affiliated Debt Investments Interactive Media & Services Spectrio, LLC Investment First Lien Debt Reference Rate and Spread S + 6.00% Interest Rate 9.82% Maturity Date 12/09/2026 One",
            "maturityDate": "2026-12-09",
            "fairValueMm": 10.59,
            "bucket": "within_12m"
          },
          {
            "label": "Investments-non-controlled/non-affiliated Debt Investments Interactive Media & Services Spect...",
            "fullLabel": "Investments-non-controlled/non-affiliated Debt Investments Interactive Media & Services Spectrio, LLC Investment First Lien Debt Reference Rate and Spread S + 6.00% Interest Rate 9.82% Maturity Date 12/09/2026 Two",
            "maturityDate": "2026-12-09",
            "fairValueMm": 3.37,
            "bucket": "within_12m"
          },
          {
            "label": "Investments-non-controlled/non-affiliated Debt Investments Diversified Consumer Services Hear...",
            "fullLabel": "Investments-non-controlled/non-affiliated Debt Investments Diversified Consumer Services Heartland Home Services Investment First Lien Debt Reference Rate and Spread S + 5.75% Interest Rate 9.52% Maturity Date 12/15/2026",
            "maturityDate": "2026-12-15",
            "fairValueMm": 1.86,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 97.65,
          "wall12mPct": 3.18,
          "wall24mPct": 17.12,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "0.00% extension-like / 0.00% repaid-exited / 100.00% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 2",
          "Historically near-term fair value: $74.3m",
          "Extension-like share: 0.00%",
          "Any repricing share: 0.00%",
          "Repaid / exited share: 0.00%",
          "Still near-term share: 100.00%",
          "Avg extension delta: Pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "0.00%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "100.00%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Investments-non-controlled/non-affiliated Debt Investments Automobiles...",
            "fullLabel": "Investments-non-controlled/non-affiliated Debt Investments Automobiles Turbo Buyer, Inc. Investment First Lien Debt Reference Rate and Spread S + 6.00% Interest Rate 10.15% Maturity Date 06/02/2026 One",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$73.8m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "Investments-non-controlled/non-affiliated Debt Investments Health Care...",
            "fullLabel": "Investments-non-controlled/non-affiliated Debt Investments Health Care Providers & Services Intelerad Medical Systems Incorporated Investment First Lien Debt Reference Rate and Spread S + 6.50% Interest Rate 10.96% Maturity Date 08/21/2026 One",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$0.5m",
            "deltaDisplay": "term -0.25y / rate -47 bps",
            "confidence": "High"
          }
        ],
        "snapshot": {
          "eventCount": 2,
          "extensionLikeSharePct": 0.0,
          "repricedAnySharePct": 0.0,
          "repaidSharePct": 0.0,
          "remainsSharePct": 100.0,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "software 20.21% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 826.4",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "upper middle market",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 4.58% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 4.58%",
            "PIK income: $18.2m",
            "Non-accrual: $60.4m",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.98x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $2.05",
            "Reported distribution / share: $2.00",
            "Reported cover: 1.02x",
            "Ex-PIK NII proxy / share: $1.96",
            "Ex-PIK cover proxy: 0.98x",
            "PIK share input: 4.58%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 3.18% / 24m wall 17.12% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 97.65% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 97.65%",
            "12m wall: 3.18%",
            "24m wall: 17.12%",
            "Weighted avg maturity: 3.70y",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "0.00% extension-like / 0.00% repaid-exited / 100.00% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 2",
            "Historically near-term fair value: $74.3m",
            "Extension-like share: 0.00%",
            "Any repricing share: 0.00%",
            "Repaid / exited share: 0.00%",
            "Still near-term share: 100.00%",
            "Avg extension delta: Pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.70x / 30.36% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $14.11",
            "NAV / share: $20.26",
            "Discount to NAV: 30.36%",
            "Same-strategy median P / NAV: 0.73x",
            "Gap vs same-strategy median: 3.2 pts",
            "Gap vs broad BDC median: 3.6 pts",
            "Indicative reported-distribution yield: 14.17%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Software",
          "topSectorSharePct": 18.87,
          "top3SectorSharePct": 49.93,
          "sectorHhi": 1307.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Industrials",
          "topSectorSharePct": 20.78,
          "top3SectorSharePct": 56.06,
          "sectorHhi": 1425.0,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Software",
          "topSectorSharePct": 18.97,
          "top3SectorSharePct": 50.85,
          "sectorHhi": 1307.9,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Software",
          "topSectorSharePct": 19.57,
          "top3SectorSharePct": 52.26,
          "sectorHhi": 1345.0,
          "wall12mSharePct": 2.0,
          "wall24mSharePct": 16.14
        },
        {
          "period": "2025-12-31",
          "topSector": "Software",
          "topSectorSharePct": 20.21,
          "top3SectorSharePct": 51.8,
          "sectorHhi": 1340.8,
          "wall12mSharePct": 3.18,
          "wall24mSharePct": 17.12
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "bullPoints": [
          "The stock trades at a 30.36% discount to the latest reported NAV.",
          "Reported PIK share is contained at 4.58%.",
          "The 12m maturity wall looks manageable at 3.18%.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value."
        ],
        "bearPoints": [
          "The latest extract includes a positive non-accrual flag.",
          "100.00% of observed near-term positions stayed near-term one quarter later."
        ],
        "needProofPoints": [
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Yield is elevated at 14.17%, so payout quality still needs dividend-coverage validation."
        ],
        "riskScore": 4,
        "qualityPoints": 3,
        "valuationPoints": 3,
        "shortlistScore": 7,
        "dataCoverageCount": 6,
        "dataConfidence": "High",
        "relativeStrategyDiscountPct": 3.16,
        "relativeBroadDiscountPct": 3.64
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.70x / 30.36% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $14.11",
          "NAV / share: $20.26",
          "Discount to NAV: 30.36%",
          "Same-strategy median P / NAV: 0.73x",
          "Gap vs same-strategy median: 3.2 pts",
          "Gap vs broad BDC median: 3.6 pts",
          "Indicative reported-distribution yield: 14.17%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.70x",
            "note": "Cheapness Trap Risk"
          },
          {
            "label": "Discount To NAV",
            "value": "30.36%",
            "note": "Gap vs same-strategy median: 3.2 pts"
          }
        ],
        "snapshot": {
          "price": 14.11,
          "navPerShare": 20.26,
          "priceToNav": 0.7,
          "discountToNavPct": 30.36,
          "dividendYieldPct": 14.17,
          "relativeStrategyDiscountPct": 3.16,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "NUVEEN CHURCHILL DIRECT LENDING CORP.",
      "ticker": "NCDL",
      "strategyTag": "upper_middle_market",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.73x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "27.20%",
          "note": "Gap vs same-strategy median: 0.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "healthcare",
          "note": "18.2% share"
        },
        {
          "label": "Sector HHI",
          "value": "904.4",
          "note": "26 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "4.75%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.93x",
          "note": "under covered"
        },
        {
          "label": "NII / Share",
          "value": "$1.86",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 1.96,
      "topSectorName": "healthcare",
      "topSectorSharePct": 18.2,
      "sectorHhi": 904.4,
      "sectorCount": 26,
      "sectorExposure": [
        {
          "industry": "healthcare",
          "fairValueBn": 0.36,
          "sharePct": 18.2
        },
        {
          "industry": "other",
          "fairValueBn": 0.34,
          "sharePct": 17.24
        },
        {
          "industry": "consumer_staples",
          "fairValueBn": 0.15,
          "sharePct": 7.62
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.14,
          "sharePct": 6.9
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.11,
          "sharePct": 5.75
        },
        {
          "industry": "other",
          "fairValueBn": 0.09,
          "sharePct": 4.52
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.09,
          "sharePct": 4.33
        },
        {
          "industry": "technology",
          "fairValueBn": 0.08,
          "sharePct": 4.03
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 4.75% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 4.75%",
          "PIK income: $9.9m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "4.75%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 4.75,
          "pikIncomeUsd": 9868000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.93x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.86",
          "Reported distribution / share: $1.90",
          "Reported cover: 0.98x",
          "Ex-PIK NII proxy / share: $1.77",
          "Ex-PIK cover proxy: 0.93x",
          "PIK share input: 4.75%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.93x",
            "note": "under covered"
          },
          {
            "label": "NII / Share",
            "value": "$1.86",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.98,
          "exPikCoverageRatio": 0.93,
          "status": "under_covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "healthcare 18.2% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 904.4",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "upper middle market",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 4.75% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 4.75%",
            "PIK income: $9.9m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.93x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.86",
            "Reported distribution / share: $1.90",
            "Reported cover: 0.98x",
            "Ex-PIK NII proxy / share: $1.77",
            "Ex-PIK cover proxy: 0.93x",
            "PIK share input: 4.75%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.73x / 27.20% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $12.90",
            "NAV / share: $17.72",
            "Discount to NAV: 27.20%",
            "Same-strategy median P / NAV: 0.73x",
            "Gap vs same-strategy median: 0.0 pts",
            "Gap vs broad BDC median: 0.5 pts",
            "Indicative reported-distribution yield: 14.73%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2024-12-31",
          "topSector": "Other",
          "topSectorSharePct": 25.75,
          "top3SectorSharePct": 61.49,
          "sectorHhi": 1599.2,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-03-31",
          "topSector": "Other",
          "topSectorSharePct": 25.64,
          "top3SectorSharePct": 63.03,
          "sectorHhi": 1618.0,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-06-30",
          "topSector": "Other",
          "topSectorSharePct": 25.4,
          "top3SectorSharePct": 63.98,
          "sectorHhi": 1643.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-09-30",
          "topSector": "Other",
          "topSectorSharePct": 26.27,
          "top3SectorSharePct": 64.75,
          "sectorHhi": 1675.4,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Other",
          "topSectorSharePct": 26.5,
          "top3SectorSharePct": 65.91,
          "sectorHhi": 1713.3,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 27.20% discount to the latest reported NAV.",
          "Reported PIK share is contained at 4.75%.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value."
        ],
        "bearPoints": [
          "Ex-PIK dividend coverage proxy is weak at 0.93x."
        ],
        "needProofPoints": [
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.",
          "Yield is elevated at 14.73%, so payout quality still needs dividend-coverage validation."
        ],
        "riskScore": 2,
        "qualityPoints": 3,
        "valuationPoints": 3,
        "shortlistScore": 8,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": 0.0,
        "relativeBroadDiscountPct": 0.49
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.73x / 27.20% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $12.90",
          "NAV / share: $17.72",
          "Discount to NAV: 27.20%",
          "Same-strategy median P / NAV: 0.73x",
          "Gap vs same-strategy median: 0.0 pts",
          "Gap vs broad BDC median: 0.5 pts",
          "Indicative reported-distribution yield: 14.73%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.73x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "27.20%",
            "note": "Gap vs same-strategy median: 0.0 pts"
          }
        ],
        "snapshot": {
          "price": 12.9,
          "navPerShare": 17.72,
          "priceToNav": 0.73,
          "discountToNavPct": 27.2,
          "dividendYieldPct": 14.73,
          "relativeStrategyDiscountPct": 0.0,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": "Mar 30, 2026, 4:00 PM EDT - Market closed"
        }
      }
    },
    {
      "bdcName": "PALMER SQUARE CAPITAL BDC INC.",
      "ticker": "PSBD",
      "strategyTag": "asset_based_specialty_credit",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.65x",
          "note": "Cheapness Trap Risk"
        },
        {
          "label": "Discount To NAV",
          "value": "34.88%",
          "note": "Gap vs same-strategy median: 0.0 pts"
        },
        {
          "label": "Top Sector",
          "value": "funds jvs",
          "note": "93.74% share"
        },
        {
          "label": "Sector HHI",
          "value": "8818.0",
          "note": "3 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "1.32%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "0.09%",
          "note": "of fair value"
        },
        {
          "label": "Ex-PIK Cover",
          "value": "0.99x",
          "note": "tight"
        },
        {
          "label": "NII / Share",
          "value": "$1.66",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "93.31%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "2.51%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "34.54%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "33.56%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 1.08,
      "topSectorName": "funds jvs",
      "topSectorSharePct": 93.74,
      "sectorHhi": 8818.0,
      "sectorCount": 3,
      "sectorExposure": [
        {
          "industry": "funds_jvs",
          "fairValueBn": 1.01,
          "sharePct": 93.74
        },
        {
          "industry": "other",
          "fairValueBn": 0.06,
          "sharePct": 5.53
        },
        {
          "industry": "other",
          "fairValueBn": 0.01,
          "sharePct": 0.73
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 1.32% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 1.32%",
          "PIK income: $1.6m",
          "Non-accrual: 0.09%",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "1.32%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "0.09%",
            "note": "of fair value"
          }
        ],
        "nonAccrualHeadline": "Non-accrual at 0.09% of fair value",
        "snapshot": {
          "pikSharePct": 1.32,
          "pikIncomeUsd": 1647034.0,
          "nonAccrualPct": 0.09,
          "hasPositiveNonAccrual": true
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 0.99x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.66",
          "Reported distribution / share: $1.66",
          "Reported cover: 1.00x",
          "Ex-PIK NII proxy / share: $1.64",
          "Ex-PIK cover proxy: 0.99x",
          "PIK share input: 1.32%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "0.99x",
            "note": "tight"
          },
          {
            "label": "NII / Share",
            "value": "$1.66",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.0,
          "exPikCoverageRatio": 0.99,
          "status": "tight"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 0.37% / 24m wall 2.51% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 93.31% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 93.31%",
          "12m wall: 0.37%",
          "24m wall: 2.51%",
          "Weighted avg maturity: 4.58y",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "93.31%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "2.51%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Industry Containers and Pa...",
            "fullLabel": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Industry Containers and Packaging Interest Rate 9.04% (S +CSA + 4.73%) Maturity Date 2/4/2026",
            "maturityDate": "2026-02-04",
            "fairValueMm": 0.22,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments First Lien Senior Secured First Brands Group, LLC Industry Auto Components I...",
            "fullLabel": "Debt Investments First Lien Senior Secured First Brands Group, LLC Industry Auto Components Interest Rate 13.84% (S + 10.00% incl. 8.45% PIK) Maturity Date 6/29/2026",
            "maturityDate": "2026-06-29",
            "fairValueMm": 0.6,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments First Lien Senior Secured First Brands Group, LLC Industry Auto Components I...",
            "fullLabel": "Debt Investments First Lien Senior Secured First Brands Group, LLC Industry Auto Components Interest Rate 10.84% (S + 7.00%) Maturity Date 6/29/2026",
            "maturityDate": "2026-06-29",
            "fairValueMm": 0.11,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Industry Containers and Pa...",
            "fullLabel": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Industry Containers and Packaging Interest Rate 9.78% (S + 6.00% incl. 3.00% PIK) Maturity Date 8/7/2026 One",
            "maturityDate": "2026-08-07",
            "fairValueMm": 0.59,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Industry Containers and Pa...",
            "fullLabel": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Industry Containers and Packaging Interest Rate 9.78% (S + 6.00% incl. 3.00% PIK) Maturity Date 8/7/2026",
            "maturityDate": "2026-08-07",
            "fairValueMm": 0.58,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments Corporate Bonds KOBE US Midco 2 Inc Industry Chemicals Interest Rate 9.25% C...",
            "fullLabel": "Debt Investments Corporate Bonds KOBE US Midco 2 Inc Industry Chemicals Interest Rate 9.25% Cash/10.00% PIK Maturity Date 11/1/2026",
            "maturityDate": "2026-11-01",
            "fairValueMm": 2.09,
            "bucket": "within_12m"
          },
          {
            "label": "Debt Investments First Lien Senior Secured MRI Software LLC Industry Software Interest Rate 8...",
            "fullLabel": "Debt Investments First Lien Senior Secured MRI Software LLC Industry Software Interest Rate 8.42% (S + 4.75%) Maturity Date 2/10/2027",
            "maturityDate": "2027-02-10",
            "fairValueMm": 6.28,
            "bucket": "within_24m"
          },
          {
            "label": "Debt Investments First Lien Senior Secured First Brands Group, LLC Industry Auto Components I...",
            "fullLabel": "Debt Investments First Lien Senior Secured First Brands Group, LLC Industry Auto Components Interest Rate 10.99% (S +CSA + 7.11%) Maturity Date 3/30/2027",
            "maturityDate": "2027-03-30",
            "fairValueMm": 0.01,
            "bucket": "within_24m"
          }
        ],
        "snapshot": {
          "coveragePct": 93.31,
          "wall12mPct": 0.37,
          "wall24mPct": 2.51,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "34.54% extension-like / 2.09% repaid-exited / 33.56% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 13",
          "Historically near-term fair value: $37.3m",
          "Extension-like share: 34.54%",
          "Any repricing share: 46.83%",
          "Repaid / exited share: 2.09%",
          "Still near-term share: 33.56%",
          "Avg extension delta: 3.45y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "34.54%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "33.56%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Debt Investments First Lien Senior Secured Forest City Enterprises, L.P...",
            "fullLabel": "Debt Investments First Lien Senior Secured Forest City Enterprises, L.P. Industry Real Estate Management and Development Interest Rate 7.78% (S +CSA + 3.50%) Maturity Date 12/8/2025",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Rolled to new instrument",
            "fairValueDisplay": "$4.0m",
            "deltaDisplay": "term 2.12y / rate -36 bps / spread 25 bps",
            "confidence": "Medium"
          },
          {
            "label": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Indu...",
            "fullLabel": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Industry Containers and Packaging Interest Rate 14.16% (S + 10.00%) Maturity Date 10/27/2025",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repriced only",
            "fairValueDisplay": "$1.8m",
            "deltaDisplay": "term 0.30y / rate -180 bps / spread -143 bps",
            "confidence": "High"
          },
          {
            "label": "Debt Investments First Lien Senior Secured Forest City Enterprises, L.P...",
            "fullLabel": "Debt Investments First Lien Senior Secured Forest City Enterprises, L.P. Industry Real Estate Management and Development Interest Rate 7.94% (S +CSA + 3.50%) Maturity Date 12/8/2025",
            "window": "2025-06-30 -> 2025-09-30",
            "outcome": "Still near-term",
            "fairValueDisplay": "$3.9m",
            "deltaDisplay": "term -0.25y / rate -16 bps",
            "confidence": "High"
          },
          {
            "label": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Indu...",
            "fullLabel": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Industry Containers and Packaging Interest Rate 9.23% (S +CSA + 4.73%) Maturity Date 2/4/2026",
            "window": "2025-06-30 -> 2025-09-30",
            "outcome": "Repriced only",
            "fairValueDisplay": "$1.8m",
            "deltaDisplay": "term -0.38y / rate 223 bps / spread 250 bps",
            "confidence": "High"
          },
          {
            "label": "Debt Investments First Lien Senior Secured Forest City Enterprises, L.P...",
            "fullLabel": "Debt Investments First Lien Senior Secured Forest City Enterprises, L.P. Industry Real Estate Management and Development Interest Rate 7.94% (S + 3.50%) Maturity Date 12/8/2025",
            "window": "2025-03-31 -> 2025-06-30",
            "outcome": "Still near-term",
            "fairValueDisplay": "$3.9m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Indu...",
            "fullLabel": "Debt Investments First Lien Senior Secured Kleopatra Finco S.a.r.l Industry Containers and Packaging Interest Rate 9.23% (S + CSA + 4.73%) Maturity Date 2/4/2026",
            "window": "2025-03-31 -> 2025-06-30",
            "outcome": "Still near-term",
            "fairValueDisplay": "$1.8m",
            "deltaDisplay": "term -0.25y",
            "confidence": "High"
          },
          {
            "label": "Debt Investments First Lien Senior Secured Wellpath (CCS-CMGC Holdings,...",
            "fullLabel": "Debt Investments First Lien Senior Secured Wellpath (CCS-CMGC Holdings, Inc.) Industry Healthcare Providers and Services Interest Rate 14.00% (S + CSA + 7.50%) Maturity Date 10/01/2025",
            "window": "2025-03-31 -> 2025-06-30",
            "outcome": "Repaid or exited",
            "fairValueDisplay": "$0.8m",
            "deltaDisplay": "No material delta extracted",
            "confidence": "Low"
          },
          {
            "label": "Debt Investments First Lien Senior Secured VeriFone Systems, Inc. Indus...",
            "fullLabel": "Debt Investments First Lien Senior Secured VeriFone Systems, Inc. Industry Commercial Services and Supplies Interest Rate 8.78% (S + CSA + 4.00%) Maturity Date 8/20/2025",
            "window": "2024-12-31 -> 2025-03-31",
            "outcome": "Extended + repriced",
            "fairValueDisplay": "$8.5m",
            "deltaDisplay": "term 2.75y / rate 116 bps / spread 175 bps",
            "confidence": "High"
          }
        ],
        "snapshot": {
          "eventCount": 13,
          "extensionLikeSharePct": 34.54,
          "repricedAnySharePct": 46.83,
          "repaidSharePct": 2.09,
          "remainsSharePct": 33.56,
          "avgExtensionYears": 3.45
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "funds jvs 93.74% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 8818.0",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "asset based specialty credit",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 1.32% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 1.32%",
            "PIK income: $1.6m",
            "Non-accrual: 0.09%",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 0.99x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.66",
            "Reported distribution / share: $1.66",
            "Reported cover: 1.00x",
            "Ex-PIK NII proxy / share: $1.64",
            "Ex-PIK cover proxy: 0.99x",
            "PIK share input: 1.32%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 0.37% / 24m wall 2.51% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 93.31% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 93.31%",
            "12m wall: 0.37%",
            "24m wall: 2.51%",
            "Weighted avg maturity: 4.58y",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "34.54% extension-like / 2.09% repaid-exited / 33.56% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 13",
            "Historically near-term fair value: $37.3m",
            "Extension-like share: 34.54%",
            "Any repricing share: 46.83%",
            "Repaid / exited share: 2.09%",
            "Still near-term share: 33.56%",
            "Avg extension delta: 3.45y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.65x / 34.88% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $9.67",
            "NAV / share: $14.85",
            "Discount to NAV: 34.88%",
            "Same-strategy median P / NAV: 0.65x",
            "Gap vs same-strategy median: 0.0 pts",
            "Gap vs broad BDC median: 8.2 pts",
            "Indicative reported-distribution yield: 17.17%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2025-06-30",
          "topSector": "Funds Jvs",
          "topSectorSharePct": 93.52,
          "top3SectorSharePct": 100.0,
          "sectorHhi": 8788.0,
          "wall12mSharePct": 0.46,
          "wall24mSharePct": 4.72
        },
        {
          "period": "2025-09-30",
          "topSector": "Funds Jvs",
          "topSectorSharePct": 94.04,
          "top3SectorSharePct": 100.0,
          "sectorHhi": 8878.9,
          "wall12mSharePct": 0.49,
          "wall24mSharePct": 3.2
        },
        {
          "period": "2025-12-31",
          "topSector": "Funds Jvs",
          "topSectorSharePct": 93.74,
          "top3SectorSharePct": 100.0,
          "sectorHhi": 8826.1,
          "wall12mSharePct": 0.37,
          "wall24mSharePct": 2.51
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "bullPoints": [
          "The stock trades at a 34.88% discount to the latest reported NAV.",
          "Reported PIK share is contained at 1.32%.",
          "The 12m maturity wall looks manageable at 0.37%.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value."
        ],
        "bearPoints": [
          "The latest extract includes a positive non-accrual flag.",
          "Historical near-term pressure was mostly extended rather than cleared (34.54% extension-like vs 2.09% repaid / exited).",
          "Visible concentration is high, with funds jvs at 93.74% and sector HHI 8818.0."
        ],
        "needProofPoints": [
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Yield is elevated at 17.17%, so payout quality still needs dividend-coverage validation.",
          "Versus the broad public BDC median, the P/NAV gap is 8.2 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 5,
        "qualityPoints": 3,
        "valuationPoints": 3,
        "shortlistScore": 6,
        "dataCoverageCount": 6,
        "dataConfidence": "High",
        "relativeStrategyDiscountPct": 0.0,
        "relativeBroadDiscountPct": 8.16
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.65x / 34.88% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $9.67",
          "NAV / share: $14.85",
          "Discount to NAV: 34.88%",
          "Same-strategy median P / NAV: 0.65x",
          "Gap vs same-strategy median: 0.0 pts",
          "Gap vs broad BDC median: 8.2 pts",
          "Indicative reported-distribution yield: 17.17%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.65x",
            "note": "Cheapness Trap Risk"
          },
          {
            "label": "Discount To NAV",
            "value": "34.88%",
            "note": "Gap vs same-strategy median: 0.0 pts"
          }
        ],
        "snapshot": {
          "price": 9.67,
          "navPerShare": 14.85,
          "priceToNav": 0.65,
          "discountToNavPct": 34.88,
          "dividendYieldPct": 17.17,
          "relativeStrategyDiscountPct": 0.0,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "PENNANTPARK INVESTMENT CORP",
      "ticker": "PNNT",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.63x",
          "note": "Cheapness Trap Risk"
        },
        {
          "label": "Discount To NAV",
          "value": "37.43%",
          "note": "Gap vs same-strategy median: 8.7 pts"
        },
        {
          "label": "Top Sector",
          "value": "other",
          "note": "20.57% share"
        },
        {
          "label": "Sector HHI",
          "value": "1082.2",
          "note": "23 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$0.11",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "77.28%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "42.82%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "1.85%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "54.49%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 1.02,
      "topSectorName": "other",
      "topSectorSharePct": 20.57,
      "sectorHhi": 1082.2,
      "sectorCount": 23,
      "sectorExposure": [
        {
          "industry": "other",
          "fairValueBn": 0.21,
          "sharePct": 20.57
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.16,
          "sharePct": 16.15
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.14,
          "sharePct": 14.17
        },
        {
          "industry": "financials",
          "fairValueBn": 0.08,
          "sharePct": 7.65
        },
        {
          "industry": "other",
          "fairValueBn": 0.06,
          "sharePct": 5.72
        },
        {
          "industry": "other",
          "fairValueBn": 0.05,
          "sharePct": 4.71
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.04,
          "sharePct": 4.38
        },
        {
          "industry": "other",
          "fairValueBn": 0.04,
          "sharePct": 4.22
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No latest-batch PIK share extracted yet",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: Pending",
          "Non-accrual: Pending",
          "Non-accrual count: 4"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": null,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": true
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported NII covers distribution at 0.45x before PIK adjustment",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $0.11",
          "Reported distribution / share: $0.24",
          "Reported cover: 0.45x",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$0.11",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.45,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 20.19% / 24m wall 42.82% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 77.28% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 77.28%",
          "12m wall: 20.19%",
          "24m wall: 42.82%",
          "Weighted avg maturity: 2.65y",
          "Matured / past due: 0.69%",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "77.28%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "42.82%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "First Lien Secured Debt Issuer Name DRS Holdings III, Inc. Acquisition 03/02/22 Maturity 11/0...",
            "fullLabel": "First Lien Secured Debt Issuer Name DRS Holdings III, Inc. Acquisition 03/02/22 Maturity 11/03/25 Industry Consumer Products Current Coupon 8.97% Basis Point Spread Above Index SOFR+525",
            "maturityDate": "2025-11-03",
            "fairValueMm": 4.46,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "First Lien Secured Debt Issuer Name TPC US Parent, LLC Acquisition 03/02/22 Maturity 11/24/25...",
            "fullLabel": "First Lien Secured Debt Issuer Name TPC US Parent, LLC Acquisition 03/02/22 Maturity 11/24/25 Industry Food Current Coupon 9.89% Basis Point Spread Above Index SOFR+590",
            "maturityDate": "2025-11-24",
            "fairValueMm": 11.23,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "First Lien Secured Debt Issuer Name Inventus Power, Inc. Acquisition 10/10/23 Maturity 01/15/...",
            "fullLabel": "First Lien Secured Debt Issuer Name Inventus Power, Inc. Acquisition 10/10/23 Maturity 01/15/26 Industry Consumer Products Current Coupon 11.33% Basis Point Spread Above Index SOFR+761",
            "maturityDate": "2026-01-15",
            "fairValueMm": 12.94,
            "bucket": "within_12m"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Iss...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Issuer Name Inventus Power, Inc. - Unfunded Revolver Acquisition 03/24/2021 Maturity 01/15/2026 Industry Electronics",
            "maturityDate": "2026-01-15",
            "fairValueMm": 0.0,
            "bucket": "within_12m"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Iss...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Issuer Name MOREGroup Holdings, Inc. - Unfunded Term Loan Acquisition 01/09/2024 Maturity 01/16/2026 Industry Business Services",
            "maturityDate": "2026-01-16",
            "fairValueMm": 0.06,
            "bucket": "within_12m"
          },
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies US Government Securities of...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies US Government Securities of Net Assets Issuer Name U.S. Treasury Bill Acquisition 01/02/2026 Maturity 01/27/2026 Industry Short-Term U.S. Government Securities Current Coupon 3.98%",
            "maturityDate": "2026-01-27",
            "fairValueMm": 209.49,
            "bucket": "within_12m"
          },
          {
            "label": "First Lien Secured Debt Issuer Name Recteq, LLC Acquisition 06/26/24 Maturity 01/29/26 Indust...",
            "fullLabel": "First Lien Secured Debt Issuer Name Recteq, LLC Acquisition 06/26/24 Maturity 01/29/26 Industry Consumer Products Current Coupon 10.07% Basis Point Spread Above Index SOFR+640",
            "maturityDate": "2026-01-29",
            "fairValueMm": 9.53,
            "bucket": "within_12m"
          },
          {
            "label": "nvestments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Issu...",
            "fullLabel": "nvestments in Non-Controlled, Non-Affiliated Portfolio Companies First Lien Secured Debt Issuer Name Recteq, LLC - Funded Revolver Acquisition 1/27/2021 Maturity 1/29/2026 Industry Consumer Products Current Coupon 9.84% Basis Point Spread Above Index 3M",
            "maturityDate": "2026-01-29",
            "fairValueMm": 0.51,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 77.28,
          "wall12mPct": 20.19,
          "wall24mPct": 42.82,
          "maturedPct": 0.69
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "1.85% extension-like / 5.98% repaid-exited / 54.49% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 155",
          "Historically near-term fair value: $1.1bn",
          "Extension-like share: 1.85%",
          "Any repricing share: 6.63%",
          "Repaid / exited share: 5.98%",
          "Still near-term share: 54.49%",
          "Avg extension delta: 1.59y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "1.85%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "54.49%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies US Go...",
            "fullLabel": "Investments in Non-Controlled, Non-Affiliated Portfolio Companies US Government Securities Issuer Name U.S. Treasury Bill Acquisition 08/11/2021 Maturity 10/31/2025 Industry Short-Term U.S. Government Securities Current Coupon 3.98%",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Rolled to new instrument",
            "fairValueDisplay": "$124.8m",
            "deltaDisplay": "term -0.01y",
            "confidence": "Medium"
          },
          {
            "label": "First Lien Secured Debt Issuer Name Blackhawk Industrial Distribution,...",
            "fullLabel": "First Lien Secured Debt Issuer Name Blackhawk Industrial Distribution, Inc. Acquisition 07/24/23 Maturity 09/17/26 Industry Distribution Current Coupon 9.40% Basis Point Spread Above Index SOFR+540",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$24.8m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "First Lien Secured Debt Issuer Name HW Holdco, LLC Acquisition 03/02/22...",
            "fullLabel": "First Lien Secured Debt Issuer Name HW Holdco, LLC Acquisition 03/02/22 Maturity 05/10/26 Industry Media Current Coupon 9.90% Basis Point Spread Above Index SOFR+590",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$23.6m",
            "deltaDisplay": "term -0.25y / rate -10 bps",
            "confidence": "High"
          },
          {
            "label": "First Lien Secured Debt Issuer Name The Bluebird Group, LLC Acquisition...",
            "fullLabel": "First Lien Secured Debt Issuer Name The Bluebird Group, LLC Acquisition 03/02/22 Maturity 07/28/2026 Industry Business Services Current Coupon 9.90% Basis Point Spread Above Index SOFR+590",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$16.4m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "First Lien Secured Debt Issuer Name Anteriad, LLC (f/k/a MeritDirect, L...",
            "fullLabel": "First Lien Secured Debt Issuer Name Anteriad, LLC (f/k/a MeritDirect, LLC) Acquisition 3/02/22 Maturity 06/30/26 Industry Media Current Coupon 9.90% Basis Point Spread Above Index SOFR+590",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$13.8m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "First Lien Secured Debt Issuer Name Inventus Power, Inc. Acquisition 10...",
            "fullLabel": "First Lien Secured Debt Issuer Name Inventus Power, Inc. Acquisition 10/10/23 Maturity 01/15/26 Industry Consumer Products Current Coupon 11.78% Basis Point Spread Above Index SOFR+761",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$13.0m",
            "deltaDisplay": "term -0.25y / rate -45 bps",
            "confidence": "High"
          },
          {
            "label": "First Lien Secured Debt Issuer Name TPC US Parent, LLC Acquisition 03/0...",
            "fullLabel": "First Lien Secured Debt Issuer Name TPC US Parent, LLC Acquisition 03/02/22 Maturity 11/24/2025 Industry Food Current Coupon 10.19% Basis Point Spread Above Index SOFR+590",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$11.2m",
            "deltaDisplay": "term -0.25y / rate -30 bps",
            "confidence": "High"
          },
          {
            "label": "First Lien Secured Debt Issuer Name Recteq, LLC Acquisition 06/26/24 Ma...",
            "fullLabel": "First Lien Secured Debt Issuer Name Recteq, LLC Acquisition 06/26/24 Maturity 01/29/26 Industry Consumer Products Current Coupon 10.40% Basis Point Spread Above Index SOFR+640",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$9.5m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          }
        ],
        "snapshot": {
          "eventCount": 155,
          "extensionLikeSharePct": 1.85,
          "repricedAnySharePct": 6.63,
          "repaidSharePct": 5.98,
          "remainsSharePct": 54.49,
          "avgExtensionYears": 1.59
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "other 20.57% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 1082.2",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No latest-batch PIK share extracted yet",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: Pending",
            "Non-accrual: Pending",
            "Non-accrual count: 4"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported NII covers distribution at 0.45x before PIK adjustment",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $0.11",
            "Reported distribution / share: $0.24",
            "Reported cover: 0.45x",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 20.19% / 24m wall 42.82% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 77.28% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 77.28%",
            "12m wall: 20.19%",
            "24m wall: 42.82%",
            "Weighted avg maturity: 2.65y",
            "Matured / past due: 0.69%",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "1.85% extension-like / 5.98% repaid-exited / 54.49% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 155",
            "Historically near-term fair value: $1.1bn",
            "Extension-like share: 1.85%",
            "Any repricing share: 6.63%",
            "Repaid / exited share: 5.98%",
            "Still near-term share: 54.49%",
            "Avg extension delta: 1.59y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.63x / 37.43% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $4.38",
            "NAV / share: $7.00",
            "Discount to NAV: 37.43%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: 8.7 pts",
            "Gap vs broad BDC median: 10.7 pts",
            "Indicative reported-distribution yield: 5.48%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2025-06-30",
          "topSector": "Other",
          "topSectorSharePct": 43.22,
          "top3SectorSharePct": 71.13,
          "sectorHhi": 2442.5,
          "wall12mSharePct": 11.1,
          "wall24mSharePct": 29.74
        },
        {
          "period": "2025-09-30",
          "topSector": "Other",
          "topSectorSharePct": 39.18,
          "top3SectorSharePct": 71.83,
          "sectorHhi": 2259.1,
          "wall12mSharePct": 13.65,
          "wall24mSharePct": 36.87
        },
        {
          "period": "2025-12-31",
          "topSector": "Other",
          "topSectorSharePct": 40.67,
          "top3SectorSharePct": 71.0,
          "sectorHhi": 2298.4,
          "wall12mSharePct": 20.19,
          "wall24mSharePct": 42.82
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "bullPoints": [
          "The stock trades at a 37.43% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 8.7 pts on P/NAV.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist."
        ],
        "bearPoints": [
          "The latest extract includes a positive non-accrual flag.",
          "The 12m maturity wall is meaningful at 20.19% of covered fair value.",
          "The 24m wall reaches 42.82%, so refinancing still matters soon.",
          "54.49% of observed near-term positions stayed near-term one quarter later."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Versus the broad public BDC median, the P/NAV gap is 10.7 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 5,
        "qualityPoints": 1,
        "valuationPoints": 3,
        "shortlistScore": 4,
        "dataCoverageCount": 5,
        "dataConfidence": "High",
        "relativeStrategyDiscountPct": 8.71,
        "relativeBroadDiscountPct": 10.71
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.63x / 37.43% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page (Mar 30, 2026, 4:00 PM EDT - Market closed). NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $4.38",
          "NAV / share: $7.00",
          "Discount to NAV: 37.43%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: 8.7 pts",
          "Gap vs broad BDC median: 10.7 pts",
          "Indicative reported-distribution yield: 5.48%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.63x",
            "note": "Cheapness Trap Risk"
          },
          {
            "label": "Discount To NAV",
            "value": "37.43%",
            "note": "Gap vs same-strategy median: 8.7 pts"
          }
        ],
        "snapshot": {
          "price": 4.38,
          "navPerShare": 7.0,
          "priceToNav": 0.63,
          "discountToNavPct": 37.43,
          "dividendYieldPct": 5.48,
          "relativeStrategyDiscountPct": 8.71,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": "Mar 30, 2026, 4:00 PM EDT - Market closed"
        }
      }
    },
    {
      "bdcName": "PROSPECT CAPITAL CORP",
      "ticker": "PSEC",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.40x",
          "note": "Cheapness Trap Risk"
        },
        {
          "label": "Discount To NAV",
          "value": "59.58%",
          "note": "Gap vs same-strategy median: 30.9 pts"
        },
        {
          "label": "Top Sector",
          "value": "Pending fuller sector map",
          "note": "Pending fuller sector map"
        },
        {
          "label": "Sector HHI",
          "value": "0.0",
          "note": "0 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "9.16%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "0.70%",
          "note": "of total assets"
        },
        {
          "label": "Ex-PIK Cover",
          "value": "1.21x",
          "note": "covered"
        },
        {
          "label": "NII / Share",
          "value": "$0.36",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "No structured maturity fields extracted"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "No structured maturity fields extracted"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 0.0,
      "topSectorName": "Pending fuller sector map",
      "topSectorSharePct": 0.0,
      "sectorHhi": 0.0,
      "sectorCount": 0,
      "sectorExposure": [],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 9.16% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 9.16%",
          "PIK income: $30.6m",
          "Non-accrual: 0.70%",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "9.16%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "0.70%",
            "note": "of total assets"
          }
        ],
        "nonAccrualHeadline": "Non-accrual at 0.70% of total assets",
        "snapshot": {
          "pikSharePct": 9.16,
          "pikIncomeUsd": 30560000.0,
          "nonAccrualPct": 0.7,
          "hasPositiveNonAccrual": true
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 1.21x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $0.36",
          "Reported distribution / share: $0.27",
          "Reported cover: 1.34x",
          "Ex-PIK NII proxy / share: $0.33",
          "Ex-PIK cover proxy: 1.21x",
          "PIK share input: 9.16%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "1.21x",
            "note": "covered"
          },
          {
            "label": "NII / Share",
            "value": "$0.36",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.34,
          "exPikCoverageRatio": 1.21,
          "status": "covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "This module is live, but the selected filing does not yet expose usable structured maturity data.",
        "metrics": [
          "Maturity coverage: pending",
          "12m wall: pending",
          "24m wall: pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "No structured maturity fields extracted"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "No structured maturity fields extracted"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "Current sector concentration pending fuller extraction",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 0.0",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 9.16% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 9.16%",
            "PIK income: $30.6m",
            "Non-accrual: 0.70%",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 1.21x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $0.36",
            "Reported distribution / share: $0.27",
            "Reported cover: 1.34x",
            "Ex-PIK NII proxy / share: $0.33",
            "Ex-PIK cover proxy: 1.21x",
            "PIK share input: 9.16%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "This module is live, but the selected filing does not yet expose usable structured maturity data.",
          "metrics": [
            "Maturity coverage: pending",
            "12m wall: pending",
            "24m wall: pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.40x / 59.58% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $2.51",
            "NAV / share: $6.21",
            "Discount to NAV: 59.58%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: 30.9 pts",
            "Gap vs broad BDC median: 32.9 pts",
            "Indicative reported-distribution yield: 10.76%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [],
      "positions": [],
      "screenAssessment": {
        "bucket": "Cheapness Trap Risk",
        "headline": "The discount is real, but visible stress signals are already hard to ignore",
        "bullPoints": [
          "The stock trades at a 59.58% discount to the latest reported NAV.",
          "It is cheaper than the same-strategy median by 30.9 pts on P/NAV.",
          "Ex-PIK dividend coverage proxy holds at 1.21x.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value."
        ],
        "bearPoints": [
          "The discount is extreme enough that the market is likely pricing more than a simple sentiment gap.",
          "The latest extract includes a positive non-accrual flag."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.",
          "Versus the broad public BDC median, the P/NAV gap is 32.9 pts; strategy context still matters more than broad context."
        ],
        "riskScore": 4,
        "qualityPoints": 2,
        "valuationPoints": 4,
        "shortlistScore": 6,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": 30.86,
        "relativeBroadDiscountPct": 32.87
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.40x / 59.58% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $2.51",
          "NAV / share: $6.21",
          "Discount to NAV: 59.58%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: 30.9 pts",
          "Gap vs broad BDC median: 32.9 pts",
          "Indicative reported-distribution yield: 10.76%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.40x",
            "note": "Cheapness Trap Risk"
          },
          {
            "label": "Discount To NAV",
            "value": "59.58%",
            "note": "Gap vs same-strategy median: 30.9 pts"
          }
        ],
        "snapshot": {
          "price": 2.51,
          "navPerShare": 6.21,
          "priceToNav": 0.4,
          "discountToNavPct": 59.58,
          "dividendYieldPct": 10.76,
          "relativeStrategyDiscountPct": 30.86,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "SIXTH STREET SPECIALTY LENDING, INC.",
      "ticker": "TSLX",
      "strategyTag": "upper_middle_market",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "1.05x",
          "note": "Not Obviously Cheap"
        },
        {
          "label": "Discount To NAV",
          "value": "-5.48%",
          "note": "Gap vs same-strategy median: -32.7 pts"
        },
        {
          "label": "Top Sector",
          "value": "technology",
          "note": "19.1% share"
        },
        {
          "label": "Sector HHI",
          "value": "1076.1",
          "note": "15 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "5.70%",
          "note": "derived from reported PIK and income proxy"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "1.05x",
          "note": "covered"
        },
        {
          "label": "NII / Share",
          "value": "$2.29",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "Pending",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "Pending",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Still Near-Term",
          "value": "Pending",
          "note": "No linked history yet"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 3.2,
      "topSectorName": "technology",
      "topSectorSharePct": 19.1,
      "sectorHhi": 1076.1,
      "sectorCount": 15,
      "sectorExposure": [
        {
          "industry": "technology",
          "fairValueBn": 0.61,
          "sharePct": 19.1
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.45,
          "sharePct": 14.01
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.39,
          "sharePct": 12.08
        },
        {
          "industry": "business_services",
          "fairValueBn": 0.3,
          "sharePct": 9.42
        },
        {
          "industry": "healthcare",
          "fairValueBn": 0.3,
          "sharePct": 9.37
        },
        {
          "industry": "industrials",
          "fairValueBn": 0.27,
          "sharePct": 8.38
        },
        {
          "industry": "consumer",
          "fairValueBn": 0.27,
          "sharePct": 8.35
        },
        {
          "industry": "financials",
          "fairValueBn": 0.12,
          "sharePct": 3.63
        }
      ],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported PIK share 5.70% derived from reported PIK and income proxy",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: 5.70%",
          "PIK income: $25.6m",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "5.70%",
            "note": "derived from reported PIK and income proxy"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": 5.7,
          "pikIncomeUsd": 25586000.0,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Ex-PIK coverage proxy 1.05x against reported distribution",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $2.29",
          "Reported distribution / share: $2.05",
          "Reported cover: 1.12x",
          "Ex-PIK NII proxy / share: $2.16",
          "Ex-PIK cover proxy: 1.05x",
          "PIK share input: 5.70%"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "1.05x",
            "note": "covered"
          },
          {
            "label": "NII / Share",
            "value": "$2.29",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 1.12,
          "exPikCoverageRatio": 1.05,
          "status": "covered"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "No structured maturity dates extracted in the latest filing",
        "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
        "metrics": [
          "Maturity coverage: Pending",
          "12m wall: Pending",
          "24m wall: Pending",
          "Weighted avg maturity: Pending",
          "Matured / past due: Pending",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "Pending",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "Pending",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [],
        "snapshot": {
          "coveragePct": null,
          "wall12mPct": null,
          "wall24mPct": null,
          "maturedPct": null
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No linked roll-forward history is available yet",
        "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
        "metrics": [
          "Linked events: pending",
          "Extension-like share: pending",
          "Repaid / exited share: pending",
          "Still near-term share: pending"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "Pending",
            "note": "No linked history yet"
          },
          {
            "label": "Still Near-Term",
            "value": "Pending",
            "note": "No linked history yet"
          }
        ],
        "recentEvents": [],
        "snapshot": {
          "eventCount": 0,
          "extensionLikeSharePct": null,
          "repricedAnySharePct": null,
          "repaidSharePct": null,
          "remainsSharePct": null,
          "avgExtensionYears": null
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "technology 19.1% top-sector share",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 1076.1",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "upper middle market",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported PIK share 5.70% derived from reported PIK and income proxy",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: 5.70%",
            "PIK income: $25.6m",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Ex-PIK coverage proxy 1.05x against reported distribution",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $2.29",
            "Reported distribution / share: $2.05",
            "Reported cover: 1.12x",
            "Ex-PIK NII proxy / share: $2.16",
            "Ex-PIK cover proxy: 1.05x",
            "PIK share input: 5.70%"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "No structured maturity dates extracted in the latest filing",
          "detail": "The current filing does not expose instrument-level maturity dates in a usable structured form.",
          "metrics": [
            "Maturity coverage: Pending",
            "12m wall: Pending",
            "24m wall: Pending",
            "Weighted avg maturity: Pending",
            "Matured / past due: Pending",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No linked roll-forward history is available yet",
          "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
          "metrics": [
            "Linked events: pending",
            "Extension-like share: pending",
            "Repaid / exited share: pending",
            "Still near-term share: pending"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 1.05x / -5.48% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $17.91",
            "NAV / share: $16.98",
            "Discount to NAV: -5.48%",
            "Same-strategy median P / NAV: 0.73x",
            "Gap vs same-strategy median: -32.7 pts",
            "Gap vs broad BDC median: -32.2 pts",
            "Indicative reported-distribution yield: 11.45%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [
        {
          "period": "2025-09-30",
          "topSector": "Business Services",
          "topSectorSharePct": 24.16,
          "top3SectorSharePct": 63.23,
          "sectorHhi": 1663.0,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        },
        {
          "period": "2025-12-31",
          "topSector": "Business Services",
          "topSectorSharePct": 23.43,
          "top3SectorSharePct": 62.97,
          "sectorHhi": 1650.8,
          "wall12mSharePct": 0.0,
          "wall24mSharePct": 0.0
        }
      ],
      "positions": [],
      "screenAssessment": {
        "bucket": "Not Obviously Cheap",
        "headline": "The name may be solid, but the current market discount is not large enough on this static view",
        "bullPoints": [
          "No positive non-accrual flag appears in the latest structured extract.",
          "Ex-PIK dividend coverage proxy holds at 1.05x.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist."
        ],
        "bearPoints": [
          "It already trades richer than the same-strategy median by 32.7 pts."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Structured maturity coverage is still too thin to make a hard refinance call.",
          "Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.",
          "Yield is elevated at 11.45%, so payout quality still needs dividend-coverage validation."
        ],
        "riskScore": 0,
        "qualityPoints": 3,
        "valuationPoints": -2,
        "shortlistScore": 5,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": -32.68,
        "relativeBroadDiscountPct": -32.19
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 1.05x / -5.48% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $17.91",
          "NAV / share: $16.98",
          "Discount to NAV: -5.48%",
          "Same-strategy median P / NAV: 0.73x",
          "Gap vs same-strategy median: -32.7 pts",
          "Gap vs broad BDC median: -32.2 pts",
          "Indicative reported-distribution yield: 11.45%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "1.05x",
            "note": "Not Obviously Cheap"
          },
          {
            "label": "Discount To NAV",
            "value": "-5.48%",
            "note": "Gap vs same-strategy median: -32.7 pts"
          }
        ],
        "snapshot": {
          "price": 17.91,
          "navPerShare": 16.98,
          "priceToNav": 1.05,
          "discountToNavPct": -5.48,
          "dividendYieldPct": 11.45,
          "relativeStrategyDiscountPct": -32.68,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    },
    {
      "bdcName": "SLR INVESTMENT CORP.",
      "ticker": "SLRC",
      "strategyTag": "diversified_direct_lending",
      "visibleFairValueBn": 0.0,
      "visibleBorrowerCount": 0,
      "profileMiniCards": [
        {
          "label": "P / NAV",
          "value": "0.77x",
          "note": "Needs Proof"
        },
        {
          "label": "Discount To NAV",
          "value": "23.06%",
          "note": "Gap vs same-strategy median: -5.7 pts"
        },
        {
          "label": "Top Sector",
          "value": "Pending fuller sector map",
          "note": "Pending fuller sector map"
        },
        {
          "label": "Sector HHI",
          "value": "0.0",
          "note": "0 labeled sectors"
        },
        {
          "label": "Top 10 Visible",
          "value": "0.00%",
          "note": "Visible borrower concentration"
        },
        {
          "label": "Visible Borrowers",
          "value": "0",
          "note": "Current borrower rows"
        },
        {
          "label": "Overlap Share",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Shared Borrowers",
          "value": "0",
          "note": "Held by 2+ public BDCs"
        },
        {
          "label": "Reported PIK Share",
          "value": "Pending",
          "note": "Pending"
        },
        {
          "label": "Non-Accrual Snapshot",
          "value": "Pending",
          "note": "No latest-batch non-accrual field extracted."
        },
        {
          "label": "Ex-PIK Cover",
          "value": "Pending",
          "note": "pending"
        },
        {
          "label": "NII / Share",
          "value": "$1.59",
          "note": "derived nii per share from amount and shares"
        },
        {
          "label": "Maturity Coverage",
          "value": "63.25%",
          "note": "Share of extracted instrument fair value with a structured maturity date"
        },
        {
          "label": "24m Wall",
          "value": "41.29%",
          "note": "As a share of maturity-tagged fair value"
        },
        {
          "label": "Extension-Like Share",
          "value": "7.11%",
          "note": "Extension plus extension-and-repricing"
        },
        {
          "label": "Still Near-Term",
          "value": "33.44%",
          "note": "Near-term positions that stayed near-term one quarter later"
        },
        {
          "label": "Watchlist Exposure",
          "value": "0.00%",
          "note": "Of visible borrower fair value"
        },
        {
          "label": "Matched Cases",
          "value": "0",
          "note": "Known LMT / SD watchlist cases"
        }
      ],
      "topBorrowerSharePct": 0.0,
      "top10VisibleSharePct": 0.0,
      "sectorTotalFairValueBn": 0.0,
      "topSectorName": "Pending fuller sector map",
      "topSectorSharePct": 0.0,
      "sectorHhi": 0.0,
      "sectorCount": 0,
      "sectorExposure": [],
      "crowdingProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "No overlapping borrower surfaced in the visible current extract",
        "detail": "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization.",
        "metrics": [
          "Shared visible FV: 0.00%",
          "Shared borrowers: 0",
          "3+ holder borrowers: 0",
          "Top shared borrower: none in visible extract"
        ],
        "miniCards": [
          {
            "label": "Overlap Share",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Shared Borrowers",
            "value": "0",
            "note": "Held by 2+ public BDCs"
          }
        ],
        "overlapRows": [],
        "snapshot": {
          "overlapSharePct": 0.0,
          "sharedBorrowerCount": 0,
          "threePlusBorrowerCount": 0
        }
      },
      "earningsQuality": {
        "stage": {
          "label": "Next build",
          "tone": "next"
        },
        "headline": "No latest-batch PIK share extracted yet",
        "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
        "metrics": [
          "PIK share: Pending",
          "PIK income: Pending",
          "Non-accrual: Pending",
          "Non-accrual count: Pending"
        ],
        "miniCards": [
          {
            "label": "Reported PIK Share",
            "value": "Pending",
            "note": "Pending"
          },
          {
            "label": "Non-Accrual Snapshot",
            "value": "Pending",
            "note": "No latest-batch non-accrual field extracted."
          }
        ],
        "nonAccrualHeadline": "No latest-batch non-accrual disclosure extracted yet",
        "snapshot": {
          "pikSharePct": null,
          "pikIncomeUsd": null,
          "nonAccrualPct": null,
          "hasPositiveNonAccrual": false
        }
      },
      "dividendCoverageProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "Reported NII covers distribution at 0.97x before PIK adjustment",
        "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
        "metrics": [
          "Reported NII / share: $1.59",
          "Reported distribution / share: $1.64",
          "Reported cover: 0.97x",
          "Ex-PIK NII proxy / share: Pending",
          "Ex-PIK cover proxy: Pending",
          "PIK share input: Pending"
        ],
        "miniCards": [
          {
            "label": "Ex-PIK Cover",
            "value": "Pending",
            "note": "pending"
          },
          {
            "label": "NII / Share",
            "value": "$1.59",
            "note": "derived nii per share from amount and shares"
          }
        ],
        "snapshot": {
          "coverageRatio": 0.97,
          "exPikCoverageRatio": null,
          "status": "pending"
        }
      },
      "maturityProfile": {
        "stage": {
          "label": "Partial",
          "tone": "partial"
        },
        "headline": "12m wall 12.94% / 24m wall 41.29% of maturity-tagged fair value",
        "detail": "Current filing exposes structured maturity dates on 63.25% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
        "metrics": [
          "Maturity coverage: 63.25%",
          "12m wall: 12.94%",
          "24m wall: 41.29%",
          "Weighted avg maturity: 2.49y",
          "Matured / past due: 1.99%",
          "Next maturity date: Pending"
        ],
        "miniCards": [
          {
            "label": "Maturity Coverage",
            "value": "63.25%",
            "note": "Share of extracted instrument fair value with a structured maturity date"
          },
          {
            "label": "24m Wall",
            "value": "41.29%",
            "note": "As a share of maturity-tagged fair value"
          }
        ],
        "topMaturities": [
          {
            "label": "Preferred Equity | SOINT LLC | Aerospace & Defense | 0.00% | 6/2012 | 6/2027",
            "fullLabel": "Preferred Equity | SOINT LLC | Aerospace & Defense | 0.00% | 6/2012 | 6/2027",
            "maturityDate": "2025-06-30",
            "fairValueMm": 0.96,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | BDG Media, Inc. | Media |...",
            "fullLabel": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | BDG Media, Inc. | Media | P+525 | 5.50% | 12.00% | 7/2022 | 7/2026",
            "maturityDate": "2025-07-31",
            "fairValueMm": 7.05,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | SPAR Marketing Force, Inc....",
            "fullLabel": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | SPAR Marketing Force, Inc. | Media | P+125 | 8.00% | 12/2023 | 10/2025",
            "maturityDate": "2025-10-31",
            "fairValueMm": 10.34,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | 33Across Inc. | Media | P+...",
            "fullLabel": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | 33Across Inc. | Media | P+200 | 8.50% | 10.50% | 1/2024 | 10/2025",
            "maturityDate": "2025-10-31",
            "fairValueMm": 2.25,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "Equipment Financing | SLR Equipment Finance | Multi-Sector Holdings | 8.50% | 12/2024 | 7/2026",
            "fullLabel": "Equipment Financing | SLR Equipment Finance | Multi-Sector Holdings | 8.50% | 12/2024 | 7/2026",
            "maturityDate": "2025-12-31",
            "fairValueMm": 8.5,
            "bucket": "matured_or_past_due"
          },
          {
            "label": "RxSense Holdings LLC | Diversified Consumer Services | S+500 | 1.00% | 8.84% | 3/31/2026",
            "fullLabel": "RxSense Holdings LLC | Diversified Consumer Services | S+500 | 1.00% | 8.84% | 3/31/2026",
            "maturityDate": "2026-03-31",
            "fairValueMm": 8.78,
            "bucket": "within_12m"
          },
          {
            "label": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | SLR Healthcare ABL | Finan...",
            "fullLabel": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | SLR Healthcare ABL | Financial Services | S+650 | 10.46% | 6/2025 | 3/2026",
            "maturityDate": "2026-03-31",
            "fairValueMm": 1.8,
            "bucket": "within_12m"
          },
          {
            "label": "Senior Secured Loans | First Lien Life Science Senior Secured Loans | OmniGuide Holdings, Inc...",
            "fullLabel": "Senior Secured Loans | First Lien Life Science Senior Secured Loans | OmniGuide Holdings, Inc. | Health Care Equipment & Supplies | S+580 | 5.31% | 11.21% | 7/2018 | 5/2026",
            "maturityDate": "2026-05-31",
            "fairValueMm": 27.23,
            "bucket": "within_12m"
          }
        ],
        "snapshot": {
          "coveragePct": 63.25,
          "wall12mPct": 12.94,
          "wall24mPct": 41.29,
          "maturedPct": 1.99
        }
      },
      "rollforwardProfile": {
        "stage": {
          "label": "History live",
          "tone": "partial"
        },
        "headline": "7.11% extension-like / 2.08% repaid-exited / 33.44% still near-term",
        "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
        "metrics": [
          "Linked events: 88",
          "Historically near-term fair value: $1.1bn",
          "Extension-like share: 7.11%",
          "Any repricing share: 24.59%",
          "Repaid / exited share: 2.08%",
          "Still near-term share: 33.44%",
          "Avg extension delta: 1.86y"
        ],
        "miniCards": [
          {
            "label": "Extension-Like Share",
            "value": "7.11%",
            "note": "Extension plus extension-and-repricing"
          },
          {
            "label": "Still Near-Term",
            "value": "33.44%",
            "note": "Near-term positions that stayed near-term one quarter later"
          }
        ],
        "recentEvents": [
          {
            "label": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | Enha...",
            "fullLabel": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | Enhanced Permanent Capital, LLC | Capital Markets | S+650 | 1.00% | 10.94% | 12/2020 | 6/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Extended + repriced",
            "fairValueDisplay": "$55.1m",
            "deltaDisplay": "term 2.75y / rate -22 bps / spread -2500 bps",
            "confidence": "High"
          },
          {
            "label": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | Sout...",
            "fullLabel": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | Southern Orthodontic Partners Management, LLC | Health Care Providers & Services | S+550 | 1.00% | 9.50% | 6/2022 | 7/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repriced only",
            "fairValueDisplay": "$32.9m",
            "deltaDisplay": "term -0.25y / rate -58 bps / spread -2500 bps",
            "confidence": "High"
          },
          {
            "label": "Senior Secured Loans | First Lien Life Science Senior Secured Loans | O...",
            "fullLabel": "Senior Secured Loans | First Lien Life Science Senior Secured Loans | OmniGuide Holdings, Inc. | Health Care Equipment & Supplies | S+580 | 5.31% | 11.11% | 7/2018 | 5/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$27.9m",
            "deltaDisplay": "term -0.25y / rate 10 bps",
            "confidence": "High"
          },
          {
            "label": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | Insi...",
            "fullLabel": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | Insight Investments Holdings, LLC | Financial Services | S+625 | 1.00% | 10.55% | 6/2025 | 7/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repriced only",
            "fairValueDisplay": "$25.0m",
            "deltaDisplay": "term -0.25y / rate -56 bps",
            "confidence": "High"
          },
          {
            "label": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | Bays...",
            "fullLabel": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | Bayside Opco, LLC | Health Care Providers & Services | S+725 | 1.00% | 11.40% | 5/2023 | 5/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$19.8m",
            "deltaDisplay": "term -0.25y / rate -33 bps",
            "confidence": "High"
          },
          {
            "label": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | SPAR...",
            "fullLabel": "Senior Secured Loans | First Lien Bank Debt/Senior Secured Loans | SPAR Marketing Force, Inc. | Media | P+190 | 9.15% | 12/2023 | 10/2025",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Repriced only",
            "fairValueDisplay": "$13.1m",
            "deltaDisplay": "term -0.25y / rate -115 bps / spread -6500 bps",
            "confidence": "High"
          },
          {
            "label": "RxSense Holdings LLC | Diversified Consumer Services | S+500 | 1.00% |...",
            "fullLabel": "RxSense Holdings LLC | Diversified Consumer Services | S+500 | 1.00% | 9.31% | 3/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$8.8m",
            "deltaDisplay": "term -0.25y / rate -47 bps",
            "confidence": "High"
          },
          {
            "label": "Equipment Financing | SLR Equipment Finance | Multi-Sector Holdings | 8...",
            "fullLabel": "Equipment Financing | SLR Equipment Finance | Multi-Sector Holdings | 8.50% | 12/2024 | 7/2026",
            "window": "2025-09-30 -> 2025-12-31",
            "outcome": "Still near-term",
            "fairValueDisplay": "$7.5m",
            "deltaDisplay": "No material delta extracted",
            "confidence": "High"
          }
        ],
        "snapshot": {
          "eventCount": 88,
          "extensionLikeSharePct": 7.11,
          "repricedAnySharePct": 24.59,
          "repaidSharePct": 2.08,
          "remainsSharePct": 33.44,
          "avgExtensionYears": 1.86
        }
      },
      "documentationLmtProfile": {
        "stage": {
          "label": "Overlay live",
          "tone": "partial"
        },
        "headline": "No current watchlist match in the visible borrower extract",
        "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
        "metrics": [
          "Watchlist exposure: 0.00%",
          "Matched issuers: 0",
          "Matched cases: 0",
          "Absence of matches does not imply low documentation risk"
        ],
        "miniCards": [
          {
            "label": "Watchlist Exposure",
            "value": "0.00%",
            "note": "Of visible borrower fair value"
          },
          {
            "label": "Matched Cases",
            "value": "0",
            "note": "Known LMT / SD watchlist cases"
          }
        ],
        "matchCases": [],
        "snapshot": {
          "matchedSharePct": 0.0,
          "matchedIssuers": 0,
          "matchedCases": 0,
          "highImpactCases": 0,
          "worstRecoveryChangePct": null
        }
      },
      "riskPillars": [
        {
          "name": "Portfolio Concentration",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "Current sector concentration pending fuller extraction",
          "detail": "Uses the current standardized sector map plus visible borrower concentration.",
          "metrics": [
            "Top 10 visible borrowers: 0.0%",
            "Top visible borrower: 0.0%",
            "Sector HHI: 0.0",
            "Cross-BDC overlap share: 0.00%"
          ]
        },
        {
          "name": "Loan Economics",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "diversified direct lending",
          "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
          "metrics": [
            "Current build uses strategy tagging only",
            "Lien mix pending normalization pass",
            "Spread and cash-pay split pending"
          ]
        },
        {
          "name": "Earnings Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "No latest-batch PIK share extracted yet",
          "detail": "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields.",
          "metrics": [
            "PIK share: Pending",
            "PIK income: Pending",
            "Non-accrual: Pending",
            "Non-accrual count: Pending"
          ]
        },
        {
          "name": "Dividend Coverage ex-PIK",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "Reported NII covers distribution at 0.97x before PIK adjustment",
          "detail": "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings.",
          "metrics": [
            "Reported NII / share: $1.59",
            "Reported distribution / share: $1.64",
            "Reported cover: 0.97x",
            "Ex-PIK NII proxy / share: Pending",
            "Ex-PIK cover proxy: Pending",
            "PIK share input: Pending"
          ]
        },
        {
          "name": "Borrower Credit Quality",
          "stage": {
            "label": "Next build",
            "tone": "next"
          },
          "headline": "Borrower leverage and coverage still need dedicated ingestion",
          "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
          "metrics": [
            "Net leverage",
            "Interest coverage",
            "Tail cohort share"
          ]
        },
        {
          "name": "Maturity And Refinance",
          "stage": {
            "label": "Partial",
            "tone": "partial"
          },
          "headline": "12m wall 12.94% / 24m wall 41.29% of maturity-tagged fair value",
          "detail": "Current filing exposes structured maturity dates on 63.25% of extracted instrument fair value. This is a maturity-wall proxy, not an amend-and-extend history.",
          "metrics": [
            "Maturity coverage: 63.25%",
            "12m wall: 12.94%",
            "24m wall: 41.29%",
            "Weighted avg maturity: 2.49y",
            "Matured / past due: 1.99%",
            "Next maturity date: Pending"
          ]
        },
        {
          "name": "Roll-Forward History",
          "stage": {
            "label": "History live",
            "tone": "partial"
          },
          "headline": "7.11% extension-like / 2.08% repaid-exited / 33.44% still near-term",
          "detail": "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision.",
          "metrics": [
            "Linked events: 88",
            "Historically near-term fair value: $1.1bn",
            "Extension-like share: 7.11%",
            "Any repricing share: 24.59%",
            "Repaid / exited share: 2.08%",
            "Still near-term share: 33.44%",
            "Avg extension delta: 1.86y"
          ]
        },
        {
          "name": "Documentation And LMT Risk",
          "stage": {
            "label": "Overlay live",
            "tone": "partial"
          },
          "headline": "No current watchlist match in the visible borrower extract",
          "detail": "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit.",
          "metrics": [
            "Watchlist exposure: 0.00%",
            "Matched issuers: 0",
            "Matched cases: 0",
            "Absence of matches does not imply low documentation risk"
          ]
        },
        {
          "name": "Valuation And Mispricing",
          "stage": {
            "label": "Live now",
            "tone": "live"
          },
          "headline": "P / NAV 0.77x / 23.06% discount to latest reported NAV",
          "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
          "metrics": [
            "Price: $14.05",
            "NAV / share: $18.26",
            "Discount to NAV: 23.06%",
            "Same-strategy median P / NAV: 0.71x",
            "Gap vs same-strategy median: -5.7 pts",
            "Gap vs broad BDC median: -3.6 pts",
            "Indicative reported-distribution yield: 11.67%"
          ]
        }
      ],
      "crowdingRows": [],
      "trendRows": [],
      "positions": [],
      "screenAssessment": {
        "bucket": "Needs Proof",
        "headline": "There is valuation support here, but the stress picture is still mixed",
        "bullPoints": [
          "The stock trades at a 23.06% discount to the latest reported NAV.",
          "No positive non-accrual flag appears in the latest structured extract.",
          "Cross-BDC overlap looks contained at 0.00% of visible borrower fair value.",
          "No current borrower overlap was found against the known LMT / distress watchlist."
        ],
        "bearPoints": [
          "It already trades richer than the same-strategy median by 5.7 pts.",
          "The 12m maturity wall is meaningful at 12.94% of covered fair value.",
          "The 24m wall reaches 41.29%, so refinancing still matters soon."
        ],
        "needProofPoints": [
          "PIK quality is not obviously problematic, but it still needs same-strategy context.",
          "Dividend coverage still needs a deeper ex-PIK and special-distribution review.",
          "Yield is elevated at 11.67%, so payout quality still needs dividend-coverage validation."
        ],
        "riskScore": 2,
        "qualityPoints": 2,
        "valuationPoints": 1,
        "shortlistScore": 5,
        "dataCoverageCount": 4,
        "dataConfidence": "Medium",
        "relativeStrategyDiscountPct": -5.66,
        "relativeBroadDiscountPct": -3.65
      },
      "valuationProfile": {
        "stage": {
          "label": "Live now",
          "tone": "live"
        },
        "headline": "P / NAV 0.77x / 23.06% discount to latest reported NAV",
        "detail": "Price source: stockanalysis real time page. NAV is the latest reported per-share value from the current SEC structured filing batch.",
        "metrics": [
          "Price: $14.05",
          "NAV / share: $18.26",
          "Discount to NAV: 23.06%",
          "Same-strategy median P / NAV: 0.71x",
          "Gap vs same-strategy median: -5.7 pts",
          "Gap vs broad BDC median: -3.6 pts",
          "Indicative reported-distribution yield: 11.67%"
        ],
        "miniCards": [
          {
            "label": "P / NAV",
            "value": "0.77x",
            "note": "Needs Proof"
          },
          {
            "label": "Discount To NAV",
            "value": "23.06%",
            "note": "Gap vs same-strategy median: -5.7 pts"
          }
        ],
        "snapshot": {
          "price": 14.05,
          "navPerShare": 18.26,
          "priceToNav": 0.77,
          "discountToNavPct": 23.06,
          "dividendYieldPct": 11.67,
          "relativeStrategyDiscountPct": -5.66,
          "priceSource": "stockanalysis_real_time_page",
          "priceAsOf": ""
        }
      }
    }
  ],
  "methodNotes": [
    "Universe is first classified into public, retail non-traded, private, and uncertain buckets.",
    "Borrower-level extraction keeps only current-period rows where ddate equals period.",
    "Industry exposure is computed separately because some filers expose industry rows without issuer names.",
    "Borrower crowding is built from the current public borrower extract by grouping normalized issuers across listed BDCs.",
    "Trend rows now rerun public BDC sector and maturity extraction across 2025q1 through 2026_02.",
    "Latest-batch earnings quality is extracted from num.tsv, preferring direct PIK / non-accrual percentage tags and otherwise deriving PIK share from reported income amounts.",
    "Dividend coverage ex-PIK is a first-pass proxy using current-period NII per share when tagged directly and otherwise deriving it from NetInvestmentIncome and weighted-average shares.",
    "Latest-batch maturity pressure is extracted from SOI rows with positive economics and a structured Investment Maturity Date.",
    "Historical roll-forward history links adjacent SEC BDC SOI batches from 2025q1 through 2026_02, using exact normalized base-key matches as high-confidence and treating fuzzy matches as rolled-to-new-instrument.",
    "Documentation and LMT uses a curated market-level research overlay plus a current issuer watchlist intersection against visible borrower positions. It is a real signal layer, but not yet a covenant-by-covenant audit.",
    "Valuation now combines the latest reported NAV per share from SEC structured data with a current public quote snapshot from stockanalysis.com. It is live enough for screening, but not yet a total-return model.",
    "Single-name concentration, borrower overlap, earnings quality, dividend coverage proxy, maturity walls, roll-forward history, documentation / LMT overlay, and the live valuation screen are now connected into one review flow."
  ]
};
