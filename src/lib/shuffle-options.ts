// Editors tend to write the right answer first or second, so the site mixes the order.
// The mix depends only on the question's own words: it stays the same from build to build.

interface Question {
  question: string;
  options: string[];
  answer: number;
}

/** FNV-1a: a small, stable string hash. */
function hash(text: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  h ^= h >>> 15;
  return Math.imul(h, 0x2c1b3c6d) >>> 0;
}

export function shuffleOptions<T extends Question>(q: T): T {
  const order = q.options
    .map((option, index) => ({ option, index, rank: hash(`${q.question}|${option}`) }))
    .sort((a, b) => a.rank - b.rank);
  return { ...q, options: order.map((o) => o.option), answer: order.findIndex((o) => o.index === q.answer) };
}
