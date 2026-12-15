#!/usr/bin/env python3
"""Extract a Persian article DOCX → JSON blocks + PNG assets."""
from __future__ import annotations

import argparse
import json
import re
import zipfile
from pathlib import Path

from docx import Document
from docx.oxml.ns import qn
from docx.table import Table
from docx.text.paragraph import Paragraph

SEO_SKIP_HEADING = "تنظیمات پیشنهادی سئو"
SOURCES_MARKERS = ("منابع علمی مقاله", "منابع و مراجع تخصصی")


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


def is_figure_caption(text: str) -> bool:
    return text.startswith("شکل ") or text.startswith("تصویر آموزشی")


def table_is_seo(table: Table) -> bool:
    if len(table.rows) < 2:
        return False
    h = normalize_text(table.rows[0].cells[0].text)
    return h in ("مشخصات", "ویژگی")


def extract_seo_table(table: Table) -> dict[str, str]:
    out: dict[str, str] = {}
    for row in table.rows:
        if len(row.cells) < 2:
            continue
        key = normalize_text(row.cells[0].text)
        val = normalize_text(row.cells[1].text)
        out[key] = val
    return out


def parse_sources(blocks: list[dict]) -> list[dict]:
    source_items: list[dict] = []
    new_blocks: list[dict] = []
    in_sources = False
    pending_label: list[str] = []

    def flush_pending_url(url: str) -> None:
        nonlocal pending_label
        label = " ".join(pending_label).strip() or url
        source_items.append({"label": label, "href": url.rstrip(").,]")})
        pending_label = []

    for b in blocks:
        if b.get("type") == "h2" and any(m in b.get("text", "") for m in SOURCES_MARKERS):
            in_sources = True
            new_blocks.append(b)
            continue
        if in_sources and b.get("type") == "p":
            line = b["text"]
            if line.startswith("http"):
                flush_pending_url(line)
                continue
            if re.match(r"^\d+\.", line):
                if pending_label:
                    new_blocks.append({"type": "p", "text": " ".join(pending_label)})
                    pending_label = []
                pending_label = [line]
                continue
            if pending_label:
                pending_label.append(line)
                continue
        if in_sources and b.get("type") != "p":
            if pending_label:
                new_blocks.append({"type": "p", "text": " ".join(pending_label)})
                pending_label = []
            in_sources = False
        if not in_sources:
            new_blocks.append(b)
        elif in_sources and b.get("type") == "p":
            pass
        else:
            new_blocks.append(b)

    if pending_label:
        new_blocks.append({"type": "p", "text": " ".join(pending_label)})

    if source_items:
        new_blocks.append({"type": "sources", "items": source_items})
    return new_blocks


def extract(
    docx: Path,
    slug: str,
    out_json: Path,
    img_dir: Path,
    asset_prefix: str,
    *,
    list_title: str | None,
    category_fa: str,
    tags_fa: list[str],
    published_iso: str,
    seo_defaults: dict[str, str],
    seo_table_index: int | None,
    max_images: int = 20,
) -> None:
    doc = Document(str(docx))
    blocks: list[dict] = []
    img_index = 0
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
            if seo_table_index is not None and table_index == seo_table_index:
                seo_meta = extract_seo_table(item)
            elif table_is_seo(item) and not seo_meta:
                seo_meta = extract_seo_table(item)
            else:
                rows = [
                    [normalize_text(c.text) for c in row.cells] for row in item.rows
                ]
                if rows:
                    blocks.append(
                        {
                            "type": "table",
                            "headers": rows[0],
                            "rows": rows[1:],
                        }
                    )
            table_index += 1
            continue

        p: Paragraph = item
        style = p.style.name if p.style else ""
        text = normalize_text(p.text)

        if paragraph_has_image(p):
            flush_bullets()
            img_index += 1
            base = f"{asset_prefix}-{img_index:02d}"
            blocks.append(
                {
                    "type": "image",
                    "src": f"/articles/{slug}/{base}-960.webp",
                    "alt": f"تصویر {img_index}",
                    "caption": None,
                    "_await_caption": True,
                }
            )
            continue

        if not text:
            continue

        if SEO_SKIP_HEADING in text or text.startswith("برچسب‌ها:"):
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
            and is_figure_caption(text)
        ):
            blocks[-1]["alt"] = text
            blocks[-1]["caption"] = text
            continue

        if is_figure_caption(text):
            continue

        if title is None and not style.startswith("Heading"):
            title = text
            continue

        if style == "Heading 1":
            blocks.append({"type": "h2", "text": text})
        elif style == "Heading 2":
            blocks.append({"type": "h3", "text": text})
        else:
            blocks.append({"type": "p", "text": text})

    flush_bullets()
    new_blocks = parse_sources(blocks)
    for b in new_blocks:
        b.pop("_await_caption", None)

    article = {
        "slug": slug,
        "title": title or seo_defaults.get("title", ""),
        "listTitle": list_title or title or "",
        "seoTitle": seo_meta.get("عنوان سئو", seo_defaults.get("seoTitle", title or "")),
        "metaDescription": seo_meta.get(
            "توضیحات متا", seo_defaults.get("metaDescription", "")
        ),
        "categoryFa": seo_meta.get("دسته‌بندی", category_fa),
        "tagsFa": tags_fa,
        "publishedIso": published_iso,
        "locale": "fa",
        "ogImage": f"/articles/{slug}/{asset_prefix}-01-1200.webp",
        "blocks": new_blocks,
    }

    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(article, ensure_ascii=False, indent=2), encoding="utf-8")

    z = zipfile.ZipFile(docx)
    media = sorted(
        [n for n in z.namelist() if n.startswith("word/media/") and not n.endswith("/")],
        key=lambda n: int(m.group(1))
        if (m := re.search(r"image(\d+)", n))
        else 0,
    )
    img_dir.mkdir(parents=True, exist_ok=True)
    for i, name in enumerate(media[:max_images], start=1):
        raw = img_dir / f"{asset_prefix}-{i:02d}.png"
        raw.write_bytes(z.read(name))

    print(f"wrote {out_json} blocks={len(new_blocks)} images={min(len(media), max_images)}")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--docx", required=True)
    ap.add_argument("--slug", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--img-dir", required=True)
    ap.add_argument("--asset-prefix", required=True)
    ap.add_argument("--list-title")
    ap.add_argument("--category-fa", default="علمی و آموزشی")
    ap.add_argument("--tags-fa", default="")
    ap.add_argument("--published-iso", default="2026-12-09")
    ap.add_argument("--seo-table-index", type=int, default=-1)
    args = ap.parse_args()

    root = Path(__file__).resolve().parents[1]
    tags = [t.strip() for t in args.tags_fa.split(",") if t.strip()]
    extract(
        Path(args.docx),
        args.slug,
        root / args.out,
        root / args.img_dir,
        args.asset_prefix,
        list_title=args.list_title,
        category_fa=args.category_fa,
        tags_fa=tags,
        published_iso=args.published_iso,
        seo_defaults={},
        seo_table_index=args.seo_table_index if args.seo_table_index >= 0 else None,
    )


if __name__ == "__main__":
    main()