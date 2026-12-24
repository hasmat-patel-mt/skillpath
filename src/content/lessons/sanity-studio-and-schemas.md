---
title: Sanity Studio and content schemas
description: Create a Studio, describe your content types in code, and validate what editors enter.
module: cms
order: 2
minutes: 12
level: Beginner
quiz:
  - question: Where do you define the fields an editor sees in Sanity Studio?
    options:
      - In the Sanity web dashboard, by dragging fields into place
      - In schema files in the Studio's own code
      - In the Astro project's content.config.ts, next to the loader
      - In content.config.ts
    answer: 1
  - question: Which field type lets one document point to another?
    options:
      - string
      - slug
      - reference
      - url
    answer: 2
  - question: What does rule.required() do in a field's validation?
    options:
      - It hides the field until the editor gives it a value
      - It blocks publishing while the field is empty
      - It fills the field with a default value when left blank
      - It makes the field read-only after the first publish
    answer: 1
    explain: Validation runs in the Studio. Errors block the Publish button; warnings (rule.warning()) only show a message.
---

The Studio is where editors work, but you decide what they see. Every form, field and rule comes from a **schema** written in TypeScript.

## Create a Studio

Run the setup in an empty folder. It signs you in, creates or picks a project, and scaffolds the Studio:

```bash
npm create sanity@latest -- --project <project-id> --dataset production --template clean --typescript --output-path studio
```

Then start it:

```bash
cd studio
npm run dev
```

The Studio opens at `http://localhost:3333`. Keeping it in its own folder next to the Astro site, as this course does with `studio-astro/`, means each app has its own dependencies and can be deployed on its own.

## The config file

`sanity.config.ts` connects the Studio to your project and lists your schema types and plugins:

```ts
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';

export default defineConfig({
  projectId: 'hzbtvdls',
  dataset: 'production',
  plugins: [structureTool(), visionTool()],
  schema: { types: schemaTypes },
});
```

`structureTool` gives you the document lists and forms. `visionTool` adds a tab for trying GROQ queries.

## Define a document type

A schema type is a plain object. The helper functions add autocomplete and type checking:

```ts
import { defineField, defineType } from 'sanity';

export const lesson = defineType({
  name: 'lesson',
  title: 'Lesson',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'order', type: 'number' }),
    defineField({ name: 'module', type: 'string', options: { list: ['foundations', 'cms'] } }),
  ],
});
```

Add it to the `schemaTypes` array and the Studio shows a **Lesson** list with a form for each field.

## Field types you will use most

| Type | Stores | Example use |
| --- | --- | --- |
| `string` / `text` | One line / several lines | Title / description |
| `number`, `boolean`, `datetime` | Values | Order, featured, publish date |
| `slug` | `{ current: 'my-page' }` | URL segment |
| `image` | An uploaded image plus crop and hotspot | Cover image |
| `reference` | A link to another document | Author, related lesson |
| `array` | A list of anything | Tags, quiz questions |
| `object` | A group of fields | Button label and link |
| `block` (inside an array) | Rich text | Article body |

## Rich text

A rich text field is an array of `block` items. The result is **Portable Text**: structured JSON instead of HTML, so the same content can be rendered on a website, in an app or in an email.

```ts
defineField({
  name: 'body',
  type: 'array',
  of: [{ type: 'block' }, { type: 'image' }],
});
```

This course's lesson body is built this way, with extra block types for code and tables.

## Validation

Rules stop bad content before it is published:

```ts
defineField({
  name: 'slug',
  type: 'slug',
  validation: (rule) =>
    rule.required().custom((slug) =>
      /^[a-z0-9-]+$/.test(slug?.current ?? '') ? true : 'Use lowercase letters, numbers and hyphens',
    ),
});
```

Errors block **Publish**. Use `rule.warning()` for advice that should not block, such as missing alt text.

## Deploy

Two commands, both run in the Studio folder:

1. Share your schema with Sanity's tools and APIs:

   ```bash
   npx sanity schema deploy
   ```

2. Host the Studio so editors can use it without running code locally:

   ```bash
   npx sanity deploy
   ```

## Key takeaways

- The Studio is configured in code: `sanity.config.ts` plus schema files.
- `defineType` and `defineField` describe documents and their fields; the Studio builds the forms.
- Rich text is an array of blocks, stored as Portable Text.
- Validation rules catch mistakes before publishing.
