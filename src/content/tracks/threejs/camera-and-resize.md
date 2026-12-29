---
title: "Camera and screen sizes"
description: "Keep the scene sharp and correctly shaped."
order: 3
section: "Module 1: A first scene"
minutes: 15
level: "Beginner"
quiz:
  - question: "The scene looks stretched after resizing. What is missing?"
    options: ["Updating the camera aspect and projection matrix","A new cube","A CSS reset"]
    answer: 0
    explain: "The camera must know the new shape."
  - question: "Why cap the pixel ratio?"
    options: ["Very high ratios cost a lot of work for little gain","It is required by HTML","It changes colours"]
    answer: 0
    explain: "Phones often report 3 or more."
  - question: "What does the first camera number mean?"
    options: ["Field of view in degrees","Distance in metres","Frame rate"]
    answer: 0
    explain: "Larger shows more, with more distortion."
task: "Put the canvas inside a box on the page and make it follow the box size."
solution: |
  const box = document.querySelector('#stage');
  new ResizeObserver(() => resize(box.clientWidth, box.clientHeight)).observe(box);
---

```js
function resize(width, height) {
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(width, height);
}

addEventListener('resize', () => resize(innerWidth, innerHeight));
resize(innerWidth, innerHeight);
```

## Worked example: fill a box, not the window

Most scenes sit inside a page. Give the box a height in `index.html`, then watch the box itself:

```html
<div id="stage" style="height: 60vh"></div>
```

```js
import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf4f6fb);
const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 20);
camera.position.z = 2;
scene.add(new THREE.AmbientLight(0xffffff, 0.8));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(2, 3, 4);
scene.add(key);
const mesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.6, 0.6, 0.6),
  new THREE.MeshStandardMaterial({ color: 0x2358da }),
);
mesh.name = 'cube';
scene.add(mesh);

const stage = document.querySelector('#stage'); // <div id="stage" style="height: 60vh"></div>
const renderer = new THREE.WebGLRenderer({ antialias: true });
stage.appendChild(renderer.domElement);

// Runs once at the start, then whenever the box changes size.
new ResizeObserver(() => {
  const { clientWidth: width, clientHeight: height } = stage;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.render(scene, camera);
}).observe(stage);
```

Drag the browser narrower: the cube keeps its shape and stays sharp.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| A stretched cube | `updateProjectionMatrix()` is missing after changing `aspect`. |
| No canvas at all | The box has no height. Give it one in CSS. |
| A blurry picture on phones | Set the pixel ratio before the size, capped at 2. |

## Key takeaways

- Aspect, projection matrix, size.
- Cap the pixel ratio.
- Check on a real phone.
