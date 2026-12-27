#!/usr/bin/env python3
"""Extract elh's 6th and 7th Goharan articles (docx, msgs 765 and 891).
Same approach as scripts/extract-laundry-bag-article.py; also keeps inline hyperlinks."""
import json, re, sys
from collections import Counter
from docx import Document
from docx.oxml.ns import qn
from docx.table import Table
from docx.text.paragraph import Paragraph

ARTICLES = {
    "6": {
        "slug": "porous-polymer-filter-material-selection",
        "docx": "/workspace/telegram/content/2026-12-22-msg765/انتخاب جنس فیلتر متخلخل پلیمری.docx",
        "prefix": "filter-material-article",
        "category": "Raw materials",
        "categoryFa": "مواد اولیه",
        "tags": None,
        "departmentLink": {
            "href": "departments/industrial-membranes",
            "fa": "دپارتمان غشاهای صنعتی",
            "en": "Industrial membranes department",
        },
    },
    "7": {
        "slug": "pva-water-soluble-film-casting-process",
        "docx": "/workspace/telegram/content/2026-12-27-msg891/از_پودر_تا_رول_PVA_فیلم_مراحل_تولید_فیلم_محلول_در_اب.docx",
        "prefix": "pva-film-production-article",
        "category": "PVA / biodegradable",
        "categoryFa": "طریقه تولید",
        "tags": ["کستینگ", "PVA فیلم"],
    },
}

def clean(t):
    return t.replace("\u00a0", " ").strip()

def utf16(t):
    return len(t.encode("utf-16-le")) // 2

def extract(cfg):
    SLUG, DOCX, PREFIX = cfg["slug"], cfg["docx"], cfg["prefix"]
    IMG = f"/articles/{SLUG}"
    doc = Document(DOCX)
    items = []
    for ch in doc.element.body:
        if ch.tag == qn("w:p"):
            items.append(Paragraph(ch, doc))
        elif ch.tag == qn("w:tbl"):
            items.append(Table(ch, doc))
        elif ch.tag != qn("w:sectPr"):
            raise ValueError(f"Unsupported document element: {ch.tag}")

    def images(p):
        return [doc.part.rels[b.get(qn("r:embed"))].target_ref
                for b in p._element.iter(qn("a:blip")) if b.get(qn("r:embed"))]

    def descr(p):
        for d in p._element.iter(qn("wp:docPr")):
            return d.get("descr")
        return None

    def links(p):
        return [doc.part.rels[h.get(qn("r:id"))].target_ref
                for h in p._element.iter(qn("w:hyperlink")) if h.get(qn("r:id"))]

    def inline_links(p):
        # Walk the paragraph in order and record UTF-16 offsets into the cleaned text.
        raw = p.text.replace("\u00a0", " ")
        text = raw.strip()
        leading = len(raw) - len(raw.lstrip())
        out, cursor = [], 0
        for child in p._element:
            part = "".join(child.xpath(".//w:t/text()")).replace("\u00a0", " ")
            if child.tag == qn("w:hyperlink"):
                rid = child.get(qn("r:id"))
                assert rid, "Unsupported internal hyperlink"
                start = cursor - leading
                assert text[start:start + len(part)] == part, (text, part, start)
                out.append({
                    "start": utf16(text[:start]),
                    "end": utf16(text[:start + len(part)]),
                    "href": doc.part.rels[rid].target_ref,
                })
            cursor += len(part)
        return out

    title_index = next(i for i, p in enumerate(items)
                       if isinstance(p, Paragraph) and p.style.name == "Title")
    title = clean(items[title_index].text)
    meta = {}

    def add_meta(p):
        t = clean(p.text)
        if not t:
            return
        k, v = t.split(":", 1)
        meta[k.strip()] = v.strip()

    # Article 6 has a publishing-metadata section before its title.
    for p in items[:title_index]:
        if p.style.name.startswith("Heading"):
            assert clean(p.text) == "مشخصات انتشار در سایت گوهران"
        else:
            add_meta(p)

    i = title_index + 1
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
            assert not text
            for ref in imgs:
                img_n += 1
                name = f"{PREFIX}-{img_n:02d}"
                cap = None
                nxt = items[i + 1] if i + 1 < len(items) else None
                if isinstance(nxt, Paragraph) and (
                    nxt.style.name == "Caption"
                    or re.match(r"^تصویر\s*[۰-۹0-9]+\.", clean(nxt.text))
                    or clean(nxt.text).endswith("(تصویرسازی)")
                ):
                    cap = clean(nxt.text)
                    i += 1
                blk = {"type": "image", "src": f"{IMG}/{name}-960.webp",
                       "alt": descr(it) or cap or ""}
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
        # Article 7 ends with a separate publishing-metadata section.
        if style == "Heading 1" and text == "مشخصات پیشنهادی برای انتشار و سئو":
            for p in items[i + 1:]:
                add_meta(p)
            break
        if style == "Heading 1":
            sources = text in ("منابع", "منابع و مراجع فنی")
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
            hrefs = links(it)
            assert len(hrefs) <= 1
            entry = {"label": text, "href": hrefs[0] if hrefs else ""}
            if blocks and blocks[-1].get("type") == "sources":
                blocks[-1]["items"].append(entry)
            else:
                blocks.append({"type": "sources", "items": [entry]})
        else:
            assert style == "Normal", (style, text)
            blk = {"type": "p", "text": text}
            found = inline_links(it)
            if found:
                blk["links"] = found
            blocks.append(blk)
        i += 1

    for b in blocks:
        b.pop("_open", None)

    image_blocks = [b for b in blocks if b["type"] == "image"]
    for b, key in zip(image_blocks, ["متن جایگزین تصویر اول", "متن جایگزین تصویر دوم"]):
        if meta.get(key):
            b["alt"] = meta[key]
    cover_n = 2 if meta.get("تصویر شاخص پیشنهادی", "").startswith("تصویر دوم") else 1
    for n, b in enumerate(image_blocks, 1):
        b.pop("cover", None)
        if n == cover_n:
            b["cover"] = True

    tags = cfg["tags"]
    if tags is None:
        tags = [t.strip() for t in re.split(r"[،,]", meta.get("برچسب‌ها", "")) if t.strip()]
    article = {
        "slug": SLUG,
        "locale": "fa",
        "title": title,
        "category": cfg["category"],
        "categoryFa": cfg["categoryFa"],
        "tags": tags,
        "date": "2026-12-27",
        "excerpt": next(b["text"] for b in blocks if b["type"] == "p"),
        "cover": f"{IMG}/{PREFIX}-{cover_n:02d}-1200.webp",
        "sourceFile": DOCX.split("/")[-1],
        "suggestedSlug": meta.get("نامک پیشنهادی", ""),
        "metaDescription": meta.get("توضیحات متا", ""),
        "mainKeyword": meta.get("کلمه کلیدی اصلی", ""),
    }
    if "departmentLink" in cfg:
        article["departmentLink"] = cfg["departmentLink"]
    article["blocks"] = blocks
    with open(f"content/articles/{SLUG}.json", "w", encoding="utf8") as f:
        json.dump(article, f, ensure_ascii=False, indent=2)
    print(SLUG, Counter(b["type"] for b in blocks), img_n)

for key in (sys.argv[1:] or ARTICLES):
    extract(ARTICLES[key])
