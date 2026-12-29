---
title: "What AI engineering is"
description: "What the job covers, and how it differs from training models."
order: 1
minutes: 9
quiz:
  - question: "What does an AI engineer mostly work with?"
    options: ["Models that already exist, through an API", "New neural networks trained from scratch", "The chips and servers that models run on"]
    answer: 0
    explain: "Training frontier models is research work. AI engineering builds products on top of them."
  - question: "Why is testing an AI feature different from testing a normal function?"
    options: ["The same input can give different output", "Model calls cannot be run from a test", "Test frameworks do not support strings"]
    answer: 0
    explain: "You usually judge output against criteria across many examples instead of comparing it to one exact value."
  - question: "Which problem suits a language model best?"
    options: ["Sorting support emails by what they ask for", "Adding up the totals on an invoice file", "Checking that a password matches a hash"]
    answer: 0
    explain: "Reading loosely written language is what models are good at. Exact arithmetic and security checks belong in code."
task: "Pick one tool you use every week. Write down one feature in it that a language model could do, and one that should stay ordinary code. Give a reason for each."
solution: |
  Example: an expense tool
  Model: read a photo of a receipt and suggest a category.
    Receipts vary endlessly, and a person can correct a wrong guess.
  Code: add up the claim and apply the spending limit.
    The rule is exact, and a wrong answer costs money.
---

AI engineering is building software where a language model does part of the work. You rarely train a model. You send text (and often images or files) to one that already exists, and you design everything around that call.

## The parts you build

| Part | Question it answers |
|---|---|
| Prompt | What does the model need to know to do this well? |
| Context | Which documents, data and history go in this request? |
| Tools | What can the model look up or do? |
| Output handling | How does your code use the reply safely? |
| Evals | Is it actually good, and did the last change help? |
| Operations | What does it cost, how slow is it, what happens when it fails? |

## What changes compared with ordinary code

A function returns the same result every time. A model may not. That one fact shapes the job:

- You judge quality over many examples, not one.
- You plan for a wrong answer: show sources, ask a person to confirm, or check the result in code.
- A small wording change can alter behaviour, so you measure before and after.

## When not to use a model

If a rule can be written exactly, write the rule. It is faster, cheaper and easier to test. Use a model where the input is messy language, or where writing the rules by hand would never end.

## Worked example

Use rules where they work, and a model only for the rest. Save as `router.ts` and run `node router.ts` (Node 22.18 or newer). If your `package.json` says "type": "commonjs", change it to "module":

```ts
type Label = 'billing' | 'bug' | 'question';

// rules first: fast, free and the same every time
function byRule(text: string): Label | null {
  if (/\b(refund|invoice|charged)\b/i.test(text)) return 'billing';
  if (/\b(crash(es|ed)?|error)\b/i.test(text)) return 'bug';
  return null;
}

// stands for a model call: only unclear messages reach it
async function askModel(text: string): Promise<Label> {
  return 'question';
}

let modelCalls = 0;
for (const text of ['I was charged twice', 'The app crashed', 'It feels odd lately']) {
  let label = byRule(text);
  if (!label) {
    modelCalls++;
    label = await askModel(text);
  }
  console.log(label.padEnd(9), text);
}
console.log('model calls:', modelCalls);
```

It prints:

```text
billing   I was charged twice
bug       The app crashed
question  It feels odd lately
model calls: 1
```

Two of the three messages never reach the model. `askModel` stands for the real call.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A model for an exact rule | Write the rule. |
| Judging from one good answer | Try many examples. |
| No plan for a wrong answer | Decide who or what checks it. |

## Key takeaways

- You build with existing models; training them is a different job.
- Most of the work is around the call: context, tools, checks and evals.
- Exact rules stay in code.
