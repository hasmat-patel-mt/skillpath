---
title: "Getting hired: from HTML developer to full stack"
description: "Tell the story of your app and prepare for the rounds."
order: 15
minutes: 17
level: "Intermediate"
quiz:
  - question: "How should you describe your level honestly?"
    options: ["Say what you built and what you have not", "Claim long experience in every tool", "List tools you have only read about"]
    answer: 0
    explain: "Interviewers find the limits quickly, so state them yourself."
  - question: "What is a good answer to how you would find a slow page?"
    options: ["Measure each part of the request first", "Rewrite the whole app in a new tool", "Add a cache to every single query"]
    answer: 0
    explain: "Find where the time goes before changing anything."
  - question: "Why mention your HTML background?"
    options: ["You bring care for users and accessibility", "It shows that you need no back end skills", "It means you never have to write tests"]
    answer: 0
    explain: "Present it as a strength."
task: "Explain aloud, in three minutes, what happens from the moment someone presses Add until the new item appears."
solution: |
  Form check -> request with cookie -> server verifies the token ->
  server checks the input -> INSERT with parameters -> cache cleared ->
  201 reply -> list updates -> success is announced to the user
---

Your project is your evidence.

## The usual rounds

1. **Screen.** Your background and what you want.
2. **Coding.** Small problems or a feature.
3. **System talk.** How you would design and run something.
4. **Team round.** Feedback, disagreement and mistakes.

## Questions to practise

- What happens when you type an address and press Enter?
- How do you store a password?
- What is the difference between authentication and authorisation?
- When would you add an index or a cache?
- How would you find why the site is slow?
- How do you release safely and undo a bad release?
- How do you check code an AI tool wrote?

## Aim well

Look for junior full-stack or front-end roles with some back-end work. A role where you can grow is better than a title you cannot yet meet.

The [coding and system design lesson](/courses/fde-engineering/coding-and-system-design-interviews/) helps with the technical rounds.

## Answer with your own app

| Question | Show |
|---|---|
| How do you store a password? | `passwords.ts` and why it uses a salt |
| Authentication or authorisation? | Sign-in, against the `user_id` in every query |
| When would you cache? | The list in checkpoint 8, and how it is cleared |
| How do you undo a bad release? | `release.sh` and the step back |
| How would you find a slow page? | The times in your logs, then the query plan |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Listing tools instead of decisions | Say why you chose one and what it cost. |
| Guessing when unsure | Say how you would find out. |
| A demo that needs setting up in the meeting | Have it deployed, with a test account. |

## Key takeaways

- Show one app and explain it well.
- Say what you do not know.
- Practise aloud.
