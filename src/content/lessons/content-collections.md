---
title: Content collections
description: Organize Markdown and data into type-safe collections with schemas.
module: content
order: 1
minutes: 11
level: Intermediate
quiz:
  - question: What file defines your collections?
    options:
      - astro.config.mjs
      - src/content.config.ts
      - src/pages/content.astro
      - package.json
    answer: 1
  - question: What does the glob() loader do?
    options:
      - Uploads matching files to your host during deployment
      - Loads the files that match a pattern as entries
      - Compresses the images that match a pattern before the build
      - Restarts the dev server
    answer: 1
  - question: Why define a schema with Zod?
    options:
      - To validate frontmatter and get TypeScript types
      - To style each entry differently
      - To make the built pages load faster in the browser
      - To convert Markdown entries into React components
    answer: 0
    explain: If a post is missing a required field, the build fails with a clear error instead of shipping a broken page. This very site validates its lessons that way.
---

Writing a blog post, a lesson, or a product as a Markdown file is great, until a typo in the frontmatter breaks a page. **Content collections** give your content a schema, so mistakes are caught early and your editor can autocomplete fields.

## 1. Add some content

Put Markdown files in a folder. This site keeps lessons in `src/content/lessons/`:

```markdown
---
title: What is Astro?
description: Meet the framework.
order: 1
---

Astro is a web framework for content-focused sites...
```

## 2. Define the collection

Create `src/content.config.ts`:

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
```

- **`loader`** tells Astro where the entries live. `glob()` matches files; `file()` loads entries from a single JSON or YAML file.
- **`schema`** describes the frontmatter. `z.coerce.date()` turns a date string into a real `Date`.

## 3. Query the collection

```astro
---
import { getCollection } from 'astro:content';

const posts = (await getCollection('posts', ({ data }) => !data.draft))
  .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
---

<ul>
  {posts.map((post) => (
    <li>
      <a href={`/blog/${post.id}/`}>{post.data.title}</a>
    </li>
  ))}
</ul>
```

`getCollection` accepts an optional filter. Each entry has an `id` (derived from the file name), a typed `data` object (your frontmatter), and the raw `body`.

Fetch one entry with `getEntry('posts', 'hello-world')`.

## 4. Render the Markdown

```astro
---
import { render } from 'astro:content';
const { Content, headings } = await render(entry);
---

<Content />
```

`headings` lists every heading, handy for building a table of contents, like the "On this page" list on the right of this lesson.

## Catching mistakes

Remove a required field and run the build:

```text
[InvalidContentEntryDataError] posts → hello-world data does not match the collection schema.
  description: Required
```

You find out at build time, not after a visitor hits a broken page.

## Key takeaways

- Collections live in `src/content.config.ts`, with a `loader` and a Zod `schema`.
- `getCollection` and `getEntry` return typed data; `render` produces the HTML.
- Schemas turn content bugs into build errors.
