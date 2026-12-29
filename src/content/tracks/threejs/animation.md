---
title: "Animation"
description: "Move objects and play a model's clips."
order: 7
section: "Module 3: Movement and interaction"
minutes: 15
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

## Worked example: play the animation in a model

```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf4f6fb);
scene.add(new THREE.AmbientLight(0xffffff, 0.8));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(2, 3, 4);
scene.add(key);

const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 1, 1000);
camera.position.set(130, 110, 170);
camera.lookAt(0, 45, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const gltf = await new GLTFLoader().loadAsync('/models/chair.glb');
scene.add(gltf.scene);

// Play the first animation stored in the file, if it has one.
const mixer = new THREE.AnimationMixer(gltf.scene);
if (gltf.animations.length) mixer.clipAction(gltf.animations[0]).play();

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let last = 0;
renderer.setAnimationLoop((time) => {
  const seconds = (time - last) / 1000; // time since the previous frame
  last = time;
  if (!calm) mixer.update(seconds);
  renderer.render(scene, camera);
});
```

The camera stands further back because this file is measured in centimetres. `delta` time keeps the speed the same on every screen.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| The model stands still | The file has no animation, or `mixer.update` is not called each frame. |
| It runs faster on some screens | You added a fixed step per frame. Use the time since the last frame. |
| It moves although motion is turned off | Check `prefers-reduced-motion` before updating. |

## Key takeaways

- Base movement on time.
- Slow and small often looks best.
- Offer a still version.
