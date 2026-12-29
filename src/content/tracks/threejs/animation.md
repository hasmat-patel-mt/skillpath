---
title: "Animation"
description: "Move objects and play a model's clips."
order: 7
section: "Module 3: Movement and interaction"
minutes: 10
level: "Intermediate"
quiz:
  - question: "Why use the elapsed time instead of adding a fixed step?"
    options: ["Speed stays the same on fast and slow screens","It uses less colour","It loads models"]
    answer: 0
    explain: "Screens refresh at different rates."
  - question: "What plays animations stored in a model?"
    options: ["AnimationMixer","GridHelper","Raycaster"]
    answer: 0
    explain: "Update it each frame."
  - question: "What should motion respect?"
    options: ["The reduced motion setting","The server time","The tab title"]
    answer: 0
    explain: "Show a still view instead."
task: "Float an object gently, and stop it when the visitor asks for reduced motion."
solution: |
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm) mesh.position.y = Math.sin(time / 800) * 0.05;
---

```js
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

renderer.setAnimationLoop((time) => {
  if (!calm) mesh.rotation.y = time / 1500;
  renderer.render(scene, camera);
});
```

For a model with clips, make an `AnimationMixer`, play a clip and update the mixer with the time passed each frame.

## Key takeaways

- Base movement on time.
- Slow and small often looks best.
- Offer a still version.
