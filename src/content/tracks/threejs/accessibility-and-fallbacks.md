---
title: "Accessibility and fallbacks"
description: "Make sure nobody is left with an empty box."
order: 11
section: "Module 4: Ship it"
minutes: 15
level: "Intermediate"
quiz:
  - question: "Can a screen reader read what is inside a canvas?"
    options: ["No, describe it in HTML","Yes, automatically","Only the colours"]
    answer: 0
    explain: "A canvas is a picture to assistive technology."
  - question: "What if 3D is not available?"
    options: ["Show an image and the same information","Show nothing","Reload forever"]
    answer: 0
    explain: "Graphics can be disabled or fail."
  - question: "Should text live inside the 3D scene?"
    options: ["Keep important text in HTML","Yes, all of it","Only prices"]
    answer: 0
    explain: "HTML text can be read, searched and resized."
task: "Add a fallback image, a description and keyboard controls for your viewer."
solution: |
  try { new THREE.WebGLRenderer() } catch { show the image }
  Description under the canvas, buttons: turn left, turn right, reset
---

Wrap the start of the scene in `try`, show a picture if it fails, and describe what the 3D view shows.

## Worked example: a picture when 3D is not available

This uses `scene.js` from the performance lesson. Replace `chair.png` with a picture of your own product.

```html
<div id="viewer" style="height:300px"></div>
```

```js
const holder = document.querySelector('#viewer');
const has3D = Boolean(document.createElement('canvas').getContext('webgl2'));

if (has3D) {
  const { startScene } = await import('./scene.js');
  startScene(holder).resume();
} else {
  holder.innerHTML = '<img src="/chair.png" alt="A wooden chair with four legs and a straight back">';
}
```

To test it in Chrome, start the browser with 3D turned off, using the `--disable-3d-apis` flag, and check that the picture and its description appear.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A canvas with no text alternative | Give the same information in HTML. |
| Camera moves only by dragging | Add buttons. |
| No fallback when 3D fails | Show a picture with a description. |

## Key takeaways

- HTML first, 3D on top.
- Keyboard buttons for camera moves.
- Never autoplay loud or flashing effects.
