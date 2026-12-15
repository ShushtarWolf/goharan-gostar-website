import FrameHero from "@/components/pages/FrameHero";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import TransitionLink from "@/components/motion/TransitionLink";
import { typo } from "@/components/layout/typography";
import { articlesFor as siteArticlesFor } from "@/content/articles";
import {
  libraryListTitle,
  publishedLibraryArticlesFor,
} from "@/content/published-articles";
import { articlesFor, newsFor } from "@/content/editorial";
import { ui } from "@/content/ui";
import { href } from "@/lib/paths";
import { t, type Locale, type Localized } from "@/lib/i18n";

/** Hero video: "microscope dive" into a porous membrane (public/frames/knowledge-dive + -m). */
const HERO_FRAMES = "knowledge-dive";

// Same guide links as the live knowledge page.
const GUIDES: { path: string; title: Localized<string> }[] = [
  { path: "sintered-porous-plastic", title: { fa: "پلاستیک متخلخل", en: "Porous plastic" } },
  { path: "faq", title: { fa: "سوالات متداول", en: "FAQ" } },
  { path: "catalogs", title: { fa: "کاتالوگ‌ها", en: "Catalogs" } },
  { path: "applications", title: { fa: "کاربرد قطعات متخلخل", en: "Uses of porous parts" } },
];

const NEWS_EMPTY: Localized<string> = {
  fa: "هنوز خبری منتشر نشده است.",
  en: "No news has been published yet.",
};
const ARTICLES_EMPTY: Localized<string> = {
  fa: "هنوز مقاله‌ای منتشر نشده است.",
  en: "No articles have been published yet.",
};

const rowLink =
  "block border-t border-cyan/40 py-5 text-lg leading-8 text-mist transition hover:text-cyan md:text-xl md:leading-9";

export default function KnowledgeView({ locale }: { locale: Locale }) {
  const articles = articlesFor(locale);
  const editorialArticles = siteArticlesFor(locale);
  const libraryArticles = publishedLibraryArticlesFor(locale);
  const news = newsFor(locale);
  const noArticles =
    articles.length === 0 && editorialArticles.length === 0 && libraryArticles.length === 0;

  return (
    <CompanyPageShell>
      <FrameHero
        id="knowledge-hero"
        folder={HERO_FRAMES}
        mobileFolder={`${HERO_FRAMES}-m`}
        eyebrow={ui.brand}
        title={t(ui.navMain.knowledge, locale)}
      />

      {/* Guides */}
      <section
        id="guides"
        className={`relative scroll-mt-24 bg-graphite ${typo.sectionX} py-24 md:py-36`}
      >
        <ul className="mx-auto grid max-w-5xl gap-x-14 gap-y-2 md:grid-cols-2">
          {GUIDES.map((g) => (
            <li key={g.path} data-reveal>
              <TransitionLink
                href={href(locale, g.path)}
                className="block border-t border-cyan/40 py-6 font-display text-2xl text-mist transition hover:text-cyan md:py-8 md:text-3xl"
              >
                {t(g.title, locale)}
              </TransitionLink>
            </li>
          ))}
        </ul>
      </section>

      {/* Articles */}
      <section
        id="articles"
        data-typo-scene
        className={`relative scroll-mt-24 bg-graphite-soft ${typo.sectionX} py-24 md:py-36`}
      >
        <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden">
            <h2 data-typo className={typo.sectionTitle}>
              {locale === "fa" ? "مقالات" : "Articles"}
            </h2>
          </div>
          {noArticles ? (
            <p className={`${typo.stackLg} ${typo.bodyOnDark}`}>{t(ARTICLES_EMPTY, locale)}</p>
          ) : (
            <ul className={typo.stackLg}>
              {libraryArticles.map((article) => (
                <li key={article.slug} data-reveal>
                  <TransitionLink href={href(locale, `articles/${article.slug}`)} className={rowLink}>
                    {libraryListTitle(article)}
                  </TransitionLink>
                </li>
              ))}
              {editorialArticles.map((article) => (
                <li key={article.slug} data-reveal>
                  <TransitionLink href={href(locale, `articles/${article.slug}`)} className={rowLink}>
                    {article.listTitle}
                  </TransitionLink>
                </li>
              ))}
              {articles.map((article) => (
                <li key={article.slug} data-reveal>
                  <TransitionLink href={href(locale, `knowledge/${article.slug}`)} className={rowLink}>
                    {article.listTitle}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          )}
          {editorialArticles.length > 0 || libraryArticles.length > 0 ? (
            <p className={typo.stackMd}>
              <TransitionLink href={href(locale, "articles")} className={typo.linkCta}>
                {locale === "fa" ? "همهٔ مقالات →" : "All articles →"}
              </TransitionLink>
            </p>
          ) : null}
        </div>
      </section>

      {/* News */}
      <section
        id="news"
        data-typo-scene
        className={`relative scroll-mt-24 bg-graphite ${typo.sectionX} py-24 md:py-36`}
      >
        <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden">
            <h2 data-typo className={typo.sectionTitle}>
              {t(ui.footerNav.news, locale)}
            </h2>
          </div>
          {news.length === 0 ? (
            <p className={`${typo.stackLg} ${typo.bodyOnDark}`}>{t(NEWS_EMPTY, locale)}</p>
          ) : (
            <ul className={typo.stackLg}>
              {news.map((item) => (
                <li key={item.slug} data-reveal>
                  <TransitionLink href={href(locale, `news/${item.slug}`)} className={rowLink}>
                    {item.title}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </CompanyPageShell>
  );
}
