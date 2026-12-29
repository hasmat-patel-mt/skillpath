---
title: "Lights and shadows"
description: "Light a scene so shapes read clearly."
order: 5
section: "Module 2: Make it look good"
minutes: 11
level: "Intermediate"
quiz:
  - question: "Which light brightens everything evenly?"
    options: ["AmbientLight","DirectionalLight","SpotLight"]
    answer: 0
    explain: "It gives no shape by itself."
  - question: "What gives a sun-like direction?"
    options: ["DirectionalLight","AmbientLight","The camera"]
    answer: 0
    explain: "Parallel rays from one side."
  - question: "Why use shadows sparingly?"
    options: ["They cost performance","They are not supported","They remove colour"]
    answer: 0
    explain: "Often a soft fake shadow is enough."
task: "Light a product with a soft fill and one strong side light."
solution: |
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 2);
  key.position.set(2, 3, 4);
  scene.add(key);
---

```js
scene.add(new THREE.AmbientLight(0xffffff, 0.6));

const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(2, 3, 4);
scene.add(key);
```

One fill and one key light already look good. For shadows you turn them on for the renderer, the light, and each object that casts or receives.

## Key takeaways

- Fill plus key.
- Light direction shows form.
- Add shadows last.
