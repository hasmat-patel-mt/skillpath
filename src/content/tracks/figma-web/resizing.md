---
title: "Hug, Fill and Fixed"
description: "Decide how layers grow and shrink."
order: 4
section: "Module 2: Layout"
minutes: 11
level: "Beginner"
quiz:
  - question: "What does Hug contents do?"
    options: ["The frame is as big as what is inside plus padding","The frame fills the screen","The text is hidden"]
    answer: 0
    explain: "Good for buttons and tags."
  - question: "What does Fill container do?"
    options: ["The child stretches to the space in its parent","It deletes the parent","It fixes the width at 100px"]
    answer: 0
    explain: "Available for children of auto layout frames."
  - question: "How do you stop a text block getting too wide?"
    options: ["Add a max width","Add more gap","Use a bigger font"]
    answer: 0
    explain: "Set it from the width menu."
task: "Make a button that grows with its label, and a card list whose cards share the width with a minimum of 240."
solution: |
  Button: width Hug, height Hug, padding 12 20
  Cards: width Fill, min width 240, parent wraps
---

Every width and height is one of three things.

| Figma | Use for | Roughly in CSS |
|---|---|---|
| Hug contents | Buttons, tags | `width: fit-content` |
| Fill container | Columns, inputs | `flex: 1` or `width: 100%` |
| Fixed | Icons, avatars | `width: 40px` |

Open the width or height menu to **Add min width** or **Add max width**. If a child is set to Fill, its parent stops hugging in that direction.

## Key takeaways

- Choose resizing on purpose.
- Limit line length with max width.
- Test by dragging the frame wider and narrower.
