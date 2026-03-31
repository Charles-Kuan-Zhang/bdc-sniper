from __future__ import annotations

import csv
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]

NII_PER_SHARE_TAGS = (
    ("NetInvestmentIncomePerShareBasic", "reported_nii_per_share"),
    ("NetInvestmentIncomePerShareDiluted", "reported_nii_per_share"),
    ("NetInvestmentIncomePerShare", "reported_nii_per_share"),
    ("InvestmentCompanyNetInvestmentIncomeBeforeTaxesPerBasicShare", "reported_nii_per_share_before_taxes"),
)

NII_AMOUNT_TAGS = (
    ("NetInvestmentIncome", "reported_nii_usd"),
    ("NetInvestmentIncomelosses", "reported_nii_usd"),
)

SHARE_COUNT_TAGS = (
    ("WeightedAverageNumberOfSharesOutstandingBasic", "weighted_average_basic_shares"),
    ("WeightedAverageNumberOfDilutedSharesOutstanding", "weighted_average_diluted_shares"),
    ("CommonStockSharesOutstanding", "common_shares_outstanding"),
    ("SharesOutstanding", "shares_outstanding"),
)

DISTRIBUTION_PER_SHARE_TAGS = (
    ("InvestmentCompanyDistributionToShareholdersPerShare", "reported_distribution_per_share"),
    ("CommonStockDividendsPerShareDeclared", "reported_distribution_per_share"),
    ("CommonStockDividendsPerShareDeclaredOrdinary", "reported_distribution_per_share"),
    ("InvestmentCompanyDistributionToShareholdersFromNetInvestmentIncomePerShare", "reported_distribution_per_share"),
    ("InvestmentCompanyDividendDistributionPerShare", "reported_distribution_per_share"),
)

OUTPUT_FIELDS = [
    "bdc_name",
    "ticker",
    "classification",
    "strategy_tag",
    "adsh",
    "period",
    "nii_per_share",
    "nii_source_tag",
    "nii_basis",
    "nii_selection_method",
    "nii_amount_usd",
    "nii_amount_source_tag",
    "share_count",
    "share_count_source_tag",
    "distribution_per_share",
    "distribution_source_tag",
    "distribution_selection_method",
    "pik_share_pct",
    "coverage_ratio",
    "ex_pik_nii_per_share_proxy",
    "ex_pik_coverage_ratio_proxy",
    "coverage_status",
]


def load_csv(path: Path, delimiter: str = ",") -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle, delimiter=delimiter))


def parse_number(value: str | None) -> float | None:
    if value is None:
        return None
    cleaned = value.strip().replace(",", "")
    if not cleaned:
        return None
    try:
        return float(cleaned)
    except ValueError:
        return None


def format_number(value: float | None, digits: int = 4) -> str:
    if value is None:
        return ""
    return f"{value:.{digits}f}"


def pick_fact(rows: list[dict[str, str]]) -> tuple[dict[str, str] | None, str]:
    if not rows:
        return None, "missing"

    blank_rows = [row for row in rows if not row.get("segments", "").strip() and parse_number(row.get("value")) is not None]
    if blank_rows:
        selected = max(blank_rows, key=lambda row: abs(parse_number(row.get("value")) or 0.0))
        method = "blank_single" if len(blank_rows) == 1 else "blank_max_abs"
        return selected, method

    usable_rows = [row for row in rows if parse_number(row.get("value")) is not None]
    if not usable_rows:
        return None, "missing"

    selected = max(usable_rows, key=lambda row: abs(parse_number(row.get("value")) or 0.0))
    method = "segmented_single" if len(usable_rows) == 1 else "segmented_max_abs"
    return selected, method


def choose_metric(
    facts_by_tag: dict[str, list[dict[str, str]]],
    tag_priority: tuple[tuple[str, str], ...],
) -> dict[str, str]:
    for tag, basis in tag_priority:
        row, method = pick_fact(facts_by_tag.get(tag, []))
        if not row:
            continue
        return {
            "value": format_number(parse_number(row.get("value")), 4),
            "tag": tag,
            "basis": basis,
            "selection_method": method,
        }
    return {"value": "", "tag": "", "basis": "", "selection_method": "missing"}


def coverage_status(value: float | None) -> str:
    if value is None:
        return "pending"
    if value >= 1.05:
        return "covered"
    if value >= 0.95:
        return "tight"
    return "under_covered"


def main() -> int:
    classification_rows = load_csv(ROOT / "data" / "universe" / "2026-02_latest_universe_classification_seed.csv")
    public_universe = {
        row["name"]: row for row in classification_rows if row["classification"] == "public_traded" and row["ticker"]
    }
    earnings_rows = load_csv(ROOT / "data" / "processed" / "2026-02_earnings_quality_metrics.csv")
    earnings_by_name = {row["name"]: row for row in earnings_rows if row["classification"] == "public_traded"}

    sub_rows = load_csv(ROOT / "bdc_2026_02" / "datasets" / "sub.tsv", delimiter="\t")
    current_filers = {
        row["adsh"]: row
        for row in sub_rows
        if row["name"] in public_universe
    }

    tracked_tags = {tag for tag, _basis in NII_PER_SHARE_TAGS + NII_AMOUNT_TAGS + SHARE_COUNT_TAGS + DISTRIBUTION_PER_SHARE_TAGS}
    facts_by_adsh: dict[str, dict[str, list[dict[str, str]]]] = {adsh: {} for adsh in current_filers}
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

    output_rows: list[dict[str, str]] = []
    for adsh, sub_row in sorted(current_filers.items(), key=lambda item: item[1]["name"]):
        bdc_name = sub_row["name"]
        universe_row = public_universe[bdc_name]
        facts_by_tag = facts_by_adsh.get(adsh, {})
        earnings_row = earnings_by_name.get(bdc_name, {})

        nii_metric = choose_metric(facts_by_tag, NII_PER_SHARE_TAGS)
        nii_amount_metric = choose_metric(facts_by_tag, NII_AMOUNT_TAGS)
        share_count_metric = choose_metric(facts_by_tag, SHARE_COUNT_TAGS)
        distribution_metric = choose_metric(facts_by_tag, DISTRIBUTION_PER_SHARE_TAGS)

        nii_per_share = parse_number(nii_metric["value"])
        nii_amount_usd = parse_number(nii_amount_metric["value"])
        share_count = parse_number(share_count_metric["value"])
        distribution_per_share = parse_number(distribution_metric["value"])
        pik_share_pct = parse_number(earnings_row.get("pik_share_pct"))

        if nii_per_share is None and nii_amount_usd not in (None, 0) and share_count not in (None, 0):
            nii_per_share = nii_amount_usd / share_count
            nii_metric = {
                "value": format_number(nii_per_share, 4),
                "tag": f"{nii_amount_metric['tag']} / {share_count_metric['tag']}",
                "basis": "derived_nii_per_share_from_amount_and_shares",
                "selection_method": "derived_from_amounts",
            }

        coverage_ratio = (
            nii_per_share / distribution_per_share
            if nii_per_share is not None and distribution_per_share not in (None, 0)
            else None
        )
        ex_pik_nii_proxy = (
            nii_per_share * (1 - (pik_share_pct / 100))
            if nii_per_share is not None and pik_share_pct is not None
            else None
        )
        ex_pik_coverage_ratio_proxy = (
            ex_pik_nii_proxy / distribution_per_share
            if ex_pik_nii_proxy is not None and distribution_per_share not in (None, 0)
            else None
        )

        output_rows.append(
            {
                "bdc_name": bdc_name,
                "ticker": universe_row["ticker"],
                "classification": universe_row["classification"],
                "strategy_tag": universe_row["strategy_tag"],
                "adsh": adsh,
                "period": sub_row.get("period", ""),
                "nii_per_share": nii_metric["value"],
                "nii_source_tag": nii_metric["tag"],
                "nii_basis": nii_metric["basis"],
                "nii_selection_method": nii_metric["selection_method"],
                "nii_amount_usd": nii_amount_metric["value"],
                "nii_amount_source_tag": nii_amount_metric["tag"],
                "share_count": share_count_metric["value"],
                "share_count_source_tag": share_count_metric["tag"],
                "distribution_per_share": distribution_metric["value"],
                "distribution_source_tag": distribution_metric["tag"],
                "distribution_selection_method": distribution_metric["selection_method"],
                "pik_share_pct": format_number(pik_share_pct, 2),
                "coverage_ratio": format_number(coverage_ratio, 2),
                "ex_pik_nii_per_share_proxy": format_number(ex_pik_nii_proxy, 4),
                "ex_pik_coverage_ratio_proxy": format_number(ex_pik_coverage_ratio_proxy, 2),
                "coverage_status": coverage_status(ex_pik_coverage_ratio_proxy),
            }
        )

    output_path = ROOT / "data" / "processed" / "2026-02_dividend_coverage_metrics.csv"
    output_path.parent.mkdir(parents=True, exist_ok=True)
    with output_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=OUTPUT_FIELDS)
        writer.writeheader()
        writer.writerows(output_rows)

    print(f"wrote={output_path.relative_to(ROOT)}")
    print(f"rows={len(output_rows)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
