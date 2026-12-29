---
title: "Motion and interaction"
description: "Small movement that helps, and respects the visitor."
order: 12
section: "Module 3: Build it"
minutes: 9
level: "Intermediate"
quiz:
  - question: "What should motion do?"
    options: ["Explain what changed","Delay the content","Hide the menu"]
    answer: 0
    explain: "If it explains nothing, remove it."
  - question: "Which setting must you respect?"
    options: ["Reduced motion","Screen brand","Time zone"]
    answer: 0
    explain: "Movement makes some people unwell."
  - question: "Must content be visible if the script fails?"
    options: ["Yes","No","Only on desktop"]
    answer: 0
    explain: "Do not hide text until an animation runs."
task: "Add one entrance animation and one hover state, and turn movement off for reduced motion."
solution: |
  .card { transition: translate .2s ease; }
  .card:hover { translate: 0 -4px; }
  @media (prefers-reduced-motion: reduce) { .card { transition: none; } }
---

Ask for one effect at a time and say how long it lasts. Prefer CSS over a library for simple things.

```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

## Key takeaways

- Less is usually better.
- Around 150 to 300 ms for interface changes.
- The page works without it.
