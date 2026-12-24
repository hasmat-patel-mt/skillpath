# SkillPath HUB

A hands-on learning site with several courses: Astro, English practice, and AI, software and forward deployed engineering. Built with Astro 7 and Tailwind CSS 4. Astro lessons are edited in Sanity.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev
```

The site opens at <http://localhost:4321>.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built site |

## Settings

Copy `.env.example` to `.env`.

| Variable | Purpose |
|---|---|
| `SITE_URL` | The public address. Without it, canonical links, social tags and sitemap entries are left out. |
| `SANITY_PROJECT_ID`, `SANITY_DATASET` | Where the content comes from. |
| `LESSONS_SOURCE=files` | Build lessons from `src/content/lessons/` instead of Sanity. The home page still comes from Sanity. |

## Editing content

The Studio is a separate project in the sibling folder `../studio-astro`.

```sh
cd ../studio-astro
npm install
npm run dev
```

It opens at <http://localhost:3333>. Publishing a lesson reloads the development site. A published change reaches the live site only after it is built again.

## Deploying

The site is static. Build with `npm run build` and serve `dist/` from any static host, with `SITE_URL` set. To rebuild on publish, add a Sanity webhook that calls your host's build hook.

## Where things live

| Path | Contents |
|---|---|
| `public/animations/` | Lottie animations from IconScout's free assets (Book, Success Check) |
| `src/pages/` | Routes: home, lessons, cheat sheet, Q&A, 404, sitemap, robots |
| `src/components/` | Shared components; `home/` holds the home page sections |
| `src/layouts/BaseLayout.astro` | Page shell, meta tags, fonts |
| `src/lib/` | Sanity loaders and lesson helpers |
| `src/content.config.ts` | Modules and the lesson schema |
| `src/content/lessons/` | Markdown copy of the lessons |
| `src/content/tracks/` | HTML bridge, AI, software and forward deployed engineering courses. Edited here as Markdown, not in Sanity |
| `src/data/tracks.ts` | Course descriptions and the role comparison |
| `src/data/roadmap.ts` | The beginner to expert roadmap for HTML developers |
| `src/data/cheatsheet.ts` | Cheat sheet snippets |
| `src/styles/global.css` | Colours, spacing and shared styles |

Quiz and lesson progress is stored in the visitor's browser. There are no accounts.
