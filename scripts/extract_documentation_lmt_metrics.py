from __future__ import annotations

import csv
import re
from collections import defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def load_csv(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle))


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


def normalize_text(value: str) -> str:
    cleaned = re.sub(r"[^a-z0-9]+", " ", (value or "").lower())
    return re.sub(r"\s+", " ", cleaned).strip()


def watchlist_aliases(row: dict[str, str]) -> list[str]:
    aliases = [row.get("issuer", "")]
    aliases.extend(part.strip() for part in row.get("aliases", "").split("|"))
    normalized = []
    seen: set[str] = set()
    for alias in aliases:
        token = normalize_text(alias)
        if not token or token in seen:
            continue
        seen.add(token)
        normalized.append(token)
    return normalized


def main() -> int:
    borrower_rows = load_csv(ROOT / "data" / "processed" / "2026-02_borrower_positions.csv")
    watchlist_rows = load_csv(ROOT / "data" / "reference" / "lmt_watchlist_seed.csv")

    public_rows = [row for row in borrower_rows if row["classification"] == "public_traded"]
    total_visible_fv_by_bdc: dict[str, float] = defaultdict(float)
    ticker_by_bdc: dict[str, str] = {}
    strategy_by_bdc: dict[str, str] = {}
    for row in public_rows:
        total_visible_fv_by_bdc[row["bdc_name"]] += parse_number(row.get("fair_value"))
        ticker_by_bdc[row["bdc_name"]] = row.get("ticker", "")
        strategy_by_bdc[row["bdc_name"]] = row.get("strategy_tag", "")

    normalized_watchlist = []
    for row in watchlist_rows:
        normalized_watchlist.append({**row, "_aliases": watchlist_aliases(row)})

    match_rows: list[dict[str, str]] = []
    seen_match_keys: set[tuple[str, str, str]] = set()

    for row in public_rows:
        combined_text = normalize_text(
            f"{row.get('canonical_issuer', '')} {row.get('issuer_name_examples', '')}"
        )
        if not combined_text:
            continue
        bdc_total_fv = total_visible_fv_by_bdc[row["bdc_name"]]
        issuer_fv = parse_number(row.get("fair_value"))
        issuer_share = (issuer_fv / bdc_total_fv) * 100 if bdc_total_fv > 0 else 0.0
        for case in normalized_watchlist:
            matched_alias = ""
            for alias in case["_aliases"]:
                if alias and alias in combined_text:
                    matched_alias = alias
                    break
            if not matched_alias:
                continue
            match_key = (row["bdc_name"], row["canonical_issuer"], case["case_id"])
            if match_key in seen_match_keys:
                continue
            seen_match_keys.add(match_key)
            recovery_change = parse_optional_number(case.get("recovery_change_pct"))
            match_rows.append(
                {
                    "bdc_name": row["bdc_name"],
                    "ticker": row.get("ticker", ""),
                    "strategy_tag": row.get("strategy_tag", ""),
                    "canonical_issuer": row.get("canonical_issuer", ""),
                    "watchlist_issuer": case.get("issuer", ""),
                    "matched_alias": matched_alias,
                    "lmt_type": case.get("lmt_type", ""),
                    "event_date": case.get("event_date", ""),
                    "recovery_change_pct": format_number(recovery_change or 0.0),
                    "status_flag": case.get("status_flag", ""),
                    "source_label": case.get("source_label", ""),
                    "source_date": case.get("source_date", ""),
                    "source_note": case.get("source_note", ""),
                    "matched_fair_value": format_number(issuer_fv),
                    "matched_visible_share_pct": format_number(issuer_share),
                }
            )

    matches_by_bdc: dict[str, list[dict[str, str]]] = defaultdict(list)
    for row in match_rows:
        matches_by_bdc[row["bdc_name"]].append(row)

    summary_rows: list[dict[str, str]] = []
    for bdc_name, rows in sorted(matches_by_bdc.items()):
        unique_issuers: dict[str, float] = {}
        highest_impact_by_issuer: dict[str, float] = {}
        for row in rows:
            issuer = row["canonical_issuer"]
            unique_issuers[issuer] = parse_number(row.get("matched_fair_value"))
            recovery_change = parse_optional_number(row.get("recovery_change_pct"))
            if recovery_change is None:
                continue
            if issuer not in highest_impact_by_issuer or recovery_change < highest_impact_by_issuer[issuer]:
                highest_impact_by_issuer[issuer] = recovery_change

        matched_fv = sum(unique_issuers.values())
        visible_total_fv = total_visible_fv_by_bdc[bdc_name]
        matched_share = (matched_fv / visible_total_fv) * 100 if visible_total_fv > 0 else 0.0
        top_case = min(
            (parse_optional_number(row.get("recovery_change_pct")) for row in rows if row.get("recovery_change_pct")),
            default=None,
        )
        high_impact_case_count = sum(
            1
            for row in rows
            if (parse_optional_number(row.get("recovery_change_pct")) or 0.0) <= -30.0
        )
        summary_rows.append(
            {
                "bdc_name": bdc_name,
                "ticker": ticker_by_bdc.get(bdc_name, ""),
                "strategy_tag": strategy_by_bdc.get(bdc_name, ""),
                "matched_issuer_count": str(len(unique_issuers)),
                "matched_case_count": str(len(rows)),
                "high_impact_case_count": str(high_impact_case_count),
                "matched_fair_value": format_number(matched_fv),
                "visible_fair_value": format_number(visible_total_fv),
                "matched_visible_share_pct": format_number(matched_share),
                "worst_recovery_change_pct": format_number(top_case or 0.0),
                "top_current_match": max(unique_issuers, key=unique_issuers.get),
            }
        )

    summary_rows.sort(
        key=lambda row: (
            parse_number(row.get("matched_visible_share_pct")),
            parse_number(row.get("matched_fair_value")),
        ),
        reverse=True,
    )
    match_rows.sort(
        key=lambda row: (
            parse_number(row.get("matched_visible_share_pct")),
            parse_number(row.get("matched_fair_value")),
            row.get("event_date", ""),
        ),
        reverse=True,
    )

    summary_path = ROOT / "data" / "processed" / "2026-02_documentation_lmt_bdc_summary.csv"
    matches_path = ROOT / "data" / "processed" / "2026-02_documentation_lmt_matches.csv"

    with summary_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=[
                "bdc_name",
                "ticker",
                "strategy_tag",
                "matched_issuer_count",
                "matched_case_count",
                "high_impact_case_count",
                "matched_fair_value",
                "visible_fair_value",
                "matched_visible_share_pct",
                "worst_recovery_change_pct",
                "top_current_match",
            ],
        )
        writer.writeheader()
        writer.writerows(summary_rows)

    with matches_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=[
                "bdc_name",
                "ticker",
                "strategy_tag",
                "canonical_issuer",
                "watchlist_issuer",
                "matched_alias",
                "lmt_type",
                "event_date",
                "recovery_change_pct",
                "status_flag",
                "source_label",
                "source_date",
                "source_note",
                "matched_fair_value",
                "matched_visible_share_pct",
            ],
        )
        writer.writeheader()
        writer.writerows(match_rows)

    print(f"wrote_summary={summary_path}")
    print(f"wrote_matches={matches_path}")
    print(f"bdcs_with_matches={len(summary_rows)}")
    print(f"match_rows={len(match_rows)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
