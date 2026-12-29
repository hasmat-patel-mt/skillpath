---
title: "Dev Mode and handoff"
description: "Read measurements, changes and status."
order: 13
section: "Module 4: Prototype and hand off"
minutes: 12
level: "Intermediate"
quiz:
  - question: "Which shortcut opens Dev Mode?"
    options: ["Shift D","Shift P","F1"]
    answer: 0
    explain: "It needs a paid plan."
  - question: "What does Ready for dev tell you?"
    options: ["This design is meant to be built","The site is live","The file is locked forever"]
    answer: 0
    explain: "It separates finished work from drafts."
  - question: "Should you paste the shown code straight into production?"
    options: ["No, treat it as a hint","Yes, always","Only on Fridays"]
    answer: 0
    explain: "It does not know your codebase."
task: "Write a handoff note for one screen. If you have Dev Mode, mark it Ready for dev."
solution: |
  Tokens used, states, behaviour at 360 and 1280
  Open questions: longest title? empty list?
---

**Shift D** opens **Dev Mode** on Professional, Education and larger plans. You can inspect layers, compare changes, see assets and follow Ready for dev status.

Without it, you can still select layers to read basic values.

A good handoff adds what a picture cannot: states, behaviour at other widths, and what happens with long or missing content.

## Worked example

What to take from an inspection, and what to leave:

| You see | Write |
|---|---|
| `#9B2C4A` | `var(--color-action)` |
| `width: 343px` | Nothing: it is the phone’s width |
| `padding: 24px` | `var(--space-4)` |
| `position: absolute` on everything | Flexbox or grid instead |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Pasting every value | Use tokens and layout. |
| Fixed heights on text boxes | Let text set the height. |
| Guessing a missing state | Ask. |

## Key takeaways

- Ask about states before building.
- Use tokens, not copied pixel values.
- Talk to the designer when something is unclear.
