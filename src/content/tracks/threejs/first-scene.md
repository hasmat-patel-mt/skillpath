---
title: "Your first scene"
description: "Install Three.js with Vite and draw a spinning cube."
order: 2
section: "Module 1: A first scene"
minutes: 15
level: "Beginner"
quiz:
  - question: "What draws the scene from the camera's view?"
    options: ["The renderer","The mesh","The material"]
    answer: 0
    explain: "It writes to a canvas element."
  - question: "What is a mesh?"
    options: ["A geometry plus a material","A type of camera","A CSS grid"]
    answer: 0
    explain: "Shape and surface."
  - question: "Which method runs your drawing each frame?"
    options: ["setAnimationLoop","setTimeout once","addCube"]
    answer: 0
    explain: "The docs prefer it to your own requestAnimationFrame loop."
task: "Draw the cube, then change its size, colour and spin speed."
solution: |
  new THREE.BoxGeometry(0.4, 0.4, 0.4)
  new THREE.MeshBasicMaterial({ color: 0x2358da })
  mesh.rotation.y = time / 500;
---

```bash
npm create vite@latest my-3d -- --template vanilla
cd my-3d
npm install three
npm run dev
```

```js
import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.01, 10);
camera.position.z = 1;

const mesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.2, 0.2, 0.2),
  new THREE.MeshNormalMaterial(),
);
scene.add(mesh);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setAnimationLoop((time) => {
  mesh.rotation.x = time / 2000;
  mesh.rotation.y = time / 1000;
  renderer.render(scene, camera);
});
document.body.appendChild(renderer.domElement);
```

Replace the contents of `src/main.js` with this.

## What you should see

![A small purple and green cube spinning on a black background](./images/spinning-cube.png)

The colours come from `MeshNormalMaterial`: each face is coloured by the direction it points, so it needs no light.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| An empty black page | The camera is inside the object. Keep `camera.position.z = 1`. |
| Nothing at all | The canvas was never added. Check the last line, `appendChild`. |
| A white edge and scroll bars | The browser’s default margin. Add `<style>body { margin: 0 }</style>` to `index.html`. |

## Key takeaways

- Scene, camera, renderer, mesh.
- Move the camera back or you are inside the object.
- Rotation is measured in radians.
