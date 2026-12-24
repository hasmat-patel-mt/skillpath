---
title: "Performance and debugging"
description: "Find what makes an app slow or broken."
order: 16
minutes: 12
level: "Advanced"
quiz:
  - question: "How long is one frame at 60 frames a second?"
    options: ["About 16 milliseconds","About one full second","About 500 milliseconds"]
    answer: 0
    explain: "Work longer than that causes stutter."
  - question: "Which build should you measure?"
    options: ["A release build","A development build","The web preview"]
    answer: 0
    explain: "Development mode is much slower."
  - question: "What commonly slows long lists?"
    options: ["Heavy rows and large images","Too many comments in code","A short application name"]
    answer: 0
    explain: "Keep rows light and images small."
task: "Find your slowest screen, measure it, change one thing and measure again."
solution: |
  Try: smaller images, memoised rows, less work during scrolling.
---

## Debug

Open the developer menu for DevTools. Read the red error screen carefully, and check warnings. Source maps point errors back to your code.

## Common causes of slowness

- Heavy work during rendering.
- Large images.
- Long lists without virtualisation.
- Too many re-renders.
- Logging left in production.

## Lists

Give items stable keys, keep rows simple and try `initialNumToRender` and `windowSize` only after measuring.

React Native uses the Hermes engine and its newer architecture by default. Older advice about RAM bundles is out of date.

## Key takeaways

- Measure release builds.
- Fix the biggest cost first.
- Test on a modest phone.
