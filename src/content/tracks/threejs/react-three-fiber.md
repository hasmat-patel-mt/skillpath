---
title: "React Three Fiber"
description: "Build scenes with React components."
order: 9
section: "Module 3: Movement and interaction"
minutes: 11
level: "Intermediate"
quiz:
  - question: "What is React Three Fiber?"
    options: ["A React renderer for Three.js","A CSS tool","A database"]
    answer: 0
    explain: "Scene objects become components."
  - question: "Which version pairs with React 19?"
    options: ["@react-three/fiber 9","@react-three/fiber 8","Any version"]
    answer: 0
    explain: "Version 8 pairs with React 18."
  - question: "Which hook runs every frame?"
    options: ["useFrame","useEffect once","useId"]
    answer: 0
    explain: "Update objects through refs."
task: "Rebuild the spinning cube as a React component."
solution: |
  const ref = useRef();
  useFrame((_, delta) => (ref.current.rotation.y += delta));
---

```bash
npm install three @react-three/fiber
```

```jsx
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function Box() {
  const ref = useRef(null);
  useFrame((_, delta) => (ref.current.rotation.y += delta));
  return (
    <mesh ref={ref}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#2358da" />
    </mesh>
  );
}

export default function Scene() {
  return (
    <Canvas>
      <ambientLight intensity={1} />
      <Box />
    </Canvas>
  );
}
```

New to React? Take the React course first. See the [library's docs](https://r3f.docs.pmnd.rs/getting-started/introduction).

## Key takeaways

- Learn plain Three.js first.
- Do not set React state every frame.
- Match the library and React versions.
