---
title: "Accessible interfaces"
description: "Design so people with different abilities can use it."
order: 8
minutes: 14
level: "Intermediate"
quiz:
  - question: "What should an informative image have?"
    options: ["A text alternative","A drop shadow","A fixed height"]
    answer: 0
    explain: "Screen readers read it aloud."
  - question: "Can every action be done with a keyboard?"
    options: ["It should be","Only on desktop apps","It does not matter on the web"]
    answer: 0
    explain: "Many people do not use a mouse."
  - question: "What should motion respect?"
    options: ["The reduced-motion setting","The time of day","The screen brand"]
    answer: 0
    explain: "Movement can make some people unwell."
task: "Audit one page with the keyboard only and a contrast checker. List five problems and a fix for each."
solution: |
  1. No focus outline -> add a visible one
  2. Grey hint text too light -> darken to 4.5:1
  3. Icon button has no name -> add a label
  4. Menu opens only on hover -> open on click and keyboard
  5. Error shown by colour -> add text
---

Accessibility is part of the design from the first sketch.

## Checklist

- Contrast passes.
- Visible focus and a sensible tab order.
- Text alternatives for images and icons.
- Headings in order.
- Targets large enough to tap.
- Text can grow to 200% without breaking.

The full standard is **WCAG 2.2**. Automated tools find only some problems, so test by hand too.

## Worked example

Five minutes, before showing anyone:

| Do this | Look for |
|---|---|
| Use only Tab, Enter and Space | Can you place an order? |
| Zoom the browser to 200% | Does anything overlap or disappear? |
| Turn the screen grey | Is anything told by colour alone? |
| Turn on a screen reader | Does each button say what it does? |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Checking only with a tool | Tools miss much of it. |
| Icon buttons with no name | Give each a label. |
| Adding access at the end | Check each screen as you go. |

## Key takeaways

- Try your design with the keyboard.
- Fixing late costs more than designing well early.
