---
title: "Design systems and scale"
description: "Keep many screens and teams consistent."
order: 16
minutes: 14
level: "Advanced"
quiz:
  - question: "What is more than a component library?"
    options: ["A design system","A mood board","A site map"]
    answer: 0
    explain: "It includes rules, tokens, code and ways of working."
  - question: "When is a new component justified?"
    options: ["No existing one meets the need","Whenever a new screen is made","Each time a designer joins"]
    answer: 0
    explain: "Extend before you add."
  - question: "What keeps a design system alive?"
    options: ["Ownership and regular use","A large launch event","Locking all the files"]
    answer: 0
    explain: "Unused systems drift away from the product."
task: "Audit one product for buttons. Count the different styles and propose the set that should remain."
solution: |
  Found 11 styles. Keep: primary, secondary, text, destructive, each with all states.
---

## A design system

Tokens, components in design and code, usage rules, content guidance and a way to propose changes. Its value is that people stop solving the same problem again.

## Run it like a product

- Someone owns it.
- Document when to use each part, and when not to.
- Version changes and tell people.
- Measure adoption.

**DesignOps** looks after how the design team works: tools, files, research access and reviews.

## Several platforms

Share goals, content and tokens, but respect each platform's habits. A phone app and a website need not look identical.

## Worked example

One entry in a design system:

```text
Component:  Document row
Use for:    one required document and its state
Not for:    optional extras
States:     missing, sending, failed, received
Content:    document name first, then the action
Tokens:     --action, --error, --ok, --radius
Changes:    suggest them to the system's owner
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A new component for every screen | Extend an existing one first. |
| No note on when not to use it | Write it down; it prevents most misuse. |
| Different names in design and code | Use one name for one thing. |

## Key takeaways

- A system is people and rules as well as parts.
- Extend before adding.
- Keep design and code in step.
