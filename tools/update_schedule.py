#!/usr/bin/env python3
"""JRA公式の月別開催日程ページから schedule.json を更新する。

取得元はJRA公式（jra.jp）のみ。取得・解析に失敗した月は既存データを保持し、
全体として妥当でない結果ではファイルを書き換えない（壊さない）。
"""
import json
import re
import sys
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

VENUES = ["札幌", "函館", "福島", "新潟", "中山", "東京", "中京", "京都", "阪神", "小倉"]
MONTHS = ["jan", "feb", "mar", "apr", "may", "jun",
          "jul", "aug", "sep", "oct", "nov", "dec"]
BASE = "https://jra.jp/keiba/calendar/{}.html"
ROOT = Path(__file__).resolve().parent.parent
SCHEDULE_PATH = ROOT / "schedule.json"


class CellParser(HTMLParser):
    """table の td/th セル内テキストを集める。"""

    def __init__(self):
        super().__init__()
        self.cells = []
        self._cur = None

    def handle_starttag(self, tag, attrs):
        if tag in ("td", "th"):
            self._cur = []
        elif tag == "br" and self._cur is not None:
            self._cur.append("\n")

    def handle_endtag(self, tag):
        if tag in ("td", "th") and self._cur is not None:
            self.cells.append("".join(self._cur))
            self._cur = None

    def handle_data(self, data):
        if self._cur is not None:
            self._cur.append(data)


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "baken-shushi-schedule-updater"})
    with urllib.request.urlopen(req, timeout=30) as res:
        raw = res.read()
    for enc in ("utf-8", "shift_jis", "euc_jp"):
        try:
            return raw.decode(enc)
        except UnicodeDecodeError:
            continue
    return raw.decode("utf-8", "replace")


def parse_month(html, month):
    """月ページから {YYYY-MM-DD: [開催場...]} を返す。解析できなければ空dict。"""
    m = re.search(r"(20\d\d)年\s*%d月" % month, html)
    if not m:
        return {}
    year = int(m.group(1))
    parser = CellParser()
    parser.feed(html)
    out = {}
    for cell in parser.cells:
        lines = [ln.strip() for ln in cell.splitlines() if ln.strip()]
        if not lines:
            continue
        day_m = re.match(r"^(\d{1,2})\b", lines[0])
        if not day_m:
            continue
        day = int(day_m.group(1))
        if not 1 <= day <= 31:
            continue
        venues = []
        for ln in lines[1:]:
            # セル内の開催場名だけを拾う（レース名に含まれる場名は行頭一致で除外）
            if ln in VENUES and ln not in venues:
                venues.append(ln)
        if venues:
            out[f"{year:04d}-{month:02d}-{day:02d}"] = sorted(venues, key=VENUES.index)
    return out


def main():
    existing = {}
    existing_days = {}
    if SCHEDULE_PATH.exists():
        try:
            payload0 = json.loads(SCHEDULE_PATH.read_text(encoding="utf-8"))
            existing = payload0.get("schedule", {})
            existing_days = payload0.get("days", {})
        except Exception:
            existing = {}

    fetched = {}
    ok_months = 0
    for i, name in enumerate(MONTHS, start=1):
        try:
            html = fetch(BASE.format(name))
            month_data = parse_month(html, i)
        except Exception as e:
            print(f"{name}: fetch failed ({e}), keeping existing", file=sys.stderr)
            continue
        # 1か月に開催日が4日未満しか取れなければ解析失敗とみなし既存を保持
        if len(month_data) < 4:
            print(f"{name}: only {len(month_data)} days parsed, keeping existing", file=sys.stderr)
            continue
        fetched.update(month_data)
        ok_months += 1

    if ok_months == 0:
        print("no month updated; schedule.json unchanged")
        return 0

    merged = dict(existing)
    # 取得できた年月については、その月の既存エントリを置き換える（中止・変更の反映）
    fetched_months = {d[:7] for d in fetched}
    merged = {d: v for d, v in merged.items() if d[:7] not in fetched_months}
    merged.update(fetched)
    merged = dict(sorted(merged.items()))

    # 妥当性チェック: 開催日数が極端に少なければ書き換えない
    if len(merged) < 50:
        print(f"merged schedule too small ({len(merged)}), unchanged", file=sys.stderr)
        return 0

    payload = {
        "source": "JRA公式 開催日程 (jra.jp/keiba/calendar)",
        "schedule": merged,
    }
    if existing_days:
        payload["days"] = existing_days
    new_text = json.dumps(payload, ensure_ascii=False, indent=1) + "\n"
    old_text = SCHEDULE_PATH.read_text(encoding="utf-8") if SCHEDULE_PATH.exists() else ""
    if new_text == old_text:
        print("schedule.json already up to date")
        return 0
    SCHEDULE_PATH.write_text(new_text, encoding="utf-8")
    print(f"schedule.json updated: {len(merged)} days ({ok_months} months fetched)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
