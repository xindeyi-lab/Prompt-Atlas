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
import xml.etree.ElementTree as ET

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


WRITING = {"小说写作", "诗歌写作", "文学修辞"}
GRAPHICS = ("art", "ai", "concepts", "traffic", "draw", "more", "design", "diagrams",
            "sheetVisual", "codeVisual", "dayVisual", "teamVisual", "meshVisual", "processVisual")
SHAPES = set("line polyline rect circle ellipse path polygon".split())


def visual_fragment(fragment, name):
    """Only accept static local geometry and short labels in new data."""
    require(isinstance(fragment, str) and '<!' not in fragment and '<?' not in fragment, name)
    root = ET.fromstring("<g>" + fragment + "</g>")
    attrs = set(("x y x1 y1 x2 y2 width height rx ry r cx cy points d fill stroke stroke-width "
                 "stroke-linecap stroke-linejoin stroke-dasharray stroke-opacity opacity fill-opacity "
                 "fill-rule transform text-anchor font-size font-weight").split())
    marks = [el for el in root.iter() if el.tag in SHAPES]
    require(marks, (name, "missing diagram"))
    if {el.tag for el in marks} == {"rect"}:
        require(len({(el.get("width"), el.get("height"), el.get("fill")) for el in marks}) >= 2,
                (name, "plain text panels"))
    for el in root.iter():
        require(el.tag in SHAPES | {"text", "g"} and el.attrib.keys() <= attrs, (name, el.tag))
        for key, value in el.attrib.items():
            if key in {"fill", "stroke"}:
                require(re.fullmatch(r"none|#[0-9A-Fa-f]{3,8}|[A-Za-z]+", value), name)
        require(not (el.tail or "").strip(), (name, "unexpected text"))
        if el.tag == "text":
            require(not len(el) and len(el.text or "") <= 24, (name, "short labels only"))
        else:
            require(not (el.text or "").strip(), name)
    return "".join(ET.tostring(el, encoding="unicode") for el in root)


def render_figures(cards, scripts):
    source = scripts + "\nconst cards=" + json.dumps(cards) + "\n" + read("export.cjs")
    result = subprocess.run(["node", "-"], input=source, text=True, capture_output=True)
    require(result.returncode == 0, result.stderr[:1500])
    drawings = json.loads(result.stdout)
    seen = {}
    for d in cards:
        if d.get("writing"):
            continue
        svg = drawings[str(d["id"])]
        require(not re.search(r"\b(?:undefined|NaN|Infinity)\b", svg), d["cn"])
        try:
            doc = ET.fromstring(svg)
        except ET.ParseError as error:
            raise ValueError((d["cn"], error, svg[max(0,error.position[1]-70):error.position[1]+70])) from error
        ns = "{http://www.w3.org/2000/svg}"
        for el in list(doc):
            if el.tag == ns+"defs":
                doc.remove(el)
        # Ignore the exported background and the definitions shared by every image.
        marks = [el for el in doc.iter() if el.tag.removeprefix(ns) in SHAPES][1:]
        require(marks, ("Missing geometry", d["cn"]))
        # Ignore labels, titles, per-instance reference IDs and the background.
        core = re.sub(r"<text\b.*?</text>", "", svg.split("</defs>", 1)[1], flags=re.S)
        core = re.sub(r"x\d+z", "ref", core[core.index("/>")+2:])
        if d.get("visual"):
            require(core not in seen, ("Reused diagram", d["cn"], seen.get(core)))
        seen[core] = d["cn"]
    return drawings


def check_path(parts, context):
    require(isinstance(parts, list) and parts, (context, "missing path"))
    for part in parts:
        require(isinstance(part, str) and part and part == part.strip()
                and not re.search(r"[/<>\x00-\x1f]", part), (context, part))


def catalog():
    """The order of the directory is independent of the permanent card IDs."""
    parents = {}
    for branch, subjects in json.loads(read("catalog.json")).items():
        names = branch.split("/")
        check_path(names, branch)
        check_path(subjects, branch)
        for subject in subjects:
            require(subject not in parents, ("duplicate discipline", subject))
            parents[subject] = names
    return parents


def place(d, parents):
    subject = d["path"][0]
    require(subject in parents, ("Add the discipline to catalog.json", subject))
    return dict(d, subject=subject, path=parents[subject] + d["path"])


def validate(d):
    name = d["cn"]
    check_path(d.get("path"), name)
    if "topics" in d:
        check_path(d["topics"], name)
    d.pop("writing", None)
    if d["path"][0] in WRITING:
        d["writing"] = True
    if "visual" in d:
        d["visual"] = visual_fragment(d["visual"], name)
    for field in "cn en desc why alias intent p ex label url".split():
        require(isinstance(d[field], str) and d[field].strip(), (name, field))
    for field, length in (("names", 2), ("plain", 2), ("results", 2)):
        pairs = d[field]
        require(len(pairs) == len(set(pairs)) == length and all(v.strip() for v in pairs),
                (name, field))
    url = urlsplit(d["url"])
    require(url.scheme == "https" and url.hostname and '"' not in d["url"], name)
    for i, key in enumerate(["p", "ex"]):
        require(len({d["plain"][i], d[key], d["results"][i]}) == 3, (name, i))
        require(d["key"][i] and d["key"][i] in d[key], (name, "key", i))
    require(not re.search(r'[<>"]', name), name)
    require(d.get("state", "") in ("", "待复测", "已失效"), name)


def collection_reviews(entries, day, review_file, count):
    tests = json.loads(read(review_file))
    by_name = {d["cn"]: d for d in entries}
    require(len(tests) == len({t["cn"] for t in tests}) == count, review_file)
    for t in tests:
        require(t["cn"] in by_name, (review_file, t["cn"]))
        d = by_name[t["cn"]]
        require(t["field"] in ("p", "ex") and t["input"] == d[t["field"]], d["cn"])
        require(t["date"] == day and t["verdict"] in ("通过", "待复测", "已失效"), d["cn"])
        require(all(t[k] for k in ("model", "result", "output", "issue", "previous")), d["cn"])
        if t["verdict"] != "通过":
            d["state"] = t["verdict"]
    if count == 5:
        require(len({by_name[t["cn"]]["path"][0] for t in tests}) == 5, review_file)


def collection(folder):
    """Keep the original edition intact. Later parts are independently reviewed."""
    day = date.fromisoformat(folder.name).isoformat()
    original = day == "2026-12-21"
    entries = []
    for part in sorted(folder.glob("*.json")):
        batch = json.loads(read(part))
        for d in batch:
            require(d["reviewed"] == day and d["id"] >= 100001, d["cn"])
            require(0 <= d["ch"] < 15 and "date" not in d, d["cn"])
            require(len(d["flow"]) == 3 and all(0 < len(t) <= 6 and not re.search(r'[<>"]', t)
                    for t in d["flow"]), d["cn"])
            d.update(edition=day, topic=part.stem)
            if not original and d["path"][0] not in WRITING:
                require(d.get("visual"), (d["cn"], "missing visual"))
        if not original:
            require(len(batch) == 50, part)
            review = Path("reviews") / f"collection-{day}-{part.name}"
            collection_reviews(batch, day, review, 5)
        entries.extend(batch)
    if original:
        require(len(entries) == 500, folder)
        collection_reviews(entries, day, Path("reviews") / f"collection-{day}.json", 50)
    require(entries, folder)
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
        require(not d.get("writing"), d["cn"])
        if "visual" in d:
            d["visual"] = visual_fragment(d["visual"], d["cn"])
        require(len(d["plain"]) == len(d["results"]) == 1 and len(d["flow"]) == 3, d["cn"])
        require(all(not re.search(r'[<>"]', v) for v in d["path"] + d["flow"] + [d["cn"]]), d["cn"])
        require(d["key"][0] in d["p"], d["cn"])
    for k in ("cn", "en", "why"):
        unique(rows, k)
    unique([{"cn": d["cn"], "prompt": d[k]} for d in rows for k in ("p", "ex")], "prompt")
    require(len({d["id"] for d in rows + templates}) == len(rows + templates), "Duplicate id")
    return rows, templates, max(d.get("edition", d.get("date", "")) for d in rows)


def handbook(rows, day, subjects):
    md = ["# 一词 · Prompt Atlas", "用自己的话，找到专业的说法。",
          f"新的一 出品 · {len(rows)} 个词条 · {day}"]
    def literal(s):
        # Preserve regular expressions, SVG markup and punctuation in Markdown.
        return re.sub(r'([\\`*_<>[\]])', r'\\\1', s)

    def lesson(d, heading):
        fmt = literal if d.get("topic") in ("code", "design", "sheet") else str
        md.append(heading)
        if not d.get("writing"):
            md.append(f"![{literal(d['cn'])}图解](figures/{d['id']}.svg)")
        md.append(fmt(d["desc"]))
        if d["why"] != d["desc"]:
            md.append(fmt(d["why"]))
        for i, title in enumerate(d["names"]):
            prompt = d[["p", "ex"][i]]
            left, term, right = prompt.partition(d["key"][i])
            md.append(f"##### {title}")
            result = d["results"][i]
            if fmt is literal:
                result = "`` " + result + " ``"
            md.extend(["**日常说法**　" + fmt(d["plain"][i]),
                       "**专业说法**　" + literal(left) + "**" + literal(term) + "**" + literal(right),
                       "**效果示例**　" + result])
        if d.get("url"):
            md.append(f"[{d['label']}]({d['url']})")
    # Markdown supports six heading sizes. A full breadcrumb works at any depth.
    order = {subject: i for i, subject in enumerate(subjects)}
    groups = defaultdict(list)
    for d in sorted(rows, key=lambda d: order[d["subject"]]):
        groups[tuple(d["path"])].append(d)
    section = None
    number = 0
    for path, members in groups.items():
        if section != path[0]:
            number += 1
            section = path[0]
            md.append(f"## {number:02} {literal(section)}")
        if len(path) > 1:
            md.append("### " + " › ".join(map(literal, path[1:])))
        for i, d in enumerate(members, 1):
            lesson(d, f"#### {i:02} {d['cn']} · {d['en']}")
    return "\n\n".join(md) + "\n"


def build():
    rows, _, day = load_atlas()
    parents = catalog()
    visible = [place({k:v for k,v in d.items() if k not in ("cases","reviewed","state")}, parents)
               for d in rows if d.get("state")!="已失效"]
    subjects = [*parents]
    data = json.dumps({"rows": visible, "subjects": subjects}, ensure_ascii=False, separators=(",", ":"))
    require(not re.search(r"房地产|地产|房号|户型|购房|公摊|套内|楼盘|房源|售楼|置业|开发商|房产|看房|建筑面积|量房|楼栋", data), "Out-of-scope entry")
    graphics = "\n".join(read(f"{x}.js") for x in GRAPHICS)
    diagrams = render_figures(visible, graphics)
    scripts = "\n".join((read("scene.js"), graphics, read("studio.js"), read("main.js")))
    html = (read("shell.html").replace("__STYLE__", read("style.css") + read("plus.css"))
            .replace("__SCRIPT__", scripts).replace("__DATA__", data.replace("<", r"\u003c")))
    Path("stage.html").write_text(html, encoding="utf-8")
    Path("stage.md").write_text(handbook(visible, day, subjects), encoding="utf-8")
    if "--check" in sys.argv:
        subprocess.run([sys.executable, "check.py"], input=json.dumps(diagrams), text=True, check=True)
    Path("figures").mkdir(exist_ok=True)
    for key, svg in diagrams.items():
        target = Path("figures") / f"{key}.svg"
        if not target.exists() or read(target) != svg:
            target.write_text(svg, encoding="utf-8")
    for src, dst in [("stage.html", "index.html"), ("stage.md", "HANDBOOK.md")]:
        Path(src).replace(dst)
    print(day, len(visible), "terms", len(diagrams), "illustrations")


if __name__ == "__main__":
    build()
