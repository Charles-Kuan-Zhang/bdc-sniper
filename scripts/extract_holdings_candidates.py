from __future__ import annotations

import argparse
import csv
from collections import Counter
from pathlib import Path


csv.field_size_limit(10_000_000)


ECONOMIC_FIELDS = (
    "Investment Owned, Balance, Principal Amount",
    "Investment Owned, Cost",
    "Investment Owned, Fair Value",
    "Investment Owned, Net Assets, Percentage",
    "Investment Owned, Balance, Shares",
    "Investment Owned, Face Amount",
)

TERM_FIELDS = (
    "Investment Type Axis",
    "InvestmentSubType",
    "Investment Interest Rate",
    "Investment, Basis Spread, Variable Rate",
    "Investment Maturity Date",
    "RateType",
    "Variable Rate Axis",
    "Financial Instrument Performance Status Axis",
)

DERIVATIVE_FIELDS = (
    "Derivative Instrument Axis",
    "Open Forward Foreign Currency Contract, Identifier Axis",
    "Open Swap Contract, Identifier Axis",
    "Derivative Asset",
    "Derivative Liability",
    "Derivative, Notional Amount",
    "Derivative, Fair Value, Net",
    "Derivative, Description of Terms",
)

NOISE_AXES = (
    "Segments Axis",
    "Asset Acquisition Axis",
    "Investment Company, Nonconsolidated Subsidiary Axis",
    "Consolidated Entities Axis",
    "Business Acquisition Axis",
)

OUTPUT_FIELDS = [
    "bdc_name",
    "ticker",
    "classification",
    "strategy_tag",
    "confidence",
    "adsh",
    "form",
    "filed",
    "period",
    "inlineurl",
    "issuer_name_raw",
    "issuer_name_clean",
    "investment_name_raw",
    "industry_raw",
    "investment_type_raw",
    "interest_rate_raw",
    "spread_raw",
    "maturity_date",
    "principal_amount",
    "cost",
    "fair_value",
    "pct_net_assets",
    "performance_status_raw",
    "core_universe",
    "candidate_reason",
]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Extract candidate loan holdings rows from SEC BDC soi.tsv."
    )
    parser.add_argument(
        "--soi",
        default="bdc_2026_02/soi.tsv",
        help="Path to the SEC SOI TSV file.",
    )
    parser.add_argument(
        "--classification",
        default="data/universe/2026-02_latest_universe_classification_seed.csv",
        help="Path to the universe classification seed CSV.",
    )
    parser.add_argument(
        "--output",
        default="data/processed/2026-02_holdings_candidates.csv",
        help="Path to the extracted candidate holdings CSV.",
    )
    return parser.parse_args()


def nonempty(value: str | None) -> bool:
    return bool(value and value.strip())


def parse_number(value: str | None) -> float:
    if not value or not value.strip():
        return 0.0
    try:
        return float(value.strip().replace(",", ""))
    except ValueError:
        return 0.0


def clean_member_label(value: str | None) -> str:
    if not value:
        return ""
    cleaned = value.strip()
    if cleaned.endswith(" [Member]"):
        cleaned = cleaned[:-9]
    return cleaned.strip()


def first_nonempty(row: dict[str, str], *fields: str) -> str:
    for field in fields:
        value = row.get(field, "")
        if nonempty(value):
            return value.strip()
    return ""


def load_classification_map(path: Path) -> dict[str, dict[str, str]]:
    with path.open("r", encoding="utf-8", newline="") as handle:
        rows = csv.DictReader(handle)
        return {row["name"]: row for row in rows}


def looks_like_derivative(row: dict[str, str]) -> bool:
    return any(nonempty(row.get(field, "")) for field in DERIVATIVE_FIELDS)


def has_economics(row: dict[str, str]) -> bool:
    return any(nonempty(row.get(field, "")) for field in ECONOMIC_FIELDS)


def has_positive_economics(row: dict[str, str]) -> bool:
    return any(parse_number(row.get(field, "")) > 0 for field in ECONOMIC_FIELDS)


def has_terms(row: dict[str, str]) -> bool:
    return any(nonempty(row.get(field, "")) for field in TERM_FIELDS)


def has_noise_axes(row: dict[str, str]) -> bool:
    return any(nonempty(row.get(field, "")) for field in NOISE_AXES)


def issuer_name(row: dict[str, str]) -> str:
    return first_nonempty(row, "Investment, Issuer Name Axis", "Investment, Name Axis")


def industry_name(row: dict[str, str]) -> str:
    return first_nonempty(
        row,
        "Industry Sector Axis",
        "Investment, Industry Sector [Extensible Enumeration]",
        "TypeOfIndustry",
    )


def investment_type(row: dict[str, str]) -> str:
    return first_nonempty(
        row,
        "Investment Type Axis",
        "InvestmentSubType",
        "InvestmentHoldings",
    )


def candidate_reason(row: dict[str, str]) -> str:
    issuer_raw = issuer_name(row)
    issuer_clean = clean_member_label(issuer_raw).lower()
    economics = has_economics(row)
    terms = has_terms(row)
    noise = has_noise_axes(row)

    if row.get("ddate", "").strip() and row.get("period", "").strip():
        if row["ddate"].strip() != row["period"].strip():
            return "drop_non_current_ddate"
    if looks_like_derivative(row):
        return "drop_derivative"
    if not nonempty(issuer_raw):
        return "drop_no_issuer"
    if "portfolio company" in issuer_clean:
        return "drop_placeholder_issuer"
    if not has_positive_economics(row):
        return "drop_zero_economics"
    if noise and not economics:
        return "drop_noise_axis_without_economics"
    if not economics and not terms:
        return "drop_issuer_without_economics_or_terms"
    return "keep_candidate"


def transform_row(
    row: dict[str, str], classification_row: dict[str, str] | None
) -> dict[str, str]:
    classification_row = classification_row or {}
    issuer_raw = issuer_name(row)
    investment_name_raw = row.get("Investment, Name Axis", "").strip()
    output = {
        "bdc_name": row.get("name", "").strip(),
        "ticker": classification_row.get("ticker", "").strip(),
        "classification": classification_row.get("classification", "").strip(),
        "strategy_tag": classification_row.get("strategy_tag", "").strip(),
        "confidence": classification_row.get("confidence", "").strip(),
        "adsh": row.get("adsh", "").strip(),
        "form": row.get("form", "").strip(),
        "filed": row.get("filed", "").strip(),
        "period": row.get("period", "").strip(),
        "inlineurl": row.get("inlineurl", "").strip(),
        "issuer_name_raw": issuer_raw,
        "issuer_name_clean": clean_member_label(issuer_raw),
        "investment_name_raw": investment_name_raw,
        "industry_raw": clean_member_label(industry_name(row)),
        "investment_type_raw": clean_member_label(investment_type(row)),
        "interest_rate_raw": row.get("Investment Interest Rate", "").strip(),
        "spread_raw": row.get("Investment, Basis Spread, Variable Rate", "").strip(),
        "maturity_date": row.get("Investment Maturity Date", "").strip(),
        "principal_amount": first_nonempty(
            row,
            "Investment Owned, Balance, Principal Amount",
            "Investment Owned, Face Amount",
        ),
        "cost": row.get("Investment Owned, Cost", "").strip(),
        "fair_value": row.get("Investment Owned, Fair Value", "").strip(),
        "pct_net_assets": row.get("Investment Owned, Net Assets, Percentage", "").strip(),
        "performance_status_raw": clean_member_label(
            row.get("Financial Instrument Performance Status Axis", "")
        ),
        "core_universe": "1"
        if classification_row.get("classification", "")
        in {"public_traded", "non_traded_retail"}
        else "0",
        "candidate_reason": candidate_reason(row),
    }
    return output


def main() -> int:
    args = parse_args()

    soi_path = Path(args.soi)
    classification_path = Path(args.classification)
    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    classification_map = load_classification_map(classification_path)

    kept = 0
    classification_counter: Counter[str] = Counter()
    reason_counter: Counter[str] = Counter()

    with soi_path.open("r", encoding="utf-8", newline="") as source, output_path.open(
        "w", encoding="utf-8", newline=""
    ) as target:
        reader = csv.DictReader(source, delimiter="\t")
        writer = csv.DictWriter(target, fieldnames=OUTPUT_FIELDS)
        writer.writeheader()

        for row in reader:
            transformed = transform_row(row, classification_map.get(row.get("name", "").strip()))
            reason_counter[transformed["candidate_reason"]] += 1

            if transformed["candidate_reason"] != "keep_candidate":
                continue

            writer.writerow(transformed)
            kept += 1
            classification_counter[transformed["classification"] or "unclassified"] += 1

    print(f"wrote={output_path}")
    print(f"kept_rows={kept}")
    for name, count in sorted(classification_counter.items()):
        print(f"classification::{name}={count}")
    for name, count in sorted(reason_counter.items()):
        print(f"reason::{name}={count}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
