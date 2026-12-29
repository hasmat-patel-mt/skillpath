---
title: "Figma essentials"
description: "Frames, auto layout, components and variables."
order: 9
minutes: 13
level: "Beginner"
quiz:
  - question: "What is auto layout similar to in CSS?"
    options: ["Flexbox","A database index","A cookie"]
    answer: 0
    explain: "Direction, gap, padding and resizing."
  - question: "What happens when you edit a main component?"
    options: ["Its instances update","Only that copy changes forever","The file is deleted"]
    answer: 0
    explain: "That is why components save time."
  - question: "What are variables useful for?"
    options: ["Reusing colours and spacing, including themes","Writing server code","Buying fonts"]
    answer: 0
    explain: "Change once, apply everywhere."
task: "Build a button component with variants for style and state, then use it on a sign-in screen made with auto layout."
solution: |
  Component: Button
  Variants: style = primary | secondary, state = default | hover | disabled
  Screen: vertical auto layout, gap 16, padding 24
---

Figma is the tool most interface design jobs ask for.

## Learn in this order

1. **Frames** and constraints
2. **Auto layout**
3. **Components** and variants
4. **Styles** and **variables**
5. **Prototype** links

Name layers and components clearly. Developers will read them.

## Worked example

Build the order card from the layout lesson in Figma:

| Layer | Settings |
|---|---|
| Card | Auto layout, vertical, padding 24, gap 16 |
| Each item row | Auto layout, horizontal, gap set to Auto, width Fill |
| Total row | The same component, larger text style |
| Button | Width Fill, height Hug |

Then drag the card narrower and wider. Nothing should break.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Placing everything by hand | Use auto layout. |
| Layers called “Frame 27” | Name them by what they are. |
| A copy for every change | Make a component. |

## Key takeaways

- Use auto layout from the start.
- Componentise anything used twice.
- A tidy file is part of the work.
