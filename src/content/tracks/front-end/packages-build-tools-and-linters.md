---
title: "Packages, build tools and linters"
description: "Understand what happens between your files and the browser."
order: 8
minutes: 15
level: "Intermediate"
quiz:
  - question: "What does a bundler such as Vite do for production?"
    options: ["Combines and shrinks files for the browser", "Writes the tests for your components", "Hosts your site on a public server"]
    answer: 0
    explain: "It also splits code so pages load only what they need."
  - question: "What is the difference between a linter and a formatter?"
    options: ["A linter finds problems, a formatter sets layout", "A linter sets layout, a formatter runs tests", "They are two names for exactly the same tool"]
    answer: 0
    explain: "ESLint checks code quality; Prettier handles spacing and style."
  - question: "Why check the size of a package before adding it?"
    options: ["Visitors have to download what you ship", "Large packages cannot be installed", "Small packages never have any bugs"]
    answer: 0
    explain: "Every kilobyte costs loading time, mostly on phones."
task: "Create a Vite app, build it and look in the dist folder. Note the file names and sizes, then add one library and build again."
solution: |
  npm run build
  # dist/assets/index-<hash>.js   (the hash changes when the content does,
  # so browsers can cache the file for a long time)
---

You write many small files. Browsers want few, small ones.

## Package managers

`npm`, `pnpm` and `yarn` do the same job. Use the one your project already uses, and commit its lock file.

## Build tools

```bash
npm create vite@latest site
npm run dev      # fast server while you work
npm run build    # optimised files for release
npm run preview  # try the release build locally
```

Vite is a common choice. You will also meet webpack in older projects, and tools such as esbuild and SWC that do the fast transforming underneath.

## Linting and formatting

```bash
npm init @eslint/config@latest
npx eslint .
npm install --save-dev prettier
npx prettier --write .
```

Run both automatically before changes are merged. See [GitHub Actions](/courses/full-stack/github-actions-ci-cd/).

## Worked example

What a build does. A page with one script and one stylesheet:

`build/src/main.js`:

```js
import './style.css';

const rooms = ['Atlas', 'Banyan', 'Cedar'];
document.querySelector('#title').textContent = `${rooms.length} rooms`;
```

With `import './style.css'` and a script tag for `/src/main.js` in `index.html`, `npx vite build` prints something like:

```text
dist/index.html                 0.25 kB │ gzip: 0.19 kB
dist/assets/index-DASpf1Q2.css  0.03 kB │ gzip: 0.05 kB
dist/assets/index-DYm6C9SH.js   0.76 kB │ gzip: 0.44 kB
```

The odd letters in each name change when the file changes, so it can be cached for a long time.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Opening `dist/index.html` from the folder | Use `npm run preview`. |
| Committing `node_modules` or `dist` | Ignore them; commit the lock file. |
| Turning lint rules off to pass | Fix the cause, or agree on the rule once. |

## Key takeaways

- A build step turns source into shippable files.
- Let tools settle style arguments.
- Every dependency has a cost.
