---
title: "Accessibility and fallbacks"
description: "Make sure nobody is left with an empty box."
order: 11
section: "Module 4: Ship it"
minutes: 9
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

## Key takeaways

- HTML first, 3D on top.
- Keyboard buttons for camera moves.
- Never autoplay loud or flashing effects.
