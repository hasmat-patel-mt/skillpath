---
title: "Prototypes and motion"
description: "Test how a flow feels before it is built."
order: 10
minutes: 9
level: "Intermediate"
quiz:
  - question: "Why prototype before building?"
    options: ["Changes are cheap","It replaces development","It guarantees success"]
    answer: 0
    explain: "Find problems while they cost little."
  - question: "How long should a typical interface transition be?"
    options: ["Roughly 150 to 300 milliseconds","Five seconds","Twenty milliseconds"]
    answer: 0
    explain: "Quick enough not to delay, slow enough to follow."
  - question: "What should motion do?"
    options: ["Explain a change","Fill empty space","Show off the tool"]
    answer: 0
    explain: "Where did it come from, where did it go."
task: "Prototype a three-screen booking flow, including one mistake and the way back."
solution: |
  Choose date -> choose room -> confirm
  Mistake: past date -> message under the field, stays on screen
  Back: each screen keeps what was entered
---

A **prototype** is a clickable pretend version. Keep it as rough as the question allows.

## Motion

Use it to show cause and effect: a panel slides from the button that opened it. Keep it short and offer a still version when people ask for reduced motion.

## Key takeaways

- Prototype the risky part, not everything.
- Include the mistake path.
- Motion should explain, not decorate.
