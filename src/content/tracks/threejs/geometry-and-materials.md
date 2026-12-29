---
title: "Shapes and materials"
description: "Choose what things look like."
order: 4
section: "Module 2: Make it look good"
minutes: 10
level: "Beginner"
quiz:
  - question: "Which material ignores lights?"
    options: ["MeshBasicMaterial","MeshStandardMaterial","None of them"]
    answer: 0
    explain: "Standard material needs light to be seen."
  - question: "What do roughness and metalness control?"
    options: ["How the surface reflects light","The file size","The camera"]
    answer: 0
    explain: "On the standard material."
  - question: "What should you do with a geometry you no longer need?"
    options: ["Call dispose on it","Ignore it forever","Rename it"]
    answer: 0
    explain: "It frees graphics memory."
task: "Make three shapes: matte, shiny and metal."
solution: |
  new THREE.MeshStandardMaterial({ color: 0x9b2c4a, roughness: 0.9 })
  new THREE.MeshStandardMaterial({ color: 0x9b2c4a, roughness: 0.1 })
  new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 1, roughness: 0.3 })
---

A **geometry** is the shape: box, sphere, plane, torus. A **material** is the surface.

```js
const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.2, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0x2358da, roughness: 0.4 }),
);
scene.add(sphere);
```

A standard material looks black until you add light: the next lesson.

## Key takeaways

- Reuse geometry and materials.
- Start with few segments.
- Free what you remove.
