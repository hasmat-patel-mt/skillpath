import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import type { Loader } from 'astro/loaders';
import { portableTextToMarkdown } from './portable-text';

// Read from .env (see .env.example). Both values are public, so they also have defaults here.
export const sanityConfig = {
  projectId: import.meta.env.SANITY_PROJECT_ID || 'hzbtvdls',
  dataset: import.meta.env.SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  // The dataset is public and we read at build time, so no token and no CDN cache.
  useCdn: false,
};
export const client = createClient(sanityConfig);
const images = createImageUrlBuilder(sanityConfig);

const QUERY = `*[_type == "lesson" && defined(slug.current)]{
  "id": slug.current,
  title,
  description,
  module,
  order,
  minutes,
  level,
  body,
  type,
  // An uploaded file wins over a pasted link.
  "mediaUrl": coalesce(mediaFile.asset->url, mediaUrl),
  task,
  solution,
  // Pixel sizes of the images in the body, matched up by _key.
  "imageMeta": body[_type == "image"]{ _key, "dimensions": asset->metadata.dimensions },
  "quiz": quiz[]{ question, options, answer, explain }
}`;

type SanityLesson = {
  id: string;
  title: string;
  description: string;
  module: string;
  order: number;
  minutes?: number;
  level?: string;
  type?: string | null;
  mediaUrl?: string | null;
  task?: string | null;
  solution?: string | null;
  /** Rich text (Portable Text). Older documents may still hold a Markdown string. */
  body: string | Parameters<typeof portableTextToMarkdown>[0] | null;
  quiz?: { question: string; options: string[]; answer: number; explain?: string | null }[];
  imageMeta?: { _key: string; dimensions?: { width: number; height: number } }[] | null;
};

const WIDTHS = [480, 800, 1200, 1600];

/** Give each image block a responsive src/srcset that respects the crop and hotspot set in the Studio. */
function withImageUrls(body: Record<string, any>[], meta: SanityLesson['imageMeta']) {
  const dims = new Map((meta ?? []).map((m) => [m._key, m.dimensions]));
  return body.map((node) => {
    if (node._type !== 'image' || !node.asset) return node;
    const d = dims.get(node._key);
    const c = node.crop ?? {};
    const width = d ? Math.round(d.width * (1 - (c.left ?? 0) - (c.right ?? 0))) : 1200;
    const height = d ? Math.round(d.height * (1 - (c.top ?? 0) - (c.bottom ?? 0))) : 800;
    const url = (w: number) => images.image(node).width(w).fit('max').auto('format').url();
    const widths = [...new Set([...WIDTHS.filter((w) => w < width), Math.min(width, 1600)])];
    return { ...node, src: url(Math.min(width, 1200)), srcset: widths.map((w) => `${url(w)} ${w}w`).join(', '), width, height };
  });
}

/** Loads lessons from Sanity at build time and renders their body with Astro's Markdown pipeline. */
export function sanityLessonsLoader(): Loader {
  return {
    name: 'sanity-lessons',
    load: async ({ store, parseData, renderMarkdown, generateDigest, logger }) => {
      const lessons = await client.fetch<SanityLesson[]>(QUERY);
      logger.info(`Fetched ${lessons.length} lessons from Sanity`);

      store.clear();
      for (const lesson of lessons) {
        const { id, body: raw, quiz, imageMeta, ...rest } = lesson;
        const body = typeof raw === 'string' ? raw : portableTextToMarkdown(withImageUrls(raw ?? [], imageMeta) as any);
        const data = await parseData({
          id,
          data: {
            ...rest,
            minutes: rest.minutes ?? undefined,
            level: rest.level ?? undefined,
            type: rest.type ?? undefined,
            mediaUrl: rest.mediaUrl ?? undefined,
            task: rest.task ?? undefined,
            solution: rest.solution ?? undefined,
            quiz: (quiz ?? []).map((q) => ({ ...q, explain: q.explain ?? undefined })),
          },
        });
        store.set({
          id,
          data,
          body,
          rendered: await renderMarkdown(body),
          digest: generateDigest(lesson),
        });
      }
    },
  };
}
