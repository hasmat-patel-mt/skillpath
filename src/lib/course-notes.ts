/**
 * What a course's cheat sheet and Q&A pages take from each lesson, so they always say what the
 * lessons say. The lesson is rendered as on its own page, then cut at its headings.
 */
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { render } from 'astro:content';
import type { TrackLesson } from './tracks';

export interface Notes {
  /** The "Key takeaways" list, as HTML. */
  remember?: string;
  /** The "Common mistakes" table or list, as HTML. */
  avoid?: string;
  /** One piece of code: from the worked example if there is one. */
  code?: string;
  /** The questions under "Self-check", used by the courses without quizzes. */
  checks: { question: string; answer: string }[];
}

let container: ReturnType<typeof AstroContainer.create> | undefined;
const done = new Map<string, Promise<Notes>>();

const text = (html: string) => html.replace(/<[^>]*>/g, '').trim();

async function read(lesson: TrackLesson): Promise<Notes> {
  const { Content } = await render(lesson);
  const html = await (await (container ??= AstroContainer.create())).renderToString(Content);

  // the lesson in pieces, one for each second-level heading
  const parts = new Map(
    html.split(/(?=<h2[\s>])/).flatMap((piece) => {
      const heading = piece.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/);
      return heading ? [[text(heading[1]).toLowerCase(), piece.slice(heading[0].length)] as const] : [];
    }),
  );
  const part = (name: string) => parts.get(name) ?? '';

  const first = (source: string, pattern: RegExp) => source.match(pattern)?.[0];
  const block = /<pre[\s\S]*?<\/pre>/;
  return {
    remember: first(part('key takeaways'), /<ul[\s\S]*?<\/ul>/),
    avoid: first(part('common mistakes'), /<table[\s\S]*?<\/table>|<ul[\s\S]*?<\/ul>/),
    code: first(part('worked example'), block) ?? first(html, block),
    checks: [...part('self-check').matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map((m) => ({ question: m[1].trim(), answer: m[2].trim() })),
  };
}

export function notesFor(lesson: TrackLesson) {
  let notes = done.get(lesson.id);
  if (!notes) done.set(lesson.id, (notes = read(lesson)));
  return notes;
}

/** A long course's lessons under their module names; a short course is one group without a name. */
export function byModule(lessons: TrackLesson[]) {
  const groups: { name?: string; id: string; lessons: TrackLesson[] }[] = [];
  for (const lesson of lessons) {
    const name = lesson.data.section;
    let group = groups.find((g) => g.name === name);
    if (!group) groups.push((group = { name, id: `part-${groups.length + 1}`, lessons: [] }));
    group.lessons.push(lesson);
  }
  return groups;
}
