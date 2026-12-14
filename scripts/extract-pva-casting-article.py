#!/usr/bin/env python3
"""Extract the Goharan PVA solution-casting article (docx) into content JSON blocks.
Keeps the text verbatim; only maps formatting (bold/size -> headings, list style -> ul)."""
import json, re, sys
from docx import Document
from docx.oxml.ns import qn
from docx.table import Table
from docx.text.paragraph import Paragraph

DOCX = sys.argv[1] if len(sys.argv) > 1 else "/workspace/telegram/content/2026-12-13-msg577/Goharan_PVA_Solution_Casting_Final.docx"
OUT = "content/articles/what-is-pva-solution-casting.json"
IMG = "/articles/what-is-pva-solution-casting"

doc = Document(DOCX)
items = []
for ch in doc.element.body:
    if ch.tag == qn("w:p"):
        items.append(Paragraph(ch, doc))
    elif ch.tag == qn("w:tbl"):
        items.append(Table(ch, doc))

def images(p):
    out = []
    for b in p._element.iter(qn("a:blip")):
        rid = b.get(qn("r:embed"))
        if rid:
            out.append(doc.part.rels[rid].target_ref)
    return out

def size(p):
    for r in p.runs:
        if r.font.size:
            return r.font.size.pt
    return None

def bold(p):
    return any(r.bold for r in p.runs)

title = items[0].text.strip()
subtitle = items[1].text.strip()
meta = {}
meta_table = items[2]
for row in meta_table.rows:
    meta[row.cells[0].text.strip()] = row.cells[1].text.strip()

blocks = []
img_n = 0
img_map = {}
pending_list = None
sources = False
i = 3
while i < len(items):
    it = items[i]
    if isinstance(it, Table):
        rows = [[c.text.strip() for c in r.cells] for r in it.rows]
        blocks.append({"type": "table", "headers": rows[0], "rows": rows[1:]})
        i += 1
        continue
    text = it.text.replace("\u00a0", " ").strip()
    imgs = images(it)
    if imgs:
        for ref in imgs:
            img_n += 1
            name = f"casting-article-{img_n:02d}"
            img_map[name] = ref
            # caption: next non-empty paragraph if italic
            cap = None
            nxt = items[i + 1] if i + 1 < len(items) else None
            if isinstance(nxt, Paragraph) and nxt.text.strip() and any(r.italic for r in nxt.runs):
                cap = nxt.text.strip()
                i += 1
            descr = None
            for dpr in it._element.iter(qn("wp:docPr")):
                descr = dpr.get("descr")
            alt = cap or descr or ""
            blk = {"type": "image", "src": f"{IMG}/{name}-960.webp", "alt": alt}
            if cap:
                blk["caption"] = cap
                if cap.startswith("کاور مقاله: "):
                    blk["cover"] = True
            if descr and not cap:
                blk["alt"] = descr
            blocks.append(blk)
        i += 1
        continue
    if not text or it._element.findall(".//" + qn("w:br")):
        i += 1
        continue
    style = it.style.name if it.style is not None else ""
    if style == "List Bullet":
        if pending_list is None:
            pending_list = {"type": "ul", "items": []}
            blocks.append(pending_list)
        pending_list["items"].append(text)
        i += 1
        continue
    pending_list = None
    if bold(it) and size(it) == 15:
        if text == "منابع":
            sources = True
        blocks.append({"type": "h2", "text": text})
    elif bold(it) and size(it) == 13:
        blocks.append({"type": "h3", "text": text})
    elif sources:
        if blocks and blocks[-1].get("type") == "refs":
            blocks[-1]["items"].append(text)
        else:
            blocks.append({"type": "refs", "items": [text]})
    elif text.startswith("مثال محاسباتی:"):
        blocks.append({"type": "note", "text": text})
    else:
        blocks.append({"type": "p", "text": text})
    i += 1

# excerpt: first sentence-ish of intro
intro = next(b["text"] for b in blocks if b["type"] == "p")

article = {
    "slug": "what-is-pva-solution-casting",
    "locale": "fa",
    "title": title,
    "subtitle": subtitle,
    "englishTitle": meta.get("عنوان انگلیسی", ""),
    "category": "PVA / biodegradable",
    "categoryFa": meta.get("دسته‌بندی", ""),
    "tags": [t.strip() for t in re.split(r"[،,]", meta.get("برچسب‌ها", "")) if t.strip()],
    "date": "2026-12-13",
    "excerpt": intro,
    "cover": f"{IMG}/casting-article-01-1200.webp",
    "sourceFile": "Goharan_PVA_Solution_Casting_Final.docx",
    "blocks": blocks,
}
json.dump(article, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=2)
from collections import Counter
print(Counter(b["type"] for b in blocks), img_map)
print(title, "|", subtitle, "|", meta)
