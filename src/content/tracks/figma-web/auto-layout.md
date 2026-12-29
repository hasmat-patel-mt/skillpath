---
title: "Auto layout"
description: "Flexbox thinking inside Figma."
order: 3
section: "Module 2: Layout"
minutes: 12
level: "Beginner"
quiz:
  - question: "Which shortcut adds auto layout?"
    options: ["Shift A","Shift Z","F9"]
    answer: 0
    explain: "Or use Add auto layout in the right sidebar."
  - question: "Which flows does auto layout offer?"
    options: ["Vertical, horizontal and grid","Only vertical","Only circular"]
    answer: 0
    explain: "Choose the flow that matches the content."
  - question: "What does Ignore auto layout behave like?"
    options: ["Absolute positioning","A table","A link"]
    answer: 0
    explain: "Useful for badges and close buttons."
task: "Build a navigation bar with auto layout: logo on one side, three links and a button on the other."
solution: |
  Bar: horizontal, gap Auto (Between), padding 16 24
    Logo
    Right: horizontal, gap 24
      Link, Link, Link, Button
---

Select layers and press **Shift A**. The frame now arranges its children for you.

## Settings and their CSS cousins

| Figma | Roughly in CSS |
|---|---|
| Vertical or horizontal flow | `flex-direction` |
| Padding | `padding` |
| Gap | `gap` |
| Gap set to Auto, Between | `justify-content: space-between` |
| Wrap | `flex-wrap: wrap` |
| Ignore auto layout | `position: absolute` |

Wrap works on vertical and horizontal flows.

## Key takeaways

- Nest auto layouts to build anything.
- Set padding and gap with a scale.
- Use Ignore auto layout for the few things that float.
