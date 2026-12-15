import InnerMarkdownPage from "@/components/content/InnerMarkdownPage";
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
import { isLocale, t, type Locale, type Localized } from "@/lib/i18n";
import { notFound } from "next/navigation";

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

export default async function KnowledgePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const articles = articlesFor(locale);
  const editorialArticles = siteArticlesFor(locale);
  const libraryArticles = publishedLibraryArticlesFor(locale);
  const news = newsFor(locale);

  return (
    <InnerMarkdownPage title={t(ui.navMain.knowledge, locale)} eyebrow={ui.brand}>
      <section id="guides">
        <ul className="space-y-4">
          {GUIDES.map((g) => (
            <li key={g.path} className="border-t border-white/10 pt-4">
              <TransitionLink
                href={href(locale, g.path)}
                className="text-lg text-mist transition hover:text-cyan"
              >
                {t(g.title, locale)}
              </TransitionLink>
            </li>
          ))}
        </ul>
      </section>
      <section id="articles" className="pt-6">
        <h2 className={`mb-3 ${typo.subsectionTitle}`}>
          {locale === "fa" ? "مقالات" : "Articles"}
        </h2>
        {articles.length === 0 && editorialArticles.length === 0 && libraryArticles.length === 0 ? (
          <p>{t(ARTICLES_EMPTY, locale)}</p>
        ) : (
          <ul className="space-y-4">
            {libraryArticles.map((article) => (
              <li key={article.slug} className="border-t border-white/10 pt-4">
                <TransitionLink
                  href={href(locale, `articles/${article.slug}`)}
                  className="text-lg text-mist transition hover:text-cyan"
                >
                  {libraryListTitle(article)}
                </TransitionLink>
              </li>
            ))}
            {editorialArticles.map((article) => (
              <li key={article.slug} className="border-t border-white/10 pt-4">
                <TransitionLink
                  href={href(locale, `articles/${article.slug}`)}
                  className="text-lg text-mist transition hover:text-cyan"
                >
                  {article.listTitle}
                </TransitionLink>
              </li>
            ))}
            {articles.map((article) => (
              <li key={article.slug} className="border-t border-white/10 pt-4">
                <TransitionLink
                  href={href(locale, `knowledge/${article.slug}`)}
                  className="text-lg text-mist transition hover:text-cyan"
                >
                  {article.listTitle}
                </TransitionLink>
              </li>
            ))}
          </ul>
        )}
        {editorialArticles.length > 0 || libraryArticles.length > 0 ? (
          <p className="mt-4">
            <TransitionLink
              href={href(locale, "articles")}
              className="text-sm text-cyan transition hover:text-mist"
            >
              {locale === "fa" ? "همهٔ مقالات →" : "All articles →"}
            </TransitionLink>
          </p>
        ) : null}
      </section>
      <section id="news" className="pt-6">
        <h2 className={`mb-3 ${typo.subsectionTitle}`}>{t(ui.footerNav.news, locale)}</h2>
        {news.length === 0 ? (
          <p>{t(NEWS_EMPTY, locale)}</p>
        ) : (
          <ul className="space-y-4">
            {news.map((item) => (
              <li key={item.slug} className="border-t border-white/10 pt-4">
                <TransitionLink
                  href={href(locale, `news/${item.slug}`)}
                  className="text-lg text-mist transition hover:text-cyan"
                >
                  {item.title}
                </TransitionLink>
              </li>
            ))}
          </ul>
        )}
      </section>
    </InnerMarkdownPage>
  );
}
