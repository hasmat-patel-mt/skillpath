---
title: "3D with an AI assistant"
description: "Direct the look and check the code."
order: 12
section: "Module 4: Ship it"
minutes: 12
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

## Worked example

A brief that leaves little to guess:

```text
Subject:  one wooden chair, 90 cm tall
Material: matte ash wood
Light:    a soft key light from the front left and a gentle fill
Camera:   slightly above, three quarter view, orbit only
Movement: none until the person drags
Rules:    Three.js and its addons only; cap the pixel ratio at 2;
          stop drawing off screen; buttons for front, side and top
```

Then check the draft:

| Check | How |
|---|---|
| Imports exist | Compare with the current documentation |
| It stops when hidden | Scroll away and watch the processor use |
| It works without 3D | Start the browser with 3D turned off |
| Keyboard users can change the view | Use only the Tab and Enter keys |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Asking for “a cool 3D hero” | Say the subject, light, camera and rules. |
| Changing five things at once | Change one and look. |
| Old code that no longer runs | Name your Three.js version in the request. |

## Key takeaways

- You are the art director.
- Iterate on one thing at a time.
- Check performance and access yourself.
