---
title: "Build the site in small steps"
description: "Plan, build one part, check, commit."
order: 9
section: "Module 3: Build it"
minutes: 12
level: "Intermediate"
quiz:
  - question: "What is the safest way to build?"
    options: ["One section at a time, checking each","The whole site in one request","Without looking at the changes"]
    answer: 0
    explain: "Small steps are easy to fix."
  - question: "What does planning first give you?"
    options: ["A chance to correct the approach before files change","Faster internet","Free hosting"]
    answer: 0
    explain: "Use /plan for larger changes."
  - question: "When do you commit?"
    options: ["After each part that works","Only at the very end","Never"]
    answer: 0
    explain: "You can return to a good state."
task: "Build the header and hero from your design, review the changes and commit them."
solution: |
  /plan Build the header and hero from the handed-off design
  review, run the dev server, check at phone width
  git status
  git add -A
  git commit -m "Add header and hero"
---

## The loop

1. Ask for a plan with `/plan` (or switch mode with `Shift+Tab`)
2. Build one part
3. Look at it in the browser
4. Read the changes
5. Commit

Say what is wrong precisely: *the button wraps at 360px* works better than *fix the hero*.

Before you commit, check that no password or `.env` file is included.

## Key takeaways

- Small requests, clear checks.
- Ask it to explain code you do not follow.
- Keep a working version to return to.
