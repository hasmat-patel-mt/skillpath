// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { loadEnv } from 'vite';
import { createClient } from '@sanity/client';

import tailwindcss from '@tailwindcss/vite';

import icon from 'astro-icon';

const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');

/**
 * Dev only: listen to Sanity and reload the lessons when one is published,
 * so `astro dev` shows changes without a restart. Builds always fetch fresh data.
 * @returns {import('astro').AstroIntegration}
 */
function sanityLiveRefresh() {
  return {
    name: 'sanity-live-refresh',
    hooks: {
      'astro:server:setup': ({ server, refreshContent, logger }) => {
        if (!refreshContent || env.LESSONS_SOURCE === 'files') return;
        const client = createClient({
          projectId: env.SANITY_PROJECT_ID || 'hzbtvdls',
          dataset: env.SANITY_DATASET || 'production',
          apiVersion: '2025-01-01',
          useCdn: false,
        });
        /** @type {ReturnType<typeof setTimeout> | undefined} */
        let timer;
        // No token: a public dataset only reports published documents, which is what the site shows.
        const sub = client
          .listen('*[_type == "lesson"]', {}, { includeResult: false, visibility: 'query', events: ['mutation'] })
          .subscribe({
            next: () => {
              clearTimeout(timer);
              timer = setTimeout(async () => {
                logger.info('Lesson changed in Sanity, reloading content');
                await refreshContent({ loaders: ['sanity-lessons'] });
              }, 600);
            },
            error: (err) => logger.warn(`Sanity listener stopped: ${err.message}. Restart the dev server to see new changes.`),
          });
        server.httpServer?.on('close', () => sub.unsubscribe());
        logger.info('Listening for lesson changes in Sanity');
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  // The public address. Canonical links, social tags and the sitemap need it.
  // Set SITE_URL to override it, for example after moving to your own domain.
  site: env.SITE_URL || 'https://skillpath-hub.vercel.app',
  // Lessons that were merged into another: keep their old addresses working.
  redirects: {
    '/lessons/slots': '/lessons/layouts-and-slots/',
    '/lessons/folder-structure': '/lessons/project-structure/',
  },
  integrations: [sanityLiveRefresh(), icon()],
  // Downloaded at build time and served from this site, so visitors make no request to Google.
  fonts: [
    // Headings.
    { provider: fontProviders.google(), name: 'Onest', cssVariable: '--font-onest', weights: ['400 800'], styles: ['normal'], subsets: ['latin'], fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'] },
    {
      provider: fontProviders.google(),
      name: 'Figtree',
      cssVariable: '--font-figtree',
      weights: ['400 800'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
  ],
  markdown: {
    shikiConfig: {
      theme: 'night-owl',
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});