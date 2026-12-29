---
title: "CMS collections"
description: "Model content once, design it once."
order: 4
section: "Module 1: Foundations"
minutes: 15
level: "Beginner"
quiz:
  - question: "What is a collection?"
    options: ["A content type with fields, such as blog posts","A colour palette","A folder of fonts"]
    answer: 0
    explain: "Each item fills the same template."
  - question: "What shows collection items on a page?"
    options: ["A collection list","An iframe","A form"]
    answer: 0
    explain: "Bind fields to elements."
  - question: "What should you test?"
    options: ["Long titles, missing images and empty lists","Only perfect items","Nothing"]
    answer: 0
    explain: "Editors add messy content."
task: "Make a projects collection with a list page and a template page."
solution: |
  Fields: name, summary, image, alt text, date, link
---

Decide the fields first, then design one template. Add helpful field names and limits for the people who will edit.

## Worked example

Plan the fields and their limits:

| Field | Type | Limit |
|---|---|---|
| Title | Plain text | 60 characters |
| Summary | Plain text | 150 characters |
| Tag | Option | May be empty |
| Image | Image | With alt text |

Then make the template survive bad values. Try it as `cms-card.html`:

```html
<style>
  .post { max-width: 18rem; }
  .post-title { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; overflow-wrap: anywhere; }
  .post-tag:empty { display: none; }
</style>

<article class="post">
  <span class="post-tag"></span>
  <h3 class="post-title">A very long title that an editor typed because nothing told them to stop, and it keeps going</h3>
</article>
```

The long title stops after two lines and the empty tag takes no space. In Webflow you can also hide an element with conditional visibility.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Designing with perfect sample text | Try very long and empty values. |
| No help text for editors | Explain each field. |
| One rich text field for everything | Separate the fields. |

## Key takeaways

- Structure before design.
- Include alt text fields.
- CMS needs a plan that includes it.
