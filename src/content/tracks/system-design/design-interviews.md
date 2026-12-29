---
title: "Design interviews"
description: "Show your thinking clearly in a limited time."
order: 16
minutes: 19
level: "Intermediate"
quiz:
  - question: "What should you do in the first few minutes?"
    options: ["Ask about needs and scale", "Draw every service you know", "Describe your favourite tool"]
    answer: 0
    explain: "Interviewers often leave details out on purpose."
  - question: "What if you do not know a technology they mention?"
    options: ["Say so and reason from the problem", "Pretend and use its name often", "Stop answering the question"]
    answer: 0
    explain: "Reasoning matters more than product names."
  - question: "How should you end?"
    options: ["With weak points and next steps", "With the longest diagram", "Without any summary at all"]
    answer: 0
    explain: "Knowing the limits of your design shows judgement."
task: "Set a 40 minute timer and design a photo sharing service aloud. Record it and check which steps you skipped."
solution: |
  0-5   needs and scale
  5-10  numbers and data
  10-20 simple design
  20-35 go deep on the hardest part
  35-40 weak points, monitoring, next steps
---

You are not expected to produce the perfect design. You are showing how you think.

## A plan for 40 minutes

| Minutes | Do |
|---|---|
| 5 | Agree on needs and scale |
| 5 | Estimate, and list the main data |
| 10 | Draw the simple design |
| 15 | Go deep where it is hard |
| 5 | Weak points and what next |

## Practise on

A link shortener, a chat, a news feed, file storage, a ticket booking system and a rate limiter.

## Phrases that help

- "Let me check what we are optimising for."
- "The simplest version is this. It breaks when..."
- "I would choose this, and what we give up is..."

## With AI tools

Use one as a practice interviewer and ask it to challenge your choices. Check its facts, and make sure you can defend the design without it.

## Worked example: a rate limiter

| Stage | What you might say |
|---|---|
| Needs | “Limit each API key to 100 requests a minute. Short bursts are fine.” |
| Numbers | “10,000 keys, a peak of 5,000 requests a second.” |
| Simple design | “A token bucket for each key, checked before the work starts.” |
| Deeper | “With several servers the counts must be shared, for example in Redis.” |
| Weak points | “If the shared store is down, do we allow or refuse? I would ask you which is worse.” |

The core of it, which you could write on a board. Save as `rate-limit.mjs`:

```js
// Token bucket: up to `size` requests at once, then `perSecond` more each second.
function bucket(size, perSecond, now) {
  let tokens = size;
  let last = now();
  return () => {
    tokens = Math.min(size, tokens + ((now() - last) / 1000) * perSecond);
    last = now();
    if (tokens < 1) return false;
    tokens -= 1;
    return true;
  };
}

let time = 0;
const allow = bucket(3, 1, () => time);
const send = (count) => Array.from({ length: count }, () => (allow() ? 'yes' : 'no')).join(' ');

console.log('five at once:     ', send(5));
time = 2000;
console.log('two seconds later:', send(3));
```

You should see:

```text
five at once:      yes yes yes no no
two seconds later: yes yes no
```

Three get through at once. Two seconds later, two more tokens have arrived.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Starting with the most advanced design | Show the simple one, then say where it breaks. |
| Thinking in silence | Say what you are weighing. |
| Giving a choice without its cost | Say what you give up. |

## Key takeaways

- Questions first.
- Simple, then deeper.
- Say the trade-offs aloud.
