export function discountAmount(total: number): number {
  return total > 1000 ? 100 : 0;
}
