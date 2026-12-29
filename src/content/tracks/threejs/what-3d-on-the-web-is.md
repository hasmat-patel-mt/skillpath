---
title: "3D on the web"
description: "What WebGL and Three.js do, and when 3D helps."
order: 1
section: "Module 1: A first scene"
minutes: 8
level: "Beginner"
quiz:
  - question: "What is Three.js?"
    options: ["A JavaScript library that makes 3D in the browser easier","A 3D modelling program","A CSS framework"]
    answer: 0
    explain: "It sits on top of the browser's graphics features."
  - question: "When does 3D help?"
    options: ["When it shows or explains something better than a picture","On every page","Instead of text"]
    answer: 0
    explain: "It costs loading time and battery."
  - question: "What are the three basics of a scene?"
    options: ["Scene, camera and renderer","Head, body and footer","Model, view and database"]
    answer: 0
    explain: "Plus the objects you add."
task: "Find three sites that use 3D. For each, write what it adds and what it costs."
solution: |
  Product viewer: lets you turn the item. Cost: large download
  Background shapes: decoration only. Cost: battery
---

The browser can draw 3D with the graphics card. **Three.js** gives you scenes, cameras, shapes and lights so you do not write low level code.

## Good uses

Product viewers, data and place explanations, a memorable hero, small games.

## Poor uses

Decoration that delays the content or moves while people read.

## Key takeaways

- 3D should earn its weight.
- Text and buttons stay in HTML.
- Always have a still fallback.
