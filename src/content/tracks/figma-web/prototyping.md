---
title: "Prototypes and interactions"
description: "Click through a flow before it exists."
order: 11
section: "Module 4: Prototype and hand off"
minutes: 12
level: "Beginner"
quiz:
  - question: "Which shortcut switches between Design and Prototype?"
    options: ["Shift E","Shift Q","F2"]
    answer: 0
    explain: "The tabs are in the right sidebar."
  - question: "What is a starting point?"
    options: ["The frame where a flow begins","The first colour","The export folder"]
    answer: 0
    explain: "A file can have several flows."
  - question: "What should you check about motion?"
    options: ["It helps and can be turned down","It is as long as possible","It is on every layer"]
    answer: 0
    explain: "Some people need reduced motion."
task: "Prototype a menu: open, choose an item, close. Ask someone to try it."
solution: |
  Flow starting point on Home
  Menu button -> open overlay
  Close and item click -> back
---

Press **Shift E** for the Prototype tab. Add a flow starting point, then drag a connection from a layer to a frame. Each interaction has a trigger, an action and a destination, plus a transition.

**Smart Animate** animates between matching layers. Keep transitions short.

## Worked example

A flow worth prototyping:

```text
Event page -> Book a place -> Your details -> Booked
                     |                |
                     full            error -> fix and send again
                     -> waiting list
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Linking every button | Link the path you are testing. |
| No error path | That is where people get stuck. |
| Long transitions | Keep them short. |

## Key takeaways

- Prototype the doubtful part.
- Include the way back.
- A prototype shows behaviour, not real code.
