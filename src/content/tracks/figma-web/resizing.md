---
title: "Hug, Fill and Fixed"
description: "Decide how layers grow and shrink."
order: 4
section: "Module 2: Layout"
minutes: 15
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

## Worked example

One row with all three kinds of size. Save as `sizing.html` and drag the window wider:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hug, fill, fixed</title>
<style>
  body { margin: 0; padding: 1rem; font-family: system-ui, sans-serif; background: #f3f4f6; }
  .row { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: 12px; background: #fff; }
  .avatar { flex: none; width: 40px; height: 40px; border-radius: 50%; background: #2358da; } /* Fixed */
  .name { flex: 1; min-width: 0; padding: 0.5rem; border: 2px dashed #6b7280; }               /* Fill */
  button { flex: none; width: fit-content; padding: 0.5rem 0.9rem; border: 0; border-radius: 8px; background: #1f2937; color: #fff; } /* Hug */
</style>
<div class="row">
  <span class="avatar"></span>
  <span class="name">Cooking class with Meera</span>
  <button>Book</button>
</div>
```

In a test at 360 and 640 pixels, the avatar stayed 40 wide and the button did not change, while the middle grew from 181 to 461 pixels.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Everything Fixed | The design will not adapt. |
| Fill inside a parent that hugs | The parent needs a width. |
| Long text pushing the button out | Let the text frame Fill and wrap. |

## Key takeaways

- Choose resizing on purpose.
- Limit line length with max width.
- Test by dragging the frame wider and narrower.
