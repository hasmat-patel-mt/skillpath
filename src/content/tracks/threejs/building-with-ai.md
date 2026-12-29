---
title: "3D with an AI assistant"
description: "Direct the look and check the code."
order: 12
section: "Module 4: Ship it"
minutes: 9
level: "Intermediate"
quiz:
  - question: "What makes a better request?"
    options: ["Shape, material, light, motion, size and what to avoid","Make cool 3D","Use everything"]
    answer: 0
    explain: "Direction matters."
  - question: "AI gives an old import path. What do you do?"
    options: ["Check the current Three.js docs","Trust it","Delete the project"]
    answer: 0
    explain: "The library changes often."
  - question: "What must you verify before shipping?"
    options: ["Speed, resizing and cleanup on a real device","Only that it compiles","The chat history"]
    answer: 0
    explain: "Running once is not finished."
task: "Ask an assistant for a hero scene, then list three problems and fix them."
solution: |
  Found: no resize handling, pixel ratio uncapped, no reduced motion
---

An assistant such as Claude Code can draft scenes quickly. Give a direction like a film brief: subject, material, light, camera, movement, mood.

Then read the code, compare imports with the [documentation](https://threejs.org/docs/) and test.

## Key takeaways

- You are the art director.
- Iterate on one thing at a time.
- Check performance and access yourself.
