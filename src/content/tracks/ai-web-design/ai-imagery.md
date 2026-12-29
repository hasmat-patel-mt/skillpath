---
title: "AI imagery you can use for clients"
description: "Consistent pictures, honest use and licence checks."
order: 11
section: "Module 3: Build it"
minutes: 15
level: "Intermediate"
quiz:
  - question: "For client work, what should you check first?"
    options: ["That your plan allows commercial use, and the client agrees","The file name","The monitor size"]
    answer: 0
    explain: "Terms differ between free and paid plans."
  - question: "May you show an AI face as a real customer?"
    options: ["No","Yes","Only on the home page"]
    answer: 0
    explain: "It misleads visitors."
  - question: "What keeps a set of images consistent?"
    options: ["The same direction for light, colour, angle and crop","A different style each time","Larger files"]
    answer: 0
    explain: "Write an image brief and reuse it."
task: "Write an image brief and create three matching images. Record the tool, date and prompt for each."
solution: |
  Brief: soft window light, cream background, 45 degree angle, square crop
  Log: tool, plan, date, prompt, where it is used
---

Tools such as **Magnific** can generate and improve pictures.

## Rules

- Use real photos where people need to trust what they see: your product, your team, your premises.
- Magnific says paid plans include a commercial licence for AI content and free plans are for personal use. Its pages are not fully consistent about free plans, so read the current [terms](https://www.magnific.com/ai/docs/ai-content-and-copyright).
- A licence is not the same as owning copyright.
- Do not copy a brand, a living artist's style or a real person.

Compress images and write honest alt text.

## Worked example

Find the pictures that are too heavy. Save as `big-images.mjs`:

```js
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const folder = process.argv[2] ?? '.';
const limit = 200 * 1024; // 200 KB, adjust for your site

const big = readdirSync(folder, { recursive: true })
  .filter((name) => /\.(jpe?g|png|webp|avif|gif)$/i.test(name))
  .map((name) => ({ name, size: statSync(join(folder, name)).size }))
  .filter((file) => file.size > limit)
  .sort((a, b) => b.size - a.size);

for (const { name, size } of big) console.log(`${Math.round(size / 1024)} KB  ${name}`);
console.log(`${big.length} image(s) over ${limit / 1024} KB`);
```

Run it on your images folder, such as `node big-images.mjs public`. On a practice folder it printed:

```text
900 KB  hero.png
350 KB  team.jpg
2 image(s) over 200 KB
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Publishing the generator’s full size file | Resize and compress. |
| A made-up picture of the real team | Use a photograph. |
| No record of licences | Note where each image came from. |

## Key takeaways

- One image brief for the whole site.
- Keep a record of what you made.
- Never pass off invented pictures as real.
