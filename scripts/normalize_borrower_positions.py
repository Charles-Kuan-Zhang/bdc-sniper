from __future__ import annotations

import argparse
import csv
import re
from collections import Counter, defaultdict
from itertools import combinations
from pathlib import Path


csv.field_size_limit(10_000_000)


OUTPUT_FIELDS = [
    "bdc_name",
    "ticker",
    "classification",
    "strategy_tag",
    "confidence",
    "canonical_issuer",
    "issuer_display_name",
    "issuer_alias_key",
    "issuer_name_examples",
    "industry_raw",
    "investment_type_raw",
    "principal_amount",
    "cost",
    "fair_value",
    "row_count",
    "raw_distinct_issuers",
]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Normalize borrower-level positions from candidate holdings rows."
    )
    parser.add_argument(
        "--input",
        default="data/processed/2026-02_holdings_candidates.csv",
        help="Path to the candidate holdings CSV.",
    )
    parser.add_argument(
        "--output",
        default="data/processed/2026-02_borrower_positions.csv",
        help="Path to the normalized borrower positions CSV.",
    )
    return parser.parse_args()


def parse_number(value: str | None) -> float:
    if not value or not value.strip():
        return 0.0
    try:
        return float(value.strip().replace(",", ""))
    except ValueError:
        return 0.0


def normalize_issuer_name(name: str) -> str:
    value = name.strip()
    value = re.sub(r"\([^)]*\)", " ", value)
    value = re.sub(r"\b(dba|fka|aka)\b.+$", "", value, flags=re.IGNORECASE)
    value = re.sub(r"\s+-\s+Class\s+.+$", "", value, flags=re.IGNORECASE)
    value = re.sub(r"\s+-\s+LP Interests.+$", "", value, flags=re.IGNORECASE)
    value = re.sub(r"\s+-\s+Common Stock.+$", "", value, flags=re.IGNORECASE)
    value = re.sub(r"\s+-\s+Warrants?.+$", "", value, flags=re.IGNORECASE)
    value = re.sub(r"\s+-\s+Preferred Units?.+$", "", value, flags=re.IGNORECASE)
    value = re.sub(r"\s+-\s+Units?.+$", "", value, flags=re.IGNORECASE)
    value = re.sub(r"\s+,?\s+(first|second|1st|2nd)\s+lien.+$", "", value, flags=re.IGNORECASE)
    value = re.sub(r"\s+,?\s+(senior|subordinated|mezzanine).+$", "", value, flags=re.IGNORECASE)
    value = re.sub(r"[!,.;:/]+", " ", value)
    value = re.sub(r"\s+\d+$", "", value)
    value = re.sub(r"\s+", " ", value).strip(" -")
    return value


def issuer_alias_key(name: str) -> str:
    value = normalize_issuer_name(name).lower()
    stop_tokens = {
        "llc",
        "inc",
        "corp",
        "corporation",
        "ltd",
        "limited",
        "lp",
        "plc",
        "sa",
        "ag",
        "co",
        "company",
        "holdings",
        "holding",
        "topco",
        "midco",
        "bidco",
        "parent",
        "borrower",
        "finance",
        "funding",
        "issuer",
        "acquisition",
        "acquireco",
        "management",
    }
    tokens = [token for token in re.findall(r"[a-z0-9]+", value) if token not in stop_tokens and len(token) > 1]
    if len(tokens) < 2:
        return " ".join(tokens)
    return " ".join(tokens[:6])


def display_issuer_name(values: list[str]) -> str:
    cleaned = sorted({normalize_issuer_name(value) for value in values if value.strip()})
    if not cleaned:
        return ""
    return min(cleaned, key=lambda value: (len(value), value.lower()))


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
    if not smaller:
        return largest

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


def main() -> int:
    args = parse_args()
    input_path = Path(args.input)
    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    grouped: dict[tuple[str, str], list[dict[str, str]]] = defaultdict(list)

    with input_path.open("r", encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle)
        for row in reader:
            issuer = row.get("issuer_name_clean", "").strip()
            if not issuer:
                continue
            key = (row["bdc_name"].strip(), normalize_issuer_name(issuer))
            grouped[key].append(row)

    with output_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=OUTPUT_FIELDS)
        writer.writeheader()

        for (bdc_name, canonical_issuer), rows in sorted(grouped.items()):
            example_names = sorted({row["issuer_name_clean"] for row in rows if row["issuer_name_clean"]})
            industries = [row["industry_raw"].strip() for row in rows]
            investment_types = [row["investment_type_raw"].strip() for row in rows]
            principals = [parse_number(row.get("principal_amount", "")) for row in rows]
            costs = [parse_number(row.get("cost", "")) for row in rows]
            fair_values = [parse_number(row.get("fair_value", "")) for row in rows]

            sample = rows[0]
            writer.writerow(
                {
                    "bdc_name": bdc_name,
                    "ticker": sample.get("ticker", "").strip(),
                    "classification": sample.get("classification", "").strip(),
                    "strategy_tag": sample.get("strategy_tag", "").strip(),
                    "confidence": sample.get("confidence", "").strip(),
                    "canonical_issuer": canonical_issuer,
                    "issuer_display_name": display_issuer_name(example_names),
                    "issuer_alias_key": issuer_alias_key(canonical_issuer),
                    "issuer_name_examples": " | ".join(example_names[:5]),
                    "industry_raw": best_mode(industries),
                    "investment_type_raw": best_mode(investment_types),
                    "principal_amount": format_number(collapse_metric(principals)),
                    "cost": format_number(collapse_metric(costs)),
                    "fair_value": format_number(collapse_metric(fair_values)),
                    "row_count": str(len(rows)),
                    "raw_distinct_issuers": str(len(example_names)),
                }
            )

    print(f"wrote={output_path}")
    print(f"groups={len(grouped)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
