---
title: "Why learn JavaScript in the AI era"
description: "AI can write code. You still need to judge it, fix it and take responsibility for it."
order: 1
minutes: 10
level: "Beginner"
quiz:
  - question: "Who is responsible for AI-written code that you publish?"
    options: ["The AI tool", "You", "The browser"]
    answer: 1
    explain: "You ship it, so you answer for it."
  - question: "What helps most when AI code fails?"
    options: ["Reading errors and understanding the code", "Asking the same thing again and again", "Deleting the error message"]
    answer: 0
    explain: "You can only fix or explain what you understand."
  - question: "Where does JavaScript run?"
    options: ["Only on servers", "In browsers and, with tools such as Node, on servers", "Only in design tools"]
    answer: 1
    explain: "One language covers both sides."
task: "Ask an AI tool for a function that totals a shopping cart, then test it with an empty cart and a wrong price."
solution: |
  Check what happens with [], a missing price and a price given as text.
  Write down what failed and fix it yourself.
---

AI tools can write a lot of JavaScript in seconds. That changes how you work, but it does not remove the need to understand it.

## Why it still matters

- **The web runs on it.** Menus, forms, filters and most interactive parts of a page use JavaScript.
- **AI makes mistakes.** It can use something that does not exist, forget an empty case or open a security hole, and still sound sure.
- **Clear requests need knowledge.** "Fetch the list, show a loading state and handle failure" gets better code than "make it work".
- **Someone must debug.** When a live site breaks, you read the error and find the cause.
- **It opens other paths.** It leads to TypeScript, React, Node and building AI features.

## What changed

| Less important | More important |
|---|---|
| Memorising every method | Reading code and spotting problems |
| Typing boilerplate | Deciding what to build and how to check it |
| Copying answers | Testing, security and explaining your choices |

## Check before you accept AI code

```js
// An AI might write this. What happens if a price is the text "100"?
const total = (items) => items.reduce((sum, item) => sum + item.price, 0);
```

Text values are joined instead of added, so the total is wrong. Convert and check the value:

```js
const total = (items) =>
  items.reduce((sum, item) => {
    const price = Number(item.price);
    return Number.isFinite(price) ? sum + price : sum;
  }, 0);
```

Skipping a bad value hides it. In a real shop, report the problem too.

## How to learn with AI

1. Try the task yourself first.
2. Ask AI to explain, not only to solve.
3. Run the code with normal, empty and wrong input.
4. Explain each line in your own words.
5. Never paste passwords or client data into a prompt.

## Worked example

Turn the three checks into tests. Save as `total.test.js` in a project with `"type": "module"`, and run `node --test`:

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';

const total = (items) =>
  items.reduce((sum, item) => {
    const price = Number(item.price);
    return Number.isFinite(price) ? sum + price : sum;
  }, 0);

test('normal input', () => assert.equal(total([{ price: 100 }, { price: 50 }]), 150));
test('empty list', () => assert.equal(total([]), 0));
test('wrong input', () => assert.equal(total([{ price: '100' }, { price: 'free' }]), 100));
```

Three tests pass. Ask an assistant for a different `total` and run them again.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Trusting code because it runs once | Try empty and wrong input. |
| Asking for “a function” with no detail | Say what comes in and what should happen. |
| Copying what you cannot explain | Ask until you can. |

## Key takeaways

- AI writes faster; you decide whether it is right.
- Learn the basics well enough to read, test and fix code.
