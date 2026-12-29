---
title: "Content the client can edit"
description: "Keep text out of the layout."
order: 13
section: "Module 4: Launch and hand over"
minutes: 14
level: "Intermediate"
quiz:
  - question: "Why separate content from layout?"
    options: ["Text can change without breaking the design","It hides the content","It removes the need to test"]
    answer: 0
    explain: "Clients update words, not components."
  - question: "When is a CMS worth it?"
    options: ["When someone other than you updates the site often","For a page that never changes","Never"]
    answer: 0
    explain: "Otherwise files may be enough."
  - question: "What should a content field have?"
    options: ["A clear label and a sensible limit","No name","Room for any code"]
    answer: 0
    explain: "Editors need guidance."
task: "Move one list (menu items or services) into a content collection or CMS and display it."
solution: |
  Ask: Move the menu into an Astro content collection with
  name, price and photo, and keep the design the same.
---

Choose the simplest option that fits:

- **Markdown files** when you make the updates
- A **headless CMS** when the client does

Ask Claude to move repeated content into data, then check the page still looks the same. Try an extra long title and a missing photo.

## Worked example

Move the content into data, then give it awkward values. Save as `products.html`, with any photo of yours named `vanilla.jpg`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  .cards { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(min(14rem, 100%), 1fr)); list-style: none; padding: 0; }
  .cards img, .no-photo { width: 100%; height: auto; aspect-ratio: 4 / 3; }
  .no-photo { display: grid; place-items: center; background: #eee; }
  h3 { overflow-wrap: anywhere; }
</style>

<ul class="cards"></ul>

<script>
  const products = [
    { name: 'Vanilla candle', price: 12, photo: 'vanilla.jpg' },
    { name: 'Supercalifragilisticexpialidociouswinterspicecollection', price: 18, photo: '' },
  ];

  for (const { name, price, photo } of products) {
    const item = document.createElement('li');
    const picture = document.createElement(photo ? 'img' : 'div');
    if (photo) Object.assign(picture, { src: photo, alt: '', width: 400, height: 300 });
    else Object.assign(picture, { className: 'no-photo', textContent: 'Photo coming' });
    const title = Object.assign(document.createElement('h3'), { textContent: name });
    const cost = Object.assign(document.createElement('p'), { textContent: `$${price}` });
    item.append(picture, title, cost);
    document.querySelector('.cards').append(item);
  }
</script>
```

The long name wraps instead of widening the page, and the missing photo leaves a labelled box.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Testing with short names only | Try very long ones. |
| `innerHTML` with edited text | Use `textContent`. |
| A CMS nobody asked for | Choose the simplest thing that fits. |

## Key takeaways

- Design for the content people will really add.
- Fewer fields, clearer labels.
- Show the client how to edit.
