#!/usr/bin/env python3
"""Extract PVA article from docx → JSON blocks + optimized images."""
from __future__ import annotations

import json
import re
import zipfile
from pathlib import Path

from docx import Document
from docx.oxml.ns import qn
from docx.table import Table
from docx.text.paragraph import Paragraph

ROOT = Path(__file__).resolve().parents[1]
DOCX = Path("/cursor/stores/self/goharan-article/pva-article.docx")
OUT_JSON = ROOT / "content/pva-water-soluble-film-article.json"
IMG_DIR = ROOT / "public/articles/what-is-pva-water-soluble-film"
SLUG = "what-is-pva-water-soluble-film"

SEO_SKIP_HEADING = "تنظیمات پیشنهادی سئو"


def iter_block_items(parent):
    for child in parent.element.body:
        if child.tag == qn("w:p"):
            yield Paragraph(child, parent)
        elif child.tag == qn("w:tbl"):
            yield Table(child, parent)


def paragraph_has_image(p: Paragraph) -> bool:
    return "blip" in p._element.xml


def normalize_text(text: str) -> str:
    text = text.replace("\u00a0", " ")
    text = re.sub(r"[ \t]+", " ", text)
    return text.strip()


def is_bullet_line(text: str) -> bool:
    return text.startswith("•") or text.startswith("·")


def bullet_text(text: str) -> str:
    return normalize_text(re.sub(r"^[•·]\s*", "", text))


def table_to_block(table: Table, table_index: int) -> dict | None:
    if table_index == 4:
        return None
    rows = [[normalize_text(c.text) for c in row.cells] for row in table.rows]
    if not rows:
        return None
    headers = rows[0]
    body = rows[1:]
    return {"type": "table", "headers": headers, "rows": body}


def extract_seo(table: Table) -> dict[str, str]:
    out: dict[str, str] = {}
    for row in table.rows:
        if len(row.cells) < 2:
            continue
        key = normalize_text(row.cells[0].text)
        val = normalize_text(row.cells[1].text)
        out[key] = val
    return out


def main() -> None:
    doc = Document(str(DOCX))
    blocks: list[dict] = []
    img_index = 0
    pending_caption: str | None = None
    bullet_items: list[str] = []
    seo_meta: dict[str, str] = {}
    table_index = 0
    title: str | None = None
    skip_rest = False

    def flush_bullets() -> None:
        nonlocal bullet_items
        if bullet_items:
            blocks.append({"type": "ul", "items": bullet_items})
            bullet_items = []

    for item in iter_block_items(doc):
        if skip_rest:
            continue
        if isinstance(item, Table):
            flush_bullets()
            block = table_to_block(item, table_index)
            if table_index == 4:
                seo_meta = extract_seo(item)
            elif block:
                blocks.append(block)
            table_index += 1
            continue

        p: Paragraph = item
        style = p.style.name if p.style else ""
        text = normalize_text(p.text)

        if paragraph_has_image(p):
            flush_bullets()
            img_index += 1
            base = f"pva-article-{img_index:02d}"
            blocks.append(
                {
                    "type": "image",
                    "src": f"/articles/{SLUG}/{base}-960.webp",
                    "alt": f"تصویر {img_index} مقاله پلی وینیل الکل",
                    "caption": None,
                    "assetBase": base,
                    "_await_caption": True,
                }
            )
            continue

        if not text:
            continue

        if SEO_SKIP_HEADING in text:
            skip_rest = True
            flush_bullets()
            continue

        if is_bullet_line(text):
            bullet_items.append(bullet_text(text))
            continue

        flush_bullets()

        if (
            blocks
            and blocks[-1].get("type") == "image"
            and blocks[-1].pop("_await_caption", False)
            and (text.startswith("شکل ") or text.startswith("تصویر آموزشی"))
        ):
            blocks[-1]["alt"] = text
            blocks[-1]["caption"] = text
            continue

        if text.startswith("شکل ") or text.startswith("تصویر آموزشی"):
            continue

        if style == "Title" or (title is None and not style.startswith("Heading")):
            if title is None and not style.startswith("Heading"):
                title = text
                continue

        if style == "Heading 1":
            blocks.append({"type": "h2", "text": text})
        elif style == "Heading 2":
            blocks.append({"type": "h3", "text": text})
        else:
            if title is None:
                title = text
            else:
                blocks.append({"type": "p", "text": text})

    flush_bullets()

    # Sources block at end (h2 منابع already in blocks; gather links from last paragraphs)
    source_items: list[dict] = []
    new_blocks: list[dict] = []
    in_sources = False
    for b in blocks:
        if b.get("type") == "h2" and b.get("text") == "منابع علمی مقاله":
            in_sources = True
            new_blocks.append(b)
            continue
        if in_sources and b.get("type") == "p" and "http" in b.get("text", ""):
            line = b["text"]
            parts = line.rsplit(" http", 1)
            if len(parts) == 2:
                label, url = parts[0].strip(), "http" + parts[1].strip()
            else:
                m = re.search(r"(https?://\S+)", line)
                if not m:
                    new_blocks.append(b)
                    continue
                url = m.group(1).rstrip(").,]")
                label = line[: m.start()].strip() or url
            source_items.append({"label": label, "href": url})
            continue
        if in_sources and source_items and b.get("type") != "p":
            in_sources = False
        if not (in_sources and b.get("type") == "p" and "http" in b.get("text", "")):
            new_blocks.append(b)

    if source_items:
        new_blocks.append({"type": "sources", "items": source_items})

    # Strip image helper field for JSON consumers
    for b in new_blocks:
        if b.get("type") == "image":
            b.pop("assetBase", None)
            b.pop("_await_caption", None)

    article = {
        "slug": SLUG,
        "title": title or "پلی وینیل الکل (PVA) چیست و چرا از آن فیلم محلول در آب تولید می‌شود؟",
        "listTitle": "پلی وینیل الکل (PVA) و فیلم محلول در آب",
        "seoTitle": seo_meta.get(
            "عنوان سئو",
            "پلی وینیل الکل چیست؟ کاربرد PVA در تولید فیلم محلول در آب",
        ),
        "metaDescription": seo_meta.get(
            "توضیحات متا",
            "پلی وینیل الکل (PVA) چیست؟ با خواص PVA رزین، مراحل تولید PVA فیلم محلول در آب، انواع گریدها و کاربردهای صنعتی آن آشنا شوید.",
        ),
        "categoryFa": seo_meta.get("دسته‌بندی", "علمی و آموزشی"),
        "publishedIso": "2026-12-07",
        "locale": "fa",
        "ogImage": f"/articles/{SLUG}/pva-article-01-1200.webp",
        "blocks": new_blocks,
    }

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(article, ensure_ascii=False, indent=2), encoding="utf-8")

  # export images order from docx media folder by rId order — copy mapping
    z = zipfile.ZipFile(DOCX)
    media = sorted(
        [n for n in z.namelist() if n.startswith("word/media/") and not n.endswith("/")],
        key=lambda n: int(re.search(r"image(\d+)", n).group(1)) if re.search(r"image(\d+)", n) else 0,
    )
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    manifest = []
    for i, name in enumerate(media[:10], start=1):
        data = z.read(name)
        raw = IMG_DIR / f"pva-article-{i:02d}.png"
        raw.write_bytes(data)
        manifest.append({"index": i, "source": name, "bytes": len(data)})

    (IMG_DIR / "_extract-manifest.json").write_text(
        json.dumps(manifest, indent=2), encoding="utf-8"
    )
    print(f"wrote {OUT_JSON} blocks={len(new_blocks)} images={len(manifest)}")


if __name__ == "__main__":
    main()