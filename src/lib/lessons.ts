import { getCollection, type CollectionEntry } from 'astro:content';
import { modules } from '../content.config';

export type Lesson = CollectionEntry<'lessons'>;

const moduleIndex = (id: string) => modules.findIndex((m) => m.id === id);

/** All lessons in curriculum order: module first, then `order` inside the module. */
export async function getSortedLessons(): Promise<Lesson[]> {
  const all = await getCollection('lessons');
  return all.sort(
    (a, b) =>
      moduleIndex(a.data.module) - moduleIndex(b.data.module) || a.data.order - b.data.order,
  );
}

/** Total reading time, rounded to the nearest 5 minutes for "about N minutes" copy. */
export function approxMinutes(lessons: Lesson[]) {
  const total = lessons.reduce((sum, l) => sum + l.data.minutes, 0);
  return Math.round(total / 5) * 5;
}

/** Lessons grouped under their module, keeping curriculum order. */
export async function getModules() {
  const lessons = await getSortedLessons();
  return modules.map((m) => ({
    ...m,
    lessons: lessons.filter((l) => l.data.module === m.id),
  }));
}
