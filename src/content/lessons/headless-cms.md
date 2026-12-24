---
title: What a headless CMS is, and where Sanity fits
description: Why content lives outside the code, and the parts of Sanity you work with.
module: cms
order: 1
minutes: 9
level: Beginner
quiz:
  - question: What does "headless" mean in headless CMS?
    options:
      - It has no editing screen, so content is written in code
      - It serves content, and your front end draws the page
      - It only works on sites that ship no JavaScript to visitors
      - It runs on each visitor's computer instead of on a server
    answer: 1
  - question: Where does Sanity store your documents?
    options:
      - In Markdown files committed to your project repository
      - In the Content Lake, Sanity's hosted database
      - In the localStorage of the browser that runs the Studio
      - Inside the dist folder
    answer: 1
  - question: You edit a published lesson in Sanity Studio but don't click Publish. What does a public dataset serve?
    options:
      - The edited text, as soon as the Studio saves it
      - Nothing until you publish
      - The last published version of the lesson
      - Both versions, with the edits merged into the original
    answer: 2
    explain: Unpublished edits live in a separate document whose id starts with drafts. Public reads only see published documents, so the site keeps showing the old text until you publish.
---

So far every lesson in this course has kept its content in files: Markdown in `src/content/`, edited in a code editor and shipped with a commit. That works well for developers. It works less well when the people writing the content don't use Git.

A **headless CMS** separates the two jobs. Editors write in a web app; the content is stored as structured data; your site fetches it and renders it however it likes. "Headless" means the CMS has no opinion about the front end (the "head").

## Files or a CMS?

| | Markdown files | Headless CMS |
| --- | --- | --- |
| Who edits | Developers, in an editor | Anyone, in a browser |
| Where content lives | The repository | A hosted database |
| How changes go live | Commit and deploy | Publish, then rebuild or fetch live |
| Structure | Frontmatter plus a schema | Fields defined in a schema |
| Previews, roles, history | Build them yourself | Built in |

Neither is better in general. A small docs site is often happiest with files. A site where marketers, writers or clients edit content usually wants a CMS.

## The parts of Sanity

**Content Lake.** Sanity's hosted database. It stores documents as JSON and answers queries over an API.

**Sanity Studio.** The editing app. It is an open-source React app that you configure in code: you describe your content types, and the Studio builds the forms. You can run it locally or host it on `sanity.studio`.

**Project and dataset.** A project has an ID such as `hzbtvdls`. Inside it, a **dataset** such as `production` holds the documents. Datasets can be public (anyone can read published content) or private (reads need a token).

**GROQ.** The query language you use to ask the Content Lake for exactly the data a page needs.

## A document is JSON

Every piece of content is a document with a `_type` and an `_id`. A lesson in this course looks roughly like this:

```json
{
  "_id": "lesson-islands",
  "_type": "lesson",
  "title": "Islands & UI frameworks",
  "slug": { "current": "islands" },
  "module": "interactivity",
  "order": 1,
  "body": [ ... ]
}
```

Fields that start with an underscore are added by Sanity: `_id`, `_type`, `_rev` (the revision), `_createdAt` and `_updatedAt`.

## Drafts and publishing

When you edit a published document, Sanity does not change it straight away. It writes your edits to a **draft**, a second document whose id starts with `drafts.`, such as `drafts.lesson-islands`. Clicking **Publish** copies the draft over the published version.

That is why a public site never shows half-finished edits: public reads only return published documents.

## This course runs on Sanity

The lessons you are reading are Sanity documents. The Astro site fetches them at build time, turns the rich text into HTML and builds one page per lesson. The next three lessons show each step: modelling content in the Studio, querying it with GROQ, and wiring it into Astro.

## Key takeaways

- A headless CMS stores structured content and serves it over an API; your site decides how it looks.
- Sanity has three parts you work with: the Content Lake, the Studio and GROQ.
- Content is JSON documents with a `_type` and an `_id`, grouped in a dataset.
- Edits go to a draft first; only published documents are public.
