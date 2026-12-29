---
title: "Creating a project"
description: "Set up and find your way around."
order: 2
minutes: 14
level: "Beginner"
quiz:
  - question: "Which command creates a Next.js app?"
    options: ["npx create-next-app@latest","npm start-next-project","next new --create"]
    answer: 0
    explain: "It asks questions or takes the defaults."
  - question: "Which folder holds the routes in the App Router?"
    options: ["app","pages-old","routes-config"]
    answer: 0
    explain: "The App Router is the current way."
  - question: "Does next build run the linter for you?"
    options: ["No, run it yourself","Yes, on every build","Only on a Mac computer"]
    answer: 0
    explain: "From version 16 linting is a separate step."
task: "Create an app, change the home page heading and run the build."
solution: |
  npx create-next-app@latest tracker --yes
  cd tracker
  npm run dev
  npm run build
---

You need Node.js 20.9 or newer.

```bash
npx create-next-app@latest tracker --yes
cd tracker
npm run dev
```

The defaults include TypeScript, ESLint, Tailwind CSS and the App Router, with Turbopack as the bundler.

## What you get

```text
app/
  layout.tsx    the frame around every page
  page.tsx      the home page
  globals.css
public/         files served as they are
next.config.ts  settings
```

```bash
npm run build   # production build
npm run start   # serve it
npm run lint    # ESLint, run separately
```

## Two routers

The **App Router** (`app/`) is current. The **Pages Router** (`pages/`) still appears in older projects, so learn to recognise it. This course uses the App Router and Next.js 16.

## One project for the whole course

The worked examples build one job tracker, a few files at a time, so do them in order. Use the current long-term version of Node.js. The database in lesson 8 needs 22.13 or newer.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| `npm run start` says there is no production build | Run `npm run build` first. |
| An import starting with `@/` is not found | `@/` means the project folder. Check the path and the file name. |
| A change does not show at `npm run start` | It serves the last build. Use `npm run dev` while you work. |

## Key takeaways

- One command to start.
- Files in `app` make the site.
- Lint is its own step.
