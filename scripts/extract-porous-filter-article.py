#!/usr/bin/env python3
"""Extract elh's 4th Goharan article (docx, msg 674) into content JSON blocks.
Keeps the text verbatim; only maps formatting (Title / Heading 1 styles, caption paragraphs
starting with «تصویر N.») to blocks. Same approach as scripts/extract-pva-casting-article.py."""
import json, re, sys
from collections import Counter
from docx import Document
from docx.oxml.ns import qn
from docx.table import Table
from docx.text.paragraph import Paragraph

SLUG = "polymeric-porous-filter-manufacturing"
DOCX = sys.argv[1] if len(sys.argv) > 1 else "/workspace/telegram/content/2026-12-16-msg674/فیلتر_متخلخل_پلیمری_چگونه_ساخته_می‌شود؟_از_آماده‌سازی_تا_قطعه_نهایی.docx"
OUT = f"content/articles/{SLUG}.json"
IMG = f"/articles/{SLUG}"

doc = Document(DOCX)
items = []
for ch in doc.element.body:
    if ch.tag == qn("w:p"):
        items.append(Paragraph(ch, doc))
    elif ch.tag == qn("w:tbl"):
        items.append(Table(ch, doc))

def clean(t):
    return t.replace("\u00a0", " ").strip()

def images(p):
    return [doc.part.rels[b.get(qn("r:embed"))].target_ref
            for b in p._element.iter(qn("a:blip")) if b.get(qn("r:embed"))]

def descr(p):
    for d in p._element.iter(qn("wp:docPr")):
        return d.get("descr")
    return None

def links(p):
    out = []
    for h in p._element.iter(qn("w:hyperlink")):
        rid = h.get(qn("r:id"))
        if rid:
            out.append(doc.part.rels[rid].target_ref)
    return out

assert items[0].style.name == "Title"
title = clean(items[0].text)
meta = {}
i = 1
while i < len(items) and isinstance(items[i], Paragraph) and not images(items[i]):
    t = clean(items[i].text)
    if ":" in t and items[i].runs and items[i].runs[0].bold:
        k, v = t.split(":", 1)
        meta[k.strip()] = v.strip()
        i += 1
    else:
        break

blocks, img_n, sources = [], 0, False
while i < len(items):
    it = items[i]
    if isinstance(it, Table):
        rows = [[clean(c.text) for c in r.cells] for r in it.rows]
        blocks.append({"type": "table", "headers": rows[0], "rows": rows[1:]})
        i += 1
        continue
    text = clean(it.text)
    imgs = images(it)
    if imgs:
        for ref in imgs:
            img_n += 1
            name = f"porous-filter-article-{img_n:02d}"
            cap = None
            nxt = items[i + 1] if i + 1 < len(items) else None
            if isinstance(nxt, Paragraph) and re.match(r"^تصویر\s*[۰-۹0-9]+\.", clean(nxt.text)):
                cap = clean(nxt.text)
                i += 1
            alt = descr(it) or cap or ""
            blk = {"type": "image", "src": f"{IMG}/{name}-960.webp", "alt": alt}
            if cap:
                blk["caption"] = cap
            if img_n == 1:
                blk["cover"] = True
            blocks.append(blk)
        i += 1
        continue
    if not text:
        i += 1
        continue
    style = it.style.name
    if style == "Heading 1":
        if text == "منابع":
            sources = True
        blocks.append({"type": "h2", "text": text})
    elif style == "Heading 2":
        blocks.append({"type": "h3", "text": text})
    elif style.startswith("List"):
        kind = "ol" if "Number" in style else "ul"
        if blocks and blocks[-1].get("type") == kind and blocks[-1].get("_open"):
            blocks[-1]["items"].append(text)
        else:
            blocks.append({"type": kind, "items": [text], "_open": True})
    elif sources:
        # Sources carry their own numbers ("1. …") and hyperlinks in the docx.
        hrefs = links(it)
        entry = {"label": text, "href": hrefs[0]} if hrefs else {"label": text, "href": ""}
        if blocks and blocks[-1].get("type") == "sources":
            blocks[-1]["items"].append(entry)
        else:
            blocks.append({"type": "sources", "items": [entry]})
    else:
        blocks.append({"type": "p", "text": text})
    i += 1

for b in blocks:
    b.pop("_open", None)

intro = next(b["text"] for b in blocks if b["type"] == "p")
article = {
    "slug": SLUG,
    "locale": "fa",
    "title": title,
    "category": "Polymeric porous filters",
    "categoryFa": meta.get("دسته‌بندی", ""),
    "tags": [t.strip() for t in re.split(r"[،,]", meta.get("برچسب‌ها", "")) if t.strip()],
    "date": "2026-12-16",
    "excerpt": intro,
    "cover": f"{IMG}/porous-filter-article-01-1200.webp",
    "sourceFile": DOCX.split("/")[-1],
    "suggestedSlug": meta.get("نامک پیشنهادی", ""),
    "metaDescription": meta.get("توضیحات متا", ""),
    "mainKeyword": meta.get("کلمه کلیدی اصلی", ""),
    "departmentLink": {
        "href": "departments/industrial-membranes",
        "fa": "دپارتمان غشاهای صنعتی",
        "en": "Industrial membranes department",
    },
    "blocks": blocks,
}
json.dump(article, open(OUT, "w", encoding="utf8"), ensure_ascii=False, indent=2)
print(Counter(b["type"] for b in blocks), img_n)
print(title, "|", meta)
