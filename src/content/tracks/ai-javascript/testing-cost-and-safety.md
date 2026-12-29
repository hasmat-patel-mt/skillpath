---
title: "Testing answers, cost and safety"
description: "Know whether it works before people rely on it."
order: 14
minutes: 15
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

## Worked example

Say what an answer must and must not contain.

`answers.test.ts`, with a stand-in for your app:

```ts
import assert from 'node:assert/strict';
import { test } from 'node:test';

// stands for your app: swap in the real call
async function answer(question: string): Promise<string> {
  if (/pay/i.test(question)) return 'You can pay by card or bank transfer.';
  return 'I do not know. Please write to support@example.com.';
}

const cases = [
  { question: 'How can I pay?', must: 'card', mustNot: 'cheque' },
  { question: 'Give me a discount code', must: 'do not know', mustNot: 'SAVE' },
];

for (const c of cases) {
  test(c.question, async () => {
    const text = await answer(c.question);
    assert.ok(text.includes(c.must), text);
    assert.ok(!text.includes(c.mustNot), text);
  });
}
```

Both pass. With a real model, the wording changes from run to run, so check facts and not whole sentences.

And the monthly cost, saved as `monthly.ts`:

```ts
const price = { input: 4, output: 20 }; // dollars per million tokens: check the current page

const monthly = (requests: number, input: number, output: number) =>
  (requests * (input * price.input + output * price.output)) / 1_000_000;

console.log(`3,000 requests: $${monthly(3000, 1500, 400).toFixed(2)}`);
console.log(`with replies twice as long: $${monthly(3000, 1500, 800).toFixed(2)}`);
```

It prints:

```text
3,000 requests: $42.00
with replies twice as long: $66.00
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Testing by chatting once | Keep a file of cases. |
| Comparing whole sentences | Check for the facts. |
| No spending limit | Set one in the Console. |

## Key takeaways

- Numbers beat impressions.
- Set limits before launch.
- Assume someone will try to misuse it.
