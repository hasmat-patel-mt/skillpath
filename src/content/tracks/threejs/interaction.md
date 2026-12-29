---
title: "Orbit, pick and scroll"
description: "Let people explore the scene."
order: 8
section: "Module 3: Movement and interaction"
minutes: 12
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

```js
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
// inside the animation loop
controls.update();
```

```js
const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();

renderer.domElement.addEventListener('click', (e) => {
  const r = renderer.domElement.getBoundingClientRect();
  pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(pointer, camera);
  const [hit] = ray.intersectObjects(scene.children);
  if (hit) console.log(hit.object.name);
});
```

## Key takeaways

- Do not trap page scrolling.
- Show that something is clickable.
- Every action has an HTML way too.
