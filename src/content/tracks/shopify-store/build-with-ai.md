---
title: "Build faster with AI, safely"
description: "Use an assistant and check money paths yourself."
order: 10
section: "Module 3: Launch"
minutes: 12
level: "Intermediate"
quiz:
  - question: "What must you never paste into a prompt?"
    options: ["Private tokens and customer data","A layout idea","A component name"]
    answer: 0
    explain: "Keep secrets and personal data out."
  - question: "Which part needs the closest human review?"
    options: ["Cart, prices and checkout","The footer colour","A comment"]
    answer: 0
    explain: "Mistakes cost money."
  - question: "AI uses an old API field. What helps?"
    options: ["Check the current API reference","Trust it","Remove errors handling"]
    answer: 0
    explain: "The API is versioned."
task: "Have an assistant draft a component, then test price, currency, stock and error cases."
solution: |
  Found: price formatted by hand, no sold out state
---

An assistant can draft components, queries and styles. Give it your types and design rules, ask for small changes, and test.

## A request that gets a usable answer

```text
In app/cart/page.tsx, add plus and minus buttons for each line.
Use a server function with cartLinesUpdate, keep the current
data types, and remove the line when the quantity reaches 0.
Do not add libraries. Explain how you handle userErrors.
```

It names the file, the behaviour, the limits and the failure case. Then read the change, and try zero, a sold out item and a second browser.

## Key takeaways

- Secrets stay out.
- Test the money paths by hand.
- Review queries against the reference.
