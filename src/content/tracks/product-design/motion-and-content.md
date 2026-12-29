---
title: "Motion and words"
description: "Use small movements and clear text to guide people."
order: 13
minutes: 14
level: "Intermediate"
quiz:
  - question: "What is the main job of motion in an interface?"
    options: ["Showing what changed and where","Making users wait to see content","Proving the site uses animation"]
    answer: 0
    explain: "Motion should explain."
  - question: "Which error message is best?"
    options: ["Enter a date after today","Invalid input, error 422","Something went wrong again"]
    answer: 0
    explain: "Say what to do."
  - question: "What must you respect for motion?"
    options: ["The reduced motion setting","The designer's preference only","The size of the logo file"]
    answer: 0
    explain: "Movement makes some people unwell."
task: "Rewrite five messages from an app you use so each says what happened and what to do next."
solution: |
  Before: Submission failed.
  After: We could not send your form. Check your connection and try again.
---

Small details decide whether an interface feels clear.

## Micro-interactions

A button that shows it is saving, a tick after success, a gentle highlight on a new item. Keep them short, often 150 to 300 milliseconds, and never block the task.

```css
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```

## Content is design

- Use the words your users use.
- Put the important part first.
- Label buttons with the action: "Save changes", not "OK".
- Keep one voice, and change the tone to fit the moment.

**Microcopy** is the small text: labels, hints, errors and empty states. Write it while designing, not after.

## Worked example

Words in the case, rewritten:

| Before | After |
|---|---|
| Documents required | 1 document missing: proof of income |
| Submit | Send application |
| Error 413 | This file is too large. The limit is 10 MB. |
| Success | Proof of income received |

Two small pieces of motion, both safe to switch off:

```css
/* a gentle highlight when a document arrives */
.row.added { animation: arrived 200ms ease-out; }
@keyframes arrived { from { background: #dcfce7; } to { background: transparent; } }

/* a button that shows it is working */
.send[aria-busy='true'] { opacity: 0.7; cursor: progress; }

@media (prefers-reduced-motion: reduce) {
  .row.added { animation: none; }
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Buttons that say “OK” | Name the action. |
| Errors that blame | Say what will work instead. |
| Motion that makes people wait | Keep it short and never block the task. |

## Key takeaways

- Motion explains a change.
- Words guide the next step.
- Errors help, never blame.
