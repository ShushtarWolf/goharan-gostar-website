/**
 * Product pages that have their own scroll-scrub hero video (preview only until Hamid approves).
 * Frames: public/frames/product-<slug> (960x540, 48) and product-<slug>-m (540x960 portrait crop).
 * Made with scripts/extract-page-hero-frames.sh from the generated mp4s in /workspace/goharan-product-videos/.
 */
export const productHeroVideos: string[] = [
  "pipette-tips-filter",
  "pneumatic-silencer",
  "detergent-packaging-pva-film",
];

export function productHeroFolder(slug: string) {
  return `product-${slug}`;
}
