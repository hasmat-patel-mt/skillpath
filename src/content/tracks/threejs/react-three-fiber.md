---
title: "React Three Fiber"
description: "Build scenes with React components."
order: 9
section: "Module 3: Movement and interaction"
minutes: 17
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

## Worked example

A turning box with colour buttons. The buttons are ordinary HTML, outside the canvas:

```jsx
import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

const COLOURS = { Blue: '#2358da', Green: '#15803d', Red: '#b91c1c' };
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Box({ colour }) {
  const mesh = useRef(null);
  useFrame((_, delta) => {
    if (!still) mesh.current.rotation.y += delta; // changed directly, not through state
  });
  return (
    <mesh ref={mesh}>
      <boxGeometry />
      <meshStandardMaterial color={colour} />
    </mesh>
  );
}

export default function Viewer() {
  const [name, setName] = useState('Blue'); // state changes only on a click

  return (
    <>
      <div style={{ height: 300 }}>
        <Canvas camera={{ position: [2, 2, 2] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[3, 4, 5]} intensity={2} />
          <Box colour={COLOURS[name]} />
        </Canvas>
      </div>
      {Object.keys(COLOURS).map((colour) => (
        <button key={colour} type="button" aria-pressed={colour === name} onClick={() => setName(colour)}>
          {colour}
        </button>
      ))}
    </>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `useFrame` outside the `Canvas` | It works only in components inside it. |
| Calling `setState` in `useFrame` | It redraws React 60 times a second. Change the object through a ref. |
| The canvas is very small or has no height | It fills its parent, so give the parent a size. |

## Key takeaways

- Learn plain Three.js first.
- Do not set React state every frame.
- Match the library and React versions.
