from __future__ import annotations

import argparse
import csv
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]

NAV_TAGS = (
    ("NetAssetValuePerShare", "reported_nav_per_share"),
)

REPORTED_MARKET_PRICE_TAGS = (
    ("InvestmentCompanyMarketValuePerShare", "reported_period_end_market_price"),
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
    "filing_date",
    "period_end",
    "nav_per_share",
    "nav_source_tag",
    "nav_selection_method",
    "reported_period_end_market_price",
    "reported_market_price_source_tag",
    "reported_market_price_selection_method",
    "current_price",
    "current_price_asof_utc",
    "valuation_price",
    "price_source",
    "market_cap_usd",
    "reported_distribution_per_share",
    "distribution_source_tag",
    "distribution_selection_method",
    "dividend_yield_pct",
    "price_to_nav",
    "discount_to_nav_pct",
]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Extract public BDC valuation metrics from SEC structured data and current market quotes."
    )
    parser.add_argument(
        "--classification",
        default="data/universe/2026-02_latest_universe_classification_seed.csv",
        help="Path to the BDC universe classification seed.",
    )
    parser.add_argument(
        "--sub",
        default="bdc_2026_02/datasets/sub.tsv",
        help="Path to the SEC BDC sub.tsv file.",
    )
    parser.add_argument(
        "--num",
        default="bdc_2026_02/datasets/num.tsv",
        help="Path to the SEC BDC num.tsv file.",
    )
    parser.add_argument(
        "--output",
        default="data/processed/2026-03-31_public_bdc_valuation_metrics.csv",
        help="Output CSV path.",
    )
    return parser.parse_args()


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
    for tag, _basis in tag_priority:
        row, method = pick_fact(facts_by_tag.get(tag, []))
        if not row:
            continue
        return {
            "value": format_number(parse_number(row.get("value")), 4),
            "tag": tag,
            "selection_method": method,
        }
    return {"value": "", "tag": "", "selection_method": "missing"}


def chunked(items: list[str], size: int) -> list[list[str]]:
    return [items[index : index + size] for index in range(0, len(items), size)]


def fetch_yahoo_quotes(tickers: list[str]) -> dict[str, dict[str, Any]]:
    import yfinance as yf

    quote_map: dict[str, dict[str, Any]] = {}
    history = yf.download(
        tickers=" ".join(tickers),
        period="10d",
        interval="1d",
        auto_adjust=False,
        progress=False,
        group_by="ticker",
        threads=False,
    )

    if history.empty:
        return quote_map

    if getattr(history.columns, "nlevels", 1) == 1 and len(tickers) == 1:
        close_series = history["Close"].dropna()
        if not close_series.empty:
            index = close_series.index[-1]
            quote_map[tickers[0]] = {
                "regularMarketPrice": float(close_series.iloc[-1]),
                "regularMarketDate": index.strftime("%Y-%m-%d"),
                "marketCap": None,
                "source": "yfinance_recent_close",
            }
        return quote_map

    available_tickers = {str(column[0]) for column in history.columns}
    for ticker in tickers:
        if ticker not in available_tickers:
            continue
        close_series = history[ticker]["Close"].dropna()
        if close_series.empty:
            continue
        index = close_series.index[-1]
        quote_map[ticker] = {
            "regularMarketPrice": float(close_series.iloc[-1]),
            "regularMarketDate": index.strftime("%Y-%m-%d"),
            "marketCap": None,
            "source": "yfinance_recent_close",
        }
    return quote_map


def fetch_stooq_quotes(tickers: list[str]) -> dict[str, dict[str, Any]]:
    quote_map: dict[str, dict[str, Any]] = {}
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept": "text/csv",
    }

    for ticker in tickers:
        symbol = f"{ticker.lower()}.us"
        url = f"https://stooq.com/q/d/l/?s={symbol}&i=d"
        request = Request(url, headers=headers)
        with urlopen(request, timeout=20) as response:
            text = response.read().decode("utf-8")

        reader = csv.DictReader(text.splitlines())
        rows = [row for row in reader if row.get("Date") and row.get("Close") and row["Close"] != "N/D"]
        if not rows:
            continue
        latest = rows[-1]
        quote_map[ticker] = {
            "regularMarketPrice": parse_number(latest.get("Close")),
            "regularMarketDate": latest.get("Date", ""),
            "marketCap": None,
            "source": "stooq_latest_close",
        }

    return quote_map


def fetch_stockanalysis_quotes(tickers: list[str]) -> dict[str, dict[str, Any]]:
    from bs4 import BeautifulSoup
    import re

    quote_map: dict[str, dict[str, Any]] = {}
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml",
    }

    price_pattern = re.compile(r"^\d+(?:\.\d+)?$")

    for ticker in tickers:
        url = f"https://stockanalysis.com/stocks/{ticker.lower()}/"
        request = Request(url, headers=headers)
        with urlopen(request, timeout=20) as response:
            html = response.read().decode("utf-8", errors="ignore")

        soup = BeautifulSoup(html, "html.parser")
        lines = [line.strip() for line in soup.get_text("\n").splitlines() if line.strip()]
        price = None
        asof = ""

        for index, line in enumerate(lines):
            if "Real-Time Price" not in line:
                continue
            for candidate in lines[index + 1 : index + 8]:
                if price_pattern.match(candidate):
                    price = float(candidate)
                    break
            for candidate in lines[index + 1 : index + 12]:
                if candidate.startswith("At close:"):
                    asof = candidate.replace("At close:", "", 1).strip()
                    break
                if "EDT" in candidate or "EST" in candidate:
                    asof = candidate
                    break
            break

        if price is None:
            continue

        quote_map[ticker] = {
            "regularMarketPrice": price,
            "regularMarketDate": asof,
            "marketCap": None,
            "source": "stockanalysis_real_time_page",
        }

    return quote_map


def main() -> int:
    args = parse_args()
    classification_rows = load_csv(ROOT / args.classification)
    public_universe = {
        row["name"]: row for row in classification_rows if row["classification"] == "public_traded" and row["ticker"]
    }
    universe_by_ticker = {row["ticker"]: row for row in public_universe.values()}

    sub_rows = load_csv(ROOT / args.sub, delimiter="\t")
    current_filers = {
        row["adsh"]: row
        for row in sub_rows
        if row["name"] in public_universe
    }

    tracked_tags = {tag for tag, _basis in NAV_TAGS + REPORTED_MARKET_PRICE_TAGS + DISTRIBUTION_PER_SHARE_TAGS}
    facts_by_adsh: dict[str, dict[str, list[dict[str, str]]]] = {adsh: {} for adsh in current_filers}

    with (ROOT / args.num).open("r", encoding="utf-8", newline="") as handle:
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

    tickers = sorted(universe_by_ticker)
    try:
        quote_map = fetch_yahoo_quotes(tickers)
        if len(quote_map) < max(5, len(tickers) // 3):
            quote_map = fetch_stockanalysis_quotes(tickers)
        if len(quote_map) < max(5, len(tickers) // 3):
            quote_map = fetch_stooq_quotes(tickers)
    except Exception:
        try:
            quote_map = fetch_stockanalysis_quotes(tickers)
        except Exception:
            quote_map = fetch_stooq_quotes(tickers)

    output_rows: list[dict[str, str]] = []
    for adsh, sub_row in sorted(current_filers.items(), key=lambda item: item[1]["name"]):
        universe_row = public_universe[sub_row["name"]]
        ticker = universe_row["ticker"].strip()
        facts_by_tag = facts_by_adsh.get(adsh, {})

        nav_metric = choose_metric(facts_by_tag, NAV_TAGS)
        reported_market_metric = choose_metric(facts_by_tag, REPORTED_MARKET_PRICE_TAGS)
        distribution_metric = choose_metric(facts_by_tag, DISTRIBUTION_PER_SHARE_TAGS)

        quote = quote_map.get(ticker, {})
        current_price = quote.get("regularMarketPrice")
        current_time = quote.get("regularMarketTime")
        current_date = quote.get("regularMarketDate")
        market_cap = quote.get("marketCap")
        reported_distribution = parse_number(distribution_metric["value"])

        reported_market_price = parse_number(reported_market_metric["value"])
        price_source = quote.get("source", "") if current_price is not None else ""
        valuation_price = current_price
        if valuation_price is None and reported_market_price is not None:
            valuation_price = reported_market_price
            price_source = "reported_period_end_market_price"

        nav_per_share = parse_number(nav_metric["value"])
        price_to_nav = (valuation_price / nav_per_share) if valuation_price is not None and nav_per_share else None
        discount_to_nav_pct = ((1 - (valuation_price / nav_per_share)) * 100) if valuation_price is not None and nav_per_share else None
        dividend_yield_pct = ((reported_distribution / valuation_price) * 100) if reported_distribution is not None and valuation_price else None

        asof_utc = ""
        if isinstance(current_time, (int, float)):
            asof_utc = datetime.fromtimestamp(current_time, tz=timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")
        elif current_date:
            asof_utc = current_date

        output_rows.append(
            {
                "bdc_name": sub_row["name"],
                "ticker": ticker,
                "classification": universe_row["classification"],
                "strategy_tag": universe_row["strategy_tag"],
                "adsh": adsh,
                "filing_date": sub_row.get("filed", ""),
                "period_end": sub_row.get("period", ""),
                "nav_per_share": nav_metric["value"],
                "nav_source_tag": nav_metric["tag"],
                "nav_selection_method": nav_metric["selection_method"],
                "reported_period_end_market_price": reported_market_metric["value"],
                "reported_market_price_source_tag": reported_market_metric["tag"],
                "reported_market_price_selection_method": reported_market_metric["selection_method"],
                "current_price": format_number(current_price, 4) if isinstance(current_price, (int, float)) else "",
                "current_price_asof_utc": asof_utc,
                "valuation_price": format_number(valuation_price, 4) if valuation_price is not None else "",
                "price_source": price_source,
                "market_cap_usd": format_number(market_cap, 0) if isinstance(market_cap, (int, float)) else "",
                "reported_distribution_per_share": distribution_metric["value"],
                "distribution_source_tag": distribution_metric["tag"],
                "distribution_selection_method": distribution_metric["selection_method"],
                "dividend_yield_pct": format_number(dividend_yield_pct, 2),
                "price_to_nav": format_number(price_to_nav, 4),
                "discount_to_nav_pct": format_number(discount_to_nav_pct, 2),
            }
        )

    output_path = ROOT / args.output
    output_path.parent.mkdir(parents=True, exist_ok=True)
    with output_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=OUTPUT_FIELDS)
        writer.writeheader()
        writer.writerows(output_rows)

    print(
        f"Wrote {len(output_rows)} public BDC valuation rows to {output_path.relative_to(ROOT)}."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
