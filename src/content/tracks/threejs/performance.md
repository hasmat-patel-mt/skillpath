---
title: "Performance"
description: "Keep it smooth on ordinary phones."
order: 10
section: "Module 4: Ship it"
minutes: 19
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

## Worked example: load late, pause off screen

Put the scene in its own file, `src/scene.js`, which hands back `pause` and `resume`:

```js
import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf4f6fb);
const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 20);
camera.position.z = 3;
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

export function startScene(holder) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const width = holder.clientWidth;
  const height = holder.clientHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
  holder.replaceChildren(renderer.domElement);

  const draw = (time) => {
    mesh.rotation.y = time / 1500;
    renderer.render(scene, camera);
  };
  return {
    renderer,
    resume: () => renderer.setAnimationLoop(draw),
    pause: () => renderer.setAnimationLoop(null),
  };
}
```

Then `src/main.js` downloads it only when the box is nearly on screen:

```html
<div id="viewer" style="height:300px">3D view</div>
```

```js
const holder = document.querySelector('#viewer');
let viewer;

// Download the 3D code only when the box is nearly on screen, and pause it when it leaves.
new IntersectionObserver(async ([entry]) => {
  if (entry.isIntersecting) {
    viewer ??= import('./scene.js').then((m) => m.startScene(holder));
    (await viewer).resume();
  } else if (viewer) {
    (await viewer).pause();
  }
}, { rootMargin: '200px' }).observe(holder);
```

To check it, open the Network tab: the 3D code arrives only after you scroll near the box.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Judging on a fast computer | Test on a mid-range phone. |
| Drawing while nothing is on screen | Pause when the box leaves the view. |
| Never releasing what you remove | Call `dispose()` on geometry, materials and textures. |

## Key takeaways

- Test on a mid-range phone.
- The page must be usable before the scene loads.
- Measure before and after.
