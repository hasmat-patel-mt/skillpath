---
title: "Capstone: a 3D product page"
description: "A viewer that is fast, clear and usable by everyone."
order: 13
section: "Module 4: Ship it"
minutes: 30
level: "Intermediate"
quiz:
  - question: "What shows a finished project?"
    options: ["It loads quickly, works on phones and has a fallback","The most effects","A very large model"]
    answer: 0
    explain: "Quality over spectacle."
  - question: "What belongs in the write-up?"
    options: ["Choices, file sizes and what you improved","Only the code","A list of themes"]
    answer: 0
    explain: "Show your judgment."
  - question: "Whose model may you publish?"
    options: ["One you made or are licensed to use","Any you can download","A competitor's"]
    answer: 0
    explain: "Respect licences."
task: "Publish a product page with a model viewer, colour choices, a fallback and a short case study."
solution: |
  Checklist: resize, pixel ratio cap, loading state, reduced motion,
  keyboard buttons, fallback image, licence credit
---

Pick one object: a chair, a mug, a keyboard. Add colour options with HTML buttons.

## Worked example

Colour buttons for the product. They are real buttons, so keyboards and screen readers can use them:

```html
<div data-colours role="group" aria-label="Wood colour"></div>
```

```js
// material is the chair's material from your scene
const COLOURS = { Ash: 0xd6c3a3, Walnut: 0x5c4033, Black: 0x222222 };
const holder = document.querySelector('[data-colours]');

for (const [name, value] of Object.entries(COLOURS)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = name;
  button.setAttribute('aria-pressed', String(name === 'Ash'));
  button.addEventListener('click', () => {
    material.color.setHex(value);
    for (const other of holder.children) other.setAttribute('aria-pressed', String(other === button));
  });
  holder.append(button);
}
```

## It is done when

1. The page is useful before the model arrives
2. The colours work with a keyboard
3. It runs smoothly on a mid-range phone
4. A picture appears when 3D is not available
5. You know how much it downloads

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Several objects, none finished | Finish one. |
| A model of many megabytes | Simplify and compress it. |
| Testing only on your own computer | Try a real phone and a slow connection. |

## Key takeaways

- One object, done well.
- Measure load size.
- Publish it.
