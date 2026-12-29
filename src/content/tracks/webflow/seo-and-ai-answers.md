---
title: "SEO and AI answers"
description: "Clear pages for people, search and assistants."
order: 11
section: "Module 4: Launch"
minutes: 14
level: "Intermediate"
quiz:
  - question: "What does AEO aim at?"
    options: ["Being understood and cited by AI answer tools","Faster typing","Smaller screens"]
    answer: 0
    explain: "Accurate, clear content is the base."
  - question: "Should you apply every automatic suggestion?"
    options: ["No, judge each one","Yes","Only the longest"]
    answer: 0
    explain: "Some are wrong for your site."
  - question: "Can rankings be guaranteed?"
    options: ["No","Yes","Only with AI"]
    answer: 0
    explain: "Be honest with clients."
task: "Set titles, descriptions, headings and alt text, then review any audit results."
solution: |
  Accepted 4 suggestions, rejected 2 that changed the meaning
---

Give each page a title, description and real text. Webflow offers audits and recommendations on some plans. Use them as a checklist, not as orders.

## Worked example

Check a published page from the browser console:

```js
(() => {
  const description = document.querySelector('meta[name=description]')?.content ?? '';
  return {
    title: `${document.title.length} characters: ${document.title || 'MISSING'}`,
    description: description ? `${description.length} characters` : 'MISSING',
    h1: document.querySelectorAll('h1').length,
    imagesWithoutAlt: document.querySelectorAll('img:not([alt])').length,
  };
})();
```

It returns the title and description lengths, the number of `h1` headings and images without `alt`. Aim for one `h1`, and a title and description that are different on every page.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Default titles | Write one for each page. |
| Facts only inside images | Write them as text. |
| Following every recommendation | Judge each one. |

## Key takeaways

- Accuracy first.
- One clear topic per page.
- Measure enquiries, not only traffic.
