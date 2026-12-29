---
title: "Shapes and materials"
description: "Choose what things look like."
order: 4
section: "Module 2: Make it look good"
minutes: 16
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

## Worked example: matte, glossy and metal

The same sphere three times, with only the surface changed:

```js
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf4f6fb);

const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 20);
camera.position.z = 3;

scene.add(new THREE.AmbientLight(0xffffff, 0.8));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(2, 3, 4);
scene.add(key);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

// Metal only looks like metal when there is something to reflect.
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const shape = new THREE.SphereGeometry(0.35, 48, 48); // one shape, used three times
const surfaces = [
  { color: 0x9b2c4a, roughness: 0.9, metalness: 0 }, // matte
  { color: 0x9b2c4a, roughness: 0.15, metalness: 0 }, // glossy
  { color: 0xcfd3dc, roughness: 0.25, metalness: 1 }, // metal
];
surfaces.forEach((settings, i) => {
  const ball = new THREE.Mesh(shape, new THREE.MeshStandardMaterial(settings));
  ball.position.x = (i - 1) * 0.85;
  scene.add(ball);
});

renderer.render(scene, camera);
```

![Three spheres side by side: a matte red one, a glossy red one and a mirror-like metal one](./images/three-materials.png)

- **Roughness** near 1 is matte; near 0 gives sharp highlights.
- **Metalness** 1 reflects its surroundings, so it needs an environment to reflect.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| A black object | `MeshStandardMaterial` needs light. Add lights, or use `MeshBasicMaterial`. |
| Metal looks dark grey | There is nothing to reflect. Set `scene.environment`. |
| An object disappeared | A larger one at the same position is covering it. Move one with `position.x`. |

## Key takeaways

- Reuse geometry and materials.
- Start with few segments.
- Free what you remove.
