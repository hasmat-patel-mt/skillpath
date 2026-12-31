import type { APIRoute } from 'astro';
import { getSortedLessons } from '../lib/lessons';
import { getTracks } from '../lib/tracks';

// Empty until SITE_URL is set: a sitemap may only list absolute addresses.
export const GET: APIRoute = async ({ site }) => {
  const courses = (await getTracks()).flatMap((t) => [`/courses/${t.id}/`, `/courses/${t.id}/lessons/`, `/courses/${t.id}/cheatsheet/`, `/courses/${t.id}/qa/`, ...t.lessons.map((l) => `/courses/${l.id}/`)]);
  const paths = ['/', '/astro/', '/lessons/', '/courses/', '/ai-courses/', '/courses/switching-from-html/', '/cheatsheet/', '/cheatsheets/', '/qa/', ...(await getSortedLessons()).map((l) => `/lessons/${l.id}/`), ...courses];
  const urls = site ? paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n') : '';
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
