---
title: "Colour and contrast"
description: "Build a small palette that everyone can read."
order: 4
minutes: 11
level: "Beginner"
quiz:
  - question: "What contrast does WCAG AA require for normal-size text?"
    options: ["At least 4.5:1","At least 1.5:1","At least 12:1"]
    answer: 0
    explain: "Large text needs at least 3:1."
  - question: "A field shows an error only by turning red. What is wrong?"
    options: ["People who cannot see red well miss it","Red is not a web colour","Errors should be green"]
    answer: 0
    explain: "Add an icon and a message too."
  - question: "What is a sensible starting palette?"
    options: ["Neutrals, one main colour and colours for status","Every colour in equal amounts","Only pure black and pure red"]
    answer: 0
    explain: "Restraint makes the important action stand out."
task: "Choose a palette: background, text, muted text, border, main colour, error, success. Check each text pair with a contrast checker."
solution: |
  Background #ffffff   Text #17191f   Muted #5b6b7f   Border #e4e6f1
  Main #2358da         Error #bd3636  Success #157a47
  Check: every text colour on white is at least 4.5:1.
---

Colour should carry meaning and guide attention.

## A small system

- **Neutrals** for most of the screen.
- **One main colour** for the main action and links.
- **Status colours** for error, success and warning.

## Contrast

WCAG AA asks for **4.5:1** for normal text, **3:1** for large text, and **3:1** for the edges of controls and meaningful icons.

Never use colour as the only signal. Add text, an icon or a shape.

## Key takeaways

- Fewer colours, clearer screens.
- Check contrast, do not guess it.
- Say it twice: colour plus words.
