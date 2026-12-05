import BidiText from "@/components/departments/BidiText";
import ProductResponsiveImage from "@/components/products/ProductResponsiveImage";
import { ui } from "@/content/ui";
import type { ProductMedia } from "@/content/products.types";
import { t, type Locale } from "@/lib/i18n";

export function EmptyPhotoSlot({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(0,168,232,0.16),transparent_62%)]" />
      <div className="absolute inset-[9%] rounded-xl border border-dashed border-white/15" />
      <div className="absolute left-1/2 top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/35" />
    </div>
  );
}

export default function DepartmentPhoto({
  media,
  slug,
  locale,
  label,
  frameClassName = "aspect-[4/3] w-full",
  imgClassName = "h-full w-full object-contain p-4",
  eager = false,
  showCredit = true,
}: {
  media: ProductMedia | null;
  slug?: string;
  locale: Locale;
  label?: string;
  frameClassName?: string;
  imgClassName?: string;
  eager?: boolean;
  showCredit?: boolean;
}) {
  if (!media) {
    return <EmptyPhotoSlot className={frameClassName} />;
  }

  const credit = media.credit ? t(media.credit, locale) : undefined;

  return (
    <figure className="product-studio-frame" aria-label={label}>
      <ProductResponsiveImage
        media={media}
        slug={slug ? `dept-${slug}` : undefined}
        hero
        loading={eager ? "eager" : "lazy"}
        className={`product-studio-img mx-auto block object-contain ${imgClassName}`}
      />
      {showCredit && credit ? (
        <figcaption className="mt-2 text-center text-[11px] leading-snug text-mist/45">
          {t(ui.productDetail.imageCredit, locale)}:{" "}
          {locale === "fa" ? <BidiText text={credit} /> : credit}
        </figcaption>
      ) : null}
    </figure>
  );
}
