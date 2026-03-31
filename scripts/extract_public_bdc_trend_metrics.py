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


BATCH_CONFIG = (
    ("2025q1", ROOT / "bdc_2025q1" / "soi.tsv"),
    ("2025_05", ROOT / "bdc_2025_05" / "soi.tsv"),
    ("2025_08", ROOT / "bdc_2025_08" / "soi.tsv"),
    ("2025_11", ROOT / "bdc_2025_11" / "soi.tsv"),
    ("2026_02", ROOT / "bdc_2026_02" / "soi.tsv"),
)

MARKET_SECTOR_FIELDS = [
    "batch_label",
    "period",
    "classification",
    "industry_std",
    "fair_value",
    "share_pct",
    "bdc_count",
]

MARKET_CONCENTRATION_FIELDS = [
    "batch_label",
    "period",
    "classification",
    "labeled_fair_value",
    "top_sector",
    "top_sector_share_pct",
    "top3_sector_share_pct",
    "sector_hhi",
]

BDC_CONCENTRATION_FIELDS = [
    "batch_label",
    "period",
    "bdc_name",
    "ticker",
    "strategy_tag",
    "labeled_fair_value",
    "top_sector",
    "top_sector_share_pct",
    "top3_sector_share_pct",
    "sector_hhi",
]

BDC_MATURITY_FIELDS = [
    "batch_label",
    "period",
    "bdc_name",
    "ticker",
    "strategy_tag",
    "instrument_total_fv",
    "maturity_covered_fv",
    "maturity_coverage_pct",
    "wall_12m_share_pct",
    "wall_24m_share_pct",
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


def clean_member_label(value: str | None) -> str:
    if not value:
        return ""
    cleaned = value.strip()
    if cleaned.endswith(" [Member]"):
        cleaned = cleaned[:-9]
    cleaned = unicodedata.normalize("NFKD", cleaned).encode("ascii", "ignore").decode("ascii")
    cleaned = re.sub(r"\s+", " ", cleaned)
    return cleaned.strip()


def is_current_row(row: dict[str, str]) -> bool:
    return row.get("ddate", "").strip() and row.get("period", "").strip() and row["ddate"].strip() == row["period"].strip()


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

    if any(
        token in lowered
        for token in (
            "investment funds",
            "investment vehicles",
            "joint ventures",
            "asset based lending",
            "fund finance",
            "first lien senior secured",
            "multi-sector holdings",
        )
    ):
        return "funds_jvs"
    if any(token in lowered for token in ("software", "application software", "systems software", "saas")):
        return "software"
    if any(
        token in lowered
        for token in (
            "internet software",
            "internet services",
            "it services",
            "technology hardware",
            "technology sector",
            "high tech",
            "semiconductors",
            "communications equipment",
            "electronic equipment",
        )
    ):
        return "technology"
    if any(
        token in lowered
        for token in (
            "healthcare",
            "health care",
            "medical devices",
            "pharmaceutical",
            "biotechnology",
            "life sciences",
            "drug discovery",
            "drug retail",
        )
    ):
        return "healthcare"
    if any(
        token in lowered
        for token in (
            "insurance",
            "financial services",
            "diversified financial services",
            "specialized finance",
            "fire finance",
            "capital markets",
            "consumer finance",
            "banks",
        )
    ):
        return "financials"
    if any(
        token in lowered
        for token in (
            "professional services",
            "commercial and professional services",
            "commercial services",
            "commercial services & supplies",
            "commercial services and supplies",
            "consumer and business services",
            "business services",
            "human resource support services",
            "research & consulting services",
            "diversified support services",
            "education services",
            "office services & supplies",
            "environmental & facilities services",
            "infrastructure and environmental services",
        )
    ):
        return "business_services"
    if any(
        token in lowered
        for token in (
            "consumer services",
            "consumer sector",
            "consumer discretionary",
            "retailing and distribution",
            "retail and consumer products",
            "specialty retail",
            "household durables",
            "hotels, restaurants",
            "hotels restaurants",
            "leisure",
            "gaming",
            "casinos",
            "footwear",
        )
    ):
        return "consumer"
    if any(
        token in lowered
        for token in (
            "aerospace",
            "air freight",
            "airlines",
            "auto",
            "automotive",
            "capital goods",
            "capital equipment",
            "machinery",
            "building products",
            "construction",
            "manufacturing",
            "industrial",
            "distribution sector",
            "distributors sector",
            "distributors",
            "trading companies",
            "transportation",
            "road and rail",
            "electrical equipment",
            "electrical components",
        )
    ):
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


def best_mode(values: list[str]) -> str:
    filtered = [value for value in values if value]
    if not filtered:
        return ""
    counts = Counter(filtered)
    return counts.most_common(1)[0][0]


def first_nonempty(row: dict[str, str], *fields: str) -> str:
    for field in fields:
        value = row.get(field, "")
        if value and value.strip():
            return value.strip()
    return ""


def instrument_label(row: dict[str, str]) -> str:
    return clean_member_label(
        first_nonempty(
            row,
            "Investment, Identifier Axis",
            "Investment, Name Axis",
            "Investment, Issuer Name Axis",
        )
    )


def parse_iso_date(value: str | None) -> date | None:
    if not value or not value.strip():
        return None
    try:
        return date.fromisoformat(value.strip())
    except ValueError:
        return None


def normalize_period_value(value: str) -> str:
    cleaned = value.strip()
    if len(cleaned) == 8 and cleaned.isdigit():
        return f"{cleaned[:4]}-{cleaned[4:6]}-{cleaned[6:8]}"
    return cleaned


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


def compute_hhi(values: list[float]) -> float:
    total = sum(values)
    if total <= 0:
        return 0.0
    return round(sum(((value / total) * 100) ** 2 for value in values), 1)


def write_csv(path: Path, fieldnames: list[str], rows: list[dict[str, str]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


def main() -> int:
    universe_rows = load_csv(ROOT / "data" / "universe" / "2026-02_latest_universe_classification_seed.csv")
    public_universe = {row["name"]: row for row in universe_rows if row["classification"] == "public_traded"}

    market_sector_rows: list[dict[str, str]] = []
    market_concentration_rows: list[dict[str, str]] = []
    bdc_concentration_rows: list[dict[str, str]] = []
    bdc_maturity_rows: list[dict[str, str]] = []

    for batch_label, soi_path in BATCH_CONFIG:
        sector_grouped: dict[tuple[str, str], dict[str, list[dict[str, str]]]] = defaultdict(
            lambda: {"blank": [], "typed": []}
        )
        instrument_grouped: dict[tuple[str, str], list[dict[str, str]]] = defaultdict(list)
        batch_periods: Counter[str] = Counter()

        with soi_path.open("r", encoding="utf-8", newline="") as handle:
            reader = csv.DictReader(handle, delimiter="\t")
            for row in reader:
                bdc_name = row.get("name", "").strip()
                universe_row = public_universe.get(bdc_name)
                if not universe_row or not is_current_row(row):
                    continue

                batch_periods[row.get("period", "").strip()] += 1

                fair_value = parse_number(row.get("Investment Owned, Fair Value", ""))
                cost = parse_number(row.get("Investment Owned, Cost", ""))
                principal = parse_number(
                    first_nonempty(
                        row,
                        "Investment Owned, Balance, Principal Amount",
                        "Investment Owned, Face Amount",
                    )
                )

                industry_raw = clean_member_label(row.get("Industry Sector Axis", ""))
                if industry_raw and (fair_value > 0 or cost > 0):
                    bucket = "typed" if row.get("Investment Type Axis", "").strip() else "blank"
                    sector_grouped[(bdc_name, industry_raw)][bucket].append(row)

                label = instrument_label(row)
                if label and max(principal, cost, fair_value) > 0:
                    instrument_grouped[(bdc_name, label)].append(row)

        period = batch_periods.most_common(1)[0][0] if batch_periods else ""
        period_iso = normalize_period_value(period)

        sector_by_bdc: dict[str, dict[str, float]] = defaultdict(lambda: defaultdict(float))
        sector_bdc_sets: dict[str, set[str]] = defaultdict(set)

        for (bdc_name, industry_raw), buckets in sector_grouped.items():
            source_rows = buckets["blank"] or buckets["typed"]
            if not source_rows or is_invalid_label(industry_raw):
                continue

            fair_value = collapse_metric([parse_number(row.get("Investment Owned, Fair Value", "")) for row in source_rows])
            if fair_value <= 0:
                continue

            industry_std = normalize_industry(industry_raw)
            sector_by_bdc[bdc_name][industry_std] += fair_value
            sector_bdc_sets[industry_std].add(bdc_name)

        market_sector_totals: dict[str, float] = defaultdict(float)
        for bdc_name, sector_map in sector_by_bdc.items():
            ticker = public_universe[bdc_name]["ticker"]
            strategy_tag = public_universe[bdc_name]["strategy_tag"]
            labeled_total = sum(sector_map.values())
            ordered = sorted(sector_map.items(), key=lambda item: item[1], reverse=True)
            top_sector = ordered[0][0] if ordered else ""
            top_sector_share = ((ordered[0][1] / labeled_total) * 100) if ordered and labeled_total > 0 else 0.0
            top3_share = (
                (sum(value for _industry, value in ordered[:3]) / labeled_total) * 100
                if labeled_total > 0
                else 0.0
            )
            sector_hhi = compute_hhi([value for _industry, value in ordered])

            bdc_concentration_rows.append(
                {
                    "batch_label": batch_label,
                    "period": period_iso,
                    "bdc_name": bdc_name,
                    "ticker": ticker,
                    "strategy_tag": strategy_tag,
                    "labeled_fair_value": format_number(labeled_total),
                    "top_sector": top_sector,
                    "top_sector_share_pct": format_number(top_sector_share),
                    "top3_sector_share_pct": format_number(top3_share),
                    "sector_hhi": format_number(sector_hhi),
                }
            )

            for industry_std, fair_value in sector_map.items():
                market_sector_totals[industry_std] += fair_value

        market_total = sum(market_sector_totals.values())
        ordered_market = sorted(market_sector_totals.items(), key=lambda item: item[1], reverse=True)
        market_top_sector = ordered_market[0][0] if ordered_market else ""
        market_top_share = ((ordered_market[0][1] / market_total) * 100) if ordered_market and market_total > 0 else 0.0
        market_top3_share = (
            (sum(value for _industry, value in ordered_market[:3]) / market_total) * 100
            if market_total > 0
            else 0.0
        )
        market_hhi = compute_hhi([value for _industry, value in ordered_market])

        market_concentration_rows.append(
            {
                "batch_label": batch_label,
                "period": period_iso,
                "classification": "public_traded",
                "labeled_fair_value": format_number(market_total),
                "top_sector": market_top_sector,
                "top_sector_share_pct": format_number(market_top_share),
                "top3_sector_share_pct": format_number(market_top3_share),
                "sector_hhi": format_number(market_hhi),
            }
        )

        for industry_std, fair_value in ordered_market:
            share_pct = ((fair_value / market_total) * 100) if market_total > 0 else 0.0
            market_sector_rows.append(
                {
                    "batch_label": batch_label,
                    "period": period_iso,
                    "classification": "public_traded",
                    "industry_std": industry_std,
                    "fair_value": format_number(fair_value),
                    "share_pct": format_number(share_pct),
                    "bdc_count": str(len(sector_bdc_sets.get(industry_std, set()))),
                }
            )

        positions_by_bdc: dict[str, list[dict[str, str]]] = defaultdict(list)
        for (bdc_name, label), rows in instrument_grouped.items():
            sample = rows[0]
            maturity_value = best_mode([row.get("Investment Maturity Date", "").strip() for row in rows])
            maturity_date_value = parse_iso_date(maturity_value)
            period_date = parse_iso_date(period_iso)
            fair_value = collapse_metric([parse_number(row.get("Investment Owned, Fair Value", "")) for row in rows])
            if fair_value <= 0:
                continue
            positions_by_bdc[bdc_name].append(
                {
                    "label": label,
                    "maturity_date": maturity_value,
                    "maturity_bucket": maturity_bucket(period_date, maturity_date_value) if period_date else "unknown",
                    "fair_value": format_number(fair_value),
                }
            )

        for bdc_name, rows in positions_by_bdc.items():
            total_fv = sum(parse_number(row["fair_value"]) for row in rows)
            maturity_rows = [row for row in rows if row["maturity_date"]]
            covered_fv = sum(parse_number(row["fair_value"]) for row in maturity_rows)
            within_12m_fv = sum(
                parse_number(row["fair_value"])
                for row in maturity_rows
                if row["maturity_bucket"] in {"matured_or_past_due", "within_12m"}
            )
            within_24m_fv = sum(
                parse_number(row["fair_value"])
                for row in maturity_rows
                if row["maturity_bucket"] in {"matured_or_past_due", "within_12m", "within_24m"}
            )
            universe_row = public_universe[bdc_name]
            bdc_maturity_rows.append(
                {
                    "batch_label": batch_label,
                    "period": period_iso,
                    "bdc_name": bdc_name,
                    "ticker": universe_row["ticker"],
                    "strategy_tag": universe_row["strategy_tag"],
                    "instrument_total_fv": format_number(total_fv),
                    "maturity_covered_fv": format_number(covered_fv),
                    "maturity_coverage_pct": format_number((covered_fv / total_fv) * 100 if total_fv > 0 else 0.0),
                    "wall_12m_share_pct": format_number((within_12m_fv / covered_fv) * 100 if covered_fv > 0 else 0.0),
                    "wall_24m_share_pct": format_number((within_24m_fv / covered_fv) * 100 if covered_fv > 0 else 0.0),
                }
            )

    write_csv(
        ROOT / "data" / "processed" / "2025q1_2026-02_public_market_sector_trends.csv",
        MARKET_SECTOR_FIELDS,
        market_sector_rows,
    )
    write_csv(
        ROOT / "data" / "processed" / "2025q1_2026-02_public_market_concentration_trends.csv",
        MARKET_CONCENTRATION_FIELDS,
        market_concentration_rows,
    )
    write_csv(
        ROOT / "data" / "processed" / "2025q1_2026-02_public_bdc_concentration_trends.csv",
        BDC_CONCENTRATION_FIELDS,
        bdc_concentration_rows,
    )
    write_csv(
        ROOT / "data" / "processed" / "2025q1_2026-02_public_bdc_maturity_trends.csv",
        BDC_MATURITY_FIELDS,
        bdc_maturity_rows,
    )

    print("wrote=data/processed/2025q1_2026-02_public_market_sector_trends.csv")
    print("wrote=data/processed/2025q1_2026-02_public_market_concentration_trends.csv")
    print("wrote=data/processed/2025q1_2026-02_public_bdc_concentration_trends.csv")
    print("wrote=data/processed/2025q1_2026-02_public_bdc_maturity_trends.csv")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
