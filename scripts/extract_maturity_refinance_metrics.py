from __future__ import annotations

import csv
from collections import Counter, defaultdict
from datetime import date
from itertools import combinations
from pathlib import Path
import re
import unicodedata


ROOT = Path(__file__).resolve().parents[1]
csv.field_size_limit(10_000_000)


POSITION_FIELDS = [
    "bdc_name",
    "ticker",
    "classification",
    "strategy_tag",
    "confidence",
    "period",
    "instrument_label",
    "instrument_label_short",
    "industry_raw",
    "investment_type_raw",
    "maturity_date",
    "days_to_maturity",
    "years_to_maturity",
    "maturity_bucket",
    "principal_amount",
    "cost",
    "fair_value",
    "performance_status_raw",
    "row_count",
]


SUMMARY_FIELDS = [
    "bdc_name",
    "ticker",
    "classification",
    "strategy_tag",
    "confidence",
    "period",
    "instrument_count",
    "instrument_total_fv",
    "maturity_covered_count",
    "maturity_covered_fv",
    "maturity_coverage_pct",
    "wall_12m_count",
    "wall_12m_fv",
    "wall_12m_share_pct",
    "wall_24m_count",
    "wall_24m_fv",
    "wall_24m_share_pct",
    "matured_or_past_due_count",
    "matured_or_past_due_fv",
    "matured_or_past_due_share_pct",
    "weighted_avg_years_to_maturity",
    "next_maturity_date",
    "next_maturity_fv",
]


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


def format_number(value: float) -> str:
    if not value:
        return ""
    return f"{value:.4f}"


def best_mode(values: list[str]) -> str:
    filtered = [value for value in values if value]
    if not filtered:
        return ""
    counts = Counter(filtered)
    return counts.most_common(1)[0][0]


def subset_matches_total(values: list[float], tolerance: float = 0.03) -> float | None:
    positives = sorted({round(value, 6) for value in values if value > 0})
    if len(positives) < 2:
        return positives[0] if positives else None

    largest = positives[-1]
    smaller = positives[:-1]
    if smaller and abs(largest - sum(smaller)) / largest <= tolerance:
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


def first_nonempty(row: dict[str, str], *fields: str) -> str:
    for field in fields:
        value = row.get(field, "")
        if value and value.strip():
            return value.strip()
    return ""


def clean_member_label(value: str | None) -> str:
    if not value:
        return ""
    cleaned = value.strip()
    if cleaned.endswith(" [Member]"):
        cleaned = cleaned[:-9]
    cleaned = unicodedata.normalize("NFKD", cleaned).encode("ascii", "ignore").decode("ascii")
    cleaned = re.sub(r"\s+", " ", cleaned)
    return cleaned.strip()


def instrument_label(row: dict[str, str]) -> str:
    return clean_member_label(
        first_nonempty(
            row,
            "Investment, Identifier Axis",
            "Investment, Name Axis",
            "Investment, Issuer Name Axis",
        )
    )


def industry_name(row: dict[str, str]) -> str:
    return clean_member_label(
        first_nonempty(
            row,
            "Industry Sector Axis",
            "Investment, Industry Sector [Extensible Enumeration]",
            "TypeOfIndustry",
        )
    )


def investment_type(row: dict[str, str]) -> str:
    return clean_member_label(
        first_nonempty(
            row,
            "Investment Type Axis",
            "InvestmentSubType",
            "InvestmentHoldings",
        )
    )


def performance_status(row: dict[str, str]) -> str:
    return clean_member_label(row.get("Financial Instrument Performance Status Axis", ""))


def short_label(value: str, limit: int = 96) -> str:
    if len(value) <= limit:
        return value
    return f"{value[: limit - 3].rstrip()}..."


def parse_iso_date(value: str | None) -> date | None:
    if not value or not value.strip():
        return None
    try:
        return date.fromisoformat(value.strip())
    except ValueError:
        return None


def maturity_bucket(period_date: date, maturity_date: date | None) -> str:
    if maturity_date is None:
        return "unknown"
    days = (maturity_date - period_date).days
    if days <= 0:
        return "matured_or_past_due"
    if days <= 366:
        return "within_12m"
    if days <= 732:
        return "within_24m"
    return "over_24m"


def main() -> int:
    universe_rows = load_csv(ROOT / "data" / "universe" / "2026-02_latest_universe_classification_seed.csv")
    universe_map = {row["name"]: row for row in universe_rows}

    grouped_rows: dict[tuple[str, str], list[dict[str, str]]] = defaultdict(list)
    with (ROOT / "bdc_2026_02" / "soi.tsv").open("r", encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle, delimiter="\t")
        for row in reader:
            universe_row = universe_map.get(row["name"])
            if not universe_row:
                continue
            if universe_row["classification"] == "private":
                continue
            if row.get("ddate", "").strip() != row.get("period", "").strip():
                continue

            label = instrument_label(row)
            if not label:
                continue

            principal = parse_number(
                first_nonempty(
                    row,
                    "Investment Owned, Balance, Principal Amount",
                    "Investment Owned, Face Amount",
                )
            )
            cost = parse_number(row.get("Investment Owned, Cost", ""))
            fair_value = parse_number(row.get("Investment Owned, Fair Value", ""))
            if max(principal, cost, fair_value) <= 0:
                continue

            grouped_rows[(row["name"].strip(), label)].append(row)

    position_rows: list[dict[str, str]] = []
    positions_by_bdc: dict[str, list[dict[str, str]]] = defaultdict(list)

    for (bdc_name, label), rows in sorted(grouped_rows.items()):
        sample = rows[0]
        universe_row = universe_map[bdc_name]
        period_value = sample.get("period", "").strip().replace("-", "")
        period_date = parse_iso_date(
            f"{period_value[:4]}-{period_value[4:6]}-{period_value[6:8]}" if len(period_value) == 8 else ""
        )
        maturity_value = best_mode([row.get("Investment Maturity Date", "").strip() for row in rows])
        maturity_date_value = parse_iso_date(maturity_value)
        bucket = maturity_bucket(period_date, maturity_date_value) if period_date else "unknown"
        days_to_maturity = (
            str((maturity_date_value - period_date).days)
            if maturity_date_value is not None and period_date is not None
            else ""
        )
        years_to_maturity = (
            f"{((maturity_date_value - period_date).days / 365.25):.2f}"
            if maturity_date_value is not None and period_date is not None
            else ""
        )
        position_row = {
            "bdc_name": bdc_name,
            "ticker": universe_row.get("ticker", ""),
            "classification": universe_row.get("classification", ""),
            "strategy_tag": universe_row.get("strategy_tag", ""),
            "confidence": universe_row.get("confidence", ""),
            "period": sample.get("period", "").strip(),
            "instrument_label": label,
            "instrument_label_short": short_label(label),
            "industry_raw": best_mode([industry_name(row) for row in rows]),
            "investment_type_raw": best_mode([investment_type(row) for row in rows]),
            "maturity_date": maturity_value,
            "days_to_maturity": days_to_maturity,
            "years_to_maturity": years_to_maturity,
            "maturity_bucket": bucket,
            "principal_amount": format_number(
                collapse_metric(
                    [
                        parse_number(
                            first_nonempty(
                                row,
                                "Investment Owned, Balance, Principal Amount",
                                "Investment Owned, Face Amount",
                            )
                        )
                        for row in rows
                    ]
                )
            ),
            "cost": format_number(collapse_metric([parse_number(row.get("Investment Owned, Cost", "")) for row in rows])),
            "fair_value": format_number(
                collapse_metric([parse_number(row.get("Investment Owned, Fair Value", "")) for row in rows])
            ),
            "performance_status_raw": best_mode([performance_status(row) for row in rows]),
            "row_count": str(len(rows)),
        }
        position_rows.append(position_row)
        positions_by_bdc[bdc_name].append(position_row)

    summary_rows: list[dict[str, str]] = []
    for bdc_name, rows in sorted(positions_by_bdc.items()):
        sample = rows[0]
        period_date = parse_iso_date(
            f"{sample['period'][:4]}-{sample['period'][4:6]}-{sample['period'][6:8]}" if len(sample["period"]) == 8 else ""
        )
        total_fv = sum(parse_number(row["fair_value"]) for row in rows)
        maturity_rows = [row for row in rows if row["maturity_date"]]
        covered_fv = sum(parse_number(row["fair_value"]) for row in maturity_rows)
        within_12m_rows = [row for row in maturity_rows if row["maturity_bucket"] in {"matured_or_past_due", "within_12m"}]
        within_24m_rows = [row for row in maturity_rows if row["maturity_bucket"] in {"matured_or_past_due", "within_12m", "within_24m"}]
        matured_rows = [row for row in maturity_rows if row["maturity_bucket"] == "matured_or_past_due"]

        weighted_years = 0.0
        if covered_fv > 0:
            weighted_years = sum(
                parse_number(row["fair_value"]) * float(row["years_to_maturity"])
                for row in maturity_rows
                if row["years_to_maturity"]
            ) / covered_fv

        next_row = None
        if period_date is not None:
            next_candidates = [
                row for row in maturity_rows if parse_iso_date(row["maturity_date"]) is not None
            ]
            next_row = min(
                next_candidates,
                key=lambda row: (
                    parse_iso_date(row["maturity_date"]) or period_date,
                    -parse_number(row["fair_value"]),
                ),
                default=None,
            )

        summary_rows.append(
            {
                "bdc_name": bdc_name,
                "ticker": sample["ticker"],
                "classification": sample["classification"],
                "strategy_tag": sample["strategy_tag"],
                "confidence": sample["confidence"],
                "period": sample["period"],
                "instrument_count": str(len(rows)),
                "instrument_total_fv": format_number(total_fv),
                "maturity_covered_count": str(len(maturity_rows)),
                "maturity_covered_fv": format_number(covered_fv),
                "maturity_coverage_pct": format_number((covered_fv / total_fv) * 100 if total_fv > 0 else 0.0),
                "wall_12m_count": str(len(within_12m_rows)),
                "wall_12m_fv": format_number(sum(parse_number(row["fair_value"]) for row in within_12m_rows)),
                "wall_12m_share_pct": format_number(
                    (sum(parse_number(row["fair_value"]) for row in within_12m_rows) / covered_fv) * 100 if covered_fv > 0 else 0.0
                ),
                "wall_24m_count": str(len(within_24m_rows)),
                "wall_24m_fv": format_number(sum(parse_number(row["fair_value"]) for row in within_24m_rows)),
                "wall_24m_share_pct": format_number(
                    (sum(parse_number(row["fair_value"]) for row in within_24m_rows) / covered_fv) * 100 if covered_fv > 0 else 0.0
                ),
                "matured_or_past_due_count": str(len(matured_rows)),
                "matured_or_past_due_fv": format_number(sum(parse_number(row["fair_value"]) for row in matured_rows)),
                "matured_or_past_due_share_pct": format_number(
                    (sum(parse_number(row["fair_value"]) for row in matured_rows) / covered_fv) * 100 if covered_fv > 0 else 0.0
                ),
                "weighted_avg_years_to_maturity": format_number(weighted_years),
                "next_maturity_date": next_row["maturity_date"] if next_row else "",
                "next_maturity_fv": format_number(parse_number(next_row["fair_value"]) if next_row else 0.0),
            }
        )

    positions_path = ROOT / "data" / "processed" / "2026-02_maturity_positions.csv"
    summary_path = ROOT / "data" / "processed" / "2026-02_maturity_summary.csv"
    with positions_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=POSITION_FIELDS)
        writer.writeheader()
        writer.writerows(position_rows)
    with summary_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=SUMMARY_FIELDS)
        writer.writeheader()
        writer.writerows(summary_rows)

    print(f"wrote_positions={positions_path}")
    print(f"wrote_summary={summary_path}")
    print(f"positions={len(position_rows)}")
    print(f"summaries={len(summary_rows)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
