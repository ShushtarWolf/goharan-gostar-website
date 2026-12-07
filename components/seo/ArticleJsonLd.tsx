import { asset } from "@/lib/asset";

export function absoluteArticleUrl(
  siteOrigin: string,
  locale: string,
  slug: string,
): string {
  const base = siteOrigin.replace(/\/$/, "");
  return `${base}${asset(`/${locale}/articles/${slug}/`)}`;
}

type Props = {
  headline: string;
  description: string;
  datePublished: string;
  url: string;
  image: string;
  inLanguage: string;
};

export default function ArticleJsonLd({
  headline,
  description,
  datePublished,
  url,
  image,
  inLanguage,
}: Props) {
  const payload = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    datePublished,
    dateModified: datePublished,
    inLanguage,
    image: [image],
    author: {
      "@type": "Organization",
      name: "گوهران گستر نادین",
      alternateName: "GXPORE",
    },
    publisher: {
      "@type": "Organization",
      name: "گوهران گستر نادین",
      alternateName: "GXPORE",
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
