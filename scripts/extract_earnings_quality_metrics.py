from __future__ import annotations

import csv
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


PIK_AMOUNT_TAGS = (
    ("InterestAndDividendIncomeOperatingPaidInKind", "reported_pik_income"),
    ("InterestIncomeOperatingPaidInKind", "reported_pik_income"),
)

GROSS_INCOME_TAGS = (
    ("GrossInvestmentIncomeOperating", "reported_gross_investment_income"),
    ("InterestAndDividendIncomeOperating", "reported_investment_income"),
)

PIK_SHARE_TAGS = (
    ("InterestAndDividendIncomeOperatingPaidInKindPercentageOfInvestmentIncome", "pct_of_investment_income"),
    ("InterestIncomeOperatingPaidInKindPercentageOfInvestmentIncome", "pct_of_investment_income"),
    ("GrossInvestmentIncomePercentageAttributableToPaidInKindInterest", "pct_of_gross_investment_income"),
    (
        "InterestAndDividendIncomeOperatingPaidInKindAsAPercentageOfGrossInvestmentIncomeOperating",
        "pct_of_gross_investment_income",
    ),
    (
        "InterestIncomeOperatingPaidInKindAsAPercentageOfGrossInvestmentIncomeOperating",
        "pct_of_gross_investment_income",
    ),
)

NON_ACCRUAL_FV_PCT_TAGS = (
    ("InvestmentOwnedNonAccrualStatusPercentOfFairValue", "pct_of_fair_value"),
    ("TotalInvestmentsNonAccrualStatus", "pct_of_fair_value"),
    ("TotalInvestmentsNonAccrualStatusFairValue", "pct_of_fair_value"),
    ("FairValueInvestmentsNonAccrualStatusOfTotalAssets", "pct_of_total_assets"),
)

NON_ACCRUAL_COST_PCT_TAGS = (
    ("InvestmentOwnedNonAccrualStatusPercentOfCost", "pct_of_cost"),
    ("TotalInvestmentsNonAccrualStatusAmortizedCost", "pct_of_cost"),
)

NON_ACCRUAL_FV_AMOUNT_TAGS = (
    ("InvestmentOwnedNonAccrualStatusAtFairValue", "reported_non_accrual_fair_value"),
    ("NonaccrualInvestmentsAtFairValue", "reported_non_accrual_fair_value"),
)

NON_ACCRUAL_COST_AMOUNT_TAGS = (
    ("InvestmentOwnedNonaccrualAmortizedCost", "reported_non_accrual_cost"),
    ("NonAccrualCost", "reported_non_accrual_cost"),
)

NON_ACCRUAL_COUNT_TAGS = (
    ("InvestmentOwnedNumberOfLoansOnNonAccrualStatus", "loans"),
    ("InvestmentOwnedNonAccrualStatusNumberOfLoans", "loans"),
    ("NumberOfNonAccrualPortfolioCompanies", "portfolio_companies"),
    ("NumberOfPortfolioOnNonaccrual", "portfolio_positions"),
    ("InvestmentCompanyNumberOfSecuritiesOnNonaccrualBasis", "securities"),
)

PARTIAL_PIK_NON_ACCRUAL_TAGS = (
    (
        "NumberOfPaidInKindPartialNonAccrualPortfolioCompaniesOriginatedByTheCompany",
        "portfolio_companies_partial_pik_non_accrual",
    ),
)


def load_csv(path: Path, delimiter: str = ",") -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle, delimiter=delimiter))


def parse_number(value: str | None) -> float:
    if not value or not value.strip():
        return 0.0
    try:
        return float(value.strip().replace(",", ""))
    except ValueError:
        return 0.0


def pick_fact(rows: list[dict[str, str]]) -> tuple[dict[str, str] | None, str]:
    if not rows:
        return None, "missing"

    blank_segment_rows = [row for row in rows if not row["segments"].strip()]
    if blank_segment_rows:
        selected = max(blank_segment_rows, key=lambda row: abs(parse_number(row["value"])))
        method = "blank_single" if len(blank_segment_rows) == 1 else "blank_max_abs"
        return selected, method

    unique_values = {row["value"] for row in rows}
    if len(unique_values) == 1:
        return rows[0], "segmented_single_value"

    return None, "ambiguous_segmented"


def choose_metric(
    facts_by_tag: dict[str, list[dict[str, str]]],
    tag_priority: tuple[tuple[str, str], ...],
    *,
    scale: float = 1.0,
    round_digits: int = 4,
) -> dict[str, object]:
    for tag, basis in tag_priority:
        row, method = pick_fact(facts_by_tag.get(tag, []))
        if not row:
            continue
        raw_value = parse_number(row["value"])
        return {
            "value": round(raw_value * scale, round_digits),
            "tag": tag,
            "basis": basis,
            "selection_method": method,
        }
    return {
        "value": "",
        "tag": "",
        "basis": "",
        "selection_method": "missing",
    }


def metric_has_value(metric: dict[str, object]) -> bool:
    value = metric.get("value", "")
    return value != "" and value is not None


def metric_to_row(prefix: str, metric: dict[str, object]) -> dict[str, object]:
    return {
        prefix: metric.get("value", ""),
        f"{prefix}_source_tag": metric.get("tag", ""),
        f"{prefix}_basis": metric.get("basis", ""),
        f"{prefix}_selection_method": metric.get("selection_method", ""),
    }


def build_metrics() -> list[dict[str, object]]:
    universe_rows = load_csv(ROOT / "data" / "universe" / "2026-02_latest_universe_classification_seed.csv")
    universe_by_name = {row["name"]: row for row in universe_rows}

    sub_rows = load_csv(ROOT / "bdc_2026_02" / "datasets" / "sub.tsv", delimiter="\t")
    current_filers = {
        row["adsh"]: row
        for row in sub_rows
        if row["name"] in universe_by_name and universe_by_name[row["name"]]["classification"] != "private"
    }

    tracked_tags = {
        tag
        for tag, _ in (
            PIK_AMOUNT_TAGS
            + GROSS_INCOME_TAGS
            + PIK_SHARE_TAGS
            + NON_ACCRUAL_FV_PCT_TAGS
            + NON_ACCRUAL_COST_PCT_TAGS
            + NON_ACCRUAL_FV_AMOUNT_TAGS
            + NON_ACCRUAL_COST_AMOUNT_TAGS
            + NON_ACCRUAL_COUNT_TAGS
            + PARTIAL_PIK_NON_ACCRUAL_TAGS
        )
    }

    facts_by_adsh: dict[str, dict[str, list[dict[str, str]]]] = {
        adsh: {} for adsh in current_filers
    }
    with (ROOT / "bdc_2026_02" / "datasets" / "num.tsv").open("r", encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle, delimiter="\t")
        for row in reader:
            adsh = row["adsh"]
            if adsh not in current_filers:
                continue
            if row["tag"] not in tracked_tags:
                continue
            if row["ddate"] != current_filers[adsh]["period"]:
                continue
            facts_by_adsh.setdefault(adsh, {}).setdefault(row["tag"], []).append(row)

    output_rows: list[dict[str, object]] = []
    for adsh, sub_row in sorted(current_filers.items(), key=lambda item: item[1]["name"]):
        universe_row = universe_by_name[sub_row["name"]]
        facts_by_tag = facts_by_adsh.get(adsh, {})

        pik_income = choose_metric(facts_by_tag, PIK_AMOUNT_TAGS, round_digits=2)
        gross_income = choose_metric(facts_by_tag, GROSS_INCOME_TAGS, round_digits=2)
        pik_share = choose_metric(facts_by_tag, PIK_SHARE_TAGS, scale=100, round_digits=2)

        if not metric_has_value(pik_share) and metric_has_value(pik_income) and metric_has_value(gross_income):
            gross_value = float(gross_income["value"])
            if gross_value > 0:
                pik_share = {
                    "value": round((float(pik_income["value"]) / gross_value) * 100, 2),
                    "tag": f"{pik_income['tag']} / {gross_income['tag']}",
                    "basis": "derived_pct_of_reported_income_proxy",
                    "selection_method": "derived_from_amounts",
                }

        non_accrual_fv_pct = choose_metric(facts_by_tag, NON_ACCRUAL_FV_PCT_TAGS, scale=100, round_digits=2)
        non_accrual_cost_pct = choose_metric(facts_by_tag, NON_ACCRUAL_COST_PCT_TAGS, scale=100, round_digits=2)
        non_accrual_fv = choose_metric(facts_by_tag, NON_ACCRUAL_FV_AMOUNT_TAGS, round_digits=2)
        non_accrual_cost = choose_metric(facts_by_tag, NON_ACCRUAL_COST_AMOUNT_TAGS, round_digits=2)
        non_accrual_count = choose_metric(facts_by_tag, NON_ACCRUAL_COUNT_TAGS, round_digits=0)
        partial_pik_non_accrual_count = choose_metric(
            facts_by_tag,
            PARTIAL_PIK_NON_ACCRUAL_TAGS,
            round_digits=0,
        )

        non_accrual_positive_flag = any(
            metric_has_value(metric) and float(metric["value"]) > 0
            for metric in (
                non_accrual_fv_pct,
                non_accrual_cost_pct,
                non_accrual_fv,
                non_accrual_cost,
                non_accrual_count,
                partial_pik_non_accrual_count,
            )
        )
        pik_positive_flag = any(
            metric_has_value(metric) and float(metric["value"]) > 0
            for metric in (pik_income, pik_share)
        )

        row = {
            "name": sub_row["name"],
            "ticker": universe_row["ticker"],
            "classification": universe_row["classification"],
            "strategy_tag": universe_row["strategy_tag"],
            "adsh": adsh,
            "form": sub_row["form"],
            "period": sub_row["period"],
            "filed": sub_row["filed"],
            "pik_disclosed_flag": int(pik_positive_flag or metric_has_value(pik_income) or metric_has_value(pik_share)),
            "non_accrual_disclosed_flag": int(
                non_accrual_positive_flag
                or metric_has_value(non_accrual_fv_pct)
                or metric_has_value(non_accrual_cost_pct)
                or metric_has_value(non_accrual_fv)
                or metric_has_value(non_accrual_cost)
                or metric_has_value(non_accrual_count)
            ),
            "non_accrual_positive_flag": int(non_accrual_positive_flag),
        }
        row.update(metric_to_row("pik_income_usd", pik_income))
        row.update(metric_to_row("gross_investment_income_usd", gross_income))
        row.update(metric_to_row("pik_share_pct", pik_share))
        row.update(metric_to_row("non_accrual_fv_pct", non_accrual_fv_pct))
        row.update(metric_to_row("non_accrual_cost_pct", non_accrual_cost_pct))
        row.update(metric_to_row("non_accrual_fv_usd", non_accrual_fv))
        row.update(metric_to_row("non_accrual_cost_usd", non_accrual_cost))
        row.update(metric_to_row("non_accrual_count", non_accrual_count))
        row.update(metric_to_row("partial_pik_non_accrual_count", partial_pik_non_accrual_count))
        output_rows.append(row)

    return output_rows


def main() -> int:
    output_rows = build_metrics()
    output_path = ROOT / "data" / "processed" / "2026-02_earnings_quality_metrics.csv"
    fieldnames = [
        "name",
        "ticker",
        "classification",
        "strategy_tag",
        "adsh",
        "form",
        "period",
        "filed",
        "pik_disclosed_flag",
        "non_accrual_disclosed_flag",
        "non_accrual_positive_flag",
        "pik_income_usd",
        "pik_income_usd_source_tag",
        "pik_income_usd_basis",
        "pik_income_usd_selection_method",
        "gross_investment_income_usd",
        "gross_investment_income_usd_source_tag",
        "gross_investment_income_usd_basis",
        "gross_investment_income_usd_selection_method",
        "pik_share_pct",
        "pik_share_pct_source_tag",
        "pik_share_pct_basis",
        "pik_share_pct_selection_method",
        "non_accrual_fv_pct",
        "non_accrual_fv_pct_source_tag",
        "non_accrual_fv_pct_basis",
        "non_accrual_fv_pct_selection_method",
        "non_accrual_cost_pct",
        "non_accrual_cost_pct_source_tag",
        "non_accrual_cost_pct_basis",
        "non_accrual_cost_pct_selection_method",
        "non_accrual_fv_usd",
        "non_accrual_fv_usd_source_tag",
        "non_accrual_fv_usd_basis",
        "non_accrual_fv_usd_selection_method",
        "non_accrual_cost_usd",
        "non_accrual_cost_usd_source_tag",
        "non_accrual_cost_usd_basis",
        "non_accrual_cost_usd_selection_method",
        "non_accrual_count",
        "non_accrual_count_source_tag",
        "non_accrual_count_basis",
        "non_accrual_count_selection_method",
        "partial_pik_non_accrual_count",
        "partial_pik_non_accrual_count_source_tag",
        "partial_pik_non_accrual_count_basis",
        "partial_pik_non_accrual_count_selection_method",
    ]
    with output_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(output_rows)
    print(f"wrote={output_path}")
    print(f"rows={len(output_rows)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
