import InnerMarkdownPage from "@/components/content/InnerMarkdownPage";
import TransitionLink from "@/components/motion/TransitionLink";
import { typo } from "@/components/layout/typography";
import { newsFor } from "@/content/editorial";
import { ui } from "@/content/ui";
import { href } from "@/lib/paths";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

const NEWS_EMPTY = {
  fa: "هنوز خبری منتشر نشده است.",
  en: "No news has been published yet.",
};

export default async function NewsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const items = newsFor(locale);

  return (
    <InnerMarkdownPage title={t(ui.footerNav.news, locale)} eyebrow={ui.brand}>
      {items.length === 0 ? (
        <p>{t(NEWS_EMPTY, locale)}</p>
      ) : (
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.slug} className="border-t border-white/10 pt-4">
              <time className={typo.eyebrowCyan} dateTime={item.dateIso}>
                {item.dateFa}
              </time>
              <div className="mt-2">
                <TransitionLink
                  href={href(locale, `news/${item.slug}`)}
                  className="text-lg text-mist transition hover:text-cyan"
                >
                  {item.title}
                </TransitionLink>
              </div>
            </li>
          ))}
        </ul>
      )}
    </InnerMarkdownPage>
  );
}
