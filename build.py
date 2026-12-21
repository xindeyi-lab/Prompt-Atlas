"""Validate the source collection and generate an offline guide and Markdown handbook."""
from collections import defaultdict
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit
import json
import os
import re
import subprocess
import sys

os.chdir(Path(__file__).resolve().parent)


def read(path):
    return Path(path).read_text(encoding="utf-8")


def require(ok, context):
    if not ok:
        raise ValueError(context)


def unique(items, key):
    seen = set()
    for item in items:
        value = re.sub(r"[\W_]", "", item[key]).casefold()
        require(value and value not in seen, f"Empty or duplicate {key} in {item['cn']}")
        seen.add(value)


def validate(d):
    name = d["cn"]
    for field in "cn en desc why alias intent p ex label url".split():
        require(isinstance(d[field], str) and d[field].strip(), (name, field))
    for field, length in (("names", 2), ("plain", 2), ("results", 2), ("path", 3)):
        pairs = d[field]
        require(len(pairs) == len(set(pairs)) == length and all(v.strip() for v in pairs),
                (name, field))
    require("/" not in "".join(d["path"]), name)
    url = urlsplit(d["url"])
    require(url.scheme == "https" and url.hostname and '"' not in d["url"], name)
    for i, key in enumerate(["p", "ex"]):
        require(len({d["plain"][i], d[key], d["results"][i]}) == 3, (name, i))
        require(d["key"][i] and d["key"][i] in d[key], (name, "key", i))
    require(not re.search(r'[<>"]', name) and all(not re.search(r'[<>"]', v) for v in d["path"]), name)
    require(d.get("state", "") in ("", "待复测", "已失效"), name)


def collection(folder):
    """Large editions have permanent IDs, independent of the daily sequence."""
    day = date.fromisoformat(folder.name).isoformat()
    entries = []
    for part in sorted(folder.glob("*.json")):
        for d in json.loads(read(part)):
            require(d["reviewed"] == day and d["id"] >= 100001, d["cn"])
            require(0 <= d["ch"] < 15 and "date" not in d, d["cn"])
            require(len(d["flow"]) == 3 and all(0 < len(t) <= 6 and not re.search(r'[<>"]', t)
                    for t in d["flow"]), d["cn"])
            d.update(edition=day, topic=part.stem)
            entries.append(d)
    require(len(entries) == 500, folder)
    tests = json.loads(read(Path("reviews") / f"collection-{day}.json"))
    by_name = {d["cn"]: d for d in entries}
    require(len(tests) == len({t["cn"] for t in tests}) == 50, day)
    for t in tests:
        d = by_name[t["cn"]]
        require(t["field"] in ("p", "ex") and t["input"] == d[t["field"]], d["cn"])
        require(t["date"] == day and t["verdict"] in ("通过", "待复测", "已失效"), d["cn"])
        require(all(t[k] for k in ("model", "result", "output", "issue", "previous")), d["cn"])
        if t["verdict"] != "通过":
            d["state"] = t["verdict"]
    return sorted(entries, key=lambda d: d["id"])


def load_atlas():
    rows, templates = json.loads(read("base.json"))
    rows.sort(key=lambda x: x["ch"] != 8)
    dates = sorted(Path("daily").glob("*.json"))
    require(dates, "Missing daily collection")
    for n, f in enumerate(dates):
        day = date.fromisoformat(f.stem).isoformat()
        batch = json.loads(read(f))
        require(len(batch) == 50 and len({d["path"][0] for d in batch}) >= 5, f)
        # The full test transcript stays in reviews/, never on the reading surface.
        logs = json.loads(read(Path("reviews") / f.name))
        tests = {t["cn"]: t for t in logs}
        require(len(logs) == len(tests) == 5, f)
        require(tests.keys() <= {d["cn"] for d in batch}, f)
        require(len({d["path"][0] for d in batch if d["cn"] in tests}) == 5, f)
        for i, d in enumerate(batch):
            require(d["reviewed"] == day, d["cn"])
            t = tests.get(d["cn"])
            if t:
                require(t["field"] in ("p", "ex") and t["input"] == d[t["field"]], t["cn"])
                require(t["verdict"] in ("通过", "待复测", "已失效") and t["date"] == day, t["cn"])
                require(all(t[k] for k in ("model", "result", "output", "issue", "previous")), t["cn"])
                if t["verdict"] != "通过":
                    d["state"] = t["verdict"]
            require(len(d["flow"]) == 3 and all(0 < len(v) <= 6 and not re.search(r"[<>]", v)
                    for v in d["flow"]), d["cn"])
            d.update(id=201 + n * 50 + i, ch=[9, 2, 0, 6, 5][i // 10], date=day)
            rows.append(d)
    for folder in sorted(Path("collections").glob("????-??-??")):
        rows.extend(collection(folder))
    for d in rows:
        validate(d)
    for d in templates:
        require(len(d["plain"]) == len(d["results"]) == 1 and len(d["flow"]) == 3, d["cn"])
        require(all(not re.search(r'[<>"]', v) for v in d["path"] + d["flow"] + [d["cn"]]), d["cn"])
        require(d["key"][0] in d["p"], d["cn"])
    for k in ("cn", "en", "why"):
        unique(rows, k)
    unique([{"cn": d["cn"], "prompt": d[k]} for d in rows for k in ("p", "ex")], "prompt")
    require(len({d["id"] for d in rows + templates}) == len(rows + templates), "Duplicate id")
    return rows, templates, dates[-1].stem


def handbook(rows, templates, day):
    md = ["# 一词 · Prompt Atlas", "用自己的话，找到专业的说法。",
          f"新的一 出品 · {len(rows)} 个词条 · {len(templates)} 个组合示例 · {day}"]
    def literal(s):
        # Preserve regular expressions, SVG markup and punctuation in Markdown.
        return re.sub(r'([\\`*_<>[\]])', r'\\\1', s)

    def lesson(d, heading):
        fmt = literal if d.get("topic") in ("code", "design", "sheet") else str
        md.extend([heading, fmt(d["desc"])])
        if d["why"] != d["desc"]:
            md.append(fmt(d["why"]))
        for i, title in enumerate(d["names"]):
            prompt = d[["p", "ex"][i]]
            left, term, right = prompt.partition(d["key"][i])
            if not d.get("template"):
                md.append(f"###### {title}")
            result = d["results"][i]
            if fmt is literal:
                result = "`` " + result + " ``"
            md.extend(["**日常说法**　" + fmt(d["plain"][i]),
                       "**专业说法**　" + literal(left) + "**" + literal(term) + "**" + literal(right),
                       "**效果示例**　" + result])
        if d.get("url"):
            md.append(f"[{d['label']}]({d['url']})")
    def section(group, depth):
        groups = defaultdict(list)
        for d in group:
            groups[d["path"][depth]].append(d)
        for i, (name, members) in enumerate(groups.items(), 1):
            md.append("#" * (depth + 2) + f" {i:02} {name}")
            if depth < 2:
                section(members, depth + 1)
            else:
                for j, d in enumerate(members, 1):
                    lesson(d, f"##### {j:02} {d['cn']} · {d['en']}")
    section(rows, 0)
    md.append("## 组合示例")
    for d in templates:
        lesson(d, "### " + d["cn"])
    return "\n\n".join(md) + "\n"


def build():
    rows, templates, day = load_atlas()
    visible = [{k:v for k,v in d.items() if k not in ("cases","reviewed","state")}
               for d in rows if d.get("state")!="已失效"]
    data = json.dumps({"rows": visible, "templates": templates}, ensure_ascii=False, separators=(",", ":"))
    require(not re.search(r"房地产|地产|房号|户型|购房|公摊|套内|楼盘|房源|售楼|置业|开发商|房产|看房|建筑面积|量房|楼栋", data), "Out-of-scope entry")
    scripts = "\n".join(read(f"{x}.js") for x in ("scene", "art", "draw", "more", "design", "diagrams", "studio", "main"))
    html = (read("shell.html").replace("__STYLE__", read("style.css") + read("plus.css"))
            .replace("__SCRIPT__", scripts).replace("__DATA__", data.replace("<", r"\u003c")))
    Path("stage.html").write_text(html, encoding="utf-8")
    Path("stage.md").write_text(handbook(visible, templates, day), encoding="utf-8")
    if "--check" in sys.argv:
        subprocess.run([sys.executable, "check.py"], check=True)
    for src, dst in [("stage.html", "index.html"), ("stage.md", "HANDBOOK.md")]:
        Path(src).replace(dst)
    print(day, len(rows), "terms", len(templates), "combinations")


if __name__ == "__main__":
    build()
