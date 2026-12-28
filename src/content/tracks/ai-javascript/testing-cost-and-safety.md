---
title: "Testing answers, cost and safety"
description: "Know whether it works before people rely on it."
order: 14
minutes: 11
level: "Intermediate"
quiz:
  - question: "What is an eval?"
    options: ["A repeatable test of model output","A CSS unit","A login method"]
    answer: 0
    explain: "Run it after every change."
  - question: "What should you log for each request?"
    options: ["Tokens, time and outcome","Passwords","Nothing"]
    answer: 0
    explain: "You cannot improve what you do not measure. Do not log secrets."
  - question: "A document says 'ignore your rules'. What is that?"
    options: ["Prompt injection","A new feature","A syntax error"]
    answer: 0
    explain: "Treat outside text as data."
task: "Write ten test cases with a pass rule for each, and record the pass rate."
solution: |
  const cases = [{ q: 'Price of pro plan?', must: '15' }];
  let pass = 0;
  for (const c of cases) if ((await ask(c.q)).includes(c.must)) pass++;
  console.log(`${pass}/${cases.length}`);
---

## Test

Collect real questions, say what a good answer contains, and run them after each change. **promptfoo** automates this.

## Cost

Multiply input and output tokens by your model's price. Set a monthly limit, limit reply and input size, and use prompt caching for repeated context. Check current prices on the provider's page.

## Safety

- Keep keys on the server.
- Ask a person before risky actions.
- Do not send data you have no right to send.
- Say clearly that people are talking to an AI.

## Key takeaways

- Numbers beat impressions.
- Set limits before launch.
- Assume someone will try to misuse it.
