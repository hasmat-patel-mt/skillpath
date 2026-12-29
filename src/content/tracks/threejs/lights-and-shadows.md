---
title: "Lights and shadows"
description: "Light a scene so shapes read clearly."
order: 5
section: "Module 2: Make it look good"
minutes: 17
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

## Worked example: a shadow on a floor

A shadow needs four things switched on: the renderer, the light, the object that casts it and the surface that receives it.

```js
import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf4f6fb);

const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 20);
camera.position.set(0, 1.6, 3);
camera.lookAt(0, 0.2, 0);

const box = new THREE.Mesh(
  new THREE.BoxGeometry(0.6, 0.6, 0.6),
  new THREE.MeshStandardMaterial({ color: 0x2358da }),
);
box.position.y = 0.3;
box.rotation.y = 0.6;
box.castShadow = true; // this object throws a shadow

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(6, 6),
  new THREE.MeshStandardMaterial({ color: 0xffffff }),
);
floor.rotation.x = -Math.PI / 2; // lay it flat
floor.receiveShadow = true; // this one shows it
scene.add(box, floor);

scene.add(new THREE.AmbientLight(0xffffff, 0.8));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(2, 3, 1.5);
key.castShadow = true;
scene.add(key);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);
renderer.shadowMap.enabled = true;
renderer.render(scene, camera);
```

![A blue cube on a white floor, casting a soft shadow behind it](./images/shadow-on-floor.png)

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| No shadow | Check all four: `shadowMap.enabled`, `key.castShadow`, `box.castShadow`, `floor.receiveShadow`. |
| Flat, shapeless objects | Only ambient light. Add a directional light from one side. |
| A slow page | Shadows cost speed. Use one shadow-casting light. |

## Key takeaways

- Fill plus key.
- Light direction shows form.
- Add shadows last.
