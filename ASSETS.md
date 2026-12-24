# Asset standard

**Every image, illustration, Lottie animation and icon in this project comes from [IconScout](https://iconscout.com/).**

Not covered: styling drawn in CSS (gradients, shapes, chevrons), and content that editors upload to Sanity.

## Getting an asset

1. Use the IconScout connector (MCP) or download by hand from the site. Do not scrape the site or save preview images: its terms forbid automated access.
2. Check the licence before downloading. Prefer free assets with no attribution required. Ask before using a premium one, or one that needs credit.
3. If an asset needs credit, add the creator's name to the site footer in the same change.
4. Add a row to the log below.

The free account has a daily download limit. If it is reached, wait until the next day; do not substitute another source.

## Choosing

| Need | IconScout type | Format | Keep it in |
|---|---|---|---|
| UI icons | Icon, Phosphor family only | SVG | `src/assets/icons/` |
| Illustrations | Illustration, one creator per set | SVG | `src/assets/illustrations/` |
| Animations | Lottie | JSON | `public/animations/` |

- Name files by what they do (`module-content.json`), not by the download name.
- Recolour to the site's colours where it helps. The brand blue is `#2358da`.
- Play animations with `src/components/Lottie.astro`. Do not add a second player.
- Do not use brand logos or mascots.
- A logo or trademark needs its licence confirmed first: stock licences often do not allow it.

## Log

All entries below are free with no attribution required, as IconScout's search results showed on 2026-12-14.

| File | IconScout slug | Creator | Changed |
|---|---|---|---|
| `src/assets/brand-star.svg`, `public/favicon.svg`, `public/favicon.ico`, the mark in `public/og.png` | `star-3610245` | Phosphor Icons | Colour; rounded square added |
| `public/animations/book.json`, `module-foundations.json` | `book-13843407` | Meetanshi Technologies | No |
| `public/animations/success-check.json` | `success-check-16452920` | Afrita Rusmawati | Recoloured |
| `public/animations/module-building.json` | `layer-13843422` | Meetanshi Technologies | No |
| `public/animations/module-content.json` | `data-storage-19627409` | Ariadi Ahmad | No |
| `public/animations/module-interactivity.json` | `thunder-19124173` | Agung Setya | No |
| `public/animations/module-cms.json` | `cloud-check-9322654` | Silvia Porcu | Recoloured |
| `src/assets/icons/arrow-right.svg` | `arrow-right-3601684` | Phosphor Icons | Colour (`currentColor`) |

To confirm before publishing: the download link for `cloud-check-9322654` had `premium` in its path, although it is listed as free.

## Not yet on this standard

- **UI icons:** the `ph:` icons come from the `@iconify-json/ph` npm package through `astro-icon`, not from IconScout. They are the same Phosphor family. Do not add new ones; replace them as IconScout files are downloaded.
