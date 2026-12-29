---
title: "Be found: search and AI answers"
description: "Clear pages that people and machines can read."
order: 15
section: "Module 4: Launch and hand over"
minutes: 13
level: "Intermediate"
quiz:
  - question: "What helps both search engines and AI assistants?"
    options: ["Clear, accurate text with sensible headings","Hidden keywords","Text inside images only"]
    answer: 0
    explain: "Readable pages are easier to use."
  - question: "Can anyone promise a first place result?"
    options: ["No","Yes, with AI","Yes, with more pages"]
    answer: 0
    explain: "Be wary of guarantees."
  - question: "What should each page have?"
    options: ["Its own title and description","The same title as every page","No heading"]
    answer: 0
    explain: "They tell pages apart."
task: "Write a title and description for each page and check that key facts are in real text."
solution: |
  Order: Order a custom cake in [area] | [Name]
  Description: what, where, how much notice, how to order
---

- One clear title and description per page
- Headings in order
- Key facts as text: what, where, price, hours, contact
- A sitemap, and structured data that matches what is on the page
- Fast, accessible pages

Do not publish piles of generated pages that say nothing new.

## Worked example

The head of a local business page. Save as `head.html`:

```html
<title>Rose Lane Bakery: bread and cakes in Pune</title>
<meta name="description" content="Sourdough, cakes and coffee on Rose Lane. Open Tuesday to Sunday, 8am to 6pm.">
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "name": "Rose Lane Bakery",
    "address": { "@type": "PostalAddress", "streetAddress": "14 Rose Lane", "addressLocality": "Pune" },
    "openingHours": "Tu-Su 08:00-18:00",
    "telephone": "+91 00000 00000"
  }
</script>
```

The structured data must say what the page says. Check it with Google’s Rich Results Test after publishing.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| The same title on every page | Write one for each. |
| Hours only in an image | Write them as text. |
| Structured data for things not on the page | Keep them matching. |

## Key takeaways

- Write for the visitor first.
- Keep facts up to date.
- Measure visits and enquiries, not guesses.
