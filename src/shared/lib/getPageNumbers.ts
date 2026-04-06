export function getPageNumbers(
  current: number,
  total: number
): (number | '...')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  if (current <= 2) {
    return [1, 2, 3, '...', total - 2, total - 1, total];
  }

  if (current >= total - 1) {
    return [1, 2, 3, '...', total - 2, total - 1, total];
  }

  return [1, '...', current - 1, current, current + 1, '...', total];
}
