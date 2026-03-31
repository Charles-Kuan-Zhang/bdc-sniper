from __future__ import annotations

import csv
import json
from collections import defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def parse_number(value: str | None) -> float:
    if not value or not value.strip():
        return 0.0
    try:
        return float(value.strip().replace(",", ""))
    except ValueError:
        return 0.0


def parse_optional_number(value: str | None) -> float | None:
    if not value or not value.strip():
        return None
    try:
        return float(value.strip().replace(",", ""))
    except ValueError:
        return None


def load_csv(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle))


def round2(value: float) -> float:
    return round(value, 2)


def median(values: list[float]) -> float | None:
    if not values:
        return None
    ordered = sorted(values)
    middle = len(ordered) // 2
    if len(ordered) % 2:
        return ordered[middle]
    return (ordered[middle - 1] + ordered[middle]) / 2


def compute_hhi(values: list[float]) -> float:
    total = sum(values)
    if total <= 0:
        return 0.0
    return round(sum(((value / total) * 100) ** 2 for value in values), 1)


def stage_payload(label: str, tone: str) -> dict[str, str]:
    return {"label": label, "tone": tone}


def basis_label(basis: str) -> str:
    mapping = {
        "pct_of_investment_income": "of investment income",
        "pct_of_gross_investment_income": "of gross investment income",
        "pct_of_fair_value": "of fair value",
        "pct_of_total_assets": "of total assets",
        "pct_of_cost": "of cost",
        "reported_pik_income": "reported PIK income",
        "reported_gross_investment_income": "reported gross investment income",
        "reported_investment_income": "reported investment income",
        "reported_non_accrual_fair_value": "reported non-accrual fair value",
        "reported_non_accrual_cost": "reported non-accrual cost",
        "loans": "reported loans",
        "portfolio_companies": "reported portfolio companies",
        "portfolio_positions": "reported portfolio positions",
        "securities": "reported securities",
        "portfolio_companies_partial_pik_non_accrual": "partial PIK / non-accrual portfolio companies",
        "derived_pct_of_reported_income_proxy": "derived from reported PIK and income proxy",
    }
    return mapping.get(basis, basis.replace("_", " "))


def format_pct(value: float | None) -> str:
    if value is None:
        return "Pending"
    return f"{round2(value):.2f}%"


def format_millions(value: float | None) -> str:
    if value is None:
        return "Pending"
    return f"${round2(value / 1_000_000):.1f}m"


def format_currency_compact(value: float | None) -> str:
    if value is None:
        return "Pending"
    if abs(value) >= 1_000_000_000:
        return f"${round2(value / 1_000_000_000):.1f}bn"
    return f"${round2(value / 1_000_000):.1f}m"


def format_dollars(value: float | None) -> str:
    if value is None:
        return "Pending"
    return f"${round2(value):.2f}"


def format_count(value: float | None) -> str:
    if value is None:
        return "Pending"
    if float(value).is_integer():
        return str(int(value))
    return str(round2(value))


def format_years(value: float | None) -> str:
    if value is None:
        return "Pending"
    return f"{round2(value):.2f}y"


def format_bps(value: float | None) -> str:
    if value is None:
        return "Pending"
    return f"{round2(value * 10_000):.0f} bps"


def format_points(value: float | None) -> str:
    if value is None:
        return "Pending"
    return f"{round2(value):.0f} pts"


def format_gap_points(value: float | None) -> str:
    if value is None:
        return "Pending"
    return f"{round2(value):.1f} pts"


def format_signed_pct(value: float | None) -> str:
    if value is None:
        return "Pending"
    rounded = round2(value)
    prefix = "+" if rounded > 0 else ""
    return f"{prefix}{rounded:.2f}%"


def format_signed_points(value: float | None) -> str:
    if value is None:
        return "Pending"
    rounded = round2(value)
    prefix = "+" if rounded > 0 else ""
    return f"{prefix}{rounded:.1f} pts"


def title_case_token(value: str) -> str:
    return value.replace("_", " ").title()


def truncate_text(value: str, limit: int = 72) -> str:
    cleaned = " ".join((value or "").split())
    if len(cleaned) <= limit:
        return cleaned
    return f"{cleaned[: limit - 1].rstrip()}..."


def humanize_event_type(value: str) -> str:
    mapping = {
        "extended": "Extended",
        "extended_and_repriced": "Extended + repriced",
        "repriced_only": "Repriced only",
        "rolled_to_new_instrument": "Rolled to new instrument",
        "repaid_or_exited": "Repaid or exited",
        "remains_near_term": "Still near-term",
        "rolled_forward_without_material_change": "Rolled forward with limited change",
    }
    return mapping.get(value, value.replace("_", " ").title())


def humanize_lmt_type(value: str) -> str:
    mapping = {
        "collateral_transfer": "Collateral transfer",
        "priming_exchange": "Priming / uptier",
        "multistep": "Multistep LMT",
        "private_credit_restructuring": "Private-credit restructuring",
    }
    return mapping.get(value, value.replace("_", " ").title())


def build_non_accrual_snapshot(row: dict[str, str] | None) -> dict[str, str]:
    if not row:
        return {
            "headline": "No latest-batch non-accrual disclosure extracted yet",
            "display": "Pending",
            "note": "No current structured non-accrual field in the latest static extract.",
            "count_display": "Pending",
            "count_note": "Count disclosure not yet available.",
        }

    fv_pct = parse_optional_number(row.get("non_accrual_fv_pct"))
    cost_pct = parse_optional_number(row.get("non_accrual_cost_pct"))
    fv_amount = parse_optional_number(row.get("non_accrual_fv_usd"))
    cost_amount = parse_optional_number(row.get("non_accrual_cost_usd"))
    count = parse_optional_number(row.get("non_accrual_count"))
    count_basis = basis_label(row.get("non_accrual_count_basis", ""))

    if fv_pct is not None:
        note = basis_label(row.get("non_accrual_fv_pct_basis", ""))
        display = format_pct(fv_pct)
        headline = f"Non-accrual at {display} {note}"
    elif cost_pct is not None:
        note = basis_label(row.get("non_accrual_cost_pct_basis", ""))
        display = format_pct(cost_pct)
        headline = f"Non-accrual at {display} {note}"
    elif fv_amount is not None:
        note = basis_label(row.get("non_accrual_fv_usd_basis", ""))
        display = format_millions(fv_amount)
        headline = f"Reported non-accrual fair value {display}"
    elif cost_amount is not None:
        note = basis_label(row.get("non_accrual_cost_usd_basis", ""))
        display = format_millions(cost_amount)
        headline = f"Reported non-accrual cost {display}"
    else:
        note = "No latest-batch non-accrual field extracted."
        display = "Pending"
        headline = "No latest-batch non-accrual disclosure extracted yet"

    count_display = format_count(count)
    count_note = count_basis if count is not None else "Count disclosure not yet available."
    return {
        "headline": headline,
        "display": display,
        "note": note,
        "count_display": count_display,
        "count_note": count_note,
    }


def build_earnings_quality_profile(row: dict[str, str] | None) -> dict[str, object]:
    if not row:
        stage = stage_payload("Next build", "next")
        return {
            "stage": stage,
            "headline": "No latest-batch PIK or non-accrual field extracted yet",
            "detail": "This BDC still needs a cleaner earnings-quality extraction pass.",
            "metrics": [
                "PIK share: pending",
                "PIK income: pending",
                "Non-accrual snapshot: pending",
            ],
            "miniCards": [
                {
                    "label": "Reported PIK Share",
                    "value": "Pending",
                    "note": "No latest-batch field extracted yet",
                },
                {
                    "label": "Non-Accrual Snapshot",
                    "value": "Pending",
                    "note": "No latest-batch field extracted yet",
                },
            ],
            "snapshot": {
                "pikSharePct": None,
                "pikIncomeUsd": None,
                "nonAccrualPct": None,
                "hasPositiveNonAccrual": False,
            },
        }

    pik_share = parse_optional_number(row.get("pik_share_pct"))
    pik_income = parse_optional_number(row.get("pik_income_usd"))
    non_accrual_fv_pct = parse_optional_number(row.get("non_accrual_fv_pct"))
    non_accrual_cost_pct = parse_optional_number(row.get("non_accrual_cost_pct"))
    non_accrual_primary_pct = non_accrual_fv_pct if non_accrual_fv_pct is not None else non_accrual_cost_pct
    non_accrual = build_non_accrual_snapshot(row)
    has_any = any(
        value is not None
        for value in (
            pik_share,
            pik_income,
            parse_optional_number(row.get("non_accrual_fv_pct")),
            parse_optional_number(row.get("non_accrual_cost_pct")),
            parse_optional_number(row.get("non_accrual_fv_usd")),
            parse_optional_number(row.get("non_accrual_cost_usd")),
            parse_optional_number(row.get("non_accrual_count")),
        )
    )
    stage = stage_payload("Partial", "partial") if has_any else stage_payload("Next build", "next")

    if pik_share is not None:
        pik_headline = f"Reported PIK share {format_pct(pik_share)} {basis_label(row.get('pik_share_pct_basis', ''))}"
    elif pik_income is not None:
        pik_headline = f"Reported PIK income {format_millions(pik_income)}"
    else:
        pik_headline = "No latest-batch PIK share extracted yet"

    detail = (
        "Uses the latest structured filing only. Shares are direct when disclosed and otherwise derived from reported PIK and income proxy fields."
    )
    metrics = [
        f"PIK share: {format_pct(pik_share)}",
        f"PIK income: {format_millions(pik_income)}",
        f"Non-accrual: {non_accrual['display']}",
        f"Non-accrual count: {non_accrual['count_display']}",
    ]
    mini_cards = [
        {
            "label": "Reported PIK Share",
            "value": format_pct(pik_share),
            "note": basis_label(row.get("pik_share_pct_basis", "")) if pik_share is not None else "Pending",
        },
        {
            "label": "Non-Accrual Snapshot",
            "value": non_accrual["display"],
            "note": non_accrual["note"],
        },
    ]
    return {
        "stage": stage,
        "headline": pik_headline,
        "detail": detail,
        "metrics": metrics,
        "miniCards": mini_cards,
        "nonAccrualHeadline": non_accrual["headline"],
        "snapshot": {
            "pikSharePct": round2(pik_share) if pik_share is not None else None,
            "pikIncomeUsd": round2(pik_income) if pik_income is not None else None,
            "nonAccrualPct": round2(non_accrual_primary_pct) if non_accrual_primary_pct is not None else None,
            "hasPositiveNonAccrual": row.get("non_accrual_positive_flag") == "1",
        },
    }


def build_maturity_profile(summary_row: dict[str, str] | None, position_rows: list[dict[str, str]]) -> dict[str, object]:
    if not summary_row:
        stage = stage_payload("Next build", "next")
        return {
            "stage": stage,
            "headline": "No structured maturity dates extracted in the latest filing",
            "detail": "This module is live, but the selected filing does not yet expose usable structured maturity data.",
            "metrics": [
                "Maturity coverage: pending",
                "12m wall: pending",
                "24m wall: pending",
            ],
            "miniCards": [
                {
                    "label": "Maturity Coverage",
                    "value": "Pending",
                    "note": "No structured maturity fields extracted",
                },
                {
                    "label": "24m Wall",
                    "value": "Pending",
                    "note": "No structured maturity fields extracted",
                },
            ],
            "topMaturities": [],
            "snapshot": {
                "coveragePct": None,
                "wall12mPct": None,
                "wall24mPct": None,
                "maturedPct": None,
            },
        }

    coverage = parse_optional_number(summary_row.get("maturity_coverage_pct"))
    wall_12m = parse_optional_number(summary_row.get("wall_12m_share_pct"))
    wall_24m = parse_optional_number(summary_row.get("wall_24m_share_pct"))
    matured = parse_optional_number(summary_row.get("matured_or_past_due_share_pct"))
    weighted_years = parse_optional_number(summary_row.get("weighted_avg_years_to_maturity"))
    next_maturity_date = summary_row.get("next_maturity_date", "")

    if coverage is not None and coverage > 0:
        stage = stage_payload("Partial", "partial")
        headline = f"12m wall {format_pct(wall_12m)} / 24m wall {format_pct(wall_24m)} of maturity-tagged fair value"
        detail = (
            f"Current filing exposes structured maturity dates on {format_pct(coverage)} of extracted instrument fair value. "
            "This is a maturity-wall proxy, not an amend-and-extend history."
        )
    else:
        stage = stage_payload("Partial", "partial")
        headline = "No structured maturity dates extracted in the latest filing"
        detail = "The current filing does not expose instrument-level maturity dates in a usable structured form."

    ranked_positions = sorted(
        [
            row
            for row in position_rows
            if row.get("maturity_date")
            and row.get("maturity_bucket") in {"matured_or_past_due", "within_12m", "within_24m"}
        ],
        key=lambda row: (
            row.get("maturity_date", ""),
            -(parse_optional_number(row.get("fair_value")) or 0.0),
        ),
    )[:8]

    top_maturities = [
        {
            "label": row.get("instrument_label_short", row.get("instrument_label", "")),
            "fullLabel": row.get("instrument_label", ""),
            "maturityDate": row.get("maturity_date", ""),
            "fairValueMm": round2((parse_optional_number(row.get("fair_value")) or 0.0) / 1_000_000),
            "bucket": row.get("maturity_bucket", "unknown"),
        }
        for row in ranked_positions
    ]

    return {
        "stage": stage,
        "headline": headline,
        "detail": detail,
        "metrics": [
            f"Maturity coverage: {format_pct(coverage)}",
            f"12m wall: {format_pct(wall_12m)}",
            f"24m wall: {format_pct(wall_24m)}",
            f"Weighted avg maturity: {format_years(weighted_years)}",
            f"Matured / past due: {format_pct(matured)}",
            f"Next maturity date: {next_maturity_date or 'Pending'}",
        ],
        "miniCards": [
            {
                "label": "Maturity Coverage",
                "value": format_pct(coverage),
                "note": "Share of extracted instrument fair value with a structured maturity date",
            },
            {
                "label": "24m Wall",
                "value": format_pct(wall_24m),
                "note": "As a share of maturity-tagged fair value",
            },
        ],
        "topMaturities": top_maturities,
        "snapshot": {
            "coveragePct": round2(coverage) if coverage is not None else None,
            "wall12mPct": round2(wall_12m) if wall_12m is not None else None,
            "wall24mPct": round2(wall_24m) if wall_24m is not None else None,
            "maturedPct": round2(matured) if matured is not None else None,
        },
    }


def build_earnings_quality_overview(rows: list[dict[str, str]]) -> dict[str, object]:
    public_rows = [row for row in rows if row["classification"] == "public_traded"]
    pik_share_rows = [row for row in public_rows if parse_optional_number(row.get("pik_share_pct")) is not None]
    non_accrual_rows = [row for row in public_rows if row.get("non_accrual_disclosed_flag") == "1"]
    non_accrual_positive_rows = [row for row in public_rows if row.get("non_accrual_positive_flag") == "1"]

    pik_share_values = [parse_optional_number(row.get("pik_share_pct")) for row in pik_share_rows]
    pik_share_values = [value for value in pik_share_values if value is not None]
    pik_leaders = []
    for row in sorted(
        pik_share_rows,
        key=lambda item: parse_optional_number(item.get("pik_share_pct")) or 0,
        reverse=True,
    )[:6]:
        value = parse_optional_number(row.get("pik_share_pct"))
        pik_leaders.append(
            {
                "ticker": row["ticker"],
                "bdcName": row["name"],
                "value": format_pct(value),
                "detail": basis_label(row.get("pik_share_pct_basis", "")),
            }
        )

    non_accrual_leaders = []
    ranked_non_accrual_rows = sorted(
        non_accrual_rows,
        key=lambda item: (
            parse_optional_number(item.get("non_accrual_fv_pct")) or 0,
            parse_optional_number(item.get("non_accrual_cost_pct")) or 0,
            parse_optional_number(item.get("non_accrual_fv_usd")) or 0,
            parse_optional_number(item.get("non_accrual_cost_usd")) or 0,
            parse_optional_number(item.get("non_accrual_count")) or 0,
        ),
        reverse=True,
    )
    for row in ranked_non_accrual_rows[:6]:
        snapshot = build_non_accrual_snapshot(row)
        non_accrual_leaders.append(
            {
                "ticker": row["ticker"],
                "bdcName": row["name"],
                "value": snapshot["display"],
                "detail": snapshot["note"],
            }
        )

    return {
        "summaryCards": [
            {
                "label": "Public PIK Coverage",
                "value": f"{sum(row['pik_disclosed_flag'] == '1' for row in public_rows)} / {len(public_rows)}",
                "detail": "Public BDCs with a latest-batch PIK field",
            },
            {
                "label": "Public Non-Accrual Coverage",
                "value": f"{len(non_accrual_rows)} / {len(public_rows)}",
                "detail": "Public BDCs with a latest-batch non-accrual field",
            },
            {
                "label": "Median Reported PIK Share",
                "value": format_pct(median(pik_share_values)),
                "detail": f"Across {len(pik_share_values)} public BDCs with a reported or derived share",
            },
            {
                "label": "Positive Non-Accrual Flags",
                "value": str(len(non_accrual_positive_rows)),
                "detail": "Public BDCs with a positive non-accrual metric in the latest batch",
            },
        ],
        "pikLeaders": pik_leaders,
        "nonAccrualLeaders": non_accrual_leaders,
        "coverageNote": (
            "Latest-batch earnings quality is built from SEC num.tsv facts. Direct percentage tags are used when disclosed; otherwise PIK share is derived from reported PIK income and the largest unsegmented current-period income fact."
        ),
        "pikShareCount": len(pik_share_values),
        "pikShareMedian": round2(median(pik_share_values) or 0.0),
        "nonAccrualCoverageCount": len(non_accrual_rows),
        "positiveNonAccrualCount": len(non_accrual_positive_rows),
        "maxPikLeader": pik_leaders[0] if pik_leaders else None,
        "maxNonAccrualLeader": non_accrual_leaders[0] if non_accrual_leaders else None,
    }


def build_maturity_overview(rows: list[dict[str, str]]) -> dict[str, object]:
    public_rows = [row for row in rows if row["classification"] == "public_traded"]
    covered_rows = [row for row in public_rows if (parse_optional_number(row.get("maturity_coverage_pct")) or 0) > 0]
    qualified_rows = [row for row in public_rows if (parse_optional_number(row.get("maturity_coverage_pct")) or 0) >= 50]

    median_coverage = median(
        [parse_optional_number(row.get("maturity_coverage_pct")) or 0 for row in qualified_rows]
    )
    median_12m = median(
        [parse_optional_number(row.get("wall_12m_share_pct")) or 0 for row in qualified_rows]
    )
    median_24m = median(
        [parse_optional_number(row.get("wall_24m_share_pct")) or 0 for row in qualified_rows]
    )

    high_12m = []
    for row in sorted(
        qualified_rows,
        key=lambda item: parse_optional_number(item.get("wall_12m_share_pct")) or 0,
        reverse=True,
    )[:6]:
        high_12m.append(
            {
                "ticker": row["ticker"],
                "bdcName": row["bdc_name"],
                "value": format_pct(parse_optional_number(row.get("wall_12m_share_pct"))),
                "detail": f"coverage {format_pct(parse_optional_number(row.get('maturity_coverage_pct')))}",
            }
        )

    high_24m = []
    for row in sorted(
        qualified_rows,
        key=lambda item: parse_optional_number(item.get("wall_24m_share_pct")) or 0,
        reverse=True,
    )[:6]:
        high_24m.append(
            {
                "ticker": row["ticker"],
                "bdcName": row["bdc_name"],
                "value": format_pct(parse_optional_number(row.get("wall_24m_share_pct"))),
                "detail": f"coverage {format_pct(parse_optional_number(row.get('maturity_coverage_pct')))}",
            }
        )

    return {
        "summaryCards": [
            {
                "label": "Public Maturity Coverage",
                "value": f"{len(covered_rows)} / {len(public_rows)}",
                "detail": "Public BDCs with any structured maturity-tagged instrument fair value",
            },
            {
                "label": "Coverage-Qualified Names",
                "value": f"{len(qualified_rows)} / {len(public_rows)}",
                "detail": "Public BDCs with at least 50% maturity coverage by extracted instrument fair value",
            },
            {
                "label": "Median Qualified 12m Wall",
                "value": format_pct(median_12m),
                "detail": "As a share of maturity-tagged fair value",
            },
            {
                "label": "Median Qualified 24m Wall",
                "value": format_pct(median_24m),
                "detail": "As a share of maturity-tagged fair value",
            },
        ],
        "high12mWall": high_12m,
        "high24mWall": high_24m,
        "coverageNote": (
            "Latest-batch maturity and refinance pressure is derived from current-period SOI rows with positive economics and a structured Investment Maturity Date. Leaderboards are limited to names with at least 50% maturity coverage by extracted instrument fair value."
        ),
        "coveredCount": len(covered_rows),
        "qualifiedCount": len(qualified_rows),
        "medianCoveragePct": round2(median_coverage or 0.0),
        "median12mWallPct": round2(median_12m or 0.0),
        "median24mWallPct": round2(median_24m or 0.0),
    }


def build_rollforward_overview(rows: list[dict[str, str]]) -> dict[str, object]:
    public_rows = list(rows)
    extension_like_values: list[float] = []
    remains_values: list[float] = []
    avg_extension_values: list[float] = []

    for row in public_rows:
        extension_like = (parse_optional_number(row.get("extension_share_pct")) or 0.0) + (
            parse_optional_number(row.get("extension_and_repricing_share_pct")) or 0.0
        )
        remains = parse_optional_number(row.get("remains_near_term_share_pct")) or 0.0
        avg_extension = parse_optional_number(row.get("avg_extension_year_delta"))
        extension_like_values.append(extension_like)
        remains_values.append(remains)
        if avg_extension and avg_extension > 0:
            avg_extension_values.append(avg_extension)

    extension_leaders = []
    for row in sorted(
        public_rows,
        key=lambda item: (
            (parse_optional_number(item.get("extension_share_pct")) or 0.0)
            + (parse_optional_number(item.get("extension_and_repricing_share_pct")) or 0.0)
        ),
        reverse=True,
    )[:6]:
        extension_like = (parse_optional_number(row.get("extension_share_pct")) or 0.0) + (
            parse_optional_number(row.get("extension_and_repricing_share_pct")) or 0.0
        )
        extension_leaders.append(
            {
                "ticker": row["ticker"],
                "bdcName": row["bdc_name"],
                "value": format_pct(extension_like),
                "detail": (
                    f"{row.get('event_count', '0')} events linked / avg extension {format_years(parse_optional_number(row.get('avg_extension_year_delta')))}"
                ),
            }
        )

    remains_leaders = []
    for row in sorted(
        public_rows,
        key=lambda item: parse_optional_number(item.get("remains_near_term_share_pct")) or 0.0,
        reverse=True,
    )[:6]:
        remains_leaders.append(
            {
                "ticker": row["ticker"],
                "bdcName": row["bdc_name"],
                "value": format_pct(parse_optional_number(row.get("remains_near_term_share_pct"))),
                "detail": f"{row.get('event_count', '0')} events linked",
            }
        )

    total_events = sum(int(row.get("event_count", "0") or 0) for row in public_rows)
    total_near_term_fv = sum(parse_number(row.get("near_term_fv_total")) for row in public_rows)

    return {
        "summaryCards": [
            {
                "label": "Names With Linked History",
                "value": str(len(public_rows)),
                "detail": "Public BDCs with at least one linked near-term roll-forward event from 2025q1 to 2026_02",
            },
            {
                "label": "Linked Near-Term Events",
                "value": str(total_events),
                "detail": f"Across {format_currency_compact(total_near_term_fv)} of historically near-term fair value",
            },
            {
                "label": "Median Extension-Like Share",
                "value": format_pct(median(extension_like_values)),
                "detail": "Extension plus extension-and-repricing as a share of historically near-term fair value",
            },
            {
                "label": "Median Still Near-Term Share",
                "value": format_pct(median(remains_values)),
                "detail": "Historically near-term fair value that still remained near-term one quarter later",
            },
        ],
        "extensionLeaders": extension_leaders,
        "remainsLeaders": remains_leaders,
        "coverageNote": (
            "Roll-forward history links adjacent SEC BDC SOI batches from 2025q1 through 2026_02. Exact normalized base-key matches are treated as high-confidence; fuzzy matches are demoted to rolled-to-new-instrument rather than assumed to be a clean extension."
        ),
        "coveredCount": len(public_rows),
        "eventCount": total_events,
        "medianExtensionLikeSharePct": round2(median(extension_like_values) or 0.0),
        "medianRemainsSharePct": round2(median(remains_values) or 0.0),
        "medianAvgExtensionYears": round2(median(avg_extension_values) or 0.0),
    }


def build_rollforward_profile(
    summary_row: dict[str, str] | None,
    event_rows: list[dict[str, str]],
) -> dict[str, object]:
    if not summary_row:
        stage = stage_payload("Next build", "next")
        return {
            "stage": stage,
            "headline": "No linked roll-forward history is available yet",
            "detail": "This BDC does not yet have enough linked near-term history in the current event engine.",
            "metrics": [
                "Linked events: pending",
                "Extension-like share: pending",
                "Repaid / exited share: pending",
                "Still near-term share: pending",
            ],
            "miniCards": [
                {
                    "label": "Extension-Like Share",
                    "value": "Pending",
                    "note": "No linked history yet",
                },
                {
                    "label": "Still Near-Term",
                    "value": "Pending",
                    "note": "No linked history yet",
                },
            ],
            "recentEvents": [],
            "snapshot": {
                "eventCount": 0,
                "extensionLikeSharePct": None,
                "repricedAnySharePct": None,
                "repaidSharePct": None,
                "remainsSharePct": None,
                "avgExtensionYears": None,
            },
        }

    extension_share = parse_optional_number(summary_row.get("extension_share_pct")) or 0.0
    extension_and_repricing_share = (
        parse_optional_number(summary_row.get("extension_and_repricing_share_pct")) or 0.0
    )
    extension_like_share = extension_share + extension_and_repricing_share
    repriced_only_share = parse_optional_number(summary_row.get("repriced_only_share_pct")) or 0.0
    repriced_any_share = repriced_only_share + extension_and_repricing_share
    repaid_share = parse_optional_number(summary_row.get("repaid_or_exited_share_pct")) or 0.0
    remains_share = parse_optional_number(summary_row.get("remains_near_term_share_pct")) or 0.0
    avg_extension_years = parse_optional_number(summary_row.get("avg_extension_year_delta"))
    event_count = int(summary_row.get("event_count", "0") or 0)
    near_term_total = parse_optional_number(summary_row.get("near_term_fv_total"))

    stage = stage_payload("History live", "partial") if event_count else stage_payload("Next build", "next")
    headline = (
        f"{format_pct(extension_like_share)} extension-like / {format_pct(repaid_share)} repaid-exited / {format_pct(remains_share)} still near-term"
    )
    detail = (
        "Links adjacent quarterly SEC BDC batches from 2025q1 through 2026_02. Same base-key matches are treated as high-confidence. "
        "Token-overlap matches are shown as rolled-to-new-instrument to avoid false precision."
    )

    ranked_events = sorted(
        event_rows,
        key=lambda row: (
            row.get("to_period", ""),
            row.get("from_period", ""),
            parse_optional_number(row.get("current_near_term_fv")) or 0.0,
        ),
        reverse=True,
    )[:8]

    recent_events = []
    for row in ranked_events:
        maturity_delta = parse_optional_number(row.get("maturity_year_delta"))
        rate_delta = parse_optional_number(row.get("interest_rate_delta"))
        spread_delta = parse_optional_number(row.get("spread_delta"))
        delta_parts: list[str] = []
        if maturity_delta is not None and abs(maturity_delta) > 0.01:
            delta_parts.append(f"term {format_years(maturity_delta)}")
        if rate_delta is not None and abs(rate_delta) >= 0.0005:
            delta_parts.append(f"rate {format_bps(rate_delta)}")
        if spread_delta is not None and abs(spread_delta) >= 0.0005:
            delta_parts.append(f"spread {format_bps(spread_delta)}")
        recent_events.append(
            {
                "label": truncate_text(row.get("display_label", "")),
                "fullLabel": row.get("display_label", ""),
                "window": f"{row.get('from_period', '')} -> {row.get('to_period', '')}",
                "outcome": humanize_event_type(row.get("event_type", "")),
                "fairValueDisplay": format_millions(parse_optional_number(row.get("current_near_term_fv"))),
                "deltaDisplay": " / ".join(delta_parts) if delta_parts else "No material delta extracted",
                "confidence": row.get("confidence", "").title() or "Pending",
            }
        )

    return {
        "stage": stage,
        "headline": headline,
        "detail": detail,
        "metrics": [
            f"Linked events: {event_count}",
            f"Historically near-term fair value: {format_currency_compact(near_term_total)}",
            f"Extension-like share: {format_pct(extension_like_share)}",
            f"Any repricing share: {format_pct(repriced_any_share)}",
            f"Repaid / exited share: {format_pct(repaid_share)}",
            f"Still near-term share: {format_pct(remains_share)}",
            f"Avg extension delta: {format_years(avg_extension_years)}",
        ],
        "miniCards": [
            {
                "label": "Extension-Like Share",
                "value": format_pct(extension_like_share),
                "note": "Extension plus extension-and-repricing",
            },
            {
                "label": "Still Near-Term",
                "value": format_pct(remains_share),
                "note": "Near-term positions that stayed near-term one quarter later",
            },
        ],
        "recentEvents": recent_events,
        "snapshot": {
            "eventCount": event_count,
            "extensionLikeSharePct": round2(extension_like_share),
            "repricedAnySharePct": round2(repriced_any_share),
            "repaidSharePct": round2(repaid_share),
            "remainsSharePct": round2(remains_share),
            "avgExtensionYears": round2(avg_extension_years) if avg_extension_years is not None else None,
        },
    }


def build_documentation_lmt_overview(
    signal_rows: list[dict[str, str]],
    summary_rows: list[dict[str, str]],
    public_count: int,
) -> dict[str, object]:
    signals_by_id = {row["signal_id"]: row for row in signal_rows}
    matched_count = len(summary_rows)
    matched_total_fv = sum(parse_number(row.get("matched_fair_value")) for row in summary_rows)

    signal_table = [
        {
            "label": row["label"],
            "value": row["value"],
            "detail": row["detail"],
            "source": f"{row['source_label']} ({row['source_date']})",
        }
        for row in signal_rows
    ]

    exposure_leaders = []
    for row in summary_rows[:6]:
        worst_hit = parse_optional_number(row.get("worst_recovery_change_pct"))
        worst_hit_display = (
            format_points(worst_hit) if worst_hit is not None and worst_hit != 0 else "Watchlist only"
        )
        exposure_leaders.append(
            {
                "ticker": row["ticker"],
                "bdcName": row["bdc_name"],
                "value": format_pct(parse_optional_number(row.get("matched_visible_share_pct"))),
                "detail": (
                    f"{row.get('matched_case_count', '0')} cases / top match {row.get('top_current_match', '')} / worst hit {worst_hit_display}"
                ),
            }
        )

    return {
        "summaryCards": [
            {
                "label": "Agreement Review Base",
                "value": signals_by_id["agreements_reviewed"]["value"],
                "detail": signals_by_id["agreements_reviewed"]["detail"],
            },
            {
                "label": "Median SD Duration",
                "value": signals_by_id["sd_median_duration"]["value"],
                "detail": signals_by_id["sd_median_duration"]["detail"],
            },
            {
                "label": "Repeat SD Share",
                "value": signals_by_id["sd_repeat_default"]["value"],
                "detail": signals_by_id["sd_repeat_default"]["detail"],
            },
            {
                "label": "Public Watchlist Matches",
                "value": f"{matched_count} / {public_count}",
                "detail": f"{format_currency_compact(matched_total_fv)} of current visible fair value across matched names",
            },
        ],
        "signalRows": signal_table,
        "exposureLeaders": exposure_leaders,
        "coverageNote": (
            "Documentation and LMT uses a market-level research overlay plus a current BDC watchlist intersection. The market signals come from selected S&P, Morgan Stanley, and related private-credit research. Single-name outputs show current borrower intersections with known LMT / selective-default cases, not a covenant-by-covenant audit."
        ),
        "matchedBdcCount": matched_count,
        "matchedTotalFairValue": round2(matched_total_fv),
        "signalCount": len(signal_rows),
    }


def build_documentation_lmt_profile(
    summary_row: dict[str, str] | None,
    match_rows: list[dict[str, str]],
) -> dict[str, object]:
    base_detail = (
        "This is a structured overlay built from current borrower positions intersected with a known LMT / selective-default watchlist compiled from credit research. It is not a full covenant audit."
    )

    if not summary_row:
        stage = stage_payload("Overlay live", "partial")
        return {
            "stage": stage,
            "headline": "No current watchlist match in the visible borrower extract",
            "detail": base_detail,
            "metrics": [
                "Watchlist exposure: 0.00%",
                "Matched issuers: 0",
                "Matched cases: 0",
                "Absence of matches does not imply low documentation risk",
            ],
            "miniCards": [
                {
                    "label": "Watchlist Exposure",
                    "value": "0.00%",
                    "note": "Of visible borrower fair value",
                },
                {
                    "label": "Matched Cases",
                    "value": "0",
                    "note": "Known LMT / SD watchlist cases",
                },
            ],
            "matchCases": [],
            "snapshot": {
                "matchedSharePct": 0.0,
                "matchedIssuers": 0,
                "matchedCases": 0,
                "highImpactCases": 0,
                "worstRecoveryChangePct": None,
            },
        }

    matched_share = parse_optional_number(summary_row.get("matched_visible_share_pct")) or 0.0
    matched_fv = parse_optional_number(summary_row.get("matched_fair_value"))
    matched_issuers = summary_row.get("matched_issuer_count", "0")
    matched_cases = summary_row.get("matched_case_count", "0")
    high_impact_cases = summary_row.get("high_impact_case_count", "0")
    worst_hit = parse_optional_number(summary_row.get("worst_recovery_change_pct"))

    ranked_matches = sorted(
        match_rows,
        key=lambda row: (
            parse_optional_number(row.get("matched_fair_value")) or 0.0,
            -(parse_optional_number(row.get("recovery_change_pct")) or 0.0),
            row.get("event_date", ""),
        ),
        reverse=True,
    )[:8]

    match_cases = [
        {
            "issuer": row.get("canonical_issuer", ""),
            "caseType": humanize_lmt_type(row.get("lmt_type", "")),
            "eventDate": row.get("event_date", ""),
            "recoveryHit": (
                format_points(parse_optional_number(row.get("recovery_change_pct")))
                if parse_optional_number(row.get("recovery_change_pct")) is not None
                else "Watchlist only"
            ),
            "source": row.get("source_label", ""),
        }
        for row in ranked_matches
    ]

    return {
        "stage": stage_payload("Watchlist live", "partial"),
        "headline": f"{matched_issuers} current watchlist issuers / {format_pct(matched_share)} of visible fair value",
        "detail": base_detail,
        "metrics": [
            f"Matched issuers: {matched_issuers}",
            f"Matched cases: {matched_cases}",
            f"High-impact cases: {high_impact_cases}",
            f"Matched fair value: {format_currency_compact(matched_fv)}",
            f"Visible FV share: {format_pct(matched_share)}",
            f"Worst observed recovery hit: {format_points(worst_hit) if worst_hit is not None and worst_hit != 0 else 'Watchlist only'}",
        ],
        "miniCards": [
            {
                "label": "Watchlist Exposure",
                "value": format_pct(matched_share),
                "note": "Of visible borrower fair value",
            },
            {
                "label": "Matched Cases",
                "value": str(matched_cases),
                "note": "Known LMT / SD cases in the current extract",
            },
        ],
        "matchCases": match_cases,
        "snapshot": {
            "matchedSharePct": round2(matched_share),
            "matchedIssuers": int(matched_issuers),
            "matchedCases": int(matched_cases),
            "highImpactCases": int(high_impact_cases),
            "worstRecoveryChangePct": round2(worst_hit) if worst_hit is not None else None,
        },
    }


def risk_architecture(
    earnings_quality: dict[str, object],
    maturity_overview: dict[str, object],
    rollforward_overview: dict[str, object],
    documentation_lmt_overview: dict[str, object],
) -> list[dict[str, object]]:
    return [
        {
            "name": "Portfolio Concentration",
            "stage": stage_payload("Live now", "live"),
            "summary": "Crowding and concentration are already measurable in the current static build.",
            "metrics": [
                "Sector exposure",
                "Top sector share",
                "Top 10 visible borrower share",
                "Cross-BDC crowding score",
            ],
        },
        {
            "name": "Loan Economics",
            "stage": stage_payload("Partial", "partial"),
            "summary": "We need cleaner instrument-level normalization to make lien, spread, and rate mix usable.",
            "metrics": [
                "First-lien / second-lien mix",
                "Cash-pay vs PIK",
                "Floating vs fixed",
                "All-in spread / yield",
            ],
        },
        {
            "name": "Earnings Quality",
            "stage": stage_payload("Partial", "partial"),
            "summary": (
                f"Latest-batch PIK share is now available for {earnings_quality['pikShareCount']} public BDCs and "
                f"some form of non-accrual disclosure is available for {earnings_quality['nonAccrualCoverageCount']}."
            ),
            "metrics": [
                f"Median public PIK share: {format_pct(earnings_quality['pikShareMedian'])}",
                f"Positive non-accrual flags: {earnings_quality['positiveNonAccrualCount']}",
                "PIK income share",
                "Non-accrual fair value / cost / count",
            ],
        },
        {
            "name": "Borrower Credit Quality",
            "stage": stage_payload("Next build", "next"),
            "summary": "Borrower leverage and coverage are critical to separate stable portfolios from fragile ones.",
            "metrics": [
                "Net leverage",
                "Interest coverage",
                "Tail cohort share",
                "EBITDA / earnings trend",
            ],
        },
        {
            "name": "Maturity And Refinance Risk",
            "stage": stage_payload("Partial", "partial"),
            "summary": (
                f"Latest-batch structured maturity dates are usable for {maturity_overview['coveredCount']} public BDCs, "
                f"with {maturity_overview['qualifiedCount']} names above the 50% coverage threshold. "
                f"Historical roll-forward history is now linked for {rollforward_overview['coveredCount']} public BDCs."
            ),
            "metrics": [
                f"Median qualified 12m wall: {format_pct(maturity_overview['median12mWallPct'])}",
                f"Median qualified 24m wall: {format_pct(maturity_overview['median24mWallPct'])}",
                f"Median extension-like share: {format_pct(rollforward_overview['medianExtensionLikeSharePct'])}",
                f"Median still near-term share: {format_pct(rollforward_overview['medianRemainsSharePct'])}",
            ],
        },
        {
            "name": "Documentation Quality",
            "stage": stage_payload("Partial", "partial"),
            "summary": (
                "Market-level documentation signals are now live, including "
                f"{documentation_lmt_overview['signalCount']} curated research markers and a "
                f"{documentation_lmt_overview['matchedBdcCount']}-name current watchlist overlay."
            ),
            "metrics": [
                "1,000+ private-credit agreements reviewed",
                "22 BSL-to-private crossovers reviewed",
                "Maintenance-covenant prevalence still matters most below the upper middle market",
                "Single-name output remains a watchlist overlay, not a covenant audit",
            ],
        },
        {
            "name": "Distress And LMT Risk",
            "stage": stage_payload("Partial", "partial"),
            "summary": (
                "Market-level SD and LMT indicators are now live, and current borrower intersections with known cases are visible in the single-name workbench."
            ),
            "metrics": [
                "Median SD duration: 10 days",
                "Repeat SD share: 27%",
                "Direct-lending implied recoveries: 56 pts vs. 57 pts in BSL",
                f"Current public watchlist matches: {documentation_lmt_overview['matchedBdcCount']}",
            ],
        },
        {
            "name": "Valuation And Mispricing",
            "stage": stage_payload("Next build", "next"),
            "summary": "The final screen should combine portfolio quality, earnings quality, and market discount.",
            "metrics": [
                "Price / NAV",
                "Dividend cover ex-PIK",
                "Loan mark trend",
                "Strategy-adjusted peer discount",
            ],
        },
    ]


def screening_framework() -> dict[str, object]:
    return {
        "title": "What could qualify as potentially mispriced",
        "bullets": [
            "A BDC with manageable concentration, conservative marks, and cleaner earnings quality than peers, yet a deeper market discount than its fundamentals justify.",
            "A lender exposed to crowded sectors, but with better borrower quality, stronger documentation, and lower latent stress than the market assumes.",
            "A name where market sentiment is weak, but non-accruals, PIK dependence, maturity pressure, and liability-management vulnerability remain better than strategy peers.",
        ],
    }


def product_philosophy() -> list[dict[str, str]]:
    return [
        {
            "title": "Productized Information",
            "summary": "The output should be a usable decision surface, not a nicer report.",
        },
        {
            "title": "Progressive Disclosure",
            "summary": "Show context first, then let the viewer drill from market map into screening and underwriting.",
        },
        {
            "title": "Differentiated Perspective",
            "summary": "The value is not raw BDC data. The value is the point of view on crowding, quality, and refinance behavior.",
        },
        {
            "title": "Need Proof",
            "summary": "Human judgment still owns the last mile, so the product must separate edge, risk, and what still needs validation.",
        },
    ]


def strategy_label(value: str) -> str:
    return value.replace("_", " ")


def build_screen_assessment(
    profile: dict[str, object],
    valuation_row: dict[str, str] | None,
    strategy_median_pnav: float | None,
    broad_median_pnav: float | None,
) -> dict[str, object]:
    if not valuation_row:
        return {
            "bucket": "Pending",
            "headline": "Valuation layer not yet attached",
            "bullPoints": ["No valuation snapshot has been attached to this BDC yet."],
            "bearPoints": ["Without a live price-to-NAV snapshot, the static build cannot judge mispricing."],
            "needProofPoints": ["Attach a price snapshot before trying to call this name cheap or expensive."],
            "riskScore": 0,
        }

    discount_pct = parse_optional_number(valuation_row.get("discount_to_nav_pct"))
    price_to_nav = parse_optional_number(valuation_row.get("price_to_nav"))
    dividend_yield_pct = parse_optional_number(valuation_row.get("dividend_yield_pct"))
    relative_strategy_discount_pct = (
        round2((strategy_median_pnav - price_to_nav) * 100)
        if strategy_median_pnav is not None and price_to_nav is not None
        else None
    )
    relative_broad_discount_pct = (
        round2((broad_median_pnav - price_to_nav) * 100)
        if broad_median_pnav is not None and price_to_nav is not None
        else None
    )

    bull_points: list[str] = []
    bear_points: list[str] = []
    need_proof_points: list[str] = []
    risk_score = 0
    valuation_points = 0
    quality_points = 0

    earnings = (profile.get("earningsQuality") or {}).get("snapshot", {})
    dividend_cover = (profile.get("dividendCoverageProfile") or {}).get("snapshot", {})
    maturity = (profile.get("maturityProfile") or {}).get("snapshot", {})
    history = (profile.get("rollforwardProfile") or {}).get("snapshot", {})
    docs = (profile.get("documentationLmtProfile") or {}).get("snapshot", {})
    crowding = (profile.get("crowdingProfile") or {}).get("snapshot", {})

    top_sector_share = float(profile.get("topSectorSharePct", 0) or 0)
    sector_hhi = float(profile.get("sectorHhi", 0) or 0)

    if discount_pct is not None and discount_pct >= 10:
        bull_points.append(f"The stock trades at a {format_pct(discount_pct)} discount to the latest reported NAV.")
        valuation_points += 2
    if discount_pct is not None and 15 <= discount_pct <= 35:
        valuation_points += 1
    if discount_pct is not None and discount_pct >= 40:
        bear_points.append("The discount is extreme enough that the market is likely pricing more than a simple sentiment gap.")
        risk_score += 2
    if relative_strategy_discount_pct is not None and relative_strategy_discount_pct >= 5:
        bull_points.append(
            f"It is cheaper than the same-strategy median by {format_gap_points(relative_strategy_discount_pct)} on P/NAV."
        )
        valuation_points += 1
        if relative_strategy_discount_pct >= 10:
            valuation_points += 1
    elif relative_strategy_discount_pct is not None and relative_strategy_discount_pct <= -5:
        bear_points.append(
            f"It already trades richer than the same-strategy median by {format_gap_points(abs(relative_strategy_discount_pct))}."
        )
        valuation_points -= 2

    pik_share = earnings.get("pikSharePct")
    if pik_share is not None and pik_share <= 5:
        bull_points.append(f"Reported PIK share is contained at {format_pct(pik_share)}.")
        quality_points += 1
    elif pik_share is not None and pik_share >= 10:
        bear_points.append(f"Reported PIK share is elevated at {format_pct(pik_share)}.")
        risk_score += 1
    else:
        need_proof_points.append("PIK quality is not obviously problematic, but it still needs same-strategy context.")

    if earnings.get("hasPositiveNonAccrual"):
        bear_points.append("The latest extract includes a positive non-accrual flag.")
        risk_score += 2
    else:
        bull_points.append("No positive non-accrual flag appears in the latest structured extract.")
        quality_points += 1

    ex_pik_cover = dividend_cover.get("exPikCoverageRatio")
    if ex_pik_cover is not None and ex_pik_cover >= 1.05:
        bull_points.append(f"Ex-PIK dividend coverage proxy holds at {round2(ex_pik_cover):.2f}x.")
        quality_points += 1
    elif ex_pik_cover is not None and ex_pik_cover < 0.95:
        bear_points.append(f"Ex-PIK dividend coverage proxy is weak at {round2(ex_pik_cover):.2f}x.")
        risk_score += 1
    else:
        need_proof_points.append("Dividend coverage still needs a deeper ex-PIK and special-distribution review.")

    wall_12m = maturity.get("wall12mPct")
    wall_24m = maturity.get("wall24mPct")
    if wall_12m is not None and wall_12m >= 10:
        bear_points.append(f"The 12m maturity wall is meaningful at {format_pct(wall_12m)} of covered fair value.")
        risk_score += 1
    elif wall_12m is not None:
        bull_points.append(f"The 12m maturity wall looks manageable at {format_pct(wall_12m)}.")
        if wall_12m <= 5:
            quality_points += 1
    else:
        need_proof_points.append("Structured maturity coverage is still too thin to make a hard refinance call.")

    if wall_24m is not None and wall_24m >= 25:
        bear_points.append(f"The 24m wall reaches {format_pct(wall_24m)}, so refinancing still matters soon.")
        risk_score += 1

    extension_like = history.get("extensionLikeSharePct")
    repaid_share = history.get("repaidSharePct")
    remains_share = history.get("remainsSharePct")
    if extension_like is not None and repaid_share is not None:
        if extension_like >= 30 and repaid_share <= 5:
            bear_points.append(
                f"Historical near-term pressure was mostly extended rather than cleared ({format_pct(extension_like)} extension-like vs {format_pct(repaid_share)} repaid / exited)."
            )
            risk_score += 1
        elif repaid_share >= 10:
            bull_points.append(f"A real share of prior pressure was cleared, with {format_pct(repaid_share)} repaid / exited.")
            quality_points += 1
    else:
        need_proof_points.append("Roll-forward history is still incomplete, so amend-and-extend behavior may be understated.")

    if remains_share is not None and remains_share >= 50:
        bear_points.append(f"{format_pct(remains_share)} of observed near-term positions stayed near-term one quarter later.")
        risk_score += 1

    overlap_share = crowding.get("overlapSharePct")
    if overlap_share is not None and overlap_share >= 40:
        bear_points.append(f"{format_pct(overlap_share)} of visible borrower fair value overlaps with other public BDCs.")
        risk_score += 1
    elif overlap_share is not None and overlap_share <= 20:
        bull_points.append(f"Cross-BDC overlap looks contained at {format_pct(overlap_share)} of visible borrower fair value.")
        quality_points += 1

    matched_cases = docs.get("matchedCases", 0) or 0
    matched_share = docs.get("matchedSharePct", 0) or 0
    high_impact_cases = docs.get("highImpactCases", 0) or 0
    if matched_cases:
        bear_points.append(
            f"Visible borrowers intersect with {matched_cases} known LMT / distress case(s), covering {format_pct(matched_share)} of visible fair value."
        )
        risk_score += 1
        if high_impact_cases:
            bear_points.append(f"{high_impact_cases} matched case(s) sit in the high-impact recovery bucket.")
            risk_score += 1
    else:
        bull_points.append("No current borrower overlap was found against the known LMT / distress watchlist.")

    if top_sector_share >= 30 or sector_hhi >= 1800:
        bear_points.append(
            f"Visible concentration is high, with {profile.get('topSectorName', 'the top sector')} at {format_pct(top_sector_share)} and sector HHI {sector_hhi}."
        )
        risk_score += 1
    else:
        bull_points.append(
            f"Visible concentration is not extreme: top sector share is {format_pct(top_sector_share)} and sector HHI is {sector_hhi}."
        )

    if dividend_yield_pct is not None and dividend_yield_pct >= 11:
        need_proof_points.append(
            f"Yield is elevated at {format_pct(dividend_yield_pct)}, so payout quality still needs dividend-coverage validation."
        )
        if dividend_yield_pct >= 14:
            risk_score += 1
    elif dividend_yield_pct is not None:
        bull_points.append(f"Indicative reported-distribution yield is {format_pct(dividend_yield_pct)}.")

    data_coverage_count = 0
    if pik_share is not None or earnings.get("hasPositiveNonAccrual"):
        data_coverage_count += 1
    if ex_pik_cover is not None:
        data_coverage_count += 1
    if wall_12m is not None or wall_24m is not None:
        data_coverage_count += 1
    if extension_like is not None or repaid_share is not None or remains_share is not None:
        data_coverage_count += 1
    if overlap_share is not None:
        data_coverage_count += 1
    if matched_cases or docs.get("matchedSharePct") is not None:
        data_coverage_count += 1

    if data_coverage_count >= 5:
        data_confidence = "High"
        confidence_penalty = 0
    elif data_coverage_count >= 3:
        data_confidence = "Medium"
        confidence_penalty = 1
    else:
        data_confidence = "Low"
        confidence_penalty = 2
        need_proof_points.append("Visible data coverage is still too thin to trust a cheap-looking discount on its own.")

    raw_shortlist_score = valuation_points + quality_points - risk_score - confidence_penalty
    shortlist_score = max(0, min(10, 5 + raw_shortlist_score))

    if discount_pct is None:
        bucket = "Pending"
        headline = "No usable valuation snapshot yet"
    elif (
        data_confidence != "Low"
        and
        discount_pct >= 12
        and discount_pct <= 35
        and (relative_strategy_discount_pct or 0) >= 5
        and risk_score <= 2
        and shortlist_score >= 7
    ):
        bucket = "Potentially Mispriced"
        headline = "Cheap versus NAV and peers, without obvious visible stress dominating the read"
    elif discount_pct >= 12 and (risk_score >= 4 or shortlist_score <= 3):
        bucket = "Cheapness Trap Risk"
        headline = "The discount is real, but visible stress signals are already hard to ignore"
    elif discount_pct >= 8:
        bucket = "Needs Proof"
        headline = "There is valuation support here, but the stress picture is still mixed"
    else:
        bucket = "Not Obviously Cheap"
        headline = "The name may be solid, but the current market discount is not large enough on this static view"

    if relative_broad_discount_pct is not None and abs(relative_broad_discount_pct) >= 5:
        need_proof_points.append(
            f"Versus the broad public BDC median, the P/NAV gap is {format_gap_points(abs(relative_broad_discount_pct))}; strategy context still matters more than broad context."
        )

    bull_points = bull_points[:4] or ["No clean bull case emerges from the current visible data."]
    bear_points = bear_points[:4] or ["No severe visible stress flag dominates the current static read."]
    need_proof_points = need_proof_points[:4] or ["The next step is still filing-level verification on borrower quality and terms."]

    return {
        "bucket": bucket,
        "headline": headline,
        "bullPoints": bull_points,
        "bearPoints": bear_points,
        "needProofPoints": need_proof_points,
        "riskScore": risk_score,
        "qualityPoints": quality_points,
        "valuationPoints": valuation_points,
        "shortlistScore": shortlist_score,
        "dataCoverageCount": data_coverage_count,
        "dataConfidence": data_confidence,
        "relativeStrategyDiscountPct": relative_strategy_discount_pct,
        "relativeBroadDiscountPct": relative_broad_discount_pct,
    }


def build_valuation_profile(
    row: dict[str, str] | None,
    strategy_median_pnav: float | None,
    broad_median_pnav: float | None,
    screen_assessment: dict[str, object],
) -> dict[str, object]:
    if not row:
        return {
            "stage": stage_payload("Next build", "next"),
            "headline": "No price-to-NAV snapshot attached yet",
            "detail": "This BDC still needs a market-price layer before the static build can judge mispricing.",
            "metrics": [
                "Price / NAV: pending",
                "Discount to NAV: pending",
                "Strategy median: pending",
            ],
            "miniCards": [
                {"label": "P / NAV", "value": "Pending", "note": "Valuation layer not attached"},
                {"label": "Discount To NAV", "value": "Pending", "note": "Valuation layer not attached"},
            ],
            "snapshot": {
                "price": None,
                "navPerShare": None,
                "priceToNav": None,
                "discountToNavPct": None,
                "dividendYieldPct": None,
                "relativeStrategyDiscountPct": None,
                "priceSource": "",
            },
        }

    price = parse_optional_number(row.get("current_price")) or parse_optional_number(row.get("valuation_price"))
    nav_per_share = parse_optional_number(row.get("nav_per_share"))
    price_to_nav = parse_optional_number(row.get("price_to_nav"))
    discount_pct = parse_optional_number(row.get("discount_to_nav_pct"))
    dividend_yield_pct = parse_optional_number(row.get("dividend_yield_pct"))
    relative_strategy_discount_pct = screen_assessment.get("relativeStrategyDiscountPct")
    relative_broad_discount_pct = screen_assessment.get("relativeBroadDiscountPct")
    price_source = row.get("price_source", "")
    price_asof = row.get("current_price_asof_utc", "")

    headline = f"P / NAV {round2(price_to_nav or 0):.2f}x / {format_pct(discount_pct)} discount to latest reported NAV"
    detail = (
        f"Price source: {price_source.replace('_', ' ')}"
        + (f" ({price_asof}). " if price_asof else ". ")
        + "NAV is the latest reported per-share value from the current SEC structured filing batch."
    )

    strategy_gap_text = (
        format_gap_points(relative_strategy_discount_pct)
        if isinstance(relative_strategy_discount_pct, (float, int))
        else "Pending"
    )
    broad_gap_text = (
        format_gap_points(relative_broad_discount_pct)
        if isinstance(relative_broad_discount_pct, (float, int))
        else "Pending"
    )

    metrics = [
        f"Price: ${round2(price or 0):.2f}",
        f"NAV / share: ${round2(nav_per_share or 0):.2f}",
        f"Discount to NAV: {format_pct(discount_pct)}",
        f"Same-strategy median P / NAV: {round2(strategy_median_pnav or 0):.2f}x" if strategy_median_pnav else "Same-strategy median P / NAV: Pending",
        f"Gap vs same-strategy median: {strategy_gap_text}",
        f"Gap vs broad BDC median: {broad_gap_text}",
    ]
    if dividend_yield_pct is not None:
        metrics.append(f"Indicative reported-distribution yield: {format_pct(dividend_yield_pct)}")

    return {
        "stage": stage_payload("Live now", "live"),
        "headline": headline,
        "detail": detail,
        "metrics": metrics,
        "miniCards": [
            {
                "label": "P / NAV",
                "value": f"{round2(price_to_nav or 0):.2f}x" if price_to_nav is not None else "Pending",
                "note": screen_assessment["bucket"],
            },
            {
                "label": "Discount To NAV",
                "value": format_pct(discount_pct),
                "note": f"Gap vs same-strategy median: {strategy_gap_text}",
            },
        ],
        "snapshot": {
            "price": round2(price) if price is not None else None,
            "navPerShare": round2(nav_per_share) if nav_per_share is not None else None,
            "priceToNav": round2(price_to_nav) if price_to_nav is not None else None,
            "discountToNavPct": round2(discount_pct) if discount_pct is not None else None,
            "dividendYieldPct": round2(dividend_yield_pct) if dividend_yield_pct is not None else None,
            "relativeStrategyDiscountPct": relative_strategy_discount_pct,
            "priceSource": price_source,
            "priceAsOf": price_asof,
        },
    }


def most_common_text(values: list[str]) -> str:
    counts: dict[str, int] = defaultdict(int)
    for value in values:
        cleaned = (value or "").strip()
        if cleaned:
            counts[cleaned] += 1
    if not counts:
        return ""
    return max(counts.items(), key=lambda item: item[1])[0]


def build_dividend_coverage_profile(row: dict[str, str] | None) -> dict[str, object]:
    if not row:
        stage = stage_payload("Next build", "next")
        return {
            "stage": stage,
            "headline": "Dividend coverage ex-PIK proxy is not attached yet",
            "detail": "This name still needs NII and distribution facts tied into the static build.",
            "metrics": [
                "Reported NII / share: pending",
                "Reported distribution / share: pending",
                "Ex-PIK coverage proxy: pending",
            ],
            "miniCards": [
                {
                    "label": "Ex-PIK Cover",
                    "value": "Pending",
                    "note": "Coverage proxy not attached",
                },
                {
                    "label": "NII / Share",
                    "value": "Pending",
                    "note": "Coverage proxy not attached",
                },
            ],
            "snapshot": {
                "coverageRatio": None,
                "exPikCoverageRatio": None,
                "status": "pending",
            },
        }

    nii_per_share = parse_optional_number(row.get("nii_per_share"))
    distribution_per_share = parse_optional_number(row.get("distribution_per_share"))
    coverage_ratio = parse_optional_number(row.get("coverage_ratio"))
    ex_pik_nii_proxy = parse_optional_number(row.get("ex_pik_nii_per_share_proxy"))
    ex_pik_coverage_ratio = parse_optional_number(row.get("ex_pik_coverage_ratio_proxy"))
    status = row.get("coverage_status", "pending")
    pik_share_pct = parse_optional_number(row.get("pik_share_pct"))

    if ex_pik_coverage_ratio is not None:
        stage = stage_payload("Partial", "partial")
        headline = (
            f"Ex-PIK coverage proxy {round2(ex_pik_coverage_ratio):.2f}x against reported distribution"
        )
    elif coverage_ratio is not None:
        stage = stage_payload("Partial", "partial")
        headline = f"Reported NII covers distribution at {round2(coverage_ratio):.2f}x before PIK adjustment"
    else:
        stage = stage_payload("Next build", "next")
        headline = "Dividend coverage proxy is still pending"

    detail = (
        "This is a first-pass coverage proxy. It uses current-period NII per share when tagged directly and otherwise derives per-share NII from NetInvestmentIncome and weighted-average shares. "
        "Ex-PIK coverage applies the latest reported PIK share to NII per share, so it is directional rather than audited cash earnings."
    )
    metrics = [
        f"Reported NII / share: {format_dollars(nii_per_share)}",
        f"Reported distribution / share: {format_dollars(distribution_per_share)}",
        f"Reported cover: {round2(coverage_ratio):.2f}x" if coverage_ratio is not None else "Reported cover: Pending",
        f"Ex-PIK NII proxy / share: {format_dollars(ex_pik_nii_proxy)}",
        f"Ex-PIK cover proxy: {round2(ex_pik_coverage_ratio):.2f}x" if ex_pik_coverage_ratio is not None else "Ex-PIK cover proxy: Pending",
        f"PIK share input: {format_pct(pik_share_pct)}",
    ]
    mini_cards = [
        {
            "label": "Ex-PIK Cover",
            "value": f"{round2(ex_pik_coverage_ratio):.2f}x" if ex_pik_coverage_ratio is not None else "Pending",
            "note": status.replace("_", " "),
        },
        {
            "label": "NII / Share",
            "value": format_dollars(nii_per_share),
            "note": row.get("nii_basis", "").replace("_", " ") if nii_per_share is not None else "Pending",
        },
    ]
    return {
        "stage": stage,
        "headline": headline,
        "detail": detail,
        "metrics": metrics,
        "miniCards": mini_cards,
        "snapshot": {
            "coverageRatio": round2(coverage_ratio) if coverage_ratio is not None else None,
            "exPikCoverageRatio": round2(ex_pik_coverage_ratio) if ex_pik_coverage_ratio is not None else None,
            "status": status,
        },
    }


def build_dividend_coverage_overview(rows: list[dict[str, str]]) -> dict[str, object]:
    public_rows = [row for row in rows if row["classification"] == "public_traded"]
    live_rows = [
        row for row in public_rows if parse_optional_number(row.get("ex_pik_coverage_ratio_proxy")) is not None
    ]
    live_values = [
        parse_optional_number(row.get("ex_pik_coverage_ratio_proxy")) for row in live_rows
    ]
    live_values = [value for value in live_values if value is not None]

    strong_rows = sorted(
        live_rows,
        key=lambda row: parse_optional_number(row.get("ex_pik_coverage_ratio_proxy")) or 0,
        reverse=True,
    )[:6]
    weak_rows = sorted(
        live_rows,
        key=lambda row: parse_optional_number(row.get("ex_pik_coverage_ratio_proxy")) or 0,
    )[:6]

    def table_row(row: dict[str, str]) -> dict[str, str]:
        ex_pik_cover = parse_optional_number(row.get("ex_pik_coverage_ratio_proxy"))
        return {
            "bdcName": row["bdc_name"],
            "ticker": row["ticker"],
            "value": f"{round2(ex_pik_cover or 0):.2f}x" if ex_pik_cover is not None else "Pending",
            "detail": (
                f"NII/share {format_dollars(parse_optional_number(row.get('nii_per_share')))} | "
                f"distribution/share {format_dollars(parse_optional_number(row.get('distribution_per_share')))} | "
                f"PIK {format_pct(parse_optional_number(row.get('pik_share_pct')))}"
            ),
        }

    covered_count = sum(row.get("coverage_status") == "covered" for row in live_rows)
    under_covered_count = sum(row.get("coverage_status") == "under_covered" for row in live_rows)
    return {
        "summaryCards": [
            {
                "label": "Ex-PIK Coverage Rows",
                "value": f"{len(live_rows)} / {len(public_rows)}",
                "detail": "Public BDCs with a current ex-PIK coverage proxy",
            },
            {
                "label": "Median Ex-PIK Cover",
                "value": f"{round2(median(live_values) or 0):.2f}x" if live_values else "Pending",
                "detail": "Across public BDCs with NII, distribution, and PIK inputs",
            },
            {
                "label": "Covered",
                "value": str(covered_count),
                "detail": "Names screening above 1.05x on the current proxy",
            },
            {
                "label": "Under-Covered",
                "value": str(under_covered_count),
                "detail": "Names screening below 0.95x on the current proxy",
            },
        ],
        "strongRows": [table_row(row) for row in strong_rows],
        "weakRows": [table_row(row) for row in weak_rows],
        "coverageNote": (
            "Dividend coverage is now a first-pass live proxy. Direct NII / share tags are used when available; otherwise NII per share is derived from NetInvestmentIncome and weighted-average or common shares. "
            "Ex-PIK coverage then applies the latest PIK share to that reported NII / share, so this is directional rather than audited cash coverage."
        ),
    }


def build_borrower_crowding_data(
    borrower_rows: list[dict[str, str]],
) -> tuple[dict[str, object], dict[str, list[dict[str, object]]], dict[str, dict[str, float]]]:
    public_rows = [row for row in borrower_rows if row["classification"] == "public_traded"]
    by_issuer: dict[str, list[dict[str, str]]] = defaultdict(list)
    total_public_visible_fv = 0.0
    visible_fv_by_bdc: dict[str, float] = defaultdict(float)
    for row in public_rows:
        issuer_key = row.get("issuer_alias_key", "").strip() or row.get("canonical_issuer", "").strip().lower()
        if not issuer_key:
            continue
        by_issuer[issuer_key].append(row)
        fair_value = parse_number(row.get("fair_value"))
        total_public_visible_fv += fair_value
        visible_fv_by_bdc[row["bdc_name"]] += fair_value

    shared_rows: list[dict[str, object]] = []
    overlap_rows_by_bdc: dict[str, list[dict[str, object]]] = defaultdict(list)
    overlap_summary_by_bdc: dict[str, dict[str, float]] = defaultdict(
        lambda: {"sharedVisibleFv": 0.0, "sharedBorrowerCount": 0.0, "threePlusBorrowerCount": 0.0}
    )

    for issuer_key, rows in by_issuer.items():
        bdc_names = sorted({row["bdc_name"] for row in rows})
        if len(bdc_names) < 2:
            continue
        issuer = most_common_text(
            [row.get("issuer_display_name", "") for row in rows]
            + [row.get("canonical_issuer", "") for row in rows]
        )
        total_fv = sum(parse_number(row.get("fair_value")) for row in rows)
        group_industry = most_common_text(
            [
                row.get("industry_raw", "")
                for row in rows
                if row.get("industry_raw", "").strip() and row.get("industry_raw", "").strip() != "Unlabeled in current extract"
            ]
        ) or "Unlabeled in current extract"
        holders = []
        for row in sorted(rows, key=lambda item: parse_number(item.get("fair_value")), reverse=True):
            own_fv = parse_number(row.get("fair_value"))
            holders.append(
                {
                    "bdcName": row["bdc_name"],
                    "ticker": row["ticker"],
                    "fairValueMm": round2(own_fv / 1_000_000),
                }
            )
            overlap_rows_by_bdc[row["bdc_name"]].append(
                {
                    "issuer": issuer,
                    "industry": row.get("industry_raw", "") or group_industry,
                    "holderCount": len(bdc_names),
                    "sharedFairValueMm": round2(total_fv / 1_000_000),
                    "ownFairValueMm": round2(own_fv / 1_000_000),
                    "otherTickers": ", ".join(
                        sorted(
                            {
                                holder_row["ticker"]
                                for holder_row in rows
                                if holder_row["bdc_name"] != row["bdc_name"] and holder_row.get("ticker")
                            }
                        )
                    )
                    or "None",
                }
            )
            overlap_summary_by_bdc[row["bdc_name"]]["sharedVisibleFv"] += own_fv
        shared_rows.append(
            {
                "issuer": issuer,
                "industry": group_industry,
                "bdcCount": len(bdc_names),
                "sharedFairValueMm": round2(total_fv / 1_000_000),
                "holderTickers": ", ".join(sorted({row["ticker"] for row in rows if row.get("ticker")})),
                "holders": holders,
                "issuerKey": issuer_key,
            }
        )

    for bdc_name, rows in overlap_rows_by_bdc.items():
        ordered = sorted(rows, key=lambda row: (row["holderCount"], row["ownFairValueMm"]), reverse=True)
        overlap_rows_by_bdc[bdc_name] = ordered[:12]
        overlap_summary_by_bdc[bdc_name]["sharedBorrowerCount"] = len(rows)
        overlap_summary_by_bdc[bdc_name]["threePlusBorrowerCount"] = len(
            [row for row in rows if row["holderCount"] >= 3]
        )

    shared_rows = sorted(shared_rows, key=lambda row: (row["bdcCount"], row["sharedFairValueMm"]), reverse=True)
    shared_visible_fv_total = sum(row["sharedFairValueMm"] * 1_000_000 for row in shared_rows)
    three_plus = len([row for row in shared_rows if row["bdcCount"] >= 3])
    overview = {
        "summaryCards": [
            {
                "label": "Crowded Borrowers",
                "value": str(len(shared_rows)),
                "detail": "Visible current issuers held by at least two public BDCs",
            },
            {
                "label": "Shared Visible FV",
                "value": format_pct((shared_visible_fv_total / total_public_visible_fv) * 100 if total_public_visible_fv > 0 else 0.0),
                "detail": "Share of public visible borrower fair value in overlapping names",
            },
            {
                "label": "3+ Holder Names",
                "value": str(three_plus),
                "detail": "Current visible issuers held by at least three public BDCs",
            },
            {
                "label": "Largest Shared Borrower",
                "value": truncate_text(shared_rows[0]["issuer"], 24) if shared_rows else "Pending",
                "detail": (
                    f"{shared_rows[0]['bdcCount']} public holders / {format_millions(shared_rows[0]['sharedFairValueMm'] * 1_000_000)} shared FV"
                    if shared_rows
                    else "No overlapping borrower extracted yet"
                ),
            },
        ],
        "leaderRows": shared_rows[:12],
        "searchRows": shared_rows[:300],
        "coverageNote": (
            "Borrower crowding is built from the current borrower-level public BDC extract using alias-normalized issuer keys, so common financing-entity suffixes no longer need an exact string match. It is already useful for overlap triage, but it is still limited to issuers visible in the normalized latest-batch position table."
        ),
    }
    return overview, overlap_rows_by_bdc, overlap_summary_by_bdc


def build_crowding_profile(
    bdc_name: str,
    overlap_rows: list[dict[str, object]],
    overlap_summary: dict[str, float] | None,
    visible_fv: float,
) -> dict[str, object]:
    summary = overlap_summary or {}
    shared_visible_fv = float(summary.get("sharedVisibleFv", 0.0) or 0.0)
    overlap_share = (shared_visible_fv / visible_fv) * 100 if visible_fv > 0 else 0.0
    shared_borrower_count = int(summary.get("sharedBorrowerCount", 0.0) or 0)
    three_plus = int(summary.get("threePlusBorrowerCount", 0.0) or 0)
    top_overlap = overlap_rows[0] if overlap_rows else None

    if overlap_rows:
        stage = stage_payload("Live now", "live")
        headline = f"{round2(overlap_share)}% of visible FV sits in borrowers also held by other public BDCs"
        detail = "Use this to separate idiosyncratic positions from crowding that may unwind across multiple listed lenders at once. Overlap now uses alias-normalized borrower keys rather than exact issuer strings only."
    else:
        stage = stage_payload("Live now", "live")
        headline = "No overlapping borrower surfaced in the visible current extract"
        detail = "That does not prove the book is unique, only that the current visible borrower layer does not show cross-BDC overlap after alias normalization."

    metrics = [
        f"Shared visible FV: {format_pct(overlap_share)}",
        f"Shared borrowers: {shared_borrower_count}",
        f"3+ holder borrowers: {three_plus}",
        (
            f"Top shared borrower: {truncate_text(str(top_overlap['issuer']), 48)} ({top_overlap['holderCount']} holders)"
            if top_overlap
            else "Top shared borrower: none in visible extract"
        ),
    ]
    mini_cards = [
        {
            "label": "Overlap Share",
            "value": format_pct(overlap_share),
            "note": "Of visible borrower fair value",
        },
        {
            "label": "Shared Borrowers",
            "value": str(shared_borrower_count),
            "note": "Held by 2+ public BDCs",
        },
    ]
    return {
        "stage": stage,
        "headline": headline,
        "detail": detail,
        "metrics": metrics,
        "miniCards": mini_cards,
        "overlapRows": overlap_rows,
        "snapshot": {
            "overlapSharePct": round2(overlap_share),
            "sharedBorrowerCount": shared_borrower_count,
            "threePlusBorrowerCount": three_plus,
        },
    }


def build_market_trend_overview(
    concentration_rows: list[dict[str, str]],
    sector_rows: list[dict[str, str]],
) -> dict[str, object]:
    ordered_concentration = sorted(concentration_rows, key=lambda row: row["period"])
    latest = ordered_concentration[-1] if ordered_concentration else None
    previous = ordered_concentration[-2] if len(ordered_concentration) > 1 else None

    sector_by_batch: dict[str, dict[str, float]] = defaultdict(dict)
    for row in sector_rows:
        sector_by_batch[row["batch_label"]][row["industry_std"]] = parse_number(row.get("share_pct"))

    change_rows: list[dict[str, str]] = []
    if latest and previous:
        latest_sector_map = sector_by_batch.get(latest["batch_label"], {})
        previous_sector_map = sector_by_batch.get(previous["batch_label"], {})
        all_industries = sorted(set(latest_sector_map) | set(previous_sector_map))
        deltas = [
            {
                "industry": industry,
                "latestSharePct": latest_sector_map.get(industry, 0.0),
                "deltaPts": latest_sector_map.get(industry, 0.0) - previous_sector_map.get(industry, 0.0),
            }
            for industry in all_industries
        ]
        change_rows = sorted(deltas, key=lambda row: abs(row["deltaPts"]), reverse=True)[:8]

    top_sector_delta = None
    top3_delta = None
    if latest and previous:
        top_sector_delta = parse_number(latest.get("top_sector_share_pct")) - parse_number(previous.get("top_sector_share_pct"))
        top3_delta = parse_number(latest.get("top3_sector_share_pct")) - parse_number(previous.get("top3_sector_share_pct"))

    return {
        "summaryCards": [
            {
                "label": "Trend Batches",
                "value": str(len(ordered_concentration)),
                "detail": "Quarterly public BDC snapshots from 2025q1 to 2026_02",
            },
            {
                "label": "Latest Top Sector",
                "value": title_case_token(latest["top_sector"]) if latest else "Pending",
                "detail": (
                    f"{format_pct(parse_optional_number(latest.get('top_sector_share_pct')))} share in {latest['period']}"
                    if latest
                    else "No trend row yet"
                ),
            },
            {
                "label": "Top Sector Delta",
                "value": format_signed_points(top_sector_delta),
                "detail": "Latest batch versus prior batch share change",
            },
            {
                "label": "Top 3 Share Delta",
                "value": format_signed_points(top3_delta),
                "detail": "Latest batch versus prior batch concentration change",
            },
        ],
        "timelineRows": [
            {
                "label": row["period"],
                "batchLabel": row["batch_label"],
                "topSector": title_case_token(row["top_sector"]),
                "topSectorSharePct": parse_number(row.get("top_sector_share_pct")),
                "top3SectorSharePct": parse_number(row.get("top3_sector_share_pct")),
                "sectorHhi": parse_number(row.get("sector_hhi")),
            }
            for row in ordered_concentration
        ],
        "changeRows": [
            {
                "industry": title_case_token(row["industry"]),
                "latestShare": format_pct(row["latestSharePct"]),
                "delta": format_signed_points(row["deltaPts"]),
            }
            for row in change_rows
        ],
        "coverageNote": (
            "Trend rows are built from public BDC SOI data across 2025q1 through 2026_02, re-running industry normalization on each batch. "
            "This is the first live historical concentration layer, not yet the full 10-year panel."
        ),
    }


def build_change_feed(
    market_trend_overview: dict[str, object],
    borrower_crowding_overview: dict[str, object],
    valuation_rows: list[dict[str, str]],
    bdc_maturity_trend_rows: list[dict[str, str]],
) -> dict[str, object]:
    items: list[dict[str, str]] = []

    if market_trend_overview["changeRows"]:
        sector_move = market_trend_overview["changeRows"][0]
        items.append(
            {
                "tag": "Market",
                "title": f"{sector_move['industry']} moved the most in the latest filing cycle",
                "detail": f"Latest public share is {sector_move['latestShare']} with a {sector_move['delta']} change versus the prior batch.",
            }
        )

    crowded_rows = borrower_crowding_overview.get("leaderRows", [])
    if crowded_rows:
        crowded = crowded_rows[0]
        items.append(
            {
                "tag": "Crowding",
                "title": f"{truncate_text(crowded['issuer'], 36)} is the largest shared borrower",
                "detail": f"Held by {crowded['bdcCount']} public BDCs with {format_millions(crowded['sharedFairValueMm'] * 1_000_000)} shared visible fair value.",
            }
        )

    repricing_rows = []
    for row in valuation_rows:
        current_price = parse_optional_number(row.get("current_price"))
        reported_price = parse_optional_number(row.get("reported_period_end_market_price"))
        if current_price is None or reported_price in (None, 0):
            continue
        repricing_rows.append(
            {
                "ticker": row["ticker"],
                "bdcName": row["bdc_name"],
                "priceChangePct": ((current_price - reported_price) / reported_price) * 100,
                "currentPrice": current_price,
                "reportedPrice": reported_price,
            }
        )
    if repricing_rows:
        biggest_selloff = min(repricing_rows, key=lambda row: row["priceChangePct"])
        items.append(
            {
                "tag": "Price",
                "title": f"{biggest_selloff['ticker']} has sold off the most versus its latest reported market price",
                "detail": (
                    f"Current price {format_dollars(biggest_selloff['currentPrice'])} versus latest reported market price {format_dollars(biggest_selloff['reportedPrice'])}, "
                    f"a {format_signed_pct(biggest_selloff['priceChangePct'])} move."
                ),
            }
        )

    latest_rows_by_bdc: dict[str, list[dict[str, str]]] = defaultdict(list)
    for row in bdc_maturity_trend_rows:
        latest_rows_by_bdc[row["bdc_name"]].append(row)

    maturity_deltas = []
    for bdc_name, rows in latest_rows_by_bdc.items():
        ordered = sorted(rows, key=lambda row: row["period"])
        if len(ordered) < 2:
            continue
        latest = ordered[-1]
        previous = ordered[-2]
        latest_wall = parse_optional_number(latest.get("wall_12m_share_pct"))
        previous_wall = parse_optional_number(previous.get("wall_12m_share_pct"))
        latest_coverage = parse_optional_number(latest.get("maturity_coverage_pct"))
        previous_coverage = parse_optional_number(previous.get("maturity_coverage_pct"))
        if latest_wall is None or previous_wall is None:
            continue
        if (latest_coverage or 0) < 25 or (previous_coverage or 0) < 25:
            continue
        maturity_deltas.append(
            {
                "ticker": latest["ticker"],
                "bdcName": bdc_name,
                "deltaPts": latest_wall - previous_wall,
                "latestWall": latest_wall,
                "period": latest["period"],
            }
        )
    if maturity_deltas:
        biggest_rise = max(maturity_deltas, key=lambda row: row["deltaPts"])
        items.append(
            {
                "tag": "Refi",
                "title": f"{biggest_rise['ticker']} saw the biggest latest 12m-wall increase",
                "detail": f"Its covered 12m wall moved to {format_pct(biggest_rise['latestWall'])} in {biggest_rise['period']}, a {format_signed_points(biggest_rise['deltaPts'])} shift versus the prior batch.",
            }
        )

    return {
        "summaryCards": [
            {
                "label": "Change Feed",
                "value": str(len(items)),
                "detail": "Current static signals that give the user a reason to come back",
            },
            {
                "label": "Latest Compare",
                "value": "2025-12-31 vs 2025-09-30",
                "detail": "Filing-to-filing where batch deltas exist",
            },
        ],
        "items": items[:6],
        "coverageNote": (
            "This is a static first-cut change feed, not a true weekly backend yet. It combines filing-cycle sector deltas, crowded borrowers, price moves versus reported filing-period market price, and maturity-wall movers."
        ),
    }


def product_roadmap() -> list[dict[str, object]]:
    return [
        {
            "title": "Borrower Search + Crowding",
            "status": stage_payload("Live now", "live"),
            "summary": "Make overlap visible across listed lenders so the product can explain crowded risk, not just display holdings.",
            "liveNow": [
                "Cross-BDC crowded borrower table",
                "Searchable borrower surface",
                "Single-name overlap read",
            ],
        },
        {
            "title": "Trend Layer",
            "status": stage_payload("Live now", "live"),
            "summary": "Turn latest-batch snapshots into a time series so concentration and refinance pressure can be judged as trends, not points.",
            "liveNow": [
                "Public market sector concentration trend",
                "Latest versus prior sector-share deltas",
                "Single-name concentration and maturity trend rows",
            ],
        },
        {
            "title": "Dividend Cover ex-PIK",
            "status": stage_payload("Partial", "partial"),
            "summary": "A discount cannot be called safe income if reported earnings do not cover the payout after adjusting for non-cash PIK dependence.",
            "liveNow": [
                "NII per share extraction or derivation",
                "Ex-PIK coverage proxy",
                "Coverage flags in screening and single-name review",
            ],
        },
        {
            "title": "Change Feed",
            "status": stage_payload("Partial", "partial"),
            "summary": "Give users a reason to return by surfacing what actually changed, instead of making them reread the same dashboard.",
            "liveNow": [
                "Static filing-cycle delta feed",
                "Price moves versus latest reported market price",
                "Crowding and maturity movers",
            ],
        },
        {
            "title": "Screen Explanations",
            "status": stage_payload("Live now", "live"),
            "summary": "Every bucket needs evidence. The product should explain why a name looks cheap, risky, or still unproven.",
            "liveNow": [
                "Bucket-level underwriting views",
                "Evidence-aware row explanations",
                "Single-name Bull / Bear / Need Proof workflow",
            ],
        },
    ]


def build_screening_overview(profiles: list[dict[str, object]]) -> dict[str, object]:
    live_profiles = [
        profile
        for profile in profiles
        if ((profile.get("valuationProfile") or {}).get("snapshot") or {}).get("priceToNav") is not None
    ]
    pnav_values = [
        float(profile["valuationProfile"]["snapshot"]["priceToNav"])
        for profile in live_profiles
        if profile["valuationProfile"]["snapshot"]["priceToNav"] is not None
    ]
    median_pnav = median(pnav_values)

    bucket_groups: dict[str, list[dict[str, object]]] = defaultdict(list)
    for profile in live_profiles:
        bucket_groups[profile["screenAssessment"]["bucket"]].append(profile)

    def build_row(profile: dict[str, object]) -> dict[str, object]:
        valuation = profile["valuationProfile"]["snapshot"]
        assessment = profile["screenAssessment"]
        evidence = []
        if assessment.get("bucket") == "Potentially Mispriced":
            evidence = list(assessment.get("bullPoints", []))[:2]
        elif assessment.get("bucket") == "Cheapness Trap Risk":
            evidence = list(assessment.get("bearPoints", []))[:2]
        else:
            evidence = list(assessment.get("needProofPoints", []))[:2]
        return {
            "ticker": profile["ticker"],
            "bdcName": profile["bdcName"],
            "strategy": strategy_label(profile["strategyTag"]),
            "priceToNav": valuation["priceToNav"],
            "discountPct": valuation["discountToNavPct"],
            "dividendYieldPct": valuation["dividendYieldPct"],
            "relativeStrategyDiscountPct": assessment.get("relativeStrategyDiscountPct"),
            "bucket": assessment["bucket"],
            "headline": assessment["headline"],
            "shortlistScore": assessment.get("shortlistScore"),
            "dataConfidence": assessment.get("dataConfidence"),
            "evidence": evidence,
        }

    priority_shortlist_rows = sorted(
        [
            build_row(profile)
            for profile in live_profiles
            if profile["screenAssessment"]["bucket"] in {"Potentially Mispriced", "Needs Proof"}
            and (profile["screenAssessment"].get("shortlistScore") or 0.0) >= 7
            and profile["screenAssessment"].get("dataConfidence") in {"Medium", "High"}
        ],
        key=lambda row: (
            row["shortlistScore"] or 0.0,
            row["relativeStrategyDiscountPct"] or 0.0,
            row["discountPct"] or 0.0,
        ),
        reverse=True,
    )[:10]
    speculative_watchlist_rows = sorted(
        [
            build_row(profile)
            for profile in live_profiles
            if profile["screenAssessment"]["bucket"] in {"Potentially Mispriced", "Needs Proof"}
            and (profile["screenAssessment"].get("shortlistScore") or 0.0) >= 7
            and profile["screenAssessment"].get("dataConfidence") == "Low"
        ],
        key=lambda row: (
            row["shortlistScore"] or 0.0,
            row["relativeStrategyDiscountPct"] or 0.0,
            row["discountPct"] or 0.0,
        ),
        reverse=True,
    )[:8]
    potential_rows = sorted(
        [build_row(profile) for profile in bucket_groups.get("Potentially Mispriced", [])],
        key=lambda row: (
            row["shortlistScore"] or 0.0,
            row["relativeStrategyDiscountPct"] or 0.0,
            row["discountPct"] or 0.0,
        ),
        reverse=True,
    )[:8]
    stress_rows = sorted(
        [
            build_row(profile)
            for profile in live_profiles
            if profile["screenAssessment"]["bucket"] in {"Cheapness Trap Risk", "Needs Proof"}
        ],
        key=lambda row: (
            row["discountPct"] or 0.0,
            row["relativeStrategyDiscountPct"] or 0.0,
        ),
        reverse=True,
    )[:10]
    ranked_rows = sorted(
        [build_row(profile) for profile in live_profiles],
        key=lambda row: (
            row["relativeStrategyDiscountPct"] or 0.0,
            row["discountPct"] or 0.0,
        ),
        reverse=True,
    )[:20]

    return {
        "summaryCards": [
            {
                "label": "Live Valuation Rows",
                "value": str(len(live_profiles)),
                "detail": "Public BDCs with price-to-NAV attached",
            },
            {
                "label": "Median P / NAV",
                "value": f"{round2(median_pnav or 0):.2f}x" if median_pnav is not None else "Pending",
                "detail": "Across current public BDC valuation rows",
            },
            {
                "label": "Priority Shortlist",
                "value": str(len(priority_shortlist_rows)),
                "detail": "Medium or high confidence names worth real underwriting time now",
            },
            {
                "label": "Potential Edge Count",
                "value": str(len(bucket_groups.get('Potentially Mispriced', []))),
                "detail": "Current static names that look cheap without obvious dominant stress",
            },
            {
                "label": "Speculative Watchlist",
                "value": str(len(speculative_watchlist_rows)),
                "detail": "High-scoring but low-confidence names kept separate from the priority list",
            },
            {
                "label": "Needs Proof Or Worse",
                "value": str(
                    len(bucket_groups.get("Needs Proof", [])) + len(bucket_groups.get("Cheapness Trap Risk", []))
                ),
                "detail": "Discounted names where the visible stress read is mixed or bad",
            },
        ],
        "shortlistRows": priority_shortlist_rows,
        "watchlistRows": speculative_watchlist_rows,
        "potentialRows": potential_rows,
        "stressRows": stress_rows,
        "rankedRows": ranked_rows,
        "coverageNote": (
            "Valuation uses the latest reported NAV per share from SEC structured filings plus a current public market price snapshot from stockanalysis.com pages. "
            "Priority shortlist rows require at least medium visible-data confidence; cheap-looking low-confidence names are pushed into a separate watchlist until the data layer is stronger."
        ),
    }


def build_payload() -> dict[str, object]:
    universe_rows = load_csv(ROOT / "data" / "universe" / "2026-02_latest_universe_classification_seed.csv")
    summary_rows = load_csv(ROOT / "data" / "processed" / "2026-02_industry_exposure_summary.csv")
    borrower_rows = load_csv(ROOT / "data" / "processed" / "2026-02_borrower_positions.csv")
    earnings_quality_rows = load_csv(ROOT / "data" / "processed" / "2026-02_earnings_quality_metrics.csv")
    maturity_summary_rows = load_csv(ROOT / "data" / "processed" / "2026-02_maturity_summary.csv")
    maturity_position_rows = load_csv(ROOT / "data" / "processed" / "2026-02_maturity_positions.csv")
    rollforward_summary_rows = load_csv(
        ROOT / "data" / "processed" / "2025q1_2026-02_rollforward_summary.csv"
    )
    rollforward_event_rows = load_csv(
        ROOT / "data" / "processed" / "2025q1_2026-02_rollforward_events.csv"
    )
    documentation_signal_rows = load_csv(
        ROOT / "data" / "reference" / "documentation_lmt_market_signals.csv"
    )
    documentation_lmt_summary_rows = load_csv(
        ROOT / "data" / "processed" / "2026-02_documentation_lmt_bdc_summary.csv"
    )
    documentation_lmt_match_rows = load_csv(
        ROOT / "data" / "processed" / "2026-02_documentation_lmt_matches.csv"
    )
    valuation_rows = load_csv(
        ROOT / "data" / "processed" / "2026-03-31_public_bdc_valuation_metrics.csv"
    )
    industry_detail_rows = load_csv(
        ROOT / "data" / "processed" / "2026-02_industry_exposure_standardized.csv"
    )
    dividend_coverage_rows = load_csv(
        ROOT / "data" / "processed" / "2026-02_dividend_coverage_metrics.csv"
    )
    market_sector_trend_rows = load_csv(
        ROOT / "data" / "processed" / "2025q1_2026-02_public_market_sector_trends.csv"
    )
    market_concentration_trend_rows = load_csv(
        ROOT / "data" / "processed" / "2025q1_2026-02_public_market_concentration_trends.csv"
    )
    bdc_concentration_trend_rows = load_csv(
        ROOT / "data" / "processed" / "2025q1_2026-02_public_bdc_concentration_trends.csv"
    )
    bdc_maturity_trend_rows = load_csv(
        ROOT / "data" / "processed" / "2025q1_2026-02_public_bdc_maturity_trends.csv"
    )

    universe_counts: dict[str, int] = defaultdict(int)
    for row in universe_rows:
        universe_counts[row["classification"]] += 1

    sector_views: dict[str, list[dict[str, object]]] = defaultdict(list)
    combined: dict[str, dict[str, float]] = defaultdict(lambda: {"fair_value": 0.0, "cost": 0.0})

    for row in summary_rows:
        fair_value = parse_number(row["fair_value"])
        cost = parse_number(row["cost"])
        entry = {
            "industry": row["industry_std"],
            "fairValue": round2(fair_value / 1_000_000_000),
            "cost": round2(cost / 1_000_000_000),
            "bdcCount": int(row["bdc_count"]),
            "rowCount": int(row["row_count"]),
        }
        sector_views[row["classification"]].append(entry)
        combined[row["industry_std"]]["fair_value"] += fair_value
        combined[row["industry_std"]]["cost"] += cost

    for key in list(sector_views.keys()):
        total = sum(item["fairValue"] for item in sector_views[key]) or 1
        sector_views[key] = sorted(
            [
                {
                    **item,
                    "sharePct": round2((item["fairValue"] / total) * 100),
                }
                for item in sector_views[key]
            ],
            key=lambda item: item["fairValue"],
            reverse=True,
        )

    combined_entries = []
    combined_total = sum(values["fair_value"] for values in combined.values()) or 1
    for industry, values in combined.items():
        fair_value_bn = values["fair_value"] / 1_000_000_000
        cost_bn = values["cost"] / 1_000_000_000
        combined_entries.append(
            {
                "industry": industry,
                "fairValue": round2(fair_value_bn),
                "cost": round2(cost_bn),
                "sharePct": round2((values["fair_value"] / combined_total) * 100),
            }
        )
    sector_views["combined"] = sorted(combined_entries, key=lambda item: item["fairValue"], reverse=True)

    industry_by_bdc: dict[str, list[dict[str, float | str]]] = defaultdict(list)
    for row in industry_detail_rows:
        if row["classification"] != "public_traded":
            continue
        industry_by_bdc[row["bdc_name"]].append(
            {
                "industry": row["industry_std"],
                "industry_raw": row["industry_raw"],
                "fairValue": parse_number(row["fair_value"]),
                "cost": parse_number(row["cost"]),
            }
        )

    public_universe = {
        row["name"]: row for row in universe_rows if row["classification"] == "public_traded"
    }
    earnings_quality_overview = build_earnings_quality_overview(earnings_quality_rows)
    maturity_overview = build_maturity_overview(maturity_summary_rows)
    rollforward_overview = build_rollforward_overview(rollforward_summary_rows)
    documentation_lmt_overview = build_documentation_lmt_overview(
        documentation_signal_rows,
        documentation_lmt_summary_rows,
        len(public_universe),
    )
    dividend_coverage_overview = build_dividend_coverage_overview(dividend_coverage_rows)
    borrower_crowding_overview, overlap_rows_by_bdc, overlap_summary_by_bdc = build_borrower_crowding_data(
        borrower_rows
    )
    market_trend_overview = build_market_trend_overview(
        market_concentration_trend_rows,
        market_sector_trend_rows,
    )
    change_feed = build_change_feed(
        market_trend_overview,
        borrower_crowding_overview,
        valuation_rows,
        bdc_maturity_trend_rows,
    )
    earnings_by_bdc = {
        row["name"]: row for row in earnings_quality_rows if row["classification"] == "public_traded"
    }
    dividend_coverage_by_bdc = {
        row["bdc_name"]: row for row in dividend_coverage_rows if row["classification"] == "public_traded"
    }
    maturity_summary_by_bdc = {
        row["bdc_name"]: row for row in maturity_summary_rows if row["classification"] == "public_traded"
    }
    rollforward_summary_by_bdc = {
        row["bdc_name"]: row for row in rollforward_summary_rows
    }
    documentation_lmt_summary_by_bdc = {
        row["bdc_name"]: row for row in documentation_lmt_summary_rows
    }
    maturity_positions_by_bdc: dict[str, list[dict[str, str]]] = defaultdict(list)
    for row in maturity_position_rows:
        if row["classification"] != "public_traded":
            continue
        maturity_positions_by_bdc[row["bdc_name"]].append(row)
    rollforward_events_by_bdc: dict[str, list[dict[str, str]]] = defaultdict(list)
    for row in rollforward_event_rows:
        rollforward_events_by_bdc[row["bdc_name"]].append(row)
    documentation_lmt_matches_by_bdc: dict[str, list[dict[str, str]]] = defaultdict(list)
    for row in documentation_lmt_match_rows:
        documentation_lmt_matches_by_bdc[row["bdc_name"]].append(row)
    valuation_by_bdc = {row["bdc_name"]: row for row in valuation_rows}
    concentration_trends_by_bdc: dict[str, list[dict[str, str]]] = defaultdict(list)
    for row in bdc_concentration_trend_rows:
        concentration_trends_by_bdc[row["bdc_name"]].append(row)
    maturity_trends_by_bdc: dict[str, list[dict[str, str]]] = defaultdict(list)
    for row in bdc_maturity_trend_rows:
        maturity_trends_by_bdc[row["bdc_name"]].append(row)

    bdc_profiles: dict[str, dict[str, object]] = {}
    grouped_positions: dict[str, list[dict[str, str]]] = defaultdict(list)
    for row in borrower_rows:
        if row["classification"] != "public_traded":
            continue
        grouped_positions[row["bdc_name"]].append(row)

    profile_names = sorted(
        set(public_universe)
        | set(grouped_positions)
        | set(industry_by_bdc)
        | set(earnings_by_bdc)
        | set(maturity_summary_by_bdc)
        | set(rollforward_summary_by_bdc)
        | set(documentation_lmt_summary_by_bdc)
    )

    for bdc_name in profile_names:
        rows = grouped_positions.get(bdc_name, [])
        sorted_rows = sorted(rows, key=lambda row: parse_number(row["fair_value"]), reverse=True)
        sample = sorted_rows[0] if sorted_rows else None
        universe_sample = public_universe.get(bdc_name, {})
        earnings_row = earnings_by_bdc.get(bdc_name)
        earnings_profile = build_earnings_quality_profile(earnings_row)
        dividend_coverage_row = dividend_coverage_by_bdc.get(bdc_name)
        dividend_coverage_profile = build_dividend_coverage_profile(dividend_coverage_row)
        maturity_row = maturity_summary_by_bdc.get(bdc_name)
        maturity_profile = build_maturity_profile(maturity_row, maturity_positions_by_bdc.get(bdc_name, []))
        rollforward_row = rollforward_summary_by_bdc.get(bdc_name)
        rollforward_profile = build_rollforward_profile(
            rollforward_row,
            rollforward_events_by_bdc.get(bdc_name, []),
        )
        documentation_lmt_row = documentation_lmt_summary_by_bdc.get(bdc_name)
        documentation_lmt_profile = build_documentation_lmt_profile(
            documentation_lmt_row,
            documentation_lmt_matches_by_bdc.get(bdc_name, []),
        )
        total_visible_fv = sum(parse_number(row["fair_value"]) for row in sorted_rows)
        top_borrower_share = (
            (parse_number(sorted_rows[0]["fair_value"]) / total_visible_fv) * 100 if total_visible_fv else 0.0
        )
        top10_visible_share = (
            (
                sum(parse_number(row["fair_value"]) for row in sorted_rows[:10]) / total_visible_fv
            )
            * 100
            if total_visible_fv
            else 0.0
        )
        crowding_profile = build_crowding_profile(
            bdc_name,
            overlap_rows_by_bdc.get(bdc_name, []),
            overlap_summary_by_bdc.get(bdc_name),
            total_visible_fv,
        )

        sector_rows = sorted(
            industry_by_bdc.get(bdc_name, []),
            key=lambda row: float(row["fairValue"]),
            reverse=True,
        )
        sector_total_fv = sum(float(row["fairValue"]) for row in sector_rows)
        top_sector_name = sector_rows[0]["industry"] if sector_rows else "Pending fuller sector map"
        top_sector_share = (
            (float(sector_rows[0]["fairValue"]) / sector_total_fv) * 100 if sector_rows and sector_total_fv else 0.0
        )
        sector_hhi = compute_hhi([float(row["fairValue"]) for row in sector_rows])
        sector_entries = [
            {
                "industry": str(row["industry"]),
                "fairValueBn": round2(float(row["fairValue"]) / 1_000_000_000),
                "sharePct": round2((float(row["fairValue"]) / sector_total_fv) * 100) if sector_total_fv else 0.0,
            }
            for row in sector_rows[:8]
        ]

        concentration_headline = (
            f"{top_sector_name.replace('_', ' ')} {round2(top_sector_share)}% top-sector share"
            if sector_rows
            else "Current sector concentration pending fuller extraction"
        )
        strategy_tag = (sample["strategy_tag"] if sample else universe_sample.get("strategy_tag", "strategy_pending")).replace("_", " ")
        profile_mini_cards = [
            {
                "label": "Top Sector",
                "value": str(top_sector_name).replace("_", " "),
                "note": f"{round2(top_sector_share)}% share" if sector_rows else "Pending fuller sector map",
            },
            {
                "label": "Sector HHI",
                "value": str(sector_hhi),
                "note": f"{len(sector_rows)} labeled sectors",
            },
            {
                "label": "Top 10 Visible",
                "value": f"{round2(top10_visible_share):.2f}%",
                "note": "Visible borrower concentration",
            },
            {
                "label": "Visible Borrowers",
                "value": str(len(sorted_rows)),
                "note": "Current borrower rows",
            },
        ] + list(crowding_profile["miniCards"]) + list(earnings_profile["miniCards"]) + list(dividend_coverage_profile["miniCards"]) + list(maturity_profile["miniCards"])
        profile_mini_cards += list(rollforward_profile["miniCards"])
        profile_mini_cards += list(documentation_lmt_profile["miniCards"])

        risk_pillars = [
            {
                "name": "Portfolio Concentration",
                "stage": stage_payload("Live now", "live"),
                "headline": concentration_headline,
                "detail": "Uses the current standardized sector map plus visible borrower concentration.",
                "metrics": [
                    f"Top 10 visible borrowers: {round2(top10_visible_share)}%",
                    f"Top visible borrower: {round2(top_borrower_share)}%",
                    f"Sector HHI: {sector_hhi}",
                    f"Cross-BDC overlap share: {format_pct(crowding_profile['snapshot']['overlapSharePct'])}",
                ],
            },
            {
                "name": "Loan Economics",
                "stage": stage_payload("Partial", "partial"),
                "headline": strategy_tag,
                "detail": "Instrument-level lien, rate, and spread fields are not yet clean enough for a final score.",
                "metrics": [
                    "Current build uses strategy tagging only",
                    "Lien mix pending normalization pass",
                    "Spread and cash-pay split pending",
                ],
            },
            {
                "name": "Earnings Quality",
                "stage": earnings_profile["stage"],
                "headline": earnings_profile["headline"],
                "detail": earnings_profile["detail"],
                "metrics": list(earnings_profile["metrics"]),
            },
            {
                "name": "Dividend Coverage ex-PIK",
                "stage": dividend_coverage_profile["stage"],
                "headline": dividend_coverage_profile["headline"],
                "detail": dividend_coverage_profile["detail"],
                "metrics": list(dividend_coverage_profile["metrics"]),
            },
            {
                "name": "Borrower Credit Quality",
                "stage": stage_payload("Next build", "next"),
                "headline": "Borrower leverage and coverage still need dedicated ingestion",
                "detail": "We need leverage, coverage, and stressed borrower buckets to make this investable.",
                "metrics": [
                    "Net leverage",
                    "Interest coverage",
                    "Tail cohort share",
                ],
            },
            {
                "name": "Maturity And Refinance",
                "stage": maturity_profile["stage"],
                "headline": maturity_profile["headline"],
                "detail": maturity_profile["detail"],
                "metrics": list(maturity_profile["metrics"]),
            },
            {
                "name": "Roll-Forward History",
                "stage": rollforward_profile["stage"],
                "headline": rollforward_profile["headline"],
                "detail": rollforward_profile["detail"],
                "metrics": list(rollforward_profile["metrics"]),
            },
            {
                "name": "Documentation And LMT Risk",
                "stage": documentation_lmt_profile["stage"],
                "headline": documentation_lmt_profile["headline"],
                "detail": documentation_lmt_profile["detail"],
                "metrics": list(documentation_lmt_profile["metrics"]),
            },
        ]

        bdc_profiles[bdc_name] = {
            "bdcName": bdc_name,
            "ticker": sample["ticker"] if sample else universe_sample.get("ticker", ""),
            "strategyTag": sample["strategy_tag"] if sample else universe_sample.get("strategy_tag", "strategy_pending"),
            "visibleFairValueBn": round2(total_visible_fv / 1_000_000_000),
            "visibleBorrowerCount": len(sorted_rows),
            "profileMiniCards": profile_mini_cards,
            "topBorrowerSharePct": round2(top_borrower_share),
            "top10VisibleSharePct": round2(top10_visible_share),
            "sectorTotalFairValueBn": round2(sector_total_fv / 1_000_000_000),
            "topSectorName": str(top_sector_name).replace("_", " "),
            "topSectorSharePct": round2(top_sector_share),
            "sectorHhi": sector_hhi,
            "sectorCount": len(sector_rows),
            "sectorExposure": sector_entries,
            "crowdingProfile": crowding_profile,
            "earningsQuality": earnings_profile,
            "dividendCoverageProfile": dividend_coverage_profile,
            "maturityProfile": maturity_profile,
            "rollforwardProfile": rollforward_profile,
            "documentationLmtProfile": documentation_lmt_profile,
            "riskPillars": risk_pillars,
            "crowdingRows": overlap_rows_by_bdc.get(bdc_name, []),
            "trendRows": [
                {
                    "period": row["period"],
                    "topSector": title_case_token(row["top_sector"]),
                    "topSectorSharePct": round2(parse_number(row.get("top_sector_share_pct"))),
                    "top3SectorSharePct": round2(parse_number(row.get("top3_sector_share_pct"))),
                    "sectorHhi": round2(parse_number(row.get("sector_hhi"))),
                    "wall12mSharePct": round2(parse_number(next(
                        (
                            maturity_row.get("wall_12m_share_pct")
                            for maturity_row in maturity_trends_by_bdc.get(bdc_name, [])
                            if maturity_row["period"] == row["period"]
                        ),
                        "",
                    ))),
                    "wall24mSharePct": round2(parse_number(next(
                        (
                            maturity_row.get("wall_24m_share_pct")
                            for maturity_row in maturity_trends_by_bdc.get(bdc_name, [])
                            if maturity_row["period"] == row["period"]
                        ),
                        "",
                    ))),
                }
                for row in sorted(concentration_trends_by_bdc.get(bdc_name, []), key=lambda item: item["period"])
            ],
            "positions": [
                {
                    "issuer": row["canonical_issuer"],
                    "industry": row["industry_raw"] or "Unlabeled in current extract",
                    "fairValue": round2(parse_number(row["fair_value"]) / 1_000_000),
                    "cost": round2(parse_number(row["cost"]) / 1_000_000),
                    "rowCount": int(row["row_count"]),
                }
                for row in sorted_rows[:20]
            ],
        }

    strategy_pnav_values: dict[str, list[float]] = defaultdict(list)
    broad_pnav_values: list[float] = []
    for row in valuation_rows:
        price_to_nav = parse_optional_number(row.get("price_to_nav"))
        if price_to_nav is None:
            continue
        broad_pnav_values.append(price_to_nav)
        strategy_pnav_values[row["strategy_tag"]].append(price_to_nav)

    broad_median_pnav = median(broad_pnav_values)

    for bdc_name, profile in bdc_profiles.items():
        valuation_row = valuation_by_bdc.get(bdc_name)
        strategy_tag = str(profile["strategyTag"])
        strategy_median_pnav = median(strategy_pnav_values.get(strategy_tag, []))
        screen_assessment = build_screen_assessment(
            profile,
            valuation_row,
            strategy_median_pnav,
            broad_median_pnav,
        )
        valuation_profile = build_valuation_profile(
            valuation_row,
            strategy_median_pnav,
            broad_median_pnav,
            screen_assessment,
        )

        profile["screenAssessment"] = screen_assessment
        profile["valuationProfile"] = valuation_profile
        profile["profileMiniCards"] = list(valuation_profile["miniCards"]) + list(profile["profileMiniCards"])
        profile["riskPillars"].append(
            {
                "name": "Valuation And Mispricing",
                "stage": valuation_profile["stage"],
                "headline": valuation_profile["headline"],
                "detail": valuation_profile["detail"],
                "metrics": list(valuation_profile["metrics"]),
            }
        )

    sorted_public_bdcs = sorted(
        bdc_profiles.values(),
        key=lambda item: item["visibleFairValueBn"],
        reverse=True,
    )
    screening_overview = build_screening_overview(sorted_public_bdcs)

    return {
        "meta": {
            "title": "BDC Sniper",
            "latestBatchLabel": "SEC February 2026 batch, mostly period-end 2025-12-31",
            "note": "A public BDC mispricing workbench built from SEC filings, borrower overlap, stress signals, and market discounts. The point is not to show cheap names. The point is to judge whether the discount is deserved.",
        },
        "homepageFocus": {
            "dataset": {
                "title": "Dataset",
                "body": "A U.S. BDC risk dataset built from SEC structured filings, combining listed-universe classification, borrower-level current extracts, historical filing panels, and normalized sector, maturity, and earnings-quality layers.",
                "bullets": [
                    "Primary user target: public-markets investors underwriting listed BDC discounts",
                    "Core analysis layer: public BDCs, with retail non-traded BDCs used as market context",
                    "Current static build now includes crowding, trend, dividend coverage proxy, and filing-cycle change signals",
                ],
            },
            "purpose": {
                "title": "Purpose",
                "body": "Use this product to interpret public BDC discounts through cross-BDC private-credit evidence, not just through quote tables.",
                "bullets": [
                    "Separate crowded risk from genuine credit damage",
                    "Move from market map into a conviction-ranked public BDC shortlist",
                    "Pressure-test a cheap name before mistaking yield for safety",
                ],
            },
        },
        "stats": {
            "latestFilers": 53,
            "publicClassified": universe_counts.get("public_traded", 0),
            "retailNonTradedClassified": universe_counts.get("non_traded_retail", 0),
            "privateExcluded": universe_counts.get("private", 0),
            "uncertainReview": universe_counts.get("uncertain", 0),
            "borrowerPositions": len(borrower_rows),
            "publicBorrowerPositions": len(
                [row for row in borrower_rows if row["classification"] == "public_traded"]
            ),
        },
        "headlines": [
            {
                "title": "Why This Exists",
                "value": "Interpret discounts, not just display them",
                "detail": "The product only matters if it tells the user when the market is wrong versus when the market is early but right.",
            },
            {
                "title": "Current Crowded Risk Bucket",
                "value": "Software",
                "detail": "Still the largest normalized latest-batch sector pocket across the visible public BDC map",
            },
            {
                "title": "Potential Edge Count",
                "value": str(len([profile for profile in sorted_public_bdcs if profile["screenAssessment"]["bucket"] == "Potentially Mispriced"])),
                "detail": "Current public BDC names that still look cheap after visible stress, overlap, and coverage checks",
            },
        ],
        "productRoadmap": product_roadmap(),
        "productPhilosophy": product_philosophy(),
        "changeFeedOverview": change_feed,
        "marketTrendOverview": market_trend_overview,
        "borrowerCrowdingOverview": borrower_crowding_overview,
        "riskArchitecture": risk_architecture(
            earnings_quality_overview,
            maturity_overview,
            rollforward_overview,
            documentation_lmt_overview,
        ),
        "earningsQualityOverview": earnings_quality_overview,
        "dividendCoverageOverview": dividend_coverage_overview,
        "maturityOverview": maturity_overview,
        "rollforwardOverview": rollforward_overview,
        "documentationLmtOverview": documentation_lmt_overview,
        "screeningOverview": screening_overview,
        "screeningFramework": screening_framework(),
        "sectorViews": sector_views,
        "publicBdcProfiles": sorted_public_bdcs,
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
            "Single-name concentration, borrower overlap, earnings quality, dividend coverage proxy, maturity walls, roll-forward history, documentation / LMT overlay, and the live valuation screen are now connected into one review flow.",
        ],
    }


def main() -> int:
    payload = build_payload()
    output_path = ROOT / "frontend" / "data.js"
    with output_path.open("w", encoding="utf-8") as handle:
        handle.write("window.BDC_DATA = ")
        json.dump(payload, handle, ensure_ascii=True, indent=2)
        handle.write(";\n")
    print(f"wrote={output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
