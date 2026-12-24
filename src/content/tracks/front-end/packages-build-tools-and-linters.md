---
title: "Packages, build tools and linters"
description: "Understand what happens between your files and the browser."
order: 8
minutes: 11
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

## Key takeaways

- A build step turns source into shippable files.
- Let tools settle style arguments.
- Every dependency has a cost.
