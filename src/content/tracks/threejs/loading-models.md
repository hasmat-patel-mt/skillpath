---
title: "Loading 3D models"
description: "Bring in glTF files and keep them small."
order: 6
section: "Module 2: Make it look good"
minutes: 11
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

## Key takeaways

- Small models load fast.
- Keep licence proof.
- Never leave a blank space while loading.
