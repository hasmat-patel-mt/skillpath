# Asset standard

**Icons come from [Iconoir](https://iconoir.com/) (MIT licence). Images, illustrations and Lottie animations come from [IconScout](https://iconscout.com/).**

Not covered: styling drawn in CSS (gradients, shapes, chevrons), content that editors upload to Sanity, and the course characters.

**The logo** (chosen 2026-12-31) is our own drawing too: the graduate, a blue character in a graduation cap. `tools/characters/render.mjs logo` makes `src/assets/brand/logo.webp`; `public/favicon.svg` is its flat version, for very small places.

**Course characters** (`src/assets/characters`) are our own drawings, asked for on 2026-12-31 instead of IconScout art. `tools/characters/render.mjs` makes them; change a character there, never by hand. They share a soft fuzzy style with mascots such as ChatGPT's dots, which belong to OpenAI: do not copy another company's character or its mix of shape and accessories.

## Getting an asset

1. Use the IconScout connector (MCP) or download by hand from the site. Do not scrape the site or save preview images: its terms forbid automated access.
2. Check the licence before downloading. Prefer free assets with no attribution required. Ask before using a premium one, or one that needs credit.
3. If an asset needs credit, add the creator's name to the site footer in the same change.
4. Add a row to the log below.

The free account has a daily download limit. If it is reached, wait until the next day; do not substitute another source.

## Choosing

| Need | IconScout type | Format | Keep it in |
|---|---|---|---|
| UI icons | Iconoir, through `astro-icon` (`iconoir:name`) | SVG | `@iconify-json/iconoir` package |
| Animations | Lottie | JSON | `public/animations/` |

- Name files by what they do (`module-content.json`), not by the download name.
- Recolour to the site's colours where it helps. The brand blue is `#2358da`.
- Play animations with `src/components/Lottie.astro`. Do not add a second player.
- Do not use brand logos or mascots. One exception, asked for on 2026-12-31: the technology logos in the home page phone (`src/components/home/TechLogo.astro`), used only to name the course that teaches that technology. Do not recolour them into our own palette or use them as decoration.
- A logo or trademark needs its licence confirmed first: stock licences often do not allow it.

## Log

All entries below are free with no attribution required, as IconScout's search results showed on 2026-12-14.

| File | IconScout slug | Creator | Changed |
|---|---|---|---|
| `src/assets/brand/logo.webp`, `public/favicon.svg`, `public/favicon.ico`, the mark in `public/og.png` | The graduate, drawn by us | Our own | Flat version for the tab icon |
| `public/animations/book.json`, `module-foundations.json` | `book-13843407` | Meetanshi Technologies | No |
| `public/animations/success-check.json` | `success-check-16452920` | Afrita Rusmawati | Recoloured |
| `public/animations/module-building.json` | `layer-13843422` | Meetanshi Technologies | No |
| `public/animations/module-content.json` | `data-storage-19627409` | Ariadi Ahmad | No |
| `public/animations/module-interactivity.json` | `thunder-19124173` | Agung Setya | No |
| `public/animations/module-cms.json` | `cloud-check-9322654` | Silvia Porcu | Recoloured |
| `src/assets/icons/arrow-right.svg` | Iconoir `arrow-right` | Iconoir (MIT) | No |
| JavaScript logo in `src/components/home/TechLogo.astro` | Community JavaScript logo, requested for the home page | Not from IconScout or Iconoir | No |
| WordPress logo in `src/components/home/TechLogo.astro` | `wp-admin/images/wordpress-logo.svg` from WordPress core | WordPress Foundation trademark | No |
| React and React Native logo in `TechLogo.astro` | The React atom, drawn in code from its circle and three ellipses | Meta trademark | React Native's sits on a dark tile |
| TypeScript logo in `TechLogo.astro` | Shape written in code; compared by eye with typescriptlang.org/branding | Microsoft trademark | No |
| Next.js symbol in `TechLogo.astro` | Shape written in code; compared by eye with vercel.com/geist/brands | Vercel trademark | No |
| `src/assets/characters/*.webp` (25 files) | Drawn in code by `tools/characters/render.html` | Our own | No |

To confirm before publishing: the download link for `cloud-check-9322654` had `premium` in its path, although it is listed as free.

To confirm before publishing: each owner's brand rules for the six logos in `TechLogo.astro`. They have not been read in full.

## Not yet on this standard

- Nothing for icons: all of them are Iconoir.
