---
title: "Capstone: the complete app"
description: "Join every checkpoint into one service you can show."
order: 14
minutes: 30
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

## Key takeaways

- Safety comes before features.
- A diagram and a readme are part of the work.
- Real users find what you cannot.
