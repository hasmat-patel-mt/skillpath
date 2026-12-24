---
title: Create a project & its folders
description: Scaffold a new site, run the dev server, and learn where each kind of file belongs.
module: foundations
order: 2
minutes: 12
level: Beginner
quiz:
  - question: Where should you put a file that must be served as-is, like favicon.svg or robots.txt?
    options:
      - src/assets
      - src/pages
      - public
      - node_modules
    answer: 2
  - question: Which command creates an optimized production build?
    options:
      - npm run dev
      - npm run build
      - npm run preview
      - npm create astro
    answer: 1
  - question: Which folder is the only one Astro requires?
    options:
      - src/components
      - src/pages
      - src/layouts
      - public
    answer: 1
  - question: Where must content.config.ts live?
    options:
      - Anywhere in src
      - Directly in src/
      - In public/
      - In the project root next to package.json
    answer: 1
    explain: Astro looks for src/content.config.ts at that exact path. The content files themselves can be anywhere the collection's loader points to.
  - question: A page, a layout and a component. Which one becomes a URL?
    options:
      - Only the page
      - Only the layout
      - All three
      - Only the component
    answer: 0
---

Let's get a real project running. You'll need **Node.js** (the project here requires a recent LTS) and a terminal.

## Create your project

```bash
npm create astro@latest
```

The wizard asks where to put the project, which starter template to use, and whether to install dependencies and set up TypeScript. For learning, pick the **minimal** template and **strict** TypeScript.

Then start the dev server:

```bash
cd my-astro-site
npm run dev
```

Open the local URL it prints (usually `http://localhost:4321`). Edit a file and the browser updates instantly.

## The project tour

```text
my-astro-site/
├── public/            ← copied as-is to the site root
│   └── favicon.svg
├── src/
│   ├── components/    ← reusable UI pieces
│   ├── layouts/       ← page shells (header, footer, <html>)
│   ├── pages/         ← every file here becomes a route
│   │   └── index.astro
│   └── styles/        ← global CSS
├── astro.config.mjs   ← Astro and integration settings
├── package.json
└── tsconfig.json
```

| Path | Purpose |
| --- | --- |
| `src/pages/` | **Required.** File-based routing: `about.astro` becomes `/about`. |
| `src/components/` | Reusable pieces. A convention, not a requirement. |
| `src/layouts/` | Components that wrap pages. Also a convention. |
| `public/` | Static files served untouched: favicons, `robots.txt`, fonts. |
| `astro.config.mjs` | Site URL, integrations, Vite plugins, markdown options. |

## The commands you'll use daily

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the `dist/` build locally to check it |

> **Tip:** run `npm run build` regularly while learning. It type-checks content and catches broken links in routes that the dev server is forgiving about.

## Your first edit

Open `src/pages/index.astro` and replace its contents:

```astro
---
const topic = 'Astro';
---

<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My first page</title>
  </head>
  <body>
    <h1>Learning {topic}</h1>
  </body>
</html>
```

Save the file and watch the browser refresh. You've just edited a route.

## What Astro enforces

Very little:

- **`src/pages/` is required.** Its file layout is your URL layout.
- **`src/content.config.ts` must sit directly in `src/`.** Astro looks for it at that exact path.
- **`public/` is copied untouched** to the site root.

Everything else is convention. You could rename `components` to `ui`, but other Astro developers will expect the standard names.

## Pages, layouts and components

| Kind | Purpose | Becomes a URL? |
| --- | --- | --- |
| Page (`src/pages`) | One route | Yes |
| Layout (`src/layouts`) | Wraps pages: `<html>`, `<head>`, header, footer | No |
| Component (`src/components`) | A reusable piece used inside pages and layouts | No |

If you put a file in `pages/` it is a route, so keep helpers and partial components out of that folder. Files starting with an underscore (`_helper.astro`) are ignored by the router if you really need one there.

## `public/` versus `src/`

- Put it in **`public/`** if it must keep its exact name and URL: `favicon.svg`, `robots.txt`, self-hosted fonts.
- Put it in **`src/`** if you want Astro to process it: images, CSS, scripts. These are bundled, minified and given hashed file names.

## Separate server code from browser code

Frontmatter and anything imported by it runs on the server. A plain `<script>` runs in the browser. Mixing the two up causes errors like `document is not defined` at build time.

This site splits them by folder:

- `src/lib/` holds code that runs at build time, such as sorting lessons with `getCollection`.
- `src/scripts/` holds code that runs in the browser, such as reading progress from `localStorage`.

## Growing the project

As the site gets bigger, add folders only when a flat one becomes hard to scan:

- `src/assets/` for images that Astro should optimise.
- `src/components/ui/` and `src/components/lesson/` once there are more than about 15 components.
- `src/middleware.ts` and `src/pages/api/` if you add server rendering.

Folders Astro generates are git-ignored and never edited by hand: `dist/` (build output), `.astro/` (generated types) and `node_modules/`.

## Key takeaways

- `src/pages/` is the only required folder, and `content.config.ts` has a fixed location.
- Pages are routes. Layouts and components are not.
- Use `public/` for files that must stay untouched, and `src/` for everything Astro should process.
- Keep server-side and browser-side code in separate places.
- `dev` for working, `build` for shipping, `preview` for checking the build.
