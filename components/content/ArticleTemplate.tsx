import type { ReactNode } from "react";
import PageShell from "@/components/layout/PageShell";
import TransitionLink from "@/components/motion/TransitionLink";
import type { LibraryArticle, LibraryBlock } from "@/content/article-library";
import { asset } from "@/lib/asset";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

/**
 * Latin words/codes (PVA, Slot-Die, ASTM D882, DOIs) and ASCII numbers are isolated
 * with <bdi dir="ltr"> so they keep their order inside Persian (RTL) text.
 * Persian digits are left alone. Pure-Latin strings (English references) are wrapped whole.
 */
const TOKEN =
  /([A-Za-z][A-Za-z0-9]*(?:[./+\-][A-Za-z0-9]+)*|[0-9]+(?:[.,][0-9]+)*%?)/g;

export function Bidi({ text }: { text: string }) {
  if (!/[\u0600-\u06FF]/.test(text)) {
    return /[A-Za-z0-9]/.test(text) ? (
      <bdi dir="ltr">{text}</bdi>
    ) : (
      <>{text}</>
    );
  }
  const parts = text.split(TOKEN);
  const out: ReactNode[] = [];
  parts.forEach((part, i) => {
    if (!part) return;
    if (i % 2 === 1) {
      out.push(
        <bdi dir="ltr" key={i}>
          {part}
        </bdi>,
      );
    } else {
      out.push(<span key={i}>{part}</span>);
    }
  });
  return <>{out}</>;
}

function responsiveSrcSet(src: string): string {
  const base = src.replace(/-\d+\.webp$/i, "");
  return [480, 960, 1200]
    .map((w) => `${asset(`${base}-${w}.webp`)} ${w}w`)
    .join(", ");
}

function ArticleImage({
  block,
  priority,
}: {
  block: Extract<LibraryBlock, { type: "image" }>;
  priority?: boolean;
}) {
  return (
    <figure className={priority ? "my-8 md:my-10" : "my-8"}>
      <picture>
        <source
          type="image/webp"
          srcSet={responsiveSrcSet(block.src)}
          sizes="(max-width: 820px) calc(100vw - 3rem), 740px"
        />
        <img
          src={asset(block.src)}
          alt={block.alt}
          className="mx-auto h-auto w-full rounded-sm border border-white/10"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </picture>
      {block.caption ? (
        <figcaption className="mt-3 text-center text-sm leading-7 text-mist/60">
          <Bidi text={block.caption} />
        </figcaption>
      ) : null}
    </figure>
  );
}

function LinkedText({
  text,
  links,
}: {
  text: string;
  links?: { start: number; end: number; href: string }[];
}) {
  if (!links || links.length === 0) return <Bidi text={text} />;
  const out: ReactNode[] = [];
  let cursor = 0;
  links.forEach((link, i) => {
    if (link.start > cursor) {
      out.push(<Bidi key={`t${i}`} text={text.slice(cursor, link.start)} />);
    }
    out.push(
      <a
        key={`l${i}`}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-cyan underline underline-offset-4 transition hover:text-mist"
      >
        <Bidi text={text.slice(link.start, link.end)} />
      </a>,
    );
    cursor = link.end;
  });
  if (cursor < text.length) {
    out.push(<Bidi key="end" text={text.slice(cursor)} />);
  }
  return <>{out}</>;
}

function Block({ block }: { block: LibraryBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-12 border-t border-white/10 pt-8 font-display text-xl font-semibold leading-[1.6] text-cyan md:text-2xl">
          <Bidi text={block.text} />
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-8 font-display text-lg font-medium leading-[1.7] text-mist md:text-xl">
          <Bidi text={block.text} />
        </h3>
      );
    case "p":
      return (
        <p className="mt-5 text-justify text-[1.0625rem] leading-[2.05] text-mist/85 md:text-lg md:leading-[2.1]">
          <LinkedText text={block.text} links={block.links} />
        </p>
      );
    case "note":
      return (
        <aside className="mt-6 border-s-2 border-cyan/60 bg-white/[0.03] px-4 py-3 text-[1rem] leading-[2] text-mist/85 md:px-5 md:text-lg">
          <Bidi text={block.text} />
        </aside>
      );
    case "ul":
      return (
        <ul className="mt-5 list-disc space-y-2.5 ps-6 text-[1.0625rem] leading-[1.95] text-mist/85 marker:text-cyan md:text-lg">
          {block.items.map((item, i) => (
            <li key={i}>
              <Bidi text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-5 list-decimal space-y-2.5 ps-6 text-[1.0625rem] leading-[1.95] text-mist/85 marker:text-cyan md:text-lg">
          {block.items.map((item, i) => (
            <li key={i}>
              <Bidi text={item} />
            </li>
          ))}
        </ol>
      );
    case "image":
      return <ArticleImage block={block} />;
    case "table":
      return (
        <div className="mt-6 overflow-x-auto border border-white/10">
          <table className="min-w-full text-sm md:text-base">
            <thead>
              <tr className="bg-white/5 font-medium text-mist">
                {block.headers.map((cell, i) => (
                  <th
                    key={i}
                    scope="col"
                    className="border-b border-white/10 px-3 py-2 text-start"
                  >
                    <Bidi text={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="text-mist/80">
                  {row.map((cell, j) => (
                    <td key={j} className="border-t border-white/10 px-3 py-2">
                      <Bidi text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "refs":
      return (
        <ol className="mt-5 list-decimal space-y-3 ps-6 text-[0.95rem] leading-[1.8] text-mist/75 marker:text-cyan md:text-base">
          {block.items.map((item, i) => (
            <li key={i} dir="ltr" className="text-left [overflow-wrap:anywhere]">
              <bdi dir="ltr">{item}</bdi>
            </li>
          ))}
        </ol>
      );
    case "sources":
      return (
        <ul
          dir="ltr"
          className="mt-5 space-y-3 text-left text-[0.95rem] leading-[1.8] text-mist/75 md:text-base"
        >
          {block.items.map((item) => (
            <li key={item.href || item.label} className="[overflow-wrap:anywhere]">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan"
              >
                <bdi dir="ltr">{item.label}</bdi>
              </a>
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
}

const UI = {
  fa: {
    preview: "پیش‌نمایش: این مقاله هنوز منتشر نشده است.",
    department: "دپارتمان زیست‌تخریب‌پذیر (PVA)",
    contactTitle: "برای مشاوره فنی یا استعلام محصول با ما در تماس باشید.",
    contact: "تماس با ما",
    tags: "برچسب‌ها",
  },
  en: {
    preview: "Preview: this article is not published yet.",
    department: "Biodegradable (PVA) department",
    contactTitle: "Contact us for technical advice or a product inquiry.",
    contact: "Contact us",
    tags: "Tags",
  },
} as const;

function formatDate(iso: string, locale: Locale): string {
  try {
    return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(`${iso}T12:00:00Z`));
  } catch {
    return iso;
  }
}

/** Reusable, typeset article page (dark/teal GXPORE look, RTL-safe, iPhone-readable). */
export default function ArticleTemplate({
  article,
  locale,
  preview = false,
}: {
  article: LibraryArticle;
  locale: Locale;
  preview?: boolean;
}) {
  const ui = UI[locale === "fa" ? "fa" : "en"];
  const coverIndex = article.blocks.findIndex(
    (b) => b.type === "image" && b.cover,
  );

  return (
    <PageShell>
      <article lang={article.locale} className="bg-graphite text-mist">
        <header className="relative overflow-hidden bg-graphite-soft px-6 pb-12 pt-28 md:px-12 md:pb-16 md:pt-36">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,168,232,0.12),transparent_55%)]" />
          <div className="relative z-10 mx-auto w-full max-w-3xl">
            {preview ? (
              <p className="mb-5 inline-block rounded-full border border-cyan/40 px-3 py-1 text-xs text-cyan">
                {ui.preview}
              </p>
            ) : null}
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-cyan">
              {article.categoryFa ? (
                <span>
                  <Bidi text={article.categoryFa} />
                </span>
              ) : null}
              <span className="text-mist/40" aria-hidden>
                ·
              </span>
              <span dir="ltr" className="text-mist/60">
                {article.category}
              </span>
            </p>
            <h1 className="mt-4 font-display text-[2rem] font-semibold leading-[1.45] text-mist md:text-5xl md:leading-[1.35]">
              <Bidi text={article.title} />
            </h1>
            {article.subtitle ? (
              <p className="mt-3 text-lg leading-[1.8] text-mist/75 md:text-2xl md:leading-[1.7]">
                <Bidi text={article.subtitle} />
              </p>
            ) : null}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-mist/55">
              <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
              {article.tags && article.tags.length ? (
                <ul className="flex flex-wrap gap-2" aria-label={ui.tags}>
                  {article.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-mist/70"
                    >
                      <Bidi text={tag} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </header>

        <div className="px-6 pb-16 pt-4 md:px-12 md:pb-24">
          <div className="mx-auto w-full max-w-3xl">
            {article.blocks.map((block, i) =>
              i === coverIndex && block.type === "image" ? (
                <ArticleImage key={i} block={block} priority />
              ) : (
                <Block key={i} block={block} />
              ),
            )}

            <footer className="mt-14 border-t border-white/10 pt-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <TransitionLink
                  href={href(
                    locale,
                    article.departmentLink?.href ?? "departments/biodegradable",
                  )}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-cyan/40 px-5 py-2.5 text-base text-cyan transition hover:border-cyan hover:bg-cyan hover:text-graphite"
                >
                  <Bidi
                    text={
                      article.departmentLink
                        ? article.departmentLink[locale === "fa" ? "fa" : "en"]
                        : ui.department
                    }
                  />
                  <span aria-hidden className="ms-2">
                    {locale === "fa" ? "←" : "→"}
                  </span>
                </TransitionLink>
              </div>
              <div className="mt-8 rounded-sm border border-white/10 bg-white/[0.03] p-5 md:p-7">
                <p className="text-lg leading-[1.8] text-mist/85">
                  {ui.contactTitle}
                </p>
                <TransitionLink
                  href={href(locale, "contact")}
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-cyan px-6 py-2.5 text-base font-medium text-graphite transition hover:bg-mist"
                >
                  {ui.contact}
                </TransitionLink>
              </div>
            </footer>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
