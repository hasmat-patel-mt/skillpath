---
title: "Product pictures with Magnific"
description: "Improve real photos without misleading anyone."
order: 11.1
section: "Module 3: Build it"
minutes: 15
level: "Intermediate"
quiz:
  - question: "What must a product picture still show?"
    options: ["The product as it really is","A nicer product than you sell","Any similar product"]
    answer: 0
    explain: "Changing colour, size or features misleads buyers."
  - question: "Where should you start?"
    options: ["With a real photo of the product","With no reference","With a competitor's photo"]
    answer: 0
    explain: "It keeps the result truthful."
  - question: "What helps repeat a product across scenes?"
    options: ["A custom object trained from several photos","A new prompt each time","A bigger screen"]
    answer: 0
    explain: "Check each result against the real item."
task: "Photograph an object, then make a clean background version and one in a setting. Compare both with the real item."
solution: |
  Background replaced, light adjusted
  Rejected one image: the handle shape had changed
---

In Magnific's **Image Editor** you can edit by prompt, retouch, insert objects, expand or crop, change the camera angle and adjust light and colour. Its **Image Generator** can learn a custom object from several photos.

## Workflow

1. Shoot a sharp photo in soft light
2. Clean the background
3. Make the crops the site needs
4. Compare with the real product
5. Export, compress and write alt text

Each step may use credits. Feature names change, so see the [documentation](https://www.magnific.com/ai/docs).

## Worked example

Give the browser three sizes and let it choose. Save as `product.html`, with your own picture saved in three sizes:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  img { display: block; max-width: 100%; height: auto; }
</style>

<img
  src="mug-800.jpg"
  srcset="mug-400.jpg 400w, mug-800.jpg 800w, mug-1600.jpg 1600w"
  sizes="(max-width: 600px) 100vw, 400px"
  width="800"
  height="800"
  alt="Blue glazed mug with a wide handle, 350 ml"
>
```

In Chrome it picked `mug-400.jpg` on a 360px screen, `mug-800.jpg` on a sharp 360px screen and `mug-400.jpg` on a desktop, where the picture is shown 400px wide.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| The edit changed the product | Compare with the real one. |
| One huge file for every screen | Use `srcset`. |
| `alt="product image"` | Say what it is. |

## Key takeaways

- Real product first.
- Reject anything that changed it.
- Check your licence.
