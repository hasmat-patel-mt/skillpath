---
title: "Components and their states"
description: "Design buttons, fields and cards in every condition."
order: 5
minutes: 14
level: "Beginner"
quiz:
  - question: "Which is a state of a button?"
    options: ["Focus","Margin","Font file"]
    answer: 0
    explain: "Others include hover, pressed, disabled and loading."
  - question: "What is an empty state?"
    options: ["What shows when there is no data yet","A screen with a white background","A broken image"]
    answer: 0
    explain: "Use it to explain what to do next."
  - question: "Why keep the focus outline?"
    options: ["Keyboard users need to see where they are","It makes pages load faster","Browsers require it for colour"]
    answer: 0
    explain: "Restyle it if you like, but do not remove it."
task: "Design one button in six states and one list screen in four: loading, empty, error and full."
solution: |
  Button: default, hover, focus (2px outline), pressed, disabled, loading (spinner + "Saving")
  List: skeleton rows / "No bookings yet. [Make one]" / "Could not load. [Try again]" / rows
---

A component is a reusable piece: button, field, card, dialog. Design it once, including what can happen to it.

## States

Default, hover, **focus**, pressed, disabled, loading, selected and error.

## Screen states

Every screen that shows data needs **loading**, **empty**, **error** and **full**. Beginners often draw only the full one.

## Worked example

One button and one field, with their states. Save as `states.css`:

```css
.button { padding: 0.75rem 1.25rem; border: 2px solid transparent; border-radius: 8px; background: #2358da; color: #fff; font-weight: 600; }
.button:hover { background: #1b47b4; }
.button:focus-visible { outline: 3px solid #1f2937; outline-offset: 2px; }
.button:active { transform: translateY(1px); }
.button:disabled { background: #9ca3af; cursor: not-allowed; }
.button[aria-busy='true'] { cursor: progress; opacity: 0.8; }
.field input { border: 2px solid #6b7280; border-radius: 8px; padding: 0.6rem; }
.field input[aria-invalid='true'] { border-color: #b91c1c; }
.field .error { color: #b91c1c; font-weight: 600; }
```

Try each with the mouse and then only the keyboard.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| No focus style | Keyboard users cannot see where they are. |
| A disabled button with no reason | Say what is missing. |
| Nothing changes while loading | Show that the tap was received. |

## Key takeaways

- Design the states before developers have to invent them.
- One button style for the main action.
- Empty and error screens should say what to do.
