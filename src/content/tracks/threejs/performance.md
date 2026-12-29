---
title: "Performance"
description: "Keep it smooth on ordinary phones."
order: 10
section: "Module 4: Ship it"
minutes: 11
level: "Intermediate"
quiz:
  - question: "What usually helps most?"
    options: ["Smaller models and textures","More lights","A higher pixel ratio"]
    answer: 0
    explain: "Less data and less work."
  - question: "When should drawing stop?"
    options: ["When the scene is off screen or hidden","Never","Only on desktop"]
    answer: 0
    explain: "Save battery."
  - question: "When should the 3D code load?"
    options: ["After the main content, when it is needed","Before any text","Twice"]
    answer: 0
    explain: "Use a dynamic import."
task: "Load the scene only when it scrolls into view and pause it when it leaves."
solution: |
  const io = new IntersectionObserver(([e]) =>
    renderer.setAnimationLoop(e.isIntersecting ? draw : null));
  io.observe(renderer.domElement);
---

## Checklist

- Compress models and textures
- Reuse geometry and materials
- Cap the pixel ratio
- Few lights, few shadows
- Stop the loop off screen
- Import the 3D code when needed

```js
const { startScene } = await import('./scene.js');
```

## Key takeaways

- Test on a mid-range phone.
- The page must be usable before the scene loads.
- Measure before and after.
