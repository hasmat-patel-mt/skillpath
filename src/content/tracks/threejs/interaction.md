---
title: "Orbit, pick and scroll"
description: "Let people explore the scene."
order: 8
section: "Module 3: Movement and interaction"
minutes: 20
level: "Intermediate"
quiz:
  - question: "What does OrbitControls do?"
    options: ["Lets people rotate and zoom the camera","Plays sound","Loads fonts"]
    answer: 0
    explain: "It is an addon."
  - question: "What finds the object under the pointer?"
    options: ["A Raycaster","A light","A texture"]
    answer: 0
    explain: "It casts a line from the camera."
  - question: "Why give an HTML alternative for clickable 3D objects?"
    options: ["Keyboard and screen reader users cannot click a canvas object","It looks nicer","It is faster to draw"]
    answer: 0
    explain: "Buttons do the same job."
task: "Add orbit controls, then change an object's colour when it is picked, with a matching HTML button."
solution: |
  Click on canvas -> raycaster -> change colour
  <button>Highlight seat</button> calls the same function
---

## Worked example: orbit, click and a button

Add the button to `index.html`:

```html
<button type="button" id="paint">Change colour</button>
```

```js
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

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
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enableZoom = false; // let the mouse wheel scroll the page

const colours = [0x2358da, 0x9b2c4a, 0x157a47];
let current = 0;
const changeColour = () => mesh.material.color.set(colours[++current % colours.length]);

const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downAt = [0, 0];
renderer.domElement.addEventListener('pointerdown', (e) => (downAt = [e.clientX, e.clientY]));
renderer.domElement.addEventListener('click', (e) => {
  if (Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return; // that was a drag
  const box = renderer.domElement.getBoundingClientRect();
  pointer.set(((e.clientX - box.left) / box.width) * 2 - 1, -((e.clientY - box.top) / box.height) * 2 + 1);
  ray.setFromCamera(pointer, camera);
  const [hit] = ray.intersectObjects(scene.children);
  if (hit?.object.name === 'cube') changeColour();
});

// The same action without a mouse.
document.querySelector('#paint').addEventListener('click', changeColour);

renderer.setAnimationLoop(() => {
  controls.update(); // needed on every frame when damping is on
  renderer.render(scene, camera);
});
```

![A blue cube that can be turned by dragging, with a Change colour button above it](./images/clickable-cube.png)

Three details matter here: the mesh has a `name` so a click can recognise it, a drag is not counted as a click, and the button does the same job for keyboard users.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| Turning feels very slow or stuck | Damping is on but `controls.update()` is not in the animation loop. |
| A click finds nothing useful | The object has no `name`, or the pointer position was not converted to the -1 to 1 range. |
| The page will not scroll over the scene | Zoom is taking the mouse wheel. Set `enableZoom = false`. |

## Key takeaways

- Do not trap page scrolling.
- Show that something is clickable.
- Every action has an HTML way too.
