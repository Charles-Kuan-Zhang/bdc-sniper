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

BATCH_SPECS = [
    ("2025q1", ROOT / "bdc_2025q1" / "soi.tsv"),
    ("2025_05", ROOT / "bdc_2025_05" / "soi.tsv"),
    ("2025_08", ROOT / "bdc_2025_08" / "soi.tsv"),
    ("2025_11", ROOT / "bdc_2025_11" / "soi.tsv"),
    ("2026_02", ROOT / "bdc_2026_02" / "soi.tsv"),
]

CORPORATE_SUFFIXES = {
    "inc",
    "llc",
    "ltd",
    "lp",
    "corp",
    "co",
    "plc",
    "sa",
    "nv",
    "ag",
    "gmbh",
    "holdco",
}

GENERIC_TOKENS = {
    "investment",
    "investments",
    "debt",
    "debts",
    "portfolio",
    "company",
    "companies",
    "controlled",
    "affiliate",
    "affiliated",
    "non",
    "issuer",
    "name",
    "type",
    "types",
    "security",
    "securities",
    "loan",
    "loans",
    "term",
    "revolver",
    "revolving",
    "secured",
    "senior",
    "subordinated",
    "tranche",
    "delayed",
    "draw",
    "current",
    "coupon",
    "spread",
    "basis",
    "point",
    "points",
    "above",
    "index",
    "rate",
    "interest",
    "ref",
    "floor",
    "maturity",
    "acquisition",
    "due",
    "class",
    "common",
    "stock",
    "notes",
    "note",
    "unitranche",
    "first",
    "second",
    "lien",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
    "usa",
    "states",
    "united",
    "dba",
    "of",
    "and",
    "the",
}

TERM_CUTOFF_PATTERNS = (
    r"\binterest rate\b",
    r"\bcurrent coupon\b",
    r"\bbasis point\b",
    r"\bspread\b",
    r"\bmaturity\b",
    r"\bacquisition\b",
    r"\bdue\b",
    r"\btype of investment\b",
    r"\bref\b",
    r"\bfloor\b",
)

GROUP_FIELDS = [
    "bdc_name",
    "ticker",
    "strategy_tag",
    "batch_label",
    "period",
    "period_label",
    "base_key",
    "display_label",
    "instrument_count",
    "group_total_fv",
    "maturity_tagged_fv",
    "maturity_coverage_pct",
    "within_12m_fv",
    "within_12m_share_pct",
    "within_24m_fv",
    "within_24m_share_pct",
    "matured_or_past_due_fv",
    "matured_or_past_due_share_pct",
    "weighted_avg_years_to_maturity",
    "weighted_avg_interest_rate",
    "weighted_avg_spread",
    "earliest_maturity_date",
    "latest_maturity_date",
]

EVENT_FIELDS = [
    "bdc_name",
    "ticker",
    "strategy_tag",
    "from_batch",
    "to_batch",
    "from_period",
    "to_period",
    "base_key",
    "display_label",
    "event_type",
    "confidence",
    "current_near_term_fv",
    "current_group_total_fv",
    "next_group_total_fv",
    "current_maturity_coverage_pct",
    "next_maturity_coverage_pct",
    "current_within_12m_share_pct",
    "next_within_12m_share_pct",
    "current_weighted_avg_years_to_maturity",
    "next_weighted_avg_years_to_maturity",
    "maturity_year_delta",
    "current_interest_rate",
    "next_interest_rate",
    "interest_rate_delta",
    "current_spread",
    "next_spread",
    "spread_delta",
    "next_base_key",
]

SUMMARY_FIELDS = [
    "bdc_name",
    "ticker",
    "strategy_tag",
    "event_count",
    "near_term_fv_total",
    "extension_fv",
    "extension_share_pct",
    "extension_and_repricing_fv",
    "extension_and_repricing_share_pct",
    "repriced_only_fv",
    "repriced_only_share_pct",
    "rolled_to_new_instrument_fv",
    "rolled_to_new_instrument_share_pct",
    "repaid_or_exited_fv",
    "repaid_or_exited_share_pct",
    "remains_near_term_fv",
    "remains_near_term_share_pct",
    "avg_extension_year_delta",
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


def parse_optional_number(value: str | None) -> float | None:
    if not value or not value.strip():
        return None
    try:
        return float(value.strip().replace(",", ""))
    except ValueError:
        return None


def format_number(value: float) -> str:
    if not value:
        return ""
    return f"{value:.4f}"


def parse_iso_date(value: str | None) -> date | None:
    if not value or not value.strip():
        return None
    try:
        return date.fromisoformat(value.strip())
    except ValueError:
        return None


def period_to_label(value: str) -> str:
    if len(value) == 8:
        return f"{value[:4]}-{value[4:6]}-{value[6:8]}"
    return value


def clean_text(value: str | None) -> str:
    if not value:
        return ""
    cleaned = value.strip()
    if cleaned.endswith(" [Member]"):
        cleaned = cleaned[:-9]
    cleaned = unicodedata.normalize("NFKD", cleaned).encode("ascii", "ignore").decode("ascii")
    cleaned = re.sub(r"\s+", " ", cleaned)
    return cleaned.strip()


def first_nonempty(row: dict[str, str], *fields: str) -> str:
    for field in fields:
        value = row.get(field, "")
        if value and value.strip():
            return value.strip()
    return ""


def instrument_label(row: dict[str, str]) -> str:
    return clean_text(
        first_nonempty(
            row,
            "Investment, Identifier Axis",
            "Investment, Name Axis",
            "Investment, Issuer Name Axis",
        )
    )


def industry_name(row: dict[str, str]) -> str:
    return clean_text(
        first_nonempty(
            row,
            "Industry Sector Axis",
            "Investment, Industry Sector [Extensible Enumeration]",
            "TypeOfIndustry",
        )
    )


def investment_type(row: dict[str, str]) -> str:
    return clean_text(
        first_nonempty(
            row,
            "Investment Type Axis",
            "InvestmentSubType",
            "InvestmentHoldings",
        )
    )


def collapse_metric(values: list[float], tolerance: float = 0.03) -> float:
    positives = sorted({round(value, 6) for value in values if value > 0})
    if not positives:
        return 0.0
    if len(positives) == 1:
        return positives[0]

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
    return round(sum(positives), 6)


def strip_dynamic_terms(value: str) -> str:
    lowered = value.lower()
    for pattern in TERM_CUTOFF_PATTERNS:
        match = re.search(pattern, lowered)
        if match:
            lowered = lowered[: match.start()]
            break
    lowered = re.sub(r"\b\d{1,2}/\d{1,2}/\d{2,4}\b", " ", lowered)
    lowered = re.sub(r"\b\d+(\.\d+)?%\b", " ", lowered)
    lowered = re.sub(r"\bsofr\b|\blibor\b|\beuribor\b|\bprime\b|\bpik\b", " ", lowered)
    lowered = re.sub(r"[^a-z0-9]+", " ", lowered)
    lowered = re.sub(r"\s+", " ", lowered).strip()
    return lowered


def base_key_from_label(value: str) -> str:
    cleaned = strip_dynamic_terms(value)
    tokens: list[str] = []
    for token in cleaned.split():
        if token.isdigit():
            continue
        if token in CORPORATE_SUFFIXES or token in GENERIC_TOKENS:
            continue
        if len(token) == 1:
            continue
        tokens.append(token)
    if not tokens:
        fallback = re.sub(r"[^a-z0-9]+", " ", clean_text(value).lower())
        fallback = re.sub(r"\s+", " ", fallback).strip()
        return fallback[:120]
    return " ".join(tokens[:8])


def token_set(base_key: str) -> set[str]:
    return set(token for token in base_key.split() if token)


def token_overlap(left: str, right: str) -> float:
    left_tokens = token_set(left)
    right_tokens = token_set(right)
    if not left_tokens or not right_tokens:
        return 0.0
    intersection = left_tokens & right_tokens
    union = left_tokens | right_tokens
    return len(intersection) / len(union)


def weighted_average(pairs: list[tuple[float, float]]) -> float | None:
    filtered = [(value, weight) for value, weight in pairs if value is not None and weight > 0]
    total_weight = sum(weight for _, weight in filtered)
    if total_weight <= 0:
        return None
    return sum(value * weight for value, weight in filtered) / total_weight


def build_groups() -> list[dict[str, str]]:
    universe_rows = load_csv(ROOT / "data" / "universe" / "2026-02_latest_universe_classification_seed.csv")
    universe_map = {row["name"]: row for row in universe_rows}
    group_rows: list[dict[str, str]] = []

    for batch_label, soi_path in BATCH_SPECS:
        grouped: dict[tuple[str, str, str], list[dict[str, str]]] = defaultdict(list)
        with soi_path.open("r", encoding="utf-8", newline="") as handle:
            reader = csv.DictReader(handle, delimiter="\t")
            for row in reader:
                universe_row = universe_map.get(row["name"])
                if not universe_row or universe_row["classification"] != "public_traded":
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

                base_key = base_key_from_label(label)
                grouped[(row["name"].strip(), row["period"].strip(), base_key)].append(row)

        for (bdc_name, period, base_key), rows in sorted(grouped.items()):
            sample = rows[0]
            universe_row = universe_map[bdc_name]
            period_date = parse_iso_date(period_to_label(period))

            position_values = []
            display_labels = []
            maturity_pairs = []
            rate_pairs = []
            spread_pairs = []
            earliest_maturity: date | None = None
            latest_maturity: date | None = None
            within_12m_fv = 0.0
            within_24m_fv = 0.0
            matured_fv = 0.0
            maturity_tagged_fv = 0.0

            for row in rows:
                label = instrument_label(row)
                display_labels.append(label)
                fair_value = collapse_metric([parse_number(row.get("Investment Owned, Fair Value", ""))])
                position_values.append(fair_value)

                maturity_date = parse_iso_date(row.get("Investment Maturity Date", ""))
                if maturity_date and period_date:
                    days = (maturity_date - period_date).days
                    years = days / 365.25
                    maturity_pairs.append((years, fair_value))
                    maturity_tagged_fv += fair_value
                    earliest_maturity = maturity_date if earliest_maturity is None else min(earliest_maturity, maturity_date)
                    latest_maturity = maturity_date if latest_maturity is None else max(latest_maturity, maturity_date)
                    if days <= 0:
                        matured_fv += fair_value
                        within_12m_fv += fair_value
                        within_24m_fv += fair_value
                    elif days <= 366:
                        within_12m_fv += fair_value
                        within_24m_fv += fair_value
                    elif days <= 732:
                        within_24m_fv += fair_value

                rate = parse_optional_number(row.get("Investment Interest Rate"))
                if rate is not None:
                    rate_pairs.append((rate, fair_value))

                spread = parse_optional_number(row.get("Investment, Basis Spread, Variable Rate"))
                if spread is not None:
                    spread_pairs.append((spread, fair_value))

            total_fv = collapse_metric(position_values)
            weighted_years = weighted_average(maturity_pairs)
            weighted_rate = weighted_average(rate_pairs)
            weighted_spread = weighted_average(spread_pairs)
            display_label = Counter(display_labels).most_common(1)[0][0]

            group_rows.append(
                {
                    "bdc_name": bdc_name,
                    "ticker": universe_row.get("ticker", ""),
                    "strategy_tag": universe_row.get("strategy_tag", ""),
                    "batch_label": batch_label,
                    "period": period,
                    "period_label": period_to_label(period),
                    "base_key": base_key,
                    "display_label": display_label,
                    "instrument_count": str(len(rows)),
                    "group_total_fv": format_number(total_fv),
                    "maturity_tagged_fv": format_number(maturity_tagged_fv),
                    "maturity_coverage_pct": format_number((maturity_tagged_fv / total_fv) * 100 if total_fv > 0 else 0.0),
                    "within_12m_fv": format_number(within_12m_fv),
                    "within_12m_share_pct": format_number((within_12m_fv / maturity_tagged_fv) * 100 if maturity_tagged_fv > 0 else 0.0),
                    "within_24m_fv": format_number(within_24m_fv),
                    "within_24m_share_pct": format_number((within_24m_fv / maturity_tagged_fv) * 100 if maturity_tagged_fv > 0 else 0.0),
                    "matured_or_past_due_fv": format_number(matured_fv),
                    "matured_or_past_due_share_pct": format_number((matured_fv / maturity_tagged_fv) * 100 if maturity_tagged_fv > 0 else 0.0),
                    "weighted_avg_years_to_maturity": format_number(weighted_years or 0.0),
                    "weighted_avg_interest_rate": format_number(weighted_rate or 0.0),
                    "weighted_avg_spread": format_number(weighted_spread or 0.0),
                    "earliest_maturity_date": earliest_maturity.isoformat() if earliest_maturity else "",
                    "latest_maturity_date": latest_maturity.isoformat() if latest_maturity else "",
                }
            )

    return group_rows


def classify_event(
    current_row: dict[str, str],
    next_row: dict[str, str] | None,
    confidence: str,
) -> dict[str, str]:
    current_within_12m = parse_optional_number(current_row.get("within_12m_fv")) or 0.0
    current_total = parse_optional_number(current_row.get("group_total_fv")) or 0.0
    current_cov = parse_optional_number(current_row.get("maturity_coverage_pct"))
    next_cov = parse_optional_number(next_row.get("maturity_coverage_pct")) if next_row else None
    current_years = parse_optional_number(current_row.get("weighted_avg_years_to_maturity"))
    next_years = parse_optional_number(next_row.get("weighted_avg_years_to_maturity")) if next_row else None
    year_delta = (next_years - current_years) if current_years is not None and next_years is not None else None
    current_rate = parse_optional_number(current_row.get("weighted_avg_interest_rate"))
    next_rate = parse_optional_number(next_row.get("weighted_avg_interest_rate")) if next_row else None
    rate_delta = (next_rate - current_rate) if current_rate is not None and next_rate is not None else None
    current_spread = parse_optional_number(current_row.get("weighted_avg_spread"))
    next_spread = parse_optional_number(next_row.get("weighted_avg_spread")) if next_row else None
    spread_delta = (next_spread - current_spread) if current_spread is not None and next_spread is not None else None
    next_within_12m = parse_optional_number(next_row.get("within_12m_share_pct")) if next_row else None

    is_extension = year_delta is not None and year_delta >= 0.5
    is_repricing = (
        (rate_delta is not None and abs(rate_delta) >= 0.005)
        or (spread_delta is not None and abs(spread_delta) >= 0.005)
    )

    if next_row is None:
        event_type = "repaid_or_exited"
    elif confidence == "medium":
        event_type = "rolled_to_new_instrument"
    elif is_extension and is_repricing:
        event_type = "extended_and_repriced"
    elif is_extension:
        event_type = "extended"
    elif is_repricing:
        event_type = "repriced_only"
    elif (next_within_12m or 0.0) >= 10.0:
        event_type = "remains_near_term"
    else:
        event_type = "rolled_forward_without_material_change"

    return {
        "event_type": event_type,
        "confidence": confidence,
        "current_near_term_fv": format_number(current_within_12m),
        "current_group_total_fv": format_number(current_total),
        "next_group_total_fv": format_number(parse_optional_number(next_row.get("group_total_fv")) if next_row else 0.0),
        "current_maturity_coverage_pct": format_number(current_cov or 0.0),
        "next_maturity_coverage_pct": format_number(next_cov or 0.0),
        "current_within_12m_share_pct": format_number(parse_optional_number(current_row.get("within_12m_share_pct")) or 0.0),
        "next_within_12m_share_pct": format_number(next_within_12m or 0.0),
        "current_weighted_avg_years_to_maturity": format_number(current_years or 0.0),
        "next_weighted_avg_years_to_maturity": format_number(next_years or 0.0),
        "maturity_year_delta": format_number(year_delta or 0.0),
        "current_interest_rate": format_number(current_rate or 0.0),
        "next_interest_rate": format_number(next_rate or 0.0),
        "interest_rate_delta": format_number(rate_delta or 0.0),
        "current_spread": format_number(current_spread or 0.0),
        "next_spread": format_number(next_spread or 0.0),
        "spread_delta": format_number(spread_delta or 0.0),
        "next_base_key": next_row.get("base_key", "") if next_row else "",
    }


def build_events(group_rows: list[dict[str, str]]) -> list[dict[str, str]]:
    by_bdc_period: dict[tuple[str, str], list[dict[str, str]]] = defaultdict(list)
    periods_by_bdc: dict[str, set[str]] = defaultdict(set)
    for row in group_rows:
        by_bdc_period[(row["bdc_name"], row["period"])].append(row)
        periods_by_bdc[row["bdc_name"]].add(row["period"])

    events: list[dict[str, str]] = []
    for bdc_name, periods in sorted(periods_by_bdc.items()):
        ordered_periods = sorted(periods)
        for current_period, next_period in zip(ordered_periods, ordered_periods[1:]):
            current_rows = by_bdc_period[(bdc_name, current_period)]
            next_rows = by_bdc_period[(bdc_name, next_period)]
            next_by_base = {row["base_key"]: row for row in next_rows}
            used_next_keys: set[str] = set()

            for current_row in current_rows:
                near_term_fv = parse_optional_number(current_row.get("within_12m_fv")) or 0.0
                if near_term_fv <= 0:
                    continue

                match = next_by_base.get(current_row["base_key"])
                confidence = "high" if match else ""

                if match:
                    used_next_keys.add(match["base_key"])
                else:
                    best_candidate = None
                    best_score = 0.0
                    for candidate in next_rows:
                        if candidate["base_key"] in used_next_keys:
                            continue
                        score = token_overlap(current_row["base_key"], candidate["base_key"])
                        if score < 0.55:
                            continue
                        if parse_optional_number(candidate.get("group_total_fv")) is None:
                            continue
                        if score > best_score:
                            best_candidate = candidate
                            best_score = score
                    if best_candidate is not None:
                        match = best_candidate
                        confidence = "medium"
                        used_next_keys.add(match["base_key"])

                base_event = classify_event(current_row, match, confidence or "low")
                events.append(
                    {
                        "bdc_name": current_row["bdc_name"],
                        "ticker": current_row["ticker"],
                        "strategy_tag": current_row["strategy_tag"],
                        "from_batch": current_row["batch_label"],
                        "to_batch": match["batch_label"] if match else next_rows[0]["batch_label"],
                        "from_period": current_row["period"],
                        "to_period": next_period,
                        "base_key": current_row["base_key"],
                        "display_label": current_row["display_label"],
                        **base_event,
                    }
                )

    return events


def build_summary(events: list[dict[str, str]]) -> list[dict[str, str]]:
    by_bdc: dict[str, list[dict[str, str]]] = defaultdict(list)
    for row in events:
        by_bdc[row["bdc_name"]].append(row)

    summary_rows: list[dict[str, str]] = []
    for bdc_name, rows in sorted(by_bdc.items()):
        sample = rows[0]
        total_fv = sum(parse_number(row["current_near_term_fv"]) for row in rows)

        def event_fv(event_type: str) -> float:
            return sum(parse_number(row["current_near_term_fv"]) for row in rows if row["event_type"] == event_type)

        extension = event_fv("extended")
        extension_and_repricing = event_fv("extended_and_repriced")
        repriced_only = event_fv("repriced_only")
        rolled_new = event_fv("rolled_to_new_instrument")
        repaid = event_fv("repaid_or_exited")
        remains = event_fv("remains_near_term")
        extension_deltas = [
            parse_number(row["maturity_year_delta"])
            for row in rows
            if row["event_type"] in {"extended", "extended_and_repriced"} and parse_number(row["maturity_year_delta"]) > 0
        ]

        summary_rows.append(
            {
                "bdc_name": bdc_name,
                "ticker": sample["ticker"],
                "strategy_tag": sample["strategy_tag"],
                "event_count": str(len(rows)),
                "near_term_fv_total": format_number(total_fv),
                "extension_fv": format_number(extension),
                "extension_share_pct": format_number((extension / total_fv) * 100 if total_fv > 0 else 0.0),
                "extension_and_repricing_fv": format_number(extension_and_repricing),
                "extension_and_repricing_share_pct": format_number((extension_and_repricing / total_fv) * 100 if total_fv > 0 else 0.0),
                "repriced_only_fv": format_number(repriced_only),
                "repriced_only_share_pct": format_number((repriced_only / total_fv) * 100 if total_fv > 0 else 0.0),
                "rolled_to_new_instrument_fv": format_number(rolled_new),
                "rolled_to_new_instrument_share_pct": format_number((rolled_new / total_fv) * 100 if total_fv > 0 else 0.0),
                "repaid_or_exited_fv": format_number(repaid),
                "repaid_or_exited_share_pct": format_number((repaid / total_fv) * 100 if total_fv > 0 else 0.0),
                "remains_near_term_fv": format_number(remains),
                "remains_near_term_share_pct": format_number((remains / total_fv) * 100 if total_fv > 0 else 0.0),
                "avg_extension_year_delta": format_number(sum(extension_deltas) / len(extension_deltas) if extension_deltas else 0.0),
            }
        )

    return summary_rows


def main() -> int:
    group_rows = build_groups()
    event_rows = build_events(group_rows)
    summary_rows = build_summary(event_rows)

    group_path = ROOT / "data" / "processed" / "2025q1_2026-02_rollforward_groups.csv"
    event_path = ROOT / "data" / "processed" / "2025q1_2026-02_rollforward_events.csv"
    summary_path = ROOT / "data" / "processed" / "2025q1_2026-02_rollforward_summary.csv"

    with group_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=GROUP_FIELDS)
        writer.writeheader()
        writer.writerows(group_rows)
    with event_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=EVENT_FIELDS)
        writer.writeheader()
        writer.writerows(event_rows)
    with summary_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=SUMMARY_FIELDS)
        writer.writeheader()
        writer.writerows(summary_rows)

    print(f"wrote_groups={group_path}")
    print(f"wrote_events={event_path}")
    print(f"wrote_summary={summary_path}")
    print(f"groups={len(group_rows)}")
    print(f"events={len(event_rows)}")
    print(f"summaries={len(summary_rows)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
