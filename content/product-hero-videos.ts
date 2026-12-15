/**
 * Product pages that have their own scroll-scrub hero video (live on the product pages; approved by Hamid).
 * Frames: public/frames/product-<slug> (960x540, 48) and product-<slug>-m (540x960 portrait crop).
 * Made with scripts/extract-page-hero-frames.sh from the generated mp4s in /workspace/goharan-product-videos/.
 */
export const productHeroVideos: string[] = [
  "pipette-tips-filter",
  "pneumatic-silencer",
  "detergent-packaging-pva-film",
  "pva-film-blowing-granules",
  "pva-extrusion-granules",
  "agricultural-pva-packaging-film",
  "pva-shrink-wrap-film",
  "soluble-seed-tape",
  "embroidery-soluble-film",
  "dialysis-hollow-fiber",
  "dialysis-filter",
  "oxygen-humidifier-bottle-filter",
  "stopper-valve-filter",
  "empty-gravity-flow-nucleic-acid-purification-columns",
  "syringe-filters",
  "sterile-syringe-filters",
  "hydrophilic-frits",
  "hydrophobic-frits",
  "polypropylene-fiber-frits",
  "dissolution-filters",
  "perfume-wicks",
  "insecticide-wicks",
  "fluid-reservoirs-and-wicks",
  "highlighter-nib",
  "sports-water-bottle-filters",
  "profile-ii-filters",
  "flame-arrestor",
  "diffusion-tubes",
  "fluid-reservoir-vents-filters",
  "electrolyte-reservoirs-and-wicks",
  "separators-and-isolators",
  "carbon-block-pre-filters",
  "aquarium-diffuser",
  "swimming-pool-filters",
  "nonalcoholic-beverage-filtration",
  "juice-filtration",
  "sintered-filter-cartridge",
  "sintered-porous-metal-filter-disc-20-micron",
  "sintered-micron-stainless-steel-porous-metal-filter-cylinder",
  "sintered-stainless-steel-filter-cartridge",
  "steam-filter",
];

export function productHeroFolder(slug: string) {
  return `product-${slug}`;
}

export function hasProductHero(slug: string) {
  return productHeroVideos.includes(slug);
}

/**
 * Products that exist only in content/products.json (no department page). Their video hero shows on /products/<slug>.
 * Other products show it on their department product page, and keep the standard layout on /products/<slug>.
 */
export const catalogOnlyHeroSlugs: string[] = [
  "fluid-reservoirs-and-wicks",
  "hydrophilic-frits",
  "hydrophobic-frits",
  "polypropylene-fiber-frits",
  "sterile-syringe-filters",
  "sintered-micron-stainless-steel-porous-metal-filter-cylinder",
  "sintered-stainless-steel-filter-cartridge",
  "steam-filter",
  "sports-water-bottle-filters",
];

export function hasCatalogHero(slug: string) {
  return catalogOnlyHeroSlugs.includes(slug);
}
