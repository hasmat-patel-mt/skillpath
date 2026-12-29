---
title: "Choosing and using imagery"
description: "Pick pictures that help, and handle them well."
order: 4.5
minutes: 11
level: "Beginner"
quiz:
  - question: "What is the first question to ask about an image?"
    options: ["What does it help the visitor understand or decide?","Is it large?","Does it have a filter?"]
    answer: 0
    explain: "A picture without a job is noise."
  - question: "Text sits on a busy photo. What helps?"
    options: ["A darker overlay or a plain area behind the text","Smaller text","More colours"]
    answer: 0
    explain: "Contrast still applies."
  - question: "What must you check before using a picture from the web?"
    options: ["The licence","The file name","The date you saw it"]
    answer: 0
    explain: "Finding it does not give you the right to use it."
task: "Choose three images for one page. For each, write its job, its licence, its crop on a phone and its alt text."
solution: |
  Hero: shows the product in use. Licence: own photo. Phone crop: keep hands
  Alt: Baker piping a name onto a birthday cake
---

## Choose

- Real photos of the real product, people and place beat generic stock
- Pick one style: light, colour, angle and distance
- Show the thing people want to judge

## Compose

Give the subject space, keep the important part where crops will not cut it, and check the phone version.

## Deliver

Right size, compressed, with `width`, `height` and alt text. Decorative pictures get empty alt text.

## Worked example

A food photo and a decoration, written correctly:

```html
<img src="paneer-wrap.jpg" width="640" height="480"
     alt="Paneer wrap cut in half, showing peppers and green chutney">
<img src="leaf-divider.svg" width="200" height="12" alt="">
```

The first says what a buyer wants to know. The second is decoration, so its `alt` is empty and screen readers skip it.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Stock photos of different food | Show what people will get. |
| `alt="image"` | Say what it shows, or leave it empty. |
| A 4000 pixel file for a small box | Resize and compress it. |

## Key takeaways

- Every image has a job.
- Consistent beats impressive.
- Licence and alt text are part of the design.
