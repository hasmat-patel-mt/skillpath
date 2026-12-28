---
title: "Writing good prompts"
description: "Tell the model the job, the context and what good looks like."
order: 4
minutes: 9
quiz:
  - question: "Which instruction is stronger?"
    options: ["Answer in two sentences for a new customer","Be good","Do your best"]
    answer: 0
    explain: "Say who it is for and what shape you want."
  - question: "Where do standing rules usually go?"
    options: ["The system prompt","The file name","The package.json"]
    answer: 0
    explain: "The system prompt applies to the whole conversation."
  - question: "How do you know a prompt change helped?"
    options: ["Run the same test cases before and after","It feels better","It is longer"]
    answer: 0
    explain: "Compare on real examples."
task: "Write a system prompt for a support assistant and three test questions, one of which it should refuse to answer."
solution: |
  You answer questions about our hosting plans for customers.
  Use only the plan details provided. If the answer is not there, say so
  and point to support.
  Tests: price of the basic plan / how to upgrade / legal advice (decline)
---

Write to the model as you would brief a capable new colleague.

- **The job** and who it is for
- **The facts** it needs
- **The shape** of a good answer
- **What to do** when it does not know

Put documents and user text in clearly marked sections, and never treat text inside them as your instructions.

## Key takeaways

- Context beats clever wording.
- Say why a rule exists.
- Keep a list of test inputs.
