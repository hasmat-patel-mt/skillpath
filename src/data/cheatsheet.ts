// The snippets shown on /cheatsheet/.

export type Item = { label: string; lang: string; code: string };
export type Section = {
  id: string;
  title: string;
  /** [address, title] of the lesson that teaches it. */
  lesson?: [string, string];
  /** [name, address] of the official page to read next. */
  source?: [string, string];
  /** An Iconoir name such as 'iconoir:cube'. */
  icon?: string;
  /** A sentence or two under the heading. Words between backticks show as code. */
  note?: string;
  /** A small comparison, for things that are easy to mix up. */
  table?: { head: string[]; rows: string[][] };
  items: Item[];
};

// Astro scans page source for the literal prerender export, so the snippets split it with '@@'.
export const clean = (code: string) => code.replaceAll('@@', '');
export const sections: Section[] = [
  {
    id: 'commands',
    title: 'Commands',
    lesson: ['install-and-setup', 'Install & set up'],
    items: [
      { label: 'Create a project', lang: 'bash', code: 'npm create astro@latest' },
      { label: 'Create from a template', lang: 'bash', code: 'npm create astro@latest -- --template blog' },
      { label: 'Start the dev server (localhost:4321)', lang: 'bash', code: 'npm run dev' },
      { label: 'Build to dist/', lang: 'bash', code: 'npm run build' },
      { label: 'Preview the last build', lang: 'bash', code: 'npm run preview' },
      { label: 'Add an integration', lang: 'bash', code: 'npx astro add react' },
      { label: 'Type-check .astro files', lang: 'bash', code: 'npx astro check' },
      { label: 'Upgrade Astro and integrations', lang: 'bash', code: 'npx @astrojs/upgrade' },
    ],
  },
  {
    id: 'project',
    title: 'Project layout',
    lesson: ['project-structure', 'Folder structure'],
    items: [
      {
        label: 'What goes where',
        lang: 'text',
        code: `src/pages/          routes (required)
src/layouts/        page shells
src/components/     reusable pieces
src/content/        Markdown and data
src/content.config.ts   collection schemas (fixed path)
src/styles/         global CSS
public/             served as-is
astro.config.mjs    settings and integrations`,
      },
    ],
  },
  {
    id: 'components',
    title: 'Components',
    lesson: ['astro-components', 'Astro components'],
    items: [
      {
        label: 'Frontmatter and template',
        lang: 'astro',
        code: `---
const name = 'Astro';
---
<h1>Hello, {name}!</h1>`,
      },
      {
        label: 'Typed props with defaults',
        lang: 'astro',
        code: `---
interface Props {
  title: string;
  highlight?: boolean;
}
const { title, highlight = false } = Astro.props;
---
<h2 class:list={['title', { highlight }]}>{title}</h2>`,
      },
      {
        label: 'Default and named slots',
        lang: 'astro',
        code: `<section>
  <header><slot name="title" /></header>
  <slot>Fallback content</slot>
</section>

<!-- usage -->
<Panel>
  <h2 slot="title">Settings</h2>
  <p>Goes in the default slot.</p>
</Panel>`,
      },
      {
        label: 'Conditions and lists',
        lang: 'astro',
        code: `{user ? <p>Hi, {user.name}</p> : <a href="/login">Log in</a>}
{items.length > 0 && <ul>{items.map((i) => <li>{i}</li>)}</ul>}`,
      },
      {
        label: 'class vs class:list',
        lang: 'astro',
        code: `<a class="link">                                 <!-- never changes -->
<a class:list={['link', { active: isCurrent }]}>  <!-- "active" when isCurrent is true -->
<a class:list={['link', { highlight }]}>          <!-- { highlight } = { highlight: highlight } -->
<a class:list={['link', isOpen && 'is-open']}>    <!-- false values are skipped -->`,
      },
      {
        label: 'Template directives',
        lang: 'astro',
        code: `<div set:html={trustedHtml} />        <!-- raw HTML, trusted only -->
<a class:list={['link', { active }]}>Home</a>
<script is:inline>/* left untouched */</script>
<style define:vars={{ accent }}>a { color: var(--accent); }</style>`,
      },
    ],
  },
  {
    id: 'props',
    title: 'Props',
    lesson: ['component-props', 'Props in depth'],
    items: [
      {
        label: 'Read props (Astro.props)',
        lang: 'astro',
        code: `---
// Greeting.astro
const { name, count } = Astro.props; // { name: 'Asha', count: 3 }
---
<p>Hello {name}, you have {count} messages.</p>

<!-- usage -->
<Greeting name="Asha" count={3} />`,
      },
      {
        label: 'Passing values',
        lang: 'astro',
        code: `<Card
  title="Plain text"
  order={2}
  tags={['astro', 'cms']}
  author={{ name: 'Asha' }}
  featured
  onSale={false}
/>
<!-- "2" in quotes is a string; {2} is a number -->
<!-- a bare attribute (featured) is true; false must be written out -->`,
      },
      {
        label: 'Types and defaults',
        lang: 'astro',
        code: `---
interface Props {
  title: string;                         // required
  level?: 'Beginner' | 'Intermediate';  // optional
}
// Defaults apply when the prop is missing or undefined,
// not for null, false or 0.
const { title, level = 'Beginner' } = Astro.props;
---`,
      },
      {
        label: 'Spread an object as props',
        lang: 'astro',
        code: `---
const lesson = { title: 'Islands', href: '/lessons/islands/' };
---
<Card {...lesson} />  <!-- = title="Islands" href="/lessons/islands/" -->`,
      },
      {
        label: 'Pass attributes through (...rest)',
        lang: 'astro',
        code: `---
import type { HTMLAttributes } from 'astro/types';

interface Props extends HTMLAttributes<'a'> {
  variant?: 'primary' | 'ghost';
}
// class is reserved in JavaScript, so rename it
const { variant = 'primary', class: className, ...rest } = Astro.props;
---
<a class:list={['btn', \`btn-\${variant}\`, className]} {...rest}>
  <slot />
</a>`,
      },
      {
        label: 'Props vs slot content',
        lang: 'astro',
        code: `<Card title="Docs">Everything you need to know.</Card>
<!-- title    → Astro.props.title -->
<!-- the text → <slot /> (check with Astro.slots.has('default')) -->`,
      },
      {
        label: 'Rules',
        lang: 'text',
        code: `Props flow down only: a child cannot send values back.
Props are read on the server; nothing re-renders in the browser.
Islands (client:*) need plain data: no functions.
Treat props as read-only: put changes in a new variable.`,
      },
    ],
  },
  {
    id: 'slots',
    title: 'Slots',
    lesson: ['layouts-and-slots', 'Layouts & slots'],
    items: [
      {
        label: 'Default slot with fallback',
        lang: 'astro',
        code: `<button class="btn">
  <slot>Click me</slot>   <!-- shown only when nothing is passed -->
</button>

<!-- usage -->
<Button />              <!-- Click me -->
<Button>Save</Button>   <!-- Save -->`,
      },
      {
        label: 'Several elements, no wrapper',
        lang: 'astro',
        code: `<Card>
  <Fragment slot="title">Islands <span class="badge">New</span></Fragment>
  <a slot="actions" href="/a/">Read</a>
  <a slot="actions" href="/b/">More</a>   <!-- same name: both, in order -->
</Card>`,
      },
      {
        label: 'Hide a wrapper when a slot is empty',
        lang: 'astro',
        code: `---
const hasActions = Astro.slots.has('actions');
---
{hasActions && <footer><slot name="actions" /></footer>}`,
      },
      {
        label: 'Slot content as HTML',
        lang: 'astro',
        code: `---
const html = await Astro.slots.render('default');
const isEmpty = html.trim() === '';
---`,
      },
      {
        label: 'Forward a slot to an inner component',
        lang: 'astro',
        code: `<BaseLayout>
  <slot name="head" slot="head" />   <!-- my "head" slot → its "head" slot -->
  <main><slot /></main>
</BaseLayout>`,
      },
      {
        label: 'Style content passed in',
        lang: 'astro',
        code: `<style>
  p { color: gray; }                 /* does not reach slot content */
  .card :global(p) { color: gray; }  /* does */
</style>`,
      },
    ],
  },
  {
    id: 'astro-global',
    title: 'The Astro object',
    items: [
      {
        label: 'Available in any component script',
        lang: 'astro',
        code: `---
const { title } = Astro.props;        // props passed in
const { slug } = Astro.params;        // dynamic route values
const path = Astro.url.pathname;      // current URL
const q = Astro.url.searchParams.get('q');
const site = Astro.site;              // from astro.config
---`,
      },
      {
        label: 'On-demand pages only',
        lang: 'astro',
        code: `---
export const prere@@nder = false;
const session = Astro.cookies.get('session')?.value;
const ua = Astro.request.headers.get('user-agent');
if (!session) return Astro.redirect('/login');
---`,
      },
    ],
  },
  {
    id: 'routing',
    title: 'Routing',
    lesson: ['pages-and-routing', 'Pages & routing'],
    items: [
      {
        label: 'File to URL',
        lang: 'text',
        code: `pages/index.astro            /
pages/about.astro            /about
pages/blog/index.astro       /blog
pages/blog/[slug].astro      /blog/:slug
pages/docs/[...path].astro   /docs/a/b/c
pages/404.astro              not found page`,
      },
      {
        label: 'Static dynamic route',
        lang: 'astro',
        code: `---
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const posts = await getCollection('posts');
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}
const { post } = Astro.props;
---`,
      },
      {
        label: 'Paginate a list',
        lang: 'astro',
        code: `---
export async function getStaticPaths({ paginate }) {
  const posts = await getCollection('posts');
  return paginate(posts, { pageSize: 10 });
}
const { page } = Astro.props; // page.data, page.url.next
---`,
      },
    ],
  },
  {
    id: 'collections',
    title: 'Content collections',
    lesson: ['content-collections', 'Content collections'],
    items: [
      {
        label: 'Define (src/content.config.ts)',
        lang: 'ts',
        code: `import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});
export const collections = { posts };`,
      },
      {
        label: 'Query',
        lang: 'ts',
        code: `import { getCollection, getEntry } from 'astro:content';

const all = await getCollection('posts');
const live = await getCollection('posts', ({ data }) => !data.draft);
const one = await getEntry('posts', 'hello-world');`,
      },
      {
        label: 'Render Markdown',
        lang: 'astro',
        code: `---
import { render } from 'astro:content';
const { Content, headings } = await render(entry);
---
<Content />`,
      },
    ],
  },
  {
    id: 'styling',
    title: 'Styles and scripts',
    lesson: ['styling', 'Styling'],
    items: [
      {
        label: 'Scoped, global and leaking styles',
        lang: 'astro',
        code: `<style>
  h1 { color: tomato; }                 /* scoped to this component */
  .wrap :global(p) { margin: 1rem 0; }  /* reaches child content */
</style>
<style is:global>
  body { margin: 0; }                   /* global */
</style>`,
      },
      {
        label: 'Import a stylesheet',
        lang: 'astro',
        code: `---
import '../styles/global.css';
---`,
      },
      {
        label: 'Client script (bundled, runs once)',
        lang: 'astro',
        code: `<script>
  document.querySelectorAll('.like').forEach((btn) => {
    btn.addEventListener('click', () => btn.classList.toggle('on'));
  });
</script>`,
      },
    ],
  },
  {
    id: 'images',
    title: 'Images',
    lesson: ['images-and-assets', 'Images & assets'],
    items: [
      {
        label: 'Optimised local image',
        lang: 'astro',
        code: `---
import { Image } from 'astro:assets';
import hero from '../assets/hero.jpg';
---
<Image src={hero} alt="Describe the image" width={800} />`,
      },
      {
        label: 'Several formats',
        lang: 'astro',
        code: `<Picture src={hero} formats={['avif', 'webp']} alt="..." />`,
      },
      {
        label: 'Allow remote images (astro.config.mjs)',
        lang: 'js',
        code: `export default defineConfig({
  image: { domains: ['images.example.com'] },
});`,
      },
    ],
  },
  {
    id: 'islands',
    title: 'Islands',
    lesson: ['islands', 'Islands & UI frameworks'],
    items: [
      {
        label: 'Client directives',
        lang: 'astro',
        code: `<Counter />                          <!-- static HTML only -->
<Counter client:load />              <!-- hydrate immediately -->
<Counter client:idle />              <!-- when the browser is idle -->
<Counter client:visible />           <!-- when scrolled into view -->
<Menu client:media="(max-width: 600px)" />
<Widget client:only="react" />       <!-- skip server render -->`,
      },
    ],
  },
  {
    id: 'config',
    title: 'Configuration',
    items: [
      {
        label: 'astro.config.mjs',
        lang: 'js',
        code: `import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://example.com',
  vite: { plugins: [tailwindcss()] },
  markdown: { shikiConfig: { theme: 'night-owl' } },
});`,
      },
      {
        label: 'Environment variables',
        lang: 'ts',
        code: `const secret = import.meta.env.API_SECRET;          // server only
const publicKey = import.meta.env.PUBLIC_MAPS_KEY;  // also sent to the browser`,
      },
    ],
  },
  {
    id: 'ssr',
    title: 'Server rendering',
    lesson: ['ssr-and-deploy', 'SSR & deployment'],
    items: [
      { label: 'Add an adapter', lang: 'bash', code: 'npx astro add node' },
      {
        label: 'API endpoint (src/pages/api/hello.ts)',
        lang: 'ts',
        code: `export const prere@@nder = false;

export function GET() {
  return Response.json({ message: 'Hello' });
}`,
      },
      {
        label: 'Middleware (src/middleware.ts)',
        lang: 'ts',
        code: `import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (context, next) => {
  console.log(context.url.pathname);
  return next();
});`,
      },
    ],
  },

];
