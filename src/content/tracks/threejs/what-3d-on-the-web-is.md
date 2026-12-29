---
title: "3D on the web"
description: "What WebGL and Three.js do, and when 3D helps."
order: 1
section: "Module 1: A first scene"
minutes: 12
level: "Beginner"
quiz:
  - question: "What is Three.js?"
    options: ["A JavaScript library that makes 3D in the browser easier","A 3D modelling program","A CSS framework"]
    answer: 0
    explain: "It sits on top of the browser's graphics features."
  - question: "When does 3D help?"
    options: ["When it shows or explains something better than a picture","On every page","Instead of text"]
    answer: 0
    explain: "It costs loading time and battery."
  - question: "What are the three basics of a scene?"
    options: ["Scene, camera and renderer","Head, body and footer","Model, view and database"]
    answer: 0
    explain: "Plus the objects you add."
task: "Find three sites that use 3D. For each, write what it adds and what it costs."
solution: |
  Product viewer: lets you turn the item. Cost: large download
  Background shapes: decoration only. Cost: battery
---

The browser can draw 3D with the graphics card. **Three.js** gives you scenes, cameras, shapes and lights so you do not write low level code.

## Good uses

Product viewers, data and place explanations, a memorable hero, small games.

## Poor uses

Decoration that delays the content or moves while people read.

## Worked example

A product page that works first, and gets 3D second. Start with plain HTML:

```html
<main>
  <h1>Wooden chair</h1>
  <div id="viewer">
    <img src="/chair.png" alt="A wooden chair with four legs and a straight back">
  </div>
  <p>Solid ash. Seat height 45 cm.</p>
  <button type="button">Add to basket</button>
</main>
```

The 3D view will later replace the picture inside `#viewer`. The name, facts and button never depend on it.

| Ask | If the answer is no |
|---|---|
| Does turning the object help someone decide? | Use good photographs. |
| Do you have a model of it? | Count the cost of making one first. |
| Is the page useful before it loads? | Fix that before adding 3D. |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Text drawn inside the 3D scene | Keep words in HTML, where they can be read and searched. |
| A blank page while loading | Show a still picture first. |
| Motion that will not stop | Let people stop it, and respect reduced motion. |

## Key takeaways

- 3D should earn its weight.
- Text and buttons stay in HTML.
- Always have a still fallback.
