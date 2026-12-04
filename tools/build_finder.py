"""진로 맞춤 과목·동아리 찾기 데이터 생성: school_config.py → schools/finder-data.js

실행: cd tools && python3 build_finder.py
"""
import json
import re
from pathlib import Path

from school_config import SEONGSAN, SEONGSEO, GYEONGWON

ROOT = Path(__file__).resolve().parent.parent


def base(name):
    return re.sub(r"\s+", "", re.split(r"[(（]", name)[0]).lower()


def club_info(label, clubs):
    b = base(label)
    for name, cat, desc, g3 in clubs:
        nb = base(name)
        if nb and (nb.startswith(b) or b.startswith(nb)):
            return {"n": label, "cat": cat, "d": desc, "g3": bool(g3)}
    return {"n": label}


def school(S, page=True):
    out = []
    for c in S["careers"]:
        out.append({
            "id": c["id"], "name": c["name"], "dept": c["dept"],
            "y2k": c["y2k"], "y2": c["y2"], "y3k": c["y3k"], "y3": c["y3"],
            "club": [club_info(x, S["clubs"]) for x in c["club"]],
            "perf": c["perf"], "note": c.get("note", ""),
        })
    return {"name": S["name"], "slug": S["slug"], "page": page, "careers": out}


data = {"ss": school(SEONGSAN), "sx": school(SEONGSEO), "kw": school(GYEONGWON, page=False)}
js = "/* 자동 생성: tools/build_finder.py */\nwindow.ETC_FINDER=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
(ROOT / "schools" / "finder-data.js").write_text(js, encoding="utf-8")
missing = [(k, cl["n"]) for k, s in data.items() for c in s["careers"] for cl in c["club"] if "d" not in cl]
print("written", len(js), "bytes; clubs without description:", missing)
