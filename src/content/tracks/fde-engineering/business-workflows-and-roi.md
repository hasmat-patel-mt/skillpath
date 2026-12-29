---
title: "Business workflows and return on investment"
description: "Understand how the work flows and what a change is worth."
order: 10
minutes: 14
level: "Intermediate"
quiz:
  - question: "Why map the current workflow before building?"
    options: ["To see where time and errors really occur", "To copy each step into the new screens", "To decide which programming language fits"]
    answer: 0
    explain: "The slow or risky step is often not the one people first mention."
  - question: "What must you subtract from the time saved?"
    options: ["Running costs and time spent checking", "The number of meetings that were held", "The age of the system being replaced"]
    answer: 0
    explain: "A tool that needs checking and hosting saves less than its demo suggests."
  - question: "How should you present an estimate?"
    options: ["With its assumptions and a range", "As one exact and certain figure", "Only after the project has ended"]
    answer: 0
    explain: "Showing assumptions lets the customer correct them early."
task: "Map one workflow you know, step by step, with who does each step and how long it takes. Estimate what removing the slowest step would save in a month."
solution: |
  Step                   who      minutes
  Read the email order   clerk    1
  Type it into system    clerk    4   <- slowest
  Check stock            clerk    1
  40 orders a day x 4 min x 21 days = 56 hours a month, before checking time.
---

Customers pay for a change in their work, not for code. To show that change, you need to know how the work happens now.

## Map the flow

Sit beside the people who do it. For each step write down who does it, what they use, how long it takes and what goes wrong. In larger companies, also note:

- **Approvals.** Who must say yes, and how long does it wait?
- **Handoffs.** Where does work pass between teams or systems?
- **Exceptions.** What happens to the unusual cases?

## A worked estimate

Two clerks handle 80 orders a day between them. Your tool cuts 4 minutes from each.

| Item | Amount |
|---|---|
| Time saved a day | 80 × 4 = 320 minutes |
| A month of 21 days | 112 hours |
| Value at $20 an hour | $2,240 |
| Less running costs | $300 |
| Net value a month | $1,940 |
| Cost to build | $8,000 |
| Pays for itself in | about 4 months |

The figures are invented. Use the customer's own, and say where each one came from.

## Value that is not time

Fewer errors, faster replies and lower risk matter too. Pick a measure for each, and record today's value before you change anything.

## Be honest about AI

If a model is right nine times in ten, someone still has to find the tenth. Include that checking time. Sometimes a form, a rule or a small script is the better answer, and saying so builds trust.

## Worked example

The estimate as code, so you can change the guesses. Save as `roi.mjs`:

```js
function estimate({ perDay, minutesSaved, hourly, running, build, days = 21 }) {
  const hours = (perDay * minutesSaved * days) / 60;
  const net = hours * hourly - running;
  return `${hours} hours, net $${net} a month, pays back in ${net > 0 ? `${(build / net).toFixed(1)} months` : 'never'}`;
}

const order = { perDay: 80, hourly: 20, running: 300, build: 8000 };
for (const minutesSaved of [4, 2, 0.5]) console.log(`${minutesSaved} min saved:`, estimate({ ...order, minutesSaved }));
```

```text
4 min saved: 112 hours, net $1940 a month, pays back in 4.1 months
2 min saved: 56 hours, net $820 a month, pays back in 9.8 months
0.5 min saved: 14 hours, net $-20 a month, pays back in never
```

The answer depends most on the minutes saved. At half a minute it never pays back. Measure before you promise.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| One hopeful estimate | Show a low case too. |
| Forgetting checking time | Subtract it from the saving. |
| Counting saved minutes as saved money | Ask what the people will do with the time. |

## Key takeaways

- Watch the work before you design.
- Count costs as well as savings.
- Measure before, so you can compare after.
