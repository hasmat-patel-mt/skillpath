---
title: "Handover and feeding back"
description: "Leave something that runs without you, and improve the product."
order: 12
minutes: 11
quiz:
  - question: "What shows that a handover has worked?"
    options: ["Their team fixes a problem without you", "A long document has been delivered", "A final meeting has been held"]
    answer: 0
    explain: "Capability is shown by doing, not by receiving documents."
  - question: "What belongs in a runbook?"
    options: ["What to check and do when it fails", "The history of every design meeting", "A copy of the whole source code"]
    answer: 0
    explain: "A runbook is for the person with a problem at a bad hour."
  - question: "Three customers need the same workaround. What should you do?"
    options: ["Take it to the product team with the evidence", "Copy the workaround to each new customer", "Keep it private so it stays your speciality"]
    answer: 0
    explain: "Turning repeated field work into product is a large part of the value."
task: "Write the runbook entry for: the nightly import did not run."
solution: |
  Symptom: no new orders this morning.
  Check: the job's last run and error in the scheduler.
  Common cause: the database password was rotated.
  Fix: update the secret, rerun the job (safe to run twice).
  Meanwhile: enter urgent orders by hand.
  If still failing: contact the named owner.
---

If it only works while you are there, the job is not finished.

## Hand over in practice, not only on paper

1. Name an owner on their side early.
2. Build with them in the last weeks, not for them.
3. Break something in a test environment and let them fix it.
4. Remove your access on the agreed date.

## Leave these behind

- A short README: what it does, how to run and deploy it.
- A runbook for the likely failures.
- The evals or tests, with how to run them.
- The list of known shortcuts and limits.

## Close the loop

Report the starting number and the current one. Say honestly if it did not move, and what you think the reason is.

Then tell your own product team what you learned: what was missing, what you built around and how often you have seen it. FDEs see problems long before they appear on a roadmap.

## Worked example

A README short enough to be read:

```md
# Order helper
Does:          drafts a reply to each new order, a clerk approves it
Run:           npm install, then npm start
Settings:      ORDERS_DB_URL, from your secret store
Tests:         npm test
If it stops:   see RUNBOOK.md
Known limits:  orders in two currencies are skipped
Owner:         a named person on your side
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Handover on the last day | Start weeks before. |
| Only showing them | Let them do it. |
| Keeping your access | Remove it on the agreed date. |

## Key takeaways

- Ownership transfers by practice.
- Document for the person fixing it.
- Turn repeated field work into product.
