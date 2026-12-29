---
title: "Capstone: the complete app"
description: "Join every checkpoint into one service you can show."
order: 14
minutes: 34
level: "Advanced"
quiz:
  - question: "What shows that the app is really complete?"
    options: ["A stranger can sign up and use it", "It runs on your own laptop only", "Every library has been installed"]
    answer: 0
    explain: "Complete means usable by someone else."
  - question: "What should you be able to explain in an interview?"
    options: ["How a request travels through your app", "The full list of files in node_modules", "The colour code of every button"]
    answer: 0
    explain: "Following a request shows you understand the whole stack."
  - question: "What is the best order for finishing?"
    options: ["Make it safe and reliable, then add more", "Add many features, then think of safety", "Polish the logo, then add sign-in"]
    answer: 0
    explain: "Extra features do not matter if data can leak or be lost."
task: "Publish the app, write a readme with a diagram of the parts, and ask two people to use it. Fix what confuses them."
solution: |
  Browser -> nginx (HTTPS) -> Node API -> PostgreSQL
                                   \-> Redis (cache, sign-in limits)
  GitHub Actions: test, then release
  Monit and an outside check watch /health
---

Put the checkpoints together.

## Must have

- Sign up, sign in and sign out.
- Each person sees and changes only their own applications.
- Add, edit, delete and filter by status.
- Clear loading, empty and error states.
- HTTPS, backups and a health check.
- Tests that run on every pull request.

## Stretch goals

- Email a reminder through SES.
- Upload a CV to private storage.
- An AI summary of a job advert, with tests of its own.

## Check before you share

| Question | Yes? |
|---|---|
| Can another user's data be reached by changing a number? | Must be no |
| Are there secrets in the Git history? | Must be no |
| Have you restored a backup? | |
| Can you release and roll back? | |

## Prove it before you share it

| Claim | How to show it |
|---|---|
| Each person sees only their own | Sign in as two users and request the other’s ID: expect 404 |
| Bad input is refused | The tests from checkpoint 10 |
| A release can be undone | Release, then go back, and time it |
| Backups work | Restore one into an empty database |
| You would notice an outage | Stop the service and wait for the check |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Adding stretch goals first | Finish the list above first. |
| A readme written at the end from memory | Write each setup step as you do it. |
| Testing only as yourself | Ask someone else to sign up. |

## Key takeaways

- Safety comes before features.
- A diagram and a readme are part of the work.
- Real users find what you cannot.
