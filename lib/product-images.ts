import type { AdminProduct } from "@/lib/types";

export const MAX_PRODUCT_IMAGES = 4;

/**
 * All images of a product in display order. `image` is the cover; `extra.images`
 * holds the full ordered list (its first entry is the cover too).
 */
export function productImages(p: Pick<AdminProduct, "image" | "extra">): string[] {
  return [p.image, ...(p.extra?.images?.slice(1) ?? [])].filter(Boolean);
}
