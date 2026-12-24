---
title: "Web performance"
description: "Measure what users feel, then fix the biggest problem."
order: 15
minutes: 13
level: "Advanced"
quiz:
  - question: "What does Largest Contentful Paint measure?"
    options: ["When the main content appears", "How large the CSS file is", "How many clicks a page needs"]
    answer: 0
    explain: "A good value is 2.5 seconds or less."
  - question: "What prevents a page jumping while it loads?"
    options: ["Width and height on images", "A larger font on headings", "More scripts in the head"]
    answer: 0
    explain: "The browser can keep the space before the image arrives."
  - question: "What should you do first about a slow page?"
    options: ["Measure it to find the cause", "Rewrite it in another framework", "Remove every image from it"]
    answer: 0
    explain: "Guessing often fixes the wrong thing."
task: "Run Lighthouse on a page, pick the largest problem, fix only that and run it again."
solution: |
  Typical fixes: resize and compress the largest image, add width and
  height, lazy-load images below the screen, remove unused JavaScript.
---

Speed is part of usability, most of all on an ordinary phone.

## Core Web Vitals

| Measure | Question | Good |
|---|---|---|
| LCP | When does the main content show? | 2.5 s or less |
| INP | How quickly does it respond? | 200 ms or less |
| CLS | How much does it jump? | 0.1 or less |

## Common fixes

```html
<img src="room-800.webp" srcset="room-400.webp 400w, room-800.webp 800w"
     sizes="(min-width: 48rem) 50vw, 100vw" width="800" height="500" alt="Meeting room">
<img src="map.webp" width="600" height="400" loading="lazy" alt="Map of the office">
<link rel="preload" href="/fonts/body.woff2" as="font" type="font/woff2" crossorigin>
```

Do not lazy-load the main image at the top. It delays LCP.

## Scripts

Long tasks block clicks. Send less JavaScript, split it by page and load extras later.

## Measure both ways

**Lab** tools such as Lighthouse and DevTools help you debug. **Field** data from real visitors tells you whether it matters.

## Key takeaways

- Measure, fix the biggest thing, measure again.
- Images and scripts are the usual causes.
- Test on a slow phone and network.
