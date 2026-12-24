---
title: Markdown & MDX
description: Write pages in Markdown, then add components with MDX.
module: content
order: 1.5
minutes: 10
level: Beginner
quiz:
  - question: What does a Markdown file at src/pages/about.md become?
    options:
      - A page at /about/
      - A download link
      - A component you must import first
      - Nothing, only .astro files are pages
    answer: 0
    explain: Markdown files in src/pages are routes, just like .astro files.
  - question: What does MDX add to Markdown?
    options:
      - A database for querying the text of your entries
      - The ability to import and use components
      - Automatic translation of the content into other languages
      - A visual editor for writing posts without any syntax
    answer: 1
  - question: How do you replace every h1 in an MDX entry with your own component?
    options:
      - Rename your component file to h1.astro and keep it nearby
      - Pass components={{ h1 }} to the Content tag
      - Add a class to each heading
      - Export a variable called h1 from the content collection config
    answer: 1
    explain: The components prop maps an HTML tag name to the component that should render it.
---

Most writing doesn't need HTML. **Markdown** lets you write headings, lists and links as plain text, and Astro turns it into HTML at build time. **MDX** is Markdown that can also use components.

## A Markdown page

Any `.md` file in `src/pages` is a page. The block between the `---` lines is **frontmatter**, and `layout` names the layout that wraps the text.

```markdown
---
layout: ../layouts/ArticleLayout.astro
title: About us
---

## Who we are

We build **fast** sites. Read our [blog](/blog/).
```

The layout receives the frontmatter as `Astro.props.frontmatter`, and the converted text goes into its slot:

```astro
---
const { frontmatter } = Astro.props;
---

<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>{frontmatter.title}</title>
  </head>
  <body>
    <h1>{frontmatter.title}</h1>
    <slot />
  </body>
</html>
```

Include the `<meta charset="utf-8">` tag yourself in this kind of layout.

## Markdown in a collection

For many files of the same kind, such as blog posts, use a content collection and render each entry:

```astro
---
import { getEntry, render } from 'astro:content';

const post = await getEntry('blog', 'first-post');
const { Content } = await render(post);
---

<h1>{post.data.title}</h1>
<Content />
```

## Add MDX

MDX is an official integration. One command installs it and updates your config:

```bash
npx astro add mdx
```

Then let your collection loader pick up both extensions:

```ts
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/blog' }),
});
```

## Components inside writing

In an `.mdx` file you can import a component and use it between paragraphs. You can use frontmatter values in the text too:

```markdown
---
title: Prices
---
import Callout from '../components/Callout.astro';

# {frontmatter.title}

<Callout type="tip">Yearly plans cost less.</Callout>

Everything below is ordinary Markdown.
```

MDX has its own syntax rules. It isn't the same as an `.astro` file: there is no `---` script block for code, only frontmatter and `import` lines. A framework component still needs a `client:` directive to be interactive.

## Replace HTML elements

The `components` prop maps an HTML tag to your own component, so writers keep typing plain Markdown and still get your design:

```astro
---
import { getEntry, render } from 'astro:content';
import Heading from '../components/Heading.astro';

const post = await getEntry('blog', 'prices');
const { Content } = await render(post);
---

<Content components={{ h1: Heading }} />
```

## The Markdown processor

Since Astro 7, Markdown is processed by **Sätteri**, which needs no setup. GitHub-style tables and task lists work out of the box.

Many older tutorials add `remark` and `rehype` plugins. Those belong to the previous processor, **unified**. To keep using them, install it and select it:

```bash
npm install @astrojs/markdown-remark
```

```js
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';

export default defineConfig({
  markdown: { processor: unified() },
});
```

Reference: [Markdown](https://docs.astro.build/en/guides/markdown-content/) and [MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/) in the Astro docs.

## Key takeaways

- `.md` files in `src/pages` are pages; `layout` in the frontmatter wraps them.
- In a collection, `render()` gives you a `<Content />` component.
- MDX lets you import and use components inside Markdown.
- The `components` prop swaps HTML tags for your own components.
