---
title: "Vector shapes and effects"
description: "Draw simple graphics and add depth with care."
order: 7.5
section: "Module 3: A small design system"
minutes: 13
level: "Beginner"
quiz:
  - question: "Which tool draws your own curved shapes?"
    options: ["The pen tool","The text tool","The frame tool"]
    answer: 0
    explain: "Press P."
  - question: "Which is an effect in Figma?"
    options: ["Drop shadow","Padding","Gap"]
    answer: 0
    explain: "Others include inner shadow, blur, noise, texture and glass."
  - question: "When is background blur visible?"
    options: ["When the layer's fill is partly see-through","Only at 100% fill","Never"]
    answer: 0
    explain: "You blur what shows through."
task: "Draw a simple icon, then build a pricing card with one soft shadow and a highlighted plan."
solution: |
  Icon: pen tool, 2px stroke on a 24 frame
  Card: auto layout, shadow y 8, blur 24, low opacity; accent border on one plan
---

## Vector shapes

Draw with the **pen tool** (P) or combine shapes with union and subtract. Keep icons on one frame size with one stroke width.

## Effects

Add them in the **Effects** section of the right sidebar: drop shadow, inner shadow, layer blur, background blur, noise, texture and glass. Save ones you reuse as styles.

In CSS, shadows become `box-shadow` and background blur becomes `backdrop-filter`. Some effects have no simple CSS twin, and glass is left out of SVG export.

## Worked example

Two effects and their CSS:

```css
.card { box-shadow: 0 8px 24px rgb(31 41 55 / 0.12); }
.bar  { background: rgb(255 255 255 / 0.7); backdrop-filter: blur(12px); }
```

Check text on a blurred bar over your busiest picture, not over a plain one.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Blur behind small text | Check contrast over the worst background. |
| A different shadow on each card | Make one style. |
| An effect with no CSS twin | Ask how it will be built. |

## Key takeaways

- One light direction for all shadows.
- Ask how an effect will be built.
- Subtle beats heavy.
