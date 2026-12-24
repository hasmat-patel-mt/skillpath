---
title: Images & assets
description: Optimize images with astro:assets and know when to use public/ instead.
module: content
order: 3
minutes: 7
level: Intermediate
quiz:
  - question: Why prefer <Image /> from astro:assets over a plain <img>?
    options:
      - It optimizes the file and prevents layout shift
      - It adds a click-to-zoom viewer to every image on the page
      - It loads images with JavaScript once the page has finished
      - It stores a copy of each image in the visitor's browser
    answer: 0
  - question: Where should images you want Astro to optimize live?
    options:
      - public/, so the files keep their names
      - src/ (for example src/assets/)
      - node_modules/
      - dist/, where the build writes its output
    answer: 1
    explain: Files in src can be imported, processed and hashed. Files in public are served untouched.
  - question: What attribute should always be set for meaningful images?
    options:
      - alt
      - id
      - lang
      - rel
    answer: 0
---

Images are usually the heaviest part of a page. Astro can resize, compress and convert them for you at build time.

## Two places for assets

| Location | Behaviour | Use for |
| --- | --- | --- |
| `src/assets/` | Imported, optimized, hashed file names | Photos, illustrations, anything in your content |
| `public/` | Copied as-is, referenced by URL | Favicons, `robots.txt`, files that must keep their name |

## The Image component

Import the image and pass it to `<Image />`:

```astro
---
import { Image } from 'astro:assets';
import hero from '../assets/hero.jpg';
---

<Image src={hero} alt="A telescope pointed at the night sky" />
```

Astro reads the file's dimensions, writes `width` and `height` attributes (which prevents layout shift), and serves an optimized version, converting to WebP by default.

Control the output:

```astro
<Image src={hero} width={800} format="avif" quality={70} alt="..." />
```

## Responsive images with Picture

`<Picture />` generates several formats so the browser picks the best one it supports:

```astro
---
import { Picture } from 'astro:assets';
import hero from '../assets/hero.jpg';
---

<Picture src={hero} formats={['avif', 'webp']} alt="..." />
```

## Remote images

Images from another domain must be allowed in your config, or given explicit dimensions:

```js
// astro.config.mjs
export default defineConfig({
  image: {
    domains: ['images.example.com'],
  },
});
```

```astro
<Image src="https://images.example.com/cat.jpg" width={600} height={400} alt="A cat" />
```

## Images in Markdown

Relative paths in Markdown are optimized too:

```markdown
![A nebula](../../assets/nebula.png)
```

## Good habits

- Always write a meaningful `alt` (use `alt=""` for purely decorative images).
- Give above-the-fold images `loading="eager"`; the rest lazy-load by default.
- Keep originals reasonably sized. Astro shrinks them, but it can't invent detail.

## Key takeaways

- Put images in `src/`, import them, and render with `<Image />` or `<Picture />`.
- `public/` is for files that must be served unchanged.
- Remote images need `image.domains` (or explicit dimensions).
