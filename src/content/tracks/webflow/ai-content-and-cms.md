---
title: "AI for content and CMS"
description: "Draft items and copy, then verify."
order: 8
section: "Module 3: Webflow AI"
minutes: 14
level: "Intermediate"
quiz:
  - question: "Who is responsible for published text?"
    options: ["You and the client","The AI","Nobody"]
    answer: 0
    explain: "Review before publishing."
  - question: "What is generated sample content good for?"
    options: ["Testing layouts","Going live unchanged","Legal pages"]
    answer: 0
    explain: "Replace it with real content."
  - question: "What plan point matters for CMS items?"
    options: ["The site plan must include the CMS","The plan must be free","Plans do not matter"]
    answer: 0
    explain: "A basic plan may not."
task: "Generate test items to check your template, then replace them with real ones."
solution: |
  Tested long names and short summaries, then added three real projects
---

AI can fill a collection to test a design and suggest rewrites. Treat every item as a draft and remove anything untrue.

## Worked example

Check drafts before they reach the CMS. Save as `drafts.mjs`:

```js
import { writeFileSync } from 'node:fs';

const drafts = [
  { name: 'Garden care in winter', summary: 'What to cut back and what to leave alone.' },
  { name: 'The best gardeners in town', summary: 'Guaranteed results for 100% of lawns.' },
  { name: 'Watering', summary: '' },
];

// words that make a claim somebody must be able to prove
const claims = /\b(best|guaranteed|number one|award.winning)\b|\d+%/i;

const ready = drafts.filter(({ name, summary }) => {
  const problem = !summary ? 'no summary' : claims.test(`${name} ${summary}`) ? 'claim to check' : null;
  if (problem) console.log(`held back "${name}": ${problem}`);
  return !problem;
});

const cell = (value) => `"${String(value).replaceAll('"', '""')}"`;
writeFileSync('items.csv', ['Name,Summary', ...ready.map((d) => `${cell(d.name)},${cell(d.summary)}`)].join('\n') + '\n');
console.log(`${ready.length} item(s) written to items.csv`);
```

```text
held back "The best gardeners in town": claim to check
held back "Watering": no summary
1 item(s) written to items.csv
```

It writes `items.csv`, which you can import into a collection:

```text
Name,Summary
"Garden care in winter","What to cut back and what to leave alone."
```

The word list catches only the obvious claims. Read every item too.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Importing without reading | Check each item. |
| Invented testimonials | Never publish them. |
| A hundred similar pages | Publish what helps a reader. |

## Key takeaways

- Test with it, do not ship it unread.
- Keep a consistent voice.
- Do not flood a site with thin pages.
