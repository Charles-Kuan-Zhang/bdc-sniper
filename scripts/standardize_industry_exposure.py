from __future__ import annotations

import argparse
import csv
from collections import defaultdict
from pathlib import Path


DETAIL_FIELDS = [
    "bdc_name",
    "ticker",
    "classification",
    "strategy_tag",
    "industry_raw",
    "industry_std",
    "cost",
    "fair_value",
    "source_mode",
    "row_count",
]

SUMMARY_FIELDS = [
    "classification",
    "industry_std",
    "cost",
    "fair_value",
    "bdc_count",
    "row_count",
]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Standardize raw industry labels from BDC industry exposure output."
    )
    parser.add_argument(
        "--input",
        default="data/processed/2026-02_industry_exposure.csv",
        help="Path to the raw industry exposure CSV.",
    )
    parser.add_argument(
        "--detail-output",
        default="data/processed/2026-02_industry_exposure_standardized.csv",
        help="Path to the standardized detailed CSV.",
    )
    parser.add_argument(
        "--summary-output",
        default="data/processed/2026-02_industry_exposure_summary.csv",
        help="Path to the aggregated summary CSV.",
    )
    return parser.parse_args()


def parse_number(value: str | None) -> float:
    if not value or not value.strip():
        return 0.0
    try:
        return float(value.strip().replace(",", ""))
    except ValueError:
        return 0.0


def format_number(value: float) -> str:
    if not value:
        return ""
    return f"{value:.4f}"


def is_invalid_label(label: str) -> bool:
    lowered = label.lower().strip()
    invalid_tokens = (
        "total industry",
        "total investments",
        "total portfolio",
        "total investment",
        "credit opportunities partners",
    )
    return any(token in lowered for token in invalid_tokens)


def normalize_industry(label: str) -> str:
    lowered = label.lower().strip()

    if any(token in lowered for token in ("investment funds", "investment vehicles", "joint ventures", "asset based lending", "fund finance", "first lien senior secured", "multi-sector holdings")):
        return "funds_jvs"
    if any(token in lowered for token in ("software", "application software", "systems software", "saas")):
        return "software"
    if any(token in lowered for token in ("internet software", "internet services", "it services", "technology hardware", "technology sector", "high tech", "semiconductors", "communications equipment", "electronic equipment")):
        return "technology"
    if any(token in lowered for token in ("healthcare", "health care", "medical devices", "pharmaceutical", "biotechnology", "life sciences", "drug discovery", "drug retail")):
        return "healthcare"
    if any(token in lowered for token in ("insurance", "financial services", "diversified financial services", "specialized finance", "fire finance", "capital markets", "consumer finance", "banks")):
        return "financials"
    if any(token in lowered for token in ("professional services", "commercial and professional services", "commercial services", "commercial services & supplies", "commercial services and supplies", "consumer and business services", "business services", "human resource support services", "research & consulting services", "diversified support services", "education services", "office services & supplies", "environmental & facilities services", "infrastructure and environmental services")):
        return "business_services"
    if any(token in lowered for token in ("consumer services", "consumer sector", "consumer discretionary", "retailing and distribution", "retail and consumer products", "specialty retail", "household durables", "hotels, restaurants", "hotels restaurants", "leisure", "gaming", "casinos", "footwear")):
        return "consumer"
    if any(token in lowered for token in ("aerospace", "air freight", "airlines", "auto", "automotive", "capital goods", "capital equipment", "machinery", "building products", "construction", "manufacturing", "industrial", "distribution sector", "distributors sector", "distributors", "trading companies", "transportation", "road and rail", "electrical equipment", "electrical components")):
        return "industrials"
    if any(token in lowered for token in ("media", "entertainment", "interactive media", "telecommunication", "broadband", "wireless")):
        return "media_telecom"
    if any(token in lowered for token in ("energy", "oil", "gas", "utilities", "renewable")):
        return "energy_utilities"
    if any(token in lowered for token in ("real estate", "reit", "property")):
        return "real_estate"
    if any(token in lowered for token in ("food", "beverage", "consumer staples", "agriculture", "packaging")):
        return "consumer_staples"
    if any(token in lowered for token in ("materials", "chemicals", "metals", "mining", "paper", "forest products")):
        return "materials"
    return "other"


def main() -> int:
    args = parse_args()
    input_path = Path(args.input)
    detail_output_path = Path(args.detail_output)
    summary_output_path = Path(args.summary_output)
    detail_output_path.parent.mkdir(parents=True, exist_ok=True)

    summary: dict[tuple[str, str], dict[str, object]] = defaultdict(
        lambda: {"cost": 0.0, "fair_value": 0.0, "bdcs": set(), "rows": 0}
    )
    detail_rows: list[dict[str, str]] = []

    with input_path.open("r", encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle)
        for row in reader:
            raw = row.get("industry_raw", "").strip()
            if not raw or is_invalid_label(raw):
                continue

            industry_std = normalize_industry(raw)
            detail_row = {
                "bdc_name": row.get("bdc_name", "").strip(),
                "ticker": row.get("ticker", "").strip(),
                "classification": row.get("classification", "").strip(),
                "strategy_tag": row.get("strategy_tag", "").strip(),
                "industry_raw": raw,
                "industry_std": industry_std,
                "cost": row.get("cost", "").strip(),
                "fair_value": row.get("fair_value", "").strip(),
                "source_mode": row.get("source_mode", "").strip(),
                "row_count": row.get("row_count", "").strip(),
            }
            detail_rows.append(detail_row)

            key = (detail_row["classification"], industry_std)
            summary[key]["cost"] = float(summary[key]["cost"]) + parse_number(detail_row["cost"])
            summary[key]["fair_value"] = float(summary[key]["fair_value"]) + parse_number(
                detail_row["fair_value"]
            )
            summary[key]["rows"] = int(summary[key]["rows"]) + 1
            summary[key]["bdcs"].add(detail_row["bdc_name"])

    with detail_output_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=DETAIL_FIELDS)
        writer.writeheader()
        writer.writerows(detail_rows)

    with summary_output_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=SUMMARY_FIELDS)
        writer.writeheader()
        for (classification, industry_std), values in sorted(summary.items()):
            writer.writerow(
                {
                    "classification": classification,
                    "industry_std": industry_std,
                    "cost": format_number(float(values["cost"])),
                    "fair_value": format_number(float(values["fair_value"])),
                    "bdc_count": str(len(values["bdcs"])),
                    "row_count": str(int(values["rows"])),
                }
            )

    print(f"wrote_detail={detail_output_path}")
    print(f"wrote_summary={summary_output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
