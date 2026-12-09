/** Which slice of `total` rows page `page` (1-based) shows. Out-of-range pages clamp to the ends. */
export function pageBounds(total: number, page: number, size: number) {
  const pages = Math.max(1, Math.ceil(total / size));
  const current = Math.min(Math.max(1, Math.floor(page) || 1), pages);
  const start = (current - 1) * size;
  const end = Math.min(start + size, total);
  return { pages, page: current, start, end };
}
