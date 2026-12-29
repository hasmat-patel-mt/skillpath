---
title: "Boxes, layout and classes"
description: "Build clean structure you can maintain."
order: 2
section: "Module 1: Foundations"
minutes: 12
level: "Beginner"
quiz:
  - question: "What is a class in Webflow?"
    options: ["A named set of styles you can reuse","A lesson","A file type"]
    answer: 0
    explain: "The same idea as CSS classes."
  - question: "What does a combo class do?"
    options: ["Adds a variation on top of a base class","Deletes styles","Uploads images"]
    answer: 0
    explain: "Such as button plus secondary."
  - question: "Which layout tools are available?"
    options: ["Flexbox and grid","Only tables","Only floats"]
    answer: 0
    explain: "Use them as in CSS."
task: "Build a card grid using a base class and one variation."
solution: |
  card, card is-featured; grid with three columns
---

The **Navigator** is your DOM tree and the **Style panel** is your CSS. Name classes by purpose and reuse them. Set colours and spacing as variables where you can.

## Key takeaways

- Semantic elements first.
- Few, well named classes.
- Do not style each element by hand.
