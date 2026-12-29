---
title: "Camera and screen sizes"
description: "Keep the scene sharp and correctly shaped."
order: 3
section: "Module 1: A first scene"
minutes: 10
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

## Key takeaways

- Aspect, projection matrix, size.
- Cap the pixel ratio.
- Check on a real phone.
