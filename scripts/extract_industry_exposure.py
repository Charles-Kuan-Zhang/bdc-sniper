from __future__ import annotations

import argparse
import csv
from collections import Counter, defaultdict
from itertools import combinations
from pathlib import Path


csv.field_size_limit(10_000_000)


OUTPUT_FIELDS = [
    "bdc_name",
    "ticker",
    "classification",
    "strategy_tag",
    "industry_raw",
    "cost",
    "fair_value",
    "source_mode",
    "row_count",
]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Extract latest industry exposure rows from SEC BDC SOI data."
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
        default="data/processed/2026-02_industry_exposure.csv",
        help="Path to the industry exposure CSV.",
    )
    return parser.parse_args()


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


def subset_matches_total(values: list[float], tolerance: float = 0.03) -> float | None:
    positives = sorted({round(value, 6) for value in values if value > 0})
    if len(positives) < 2:
        return positives[0] if positives else None

    largest = positives[-1]
    smaller = positives[:-1]
    if abs(largest - sum(smaller)) / largest <= tolerance:
        return largest

    limit = min(len(smaller), 10)
    candidates = smaller[-limit:]
    for size in range(2, len(candidates) + 1):
        for combo in combinations(candidates, size):
            combo_sum = sum(combo)
            if abs(largest - combo_sum) / largest <= tolerance:
                return largest
    return None


def collapse_metric(values: list[float]) -> float:
    positives = sorted({round(value, 6) for value in values if value > 0})
    if not positives:
        return 0.0
    if len(positives) == 1:
        return positives[0]
    inferred_total = subset_matches_total(positives)
    if inferred_total is not None:
        return inferred_total
    return round(sum(positives), 6)


def format_number(value: float) -> str:
    if not value:
        return ""
    return f"{value:.4f}"


def load_classification_map(path: Path) -> dict[str, dict[str, str]]:
    with path.open("r", encoding="utf-8", newline="") as handle:
        rows = csv.DictReader(handle)
        return {row["name"]: row for row in rows}


def is_current_row(row: dict[str, str]) -> bool:
    return row.get("ddate", "").strip() and row.get("period", "").strip() and row["ddate"].strip() == row["period"].strip()


def main() -> int:
    args = parse_args()
    soi_path = Path(args.soi)
    classification_path = Path(args.classification)
    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    classification_map = load_classification_map(classification_path)
    grouped: dict[tuple[str, str], dict[str, list[dict[str, str]]]] = defaultdict(
        lambda: {"blank": [], "typed": []}
    )

    with soi_path.open("r", encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle, delimiter="\t")
        for row in reader:
            if not is_current_row(row):
                continue

            bdc_name = row.get("name", "").strip()
            classification = classification_map.get(bdc_name, {})
            if classification.get("classification") not in {"public_traded", "non_traded_retail"}:
                continue

            industry = clean_member_label(row.get("Industry Sector Axis", ""))
            if not industry:
                continue

            cost = parse_number(row.get("Investment Owned, Cost", ""))
            fair_value = parse_number(row.get("Investment Owned, Fair Value", ""))
            if cost <= 0 and fair_value <= 0:
                continue

            key = (bdc_name, industry)
            bucket = "typed" if row.get("Investment Type Axis", "").strip() else "blank"
            grouped[key][bucket].append(row)

    with output_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=OUTPUT_FIELDS)
        writer.writeheader()

        for (bdc_name, industry), buckets in sorted(grouped.items()):
            source_rows = buckets["blank"] or buckets["typed"]
            if not source_rows:
                continue

            classification = classification_map.get(bdc_name, {})
            costs = [parse_number(row.get("Investment Owned, Cost", "")) for row in source_rows]
            fair_values = [parse_number(row.get("Investment Owned, Fair Value", "")) for row in source_rows]

            writer.writerow(
                {
                    "bdc_name": bdc_name,
                    "ticker": classification.get("ticker", "").strip(),
                    "classification": classification.get("classification", "").strip(),
                    "strategy_tag": classification.get("strategy_tag", "").strip(),
                    "industry_raw": industry,
                    "cost": format_number(collapse_metric(costs)),
                    "fair_value": format_number(collapse_metric(fair_values)),
                    "source_mode": "blank_investment_type" if buckets["blank"] else "typed_only",
                    "row_count": str(len(source_rows)),
                }
            )

    class_counter: Counter[str] = Counter()
    with output_path.open("r", encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle)
        rows = list(reader)
        for row in rows:
            class_counter[row["classification"]] += 1

    print(f"wrote={output_path}")
    print(f"rows={len(rows)}")
    for name, count in sorted(class_counter.items()):
        print(f"classification::{name}={count}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
