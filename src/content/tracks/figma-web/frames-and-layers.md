---
title: "Frames, layers and shortcuts"
description: "The building blocks of every file."
order: 2
section: "Module 1: Get started"
minutes: 12
level: "Beginner"
quiz:
  - question: "What is a frame closest to in HTML?"
    options: ["A container element such as a div or section","A comment","A script tag"]
    answer: 0
    explain: "It holds and arranges other layers."
  - question: "Why name layers?"
    options: ["Others can understand the structure","Figma will not save otherwise","It changes the colour"]
    answer: 0
    explain: "Names become the map for developers."
  - question: "Which key selects the frame tool?"
    options: ["F","X","9"]
    answer: 0
    explain: "R draws a rectangle and T adds text."
task: "Rebuild the structure of a simple card with frames and text, and name every layer."
solution: |
  Card
    Image
    Body
      Title
      Summary
      Button
---

A file has **pages**, pages have **frames**, and frames hold **layers**. The layers list on the left is like the DOM tree.

## Keys worth learning

| Key | Tool |
|---|---|
| V | Move |
| F | Frame |
| R | Rectangle |
| T | Text |

Use frames for anything that contains other things. Groups only bundle layers together.

## Worked example

The layers list and the DOM, side by side:

```text
Page: Event                     <body>
  Frame: Event card               <article class="card">
    Rectangle: Picture              <img class="picture">
    Frame: Details                  <div class="details">
      Text: Title                     <h1>
      Text: When                      <p>
      Component: Button               <button>
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Groups where a frame is needed | Use frames for containers. |
| Deep nesting with no purpose | Keep the tree shallow. |
| Default layer names | Name them as you would classes. |

## Key takeaways

- Think in containers.
- Name layers as you would name classes.
- Keep the tree shallow and tidy.
