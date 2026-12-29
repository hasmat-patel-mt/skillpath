---
title: "Testing designs"
description: "Find problems while they are still cheap to fix."
order: 10
minutes: 16
level: "Intermediate"
quiz:
  - question: "In a usability test, what should you do when a user struggles?"
    options: ["Stay quiet and watch","Show them where to click","Explain why it is designed so"]
    answer: 0
    explain: "Their struggle is the finding."
  - question: "What makes a good test task?"
    options: ["A realistic goal without hints","Click the blue button at the top","Say whether you like this screen"]
    answer: 0
    explain: "Naming the button gives away the answer."
  - question: "What is a heuristic review?"
    options: ["An expert check against known principles","A survey sent to every customer","A count of page visits each day"]
    answer: 0
    explain: "It is fast, and does not replace users."
task: "Test a flow with three people. Note where each one stops, then fix the worst problem and test again."
solution: |
  Task: You need a room for six next Tuesday. Please book one.
  Record: completed?, time, wrong turns, quotes.
---

Watching a few people use your design beats a long meeting about it.

## Run a usability test

1. Write two or three realistic tasks.
2. Ask the person to think aloud.
3. Do not help.
4. Note what they did, then what it means.
5. Fix and test again.

About five people from one user group often reveal the main problems. Other groups need their own sessions.

## Other checks

- **Expert review** against principles such as visible status and error prevention.
- **Accessibility testing** with keyboard, zoom and a screen reader.
- **Benchmarking:** measure success rate, time and a standard questionnaire such as SUS, then compare later.
- **Critique:** ask colleagues about specific goals, not taste.

## Worked example

One task, read aloud, then silence:

> “You are applying for a flat. Your proof of income is still needed. Add it.”

Findings from five invented sessions:

| What they did | What it means | Change |
|---|---|---|
| 2 of 5 tapped the name, not the button | The whole row looks tappable | Make the row the button |
| 1 of 5 did not notice it had worked | The tick is too quiet | Say “Proof of income received” |

To compare versions, ask the ten SUS questions afterwards. Save as `sus.mjs` and run `node sus.mjs`:

```js
// SUS: ten statements, each answered 1 (strongly disagree) to 5 (strongly agree).
// Odd statements are positive and even ones negative, so they count differently.
const sus = (answers) => 2.5 * answers.reduce((total, answer, i) => total + (i % 2 === 0 ? answer - 1 : 5 - answer), 0);

const people = [
  [4, 2, 4, 1, 4, 2, 5, 2, 4, 2],
  [3, 3, 4, 2, 3, 2, 4, 3, 3, 2],
  [5, 1, 5, 1, 4, 1, 5, 2, 5, 1],
];

const scores = people.map(sus);
console.log('each person:', scores.join(', '));
console.log('average:    ', Math.round(scores.reduce((a, b) => a + b) / scores.length), 'out of 100');
```

You should see:

```text
each person: 80, 62.5, 95
average:     79 out of 100
```

The answers here are made up. A SUS score is not a percentage: use it to compare, not to grade.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Helping when someone is stuck | Wait. That moment is the finding. |
| Asking “do you like it?” | Give a task and watch. |
| Testing only with colleagues | Find people who do not know the product. |

## Key takeaways

- Give goals, not instructions.
- Silence teaches.
- Fix, then test again.
