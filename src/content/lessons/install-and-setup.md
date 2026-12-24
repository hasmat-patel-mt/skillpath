---
title: Install & set up
description: Check the prerequisites, create a project with the CLI or by hand, and set up your editor.
module: foundations
order: 1.5
minutes: 8
level: Beginner
quiz:
  - question: Which Node.js versions does Astro support?
    options:
      - Any version at all
      - v22.23.4 or higher, excluding odd versions
      - Only the single newest release, including odd versions
      - None, because Astro ships with its own JavaScript runtime
    answer: 1
  - question: Which command starts the setup wizard with npm?
    options:
      - npm install astro-wizard
      - npm create astro@latest
      - npm start astro
      - npx create-react-app
    answer: 1
  - question: What URL does the dev server use by default?
    options:
      - http://localhost:3000
      - http://localhost:8080
      - http://localhost:4321
      - http://astro.local
    answer: 2
    explain: If the page doesn't open, check the terminal output. The server prints the real address, which differs when 4321 is already taken.
  - question: How do you see the result of the last build locally?
    options:
      - npm run preview
      - npm run dev
      - npm run check
      - Open dist/ in a text editor
    answer: 0
---

This lesson follows the [official install guide](https://docs.astro.build/en/install-and-setup/). If something here differs from it, the official page wins.

## Prerequisites

- **Node.js** v22.23.4 or higher. Odd-numbered releases such as v23 are not supported. Check yours with `node --version`.
- **A terminal.** You drive Astro through its command-line interface.
- **A code editor.** VS Code works best, see the editor section below.

## Create a project with the wizard

The quickest start is the create command. Pick your package manager:

```bash
npm create astro@latest
```

```bash
pnpm create astro@latest
```

```bash
yarn create astro
```

The wizard asks where to create the project, which starter to use, and whether to install dependencies and set up TypeScript.

### Start from a template

Use the `--template` flag to begin from an official example or a GitHub repository:

```bash
npm create astro@latest -- --template blog
```

With npm, the extra `--` before the flags is required. pnpm and yarn don't need it. For a GitHub template, use `<github-username>/<github-repo>`, and add `#<branch>` if it isn't on `main`.

### Add integrations while creating

```bash
npm create astro@latest -- --add react --add partytown
```

If you skipped dependency installation in the wizard, run `npm install` (or `pnpm install`, `yarn install`) inside the new folder.

## Install manually

You can also build a project from nothing, which shows exactly what Astro needs.

1. Create a folder and a `package.json`:

   ```bash
   mkdir my-astro-site
   cd my-astro-site
   npm init --yes
   ```

2. Install Astro:

   ```bash
   npm install astro
   ```

3. Add scripts to `package.json`:

   ```json
   {
     "scripts": {
       "dev": "astro dev",
       "build": "astro build",
       "preview": "astro preview"
     }
   }
   ```

4. Create your first page at `src/pages/index.astro`:

   ```astro
   ---
   const title = 'Hello, Astro';
   ---
   <html lang="en">
     <head>
       <meta charset="utf-8" />
       <title>{title}</title>
     </head>
     <body>
       <h1>{title}</h1>
     </body>
   </html>
   ```

5. Optionally add `astro.config.mjs`, which is where integrations go later:

   ```js
   import { defineConfig } from 'astro/config';

   export default defineConfig({});
   ```

6. If you use TypeScript, add a `tsconfig.json` that extends one of Astro's presets:

   ```json
   {
     "extends": "astro/tsconfigs/strict"
   }
   ```

`base` is the loosest preset, and `strict` or `strictest` catch more mistakes.

7. Optionally add a `.gitignore` containing `.astro/`, `.env`, `dist/` and `node_modules/`.

## Run it

```bash
npm run dev
```

Open <http://localhost:4321/>. Changes under `src/` reload in the browser without a restart. If the page doesn't open, read the terminal output for the actual address.

To produce the production site, stop the dev server with `Ctrl+C` and run:

```bash
npm run build
npm run preview
```

`build` writes the site to `dist/`. `preview` serves that last build, so it shows the real output but does not reflect new edits until you build again. Add `astro check` to your build script if you want type checking too.

## Set up your editor

- **VS Code:** install the official **Astro** extension (`astro-build.astro-vscode`). It gives `.astro` syntax highlighting, TypeScript support and IntelliSense.
- **Other editors:** Zed, WebStorm (2024.2 and later) and community plugins for Vim, Neovim, Emacs and Sublime Text can read `.astro` files.
- **Prettier:** install `prettier` and `prettier-plugin-astro`, then register the plugin in `.prettierrc` and set the parser to `astro` for `*.astro` files.

## Upgrading

```bash
npx @astrojs/upgrade
```

This updates Astro and its official integrations together. Check the upgrade guide for any major version before you run it.

## Common first-run problems

| Symptom | Likely cause and fix |
| --- | --- |
| `Cannot find package 'X'` | A peer dependency is missing. Install it, for example `npm install @astrojs/react react react-dom`. |
| `document` or `window` is not defined | That code runs on the server. Move it into a `<script>` tag, or give the framework component a `client:*` directive. |
| A framework component does nothing when clicked | It needs a client directive such as `client:load`. |
| Wrong port | Something else uses 4321. Astro prints the address it chose instead. |

Debugging tip: `console.log` in component frontmatter prints in the terminal. In a `<script>` tag it prints in the browser console.

## Key takeaways

- You need a supported Node.js version, a terminal and an editor.
- `npm create astro@latest` is the fast path, and the manual install shows what it automates.
- `dev` to work, `build` to produce `dist/`, `preview` to check the build.
- Install the Astro extension in VS Code for the best experience.
