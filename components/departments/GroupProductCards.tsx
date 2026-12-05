import BidiText from "@/components/departments/BidiText";
import DepartmentPhoto from "@/components/departments/DepartmentPhoto";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import type { DeptProduct } from "@/content/departments";
import type { ProductMedia } from "@/content/products.types";
import { t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

export default function GroupProductCards({
  locale,
  cards,
}: {
  locale: Locale;
  cards: { product: DeptProduct; media: ProductMedia | null; path: string }[];
}) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {cards.map(({ product, media, path }) => {
        const name = t(product.name, locale);
        const intro = t(product.intro, locale);
        return (
          <TransitionLink
            key={product.slug}
            href={href(locale, path)}
            locale={locale}
            path={path}
            className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan/35 hover:bg-white/[0.06]"
          >
            <DepartmentPhoto
              media={media}
              slug={product.slug}
              locale={locale}
              label={name}
              frameClassName="aspect-[4/3] w-full"
              imgClassName="h-48 w-full p-3 sm:h-56"
              showCredit={false}
            />
            <h2 className="mt-5 px-2 font-display text-xl text-mist md:text-2xl">
              {locale === "fa" ? <BidiText text={name} /> : name}
            </h2>
            <p className={`mt-3 line-clamp-3 px-2 pb-2 ${typo.bodyOnDark}`}>
              {locale === "fa" ? <BidiText text={intro} /> : intro}
            </p>
          </TransitionLink>
        );
      })}
    </div>
  );
}
