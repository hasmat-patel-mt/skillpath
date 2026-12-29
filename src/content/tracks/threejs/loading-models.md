---
title: "Loading 3D models"
description: "Bring in glTF files and keep them small."
order: 6
section: "Module 2: Make it look good"
minutes: 18
level: "Intermediate"
quiz:
  - question: "Which format is the usual choice for the web?"
    options: ["glTF or GLB","PSD","DOCX"]
    answer: 0
    explain: "Made for loading in real time."
  - question: "Where does GLTFLoader come from?"
    options: ["three/addons","The browser itself","CSS"]
    answer: 0
    explain: "Addons are imported separately."
  - question: "What must you check before using a downloaded model?"
    options: ["Its licence","Its colour only","Nothing"]
    answer: 0
    explain: "Some forbid commercial use or need credit."
task: "Load a model with a clear licence, centre it and note its file size."
solution: |
  const gltf = await loader.loadAsync('/models/chair.glb');
  const box = new THREE.Box3().setFromObject(gltf.scene);
  gltf.scene.position.sub(box.getCenter(new THREE.Vector3()));
---

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
const gltf = await loader.loadAsync('/models/chair.glb');
scene.add(gltf.scene);
```

Put files in the `public` folder. Show a loading message, and handle the case where the file fails.

## Worked example: load a model and fit it to the view

Save your model as `public/models/chair.glb` and add a loading message to `index.html`:

```html
<p id="message">Loading the model…</p>
```

```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf4f6fb);
scene.add(new THREE.AmbientLight(0xffffff, 0.8));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(2, 3, 4);
scene.add(key);

const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 20);
camera.position.set(1.4, 1.2, 1.8);
camera.lookAt(0, 0.45, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

// Models come in every size. Scale this one to 1 unit and stand it on the floor.
function fit(model) {
  const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
  model.scale.multiplyScalar(1 / Math.max(size.x, size.y, size.z));
  const box = new THREE.Box3().setFromObject(model);
  const centre = box.getCenter(new THREE.Vector3());
  model.position.set(-centre.x, -box.min.y, -centre.z);
}

const message = document.querySelector('#message');
try {
  const gltf = await new GLTFLoader().loadAsync('/models/chair.glb');
  fit(gltf.scene);
  scene.add(gltf.scene);
  message.remove();
  renderer.render(scene, camera);
} catch {
  message.textContent = 'The model did not load.';
}
```

![A simple wooden chair, scaled to fit the view](./images/fitted-chair.png)

The test model here is 98 units tall. Without `fit`, the camera would be inside it.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| Nothing appears, no error | The model is far too big or too small. Scale it from its bounding box, as `fit` does. |
| The message says it did not load | The file must be inside `public`, and the address starts with `/`. |
| The model is black | Add lights before looking for another cause. |

## Key takeaways

- Small models load fast.
- Keep licence proof.
- Never leave a blank space while loading.
