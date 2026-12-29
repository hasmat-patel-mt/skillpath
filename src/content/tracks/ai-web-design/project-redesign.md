---
title: "Worked project: redesign a local business"
description: "Improve a real kind of old site without losing what works."
order: 16.3
section: "Module 5: Projects"
minutes: 18
level: "Intermediate"
quiz:
  - question: "What do you do first in a redesign?"
    options: ["Find what visitors need and what already works","Change the colours","Delete every page"]
    answer: 0
    explain: "Audit before design."
  - question: "What must happen to old page addresses?"
    options: ["Redirect them to the new ones","Ignore them","Leave them broken"]
    answer: 0
    explain: "Links and search results still point there."
  - question: "How do you show the improvement?"
    options: ["Before and after with a reason and a measure","Only the new home page","A list of effects"]
    answer: 0
    explain: "Evidence, not taste."
task: "Audit a small business site, redesign the home and contact pages and explain three changes."
solution: |
  Before: phone number in an image, menu as PDF
  After: tap to call, menu as text, hours at the top
---

**Brief:** a family restaurant's old site is hard to use on a phone.

## The thinking

List what people come for: hours, menu, booking, address. Keep what regulars recognise. Fix the biggest obstacles first.

## Build

Hours and booking at the top, the menu as real text, a tap to call link, a map link, then redirects for old addresses.

## Worked example

The things people come for, as real text. Save as `restaurant.html`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<h1>Rose Lane Kitchen</h1>
<p><a href="tel:+910000000000">Call to book: +91 00000 00000</a></p>
<table>
  <caption>Opening hours</caption>
  <tr><th scope="row">Tuesday to Friday</th><td>12:00 to 22:00</td></tr>
  <tr><th scope="row">Saturday and Sunday</th><td>10:00 to 23:00</td></tr>
  <tr><th scope="row">Monday</th><td>Closed</td></tr>
</table>
```

And send old addresses to new ones. On Vercel, save as `vercel.json`:

```json
{
  "redirects": [
    { "source": "/menu.html", "destination": "/menu", "permanent": true },
    { "source": "/book-a-table.php", "destination": "/booking", "permanent": true }
  ]
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Hours as a picture | Use text. |
| A phone number you cannot tap | Use a `tel:` link. |
| Old links that now fail | Redirect them. |

## Key takeaways

- Audit, then design.
- Keep what works.
- Ask the owner before changing their words.
