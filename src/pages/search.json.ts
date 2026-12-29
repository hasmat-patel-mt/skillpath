import type { APIRoute } from 'astro';
import { getSortedLessons } from '../lib/lessons';
import { getTracks } from '../lib/tracks';

// Every lesson as [title, description, course, address], for the search box on the
// course list. The browser asks for it only when someone uses that box.
export const GET: APIRoute = async () => {
  const courses = (await getTracks()).flatMap((t) => t.lessons.map((l) => [l.data.title, l.data.description, t.title, `/courses/${l.id}/`]));
  const astro = (await getSortedLessons()).map((l) => [l.data.title, l.data.description, 'Astro', `/lessons/${l.id}/`]);
  return new Response(JSON.stringify([...courses, ...astro]), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
