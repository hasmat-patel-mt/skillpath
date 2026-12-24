/** How long a technology takes to learn with practice. An estimate: people learn at different speeds. */
export function learningTime([min, max]: [number, number]) {
  return `To learn it: about ${min}–${max} hours, or ${Math.ceil(min / 7)}–${Math.ceil(max / 7)} weeks at 1 hour a day`;
}
