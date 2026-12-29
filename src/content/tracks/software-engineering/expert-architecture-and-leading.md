---
title: "Expert: architecture and technical leadership"
description: "Decisions that last, and helping a team make them."
order: 15
minutes: 14
level: "Advanced"
quiz:
  - question: "Which decisions deserve the most care?"
    options: ["The ones that are expensive to reverse", "The ones that are argued about longest", "The ones that involve new libraries"]
    answer: 0
    explain: "Reversible choices can be made quickly and corrected."
  - question: "What is a safer way to replace a large old system?"
    options: ["Move one piece at a time behind a stable edge", "Rewrite it all and switch over on one day", "Stop changes until the new one is complete"]
    answer: 0
    explain: "Small moves keep the system working and reveal surprises early."
  - question: "How does a senior engineer multiply their impact?"
    options: ["By making other engineers more effective", "By reviewing no code but their own", "By keeping the hard parts to themselves"]
    answer: 0
    explain: "Clear designs, good review and teaching scale further than typing."
task: "Write a short decision record for a choice you made recently: context, options, decision, consequences and what would make you revisit it."
solution: |
  Context: two apps need the same login.
  Options: copy the code; shared library; hosted sign-in service.
  Decision: hosted service.
  Consequences: monthly fee, less control, less security work.
  Revisit if: cost passes the price of two days of work a month.
---

## Choose boundaries

Split a system where the parts change for different reasons. Own your data in one place, and keep the edges between parts small and clear.

## Record decisions

A short record of the context and the rejected options stops the same debate returning, and tells a future reader when the answer should change.

## Change big things safely

Put a stable interface in front of the old part, move one path at a time, compare results, then remove the old code.

## Lead

- Make the goal and the trade-offs clear.
- Review to teach, not to win.
- Say no with a reason and an alternative.
- Leave room for others to decide.

## Worked example

A decision record that fits on a screen:

```text
Decision:  keep one application and one database
Context:   4 developers, 40 users, one release a week
Options:   split the email sending into its own service
Why not:   one more thing to run; a queue in the app is enough
Revisit:   if sending slows saving, or a second team joins
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Recording only the choice | Keep the reasons and the other options. |
| Rewriting everything at once | Move one path at a time. |
| Deciding alone in private | Share early and ask. |

## Key takeaways

- Spend care where reversal is costly.
- Migrate in steps.
- Your output includes what your team can now do.
