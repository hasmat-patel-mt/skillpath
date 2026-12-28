---
title: "Components and their states"
description: "Design buttons, fields and cards in every condition."
order: 5
minutes: 11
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

## Key takeaways

- Design the states before developers have to invent them.
- One button style for the main action.
- Empty and error screens should say what to do.
