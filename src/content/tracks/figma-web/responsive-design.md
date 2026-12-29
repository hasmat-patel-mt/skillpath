---
title: "Designing for different widths"
description: "Show how the page behaves, not only how it looks."
order: 6
section: "Module 2: Layout"
minutes: 11
level: "Intermediate"
quiz:
  - question: "How do you show a developer the phone layout?"
    options: ["Design a frame at phone width","Write it on paper only","Zoom out"]
    answer: 0
    explain: "Show it, so nobody has to guess."
  - question: "What helps a row of cards adapt?"
    options: ["Wrap with min width on the cards","Fixed 1440px width","Hiding the cards"]
    answer: 0
    explain: "They move to new lines as space runs out."
  - question: "Which width should you always check?"
    options: ["A narrow phone, about 360","5000","50"]
    answer: 0
    explain: "Problems appear there first."
task: "Make the same page at 360, 768 and 1280 and write what changes."
solution: |
  360: one column, menu button, full width buttons
  768: two columns
  1280: three columns, links visible
---

Figma does not write your media queries. You show the intent with frames at a few widths.

- Start with the narrow one
- Use wrap, Fill and min or max widths so frames adapt when resized
- Note anything that changes order or disappears

In code, prefer flexible rules first and add breakpoints only where the layout breaks.

## Key takeaways

- Three widths cover most conversations.
- Resize your frames to test them.
- Write down behaviour that a picture cannot show.
