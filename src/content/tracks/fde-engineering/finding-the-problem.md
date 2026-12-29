---
title: "Finding the real problem"
description: "What people ask for is rarely the whole story."
order: 2
minutes: 13
quiz:
  - question: "A manager asks for a chatbot. What do you do first?"
    options: ["Ask what is going wrong today", "Compare the chatbot frameworks", "Build a demo to show by Friday"]
    answer: 0
    explain: "A chatbot is a proposed solution. You need the problem behind it."
  - question: "Which question gets the most reliable answer?"
    options: ["Can you show me the last time it happened?", "Would you use a tool that did this for you?", "How much time do you think this would save?"]
    answer: 0
    explain: "People recall real events better than they predict their own behaviour."
  - question: "Why watch the work instead of only hearing about it?"
    options: ["People leave out steps they no longer notice", "Watching takes less time than a meeting does", "It avoids having to speak to the managers"]
    answer: 0
    explain: "Workarounds, side spreadsheets and copy-and-paste rarely come up in a meeting."
task: "Interview a friend about a repetitive task for fifteen minutes. Ask only about things that have actually happened. Then write the problem in two sentences without naming any technology."
solution: |
  Example:
  "Every Monday, Priya retypes about forty orders from emails into the
  stock system. It takes the morning, and mistakes are found only when a
  customer complains."
---

"We need AI for our invoices" is where discovery starts, not where it ends. Your job is to find what hurts, for whom, how often and what it costs.

## Talk to more than one person

- **The buyer** knows what success is worth.
- **The users** know how the work really happens.
- **IT and security** know what you will be allowed to do.

## Questions that work

- Show me the last time you did this.
- What happens before it, and after?
- What do you do when it goes wrong?
- What have you already tried?

Avoid "Would you use…?". People say yes to be kind.

## Write it down and read it back

> Claims staff spend about 20 minutes per claim finding the policy wording. About 60 claims a day. A wrong clause means a payment is reworked.

Send this to the customer and ask what is wrong with it. Their corrections are the most useful thing you will get that week.

## Look for the number

Agree one measure now: minutes per claim, errors per week, days to reply. Measure it **before** you build, or you can never show that anything changed.

## Worked example

Turn stopwatch notes into a starting number. `timings.csv`:

```text
claim,minutes
C-101,18
C-102,22
C-103,19
C-104,55
C-105,17
C-106,21
C-107,20
```

`baseline.mjs`:

```js
import { readFileSync } from 'node:fs';

const times = readFileSync('timings.csv', 'utf8')
  .trim()
  .split('\n')
  .slice(1) // skip the header
  .map((line) => Number(line.split(',')[1]))
  .sort((a, b) => a - b);

const half = times.length / 2;
const median = times.length % 2 ? times[Math.floor(half)] : (times[half - 1] + times[half]) / 2;
const average = times.reduce((a, b) => a + b, 0) / times.length;

console.log(`${times.length} claims, middle one ${median} min, average ${average.toFixed(1)} min, slowest ${times.at(-1)} min`);
```

```text
7 claims, middle one 20 min, average 24.6 min, slowest 55 min
```

One slow claim pulls the average up. Report the middle value, and ask what happened in the slow one.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Using the manager’s guess as the number | Measure it. |
| Only an average | Look at the slow cases too. |
| Measuring differently afterwards | Use the same method. |

## Key takeaways

- Treat requests as clues, not specifications.
- Ask about real events, and watch the work.
- Record the starting number early.
