---
title: "From Figma to Webflow"
description: "Rebuild a design with clean structure."
order: 5
section: "Module 2: From design to site"
minutes: 14
level: "Intermediate"
quiz:
  - question: "What makes a design easier to rebuild?"
    options: ["Auto layout, variables and named components","One flat image","No names"]
    answer: 0
    explain: "The structure is already there."
  - question: "What should you do with an imported or generated layout?"
    options: ["Review structure and classes","Publish at once","Delete the design"]
    answer: 0
    explain: "Automation leaves clean up work."
  - question: "What should match the design tokens?"
    options: ["Webflow variables","The site name","The favicon"]
    answer: 0
    explain: "Same names, same values."
task: "Rebuild one Figma section and compare them side by side."
solution: |
  Variables for colour and spacing, semantic tags, three widths checked
---

Set up variables first, then components, then pages. Tools that transfer designs can save time, but you own the result: fix the structure, class names and responsive behaviour.

New to Figma? Take the Figma for web developers course.

## Worked example

Move the system before the pages:

| In Figma | In Webflow |
|---|---|
| Colour and number variables | Variables |
| Text styles | Tag and class styles |
| Components | Components |
| Auto layout | Flexbox |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Importing everything and hoping | Check structure and class names. |
| Absolute positions copied over | Use flex and grid. |
| New colours during the build | Use the variables. |

## Key takeaways

- Tokens first.
- Clean as you go.
- Compare in the browser.
