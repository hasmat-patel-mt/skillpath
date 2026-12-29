---
title: "Responsive pages"
description: "Work from the large view down and check small screens."
order: 3
section: "Module 1: Foundations"
minutes: 10
level: "Beginner"
quiz:
  - question: "How do Webflow's breakpoints behave by default?"
    options: ["Styles set on desktop cascade to smaller views","Each view starts empty","Only phones work"]
    answer: 0
    explain: "Override where a layout breaks."
  - question: "What should you never see on a phone?"
    options: ["The whole page scrolling sideways","A menu button","Large text"]
    answer: 0
    explain: "Find the wide element."
  - question: "Where should you test?"
    options: ["On real devices too","Only on the canvas","Nowhere"]
    answer: 0
    explain: "Real phones show real problems."
task: "Make your card grid work at every breakpoint."
solution: |
  Three columns, two on tablet, one on mobile portrait
---

The base view is desktop. Changes there flow to tablet and mobile unless you override them. Use flexible units and wrapping before adding overrides.

## Key takeaways

- Fewer overrides, fewer bugs.
- Check the in-between widths.
- Images need sensible sizes.
