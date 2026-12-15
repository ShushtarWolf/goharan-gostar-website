import CompanyPageShell from "@/components/pages/CompanyPageShell";
import FrameHero from "@/components/pages/FrameHero";
import { productHeroFolder } from "@/content/product-hero-videos";

/** Full-screen scroll-scrub video hero for a product page (frames in public/frames/product-<slug>[-m]). */
export default function ProductVideoHero({
  slug,
  eyebrow,
  title,
}: {
  slug: string;
  eyebrow: string;
  title: string;
}) {
  const folder = productHeroFolder(slug);
  return (
    <CompanyPageShell>
      <FrameHero
        id={`product-hero-${slug}`}
        folder={folder}
        mobileFolder={`${folder}-m`}
        eyebrow={eyebrow}
        title={title}
        noTextShadow={slug === "highlighter-nib"}
      />
    </CompanyPageShell>
  );
}
