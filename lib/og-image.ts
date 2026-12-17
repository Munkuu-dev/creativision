/**
 * Facebook's crawler is picky: the raw /uploads route streams large progressive JPEGs
 * without a Content-Length. The Next image optimizer returns a baseline JPEG with a
 * Content-Length, so share images go through it (local paths only).
 */
export function ogImage(src: string | undefined) {
  if (!src) return [];
  const url = src.startsWith("/") ? `/_next/image?url=${encodeURIComponent(src)}&w=1200&q=75` : src;
  return [{ url, width: 1200 }];
}
