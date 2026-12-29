---
title: "Icons, images and export"
description: "Get clean assets out of a design."
order: 12
section: "Module 4: Prototype and hand off"
minutes: 13
level: "Beginner"
quiz:
  - question: "Which format suits a simple icon?"
    options: ["SVG","JPG","PDF"]
    answer: 0
    explain: "Sharp at any size."
  - question: "Where is the Export section?"
    options: ["In the right sidebar","In the browser address bar","Only on phones"]
    answer: 0
    explain: "Select a layer and add an export setting."
  - question: "What should a photo usually become for the web?"
    options: ["A compressed format, resized to what is needed","The largest possible PNG","A screenshot"]
    answer: 0
    explain: "Large files slow pages."
task: "Export one icon as SVG and one image at two sizes, then check their file sizes."
solution: |
  Icon: SVG, Copy as SVG also works
  Image: PNG or JPG 1x and 2x, then convert to WebP or AVIF
---

Select a layer, add a setting under **Export** and export. Figma exports PNG, JPG, SVG and PDF. To export many at once use the main menu, **File**, then **Export**.

After export, check that SVGs are small and clean, and let your build tool make modern image formats.

## Worked example

The event picture, delivered for the web:

```html
<picture>
  <source srcset="class.avif" type="image/avif">
  <source srcset="class.webp" type="image/webp">
  <img src="class.jpg" alt="Spices on a kitchen table" width="1200" height="800">
</picture>
```

Export a large JPG or PNG from Figma, then let an image tool make the other two.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A PNG for a photo | Use a photo format. |
| SVG with hidden layers inside | Clean it before use. |
| Exporting text as a picture | Keep text as text. |

## Key takeaways

- SVG for icons and logos.
- Right size, then compress.
- Respect the licence of images and icons.
