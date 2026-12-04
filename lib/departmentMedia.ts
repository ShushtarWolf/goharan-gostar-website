import type { DeptProduct } from "@/content/departments";
import type { ProductMedia } from "@/content/products.types";
import { mergeProductImages } from "@/lib/mergeProductImages";

/**
 * Publish a catalog or HQ frame only when it is a real match.
 * Assets flagged placeholder in product-hq-images.json are copyrighted
 * stand-ins, so the page keeps an on-brand empty slot instead.
 */
export function departmentProductPhoto(product: DeptProduct): ProductMedia | null {
  const image = product.image;
  if (!image) return null;
  const { media } = mergeProductImages(image.slug, image.baseImages ?? []);
  const picked = media[image.mediaIndex ?? 0];
  if (!picked || picked.placeholder) return null;
  if (picked.src.includes("/placeholders/")) return null;
  return picked;
}
