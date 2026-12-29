---
title: "Check the work: screens, access and speed"
description: "Test what was built before anyone else does."
order: 10
section: "Module 3: Build it"
minutes: 11
level: "Intermediate"
quiz:
  - question: "AI says the page is accessible. What do you do?"
    options: ["Test it yourself","Believe it","Add more animation"]
    answer: 0
    explain: "A claim is not a test."
  - question: "What contrast does normal text need at WCAG AA?"
    options: ["At least 4.5:1","1:1","At least 10:1"]
    answer: 0
    explain: "Large text needs 3:1."
  - question: "What should happen on a 360px screen?"
    options: ["No sideways scrolling of the page","Text becomes 6px","Buttons disappear"]
    answer: 0
    explain: "Check real narrow widths."
task: "Run the checklist on your site and fix the three biggest problems."
solution: |
  Phone width, keyboard only, contrast, alt text, headings, forms
  Lighthouse run on the built site
  Fixed: image sizes, focus outline, form labels
---

## Checklist

- Phone, tablet and desktop widths
- Keyboard only, with a visible focus
- Contrast, headings, labels and alt text
- Forms with empty and wrong input
- Images with width, height and a sensible size
- **Lighthouse** in browser tools

Automated checks find only some problems. Use the page as a visitor would.

## Key takeaways

- Test the built site, not the mockup.
- Fix access problems before decoration.
- Ask Claude to fix one finding at a time.
