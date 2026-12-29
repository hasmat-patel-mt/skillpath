---
title: "Handing off to developers"
description: "Deliver designs that get built the way you meant."
order: 13
minutes: 13
level: "Intermediate"
quiz:
  - question: "What helps a developer most?"
    options: ["States, behaviour at different widths and real content","One perfect desktop picture","A long presentation"]
    answer: 0
    explain: "Answer the questions before they are asked."
  - question: "Who checks the built screen against the design?"
    options: ["You, together with the developer","Nobody","Only the client, a year later"]
    answer: 0
    explain: "Review in the browser."
  - question: "Which format suits simple icons?"
    options: ["SVG","A screenshot","A video"]
    answer: 0
    explain: "Sharp at any size and small."
task: "Write a handoff note for one screen: tokens used, states, behaviour on phones, and two open questions."
solution: |
  Tokens: color-action, space-3
  States: button loading, list empty and error
  Phone: cards stack; filter opens as a sheet
  Open: maximum title length? what if the image is missing?
---

The design is finished when the **built** screen works.

## Include

Spacing and tokens, every state, what happens as the width changes, assets, and what is still undecided.

Talk to developers early. They will show you cheaper ways to get the same result.

## Worked example

A note that travels with the order screen:

```text
Screen:    Order
Widths:    one column below 640 px
Tokens:    --color-action, --space-3, --radius
States:    empty order, paying, payment failed, placed
Long text: item names wrap to two lines; prices do not wrap
Focus:     after adding an item, stays on that item
Open:      what happens if an item sells out while ordering?
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Only pictures, no behaviour | Write what happens. |
| Pixel values with no names | Point to tokens. |
| Not looking at the built screen | Check it on a phone. |

## Key takeaways

- Document behaviour, not just appearance.
- Review in the real browser.
