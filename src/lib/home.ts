import { client } from './sanity-loader';

export interface HomePage {
  heroEyebrow?: string;
  heroAccent?: string;
  heroNote?: string;
  announcement?: { text?: string; href?: string };
  treeHeading?: string;
  treeText?: string;
  cheatCard?: { title?: string; text?: string; linkLabel?: string };
  faq?: { question: string; answer: string }[];
  finalTitle?: string;
  finalText?: string;
  heroTitle: string;
  heroIntro: string;
  buttons: { start: string; resume: string; complete: string; allLessons: string };
  treeCaption: string;
  treeLink?: { label: string; href: string | null };
  tree: { name: string; note?: string; depth: number; kind: 'folder' | 'file' | 'generated'; highlight?: boolean }[];
  points: { term: string; definition: string }[];
  contentsHeading: string;
  seoDescription?: string;
}

const QUERY = `*[_id == "homePage"][0]{
  heroTitle, heroIntro, buttons, treeCaption,
  "treeLink": { "label": treeLink.label, "href": "/lessons/" + treeLink.lesson->slug.current + "/" },
  "tree": tree[]{ name, note, depth, kind, highlight },
  "points": points[]{ term, definition },
  contentsHeading, seoDescription,
  heroEyebrow, heroAccent, heroNote, announcement,
  treeHeading, treeText, cheatCard,
  "faq": faq[]{ question, answer }, finalTitle, finalText
}`;

/**
 * The home page text, edited in Sanity Studio ("Home page").
 * In `astro dev` this runs on every request, so a publish shows on the next reload.
 * In a build it runs once, like the lessons.
 */
export async function getHomePage(): Promise<HomePage> {
  const home = await client.fetch<HomePage | null>(QUERY);
  if (!home) {
    throw new Error(
      'No published "Home page" document in Sanity. Publish it in the Studio, or run ' +
        '`npx sanity exec scripts/seed-home-page.mjs --with-user-token` in studio-astro.',
    );
  }
  return home;
}
