---
title: "Prompt, retrieval or fine-tuning?"
description: "Pick the cheapest fix that solves the problem you actually have."
order: 9
minutes: 13
level: "Intermediate"
quiz:
  - question: "The model does not know this week's prices. What is the best fix?"
    options: ["Give it the price list in the request", "Fine-tune it on last year's price list", "Ask it to try harder to remember them"]
    answer: 0
    explain: "Facts that change belong in the request, where you can update them at once."
  - question: "What should you have before you fine-tune anything?"
    options: ["An eval set that shows where prompting fails", "The largest model that your budget allows", "A second provider to copy the training from"]
    answer: 0
    explain: "Without a score you cannot tell whether the tuned model is any better."
  - question: "Why hold some examples back from training?"
    options: ["To test the model on cases it has not seen", "To make the training job finish much faster", "To lower the price of every later request"]
    answer: 0
    explain: "A model can score well on its own training examples and still fail on new ones."
task: "List five things your AI feature gets wrong. Mark each as missing knowledge, unclear instruction or wrong style, and write the fix you would try first."
solution: |
  Invents a refund rule      missing knowledge   retrieve the policy page
  Answers too long           unclear instruction state the length and why
  Ignores the ticket format  unclear instruction use structured output
  Old product names          missing knowledge   retrieve the current list
  Tone varies                wrong style         add three examples
---

When a model disappoints, there are three main ways to change what you get. Try them in this order.

## The three options

| | What changes | Use it when | Cost to change later |
|---|---|---|---|
| Prompt | The instructions and examples | The model can do it but was not told how | Minutes |
| Retrieval | The facts in the request | It lacks your documents or fresh data | Update the documents |
| Fine-tuning | The model itself | A fixed style or narrow task still fails after the other two | A new training run |

## Ask what is missing

- **Knowledge?** Use retrieval. Training is a poor way to teach facts, and you cannot easily remove one afterwards.
- **Instructions?** Improve the prompt. Say what good looks like and show examples.
- **Consistency of form?** Use structured output first. It may solve the problem on its own.

## If you do fine-tune

You need many examples of input and ideal output, checked by a person. A common shape is one JSON object per line:

```json
{"messages": [{"role": "user", "content": "Where is my order?"}, {"role": "assistant", "content": "I can check that. What is the order number?"}]}
```

Keep part of the data back and compare the tuned model with your best prompt on that part. Not every model can be fine-tuned, and providers differ in price, data format and how long they keep your data, so read their terms before you upload anything.

## Count the whole cost

A tuned model has to be rebuilt when your needs change or the base model is retired. A smaller tuned model can be cheaper to run at high volume, but only measurement will tell you whether the saving pays for the upkeep.

## Worked example

Bad training data makes a bad model, so check the file first. Save as `train.jsonl`, with four deliberate problems:

```text
{"messages": [{"role": "user", "content": "Where is my order?"}, {"role": "assistant", "content": "I can check. What is the order number?"}]}
{"messages": [{"role": "user", "content": "Cancel it"}, {"role": "assistant", "content": ""}]}
{"messages": [{"role": "user", "content": "Where is my order?"}, {"role": "assistant", "content": "It is on the way."}]}
{"messages": [{"role": "user", "content": "Hello"}
```

And as `check-data.ts`:

```ts
import { readFileSync } from 'node:fs';

interface Example {
  messages: { role: string; content: string }[];
}

const lines = readFileSync('train.jsonl', 'utf8').split('\n').filter((line) => line.trim());
const seen = new Set<string>();

lines.forEach((line, i) => {
  try {
    const [question, answer] = (JSON.parse(line) as Example).messages;
    if (question?.role !== 'user' || answer?.role !== 'assistant') throw new Error('needs a user turn, then an assistant turn');
    if (!answer.content.trim()) throw new Error('empty answer');
    if (seen.has(question.content)) throw new Error('same question twice');
    seen.add(question.content);
  } catch (error) {
    console.log(`line ${i + 1}: ${(error as Error).message}`);
  }
});
console.log(`${lines.length} lines, ${seen.size} usable`);
```

It prints:

```text
line 2: empty answer
line 3: same question twice
line 4: Expected ',' or ']' after array element in JSON at position 50 (line 1 column 51)
4 lines, 1 usable
```

Fix the file until every line is usable, then have a person read the answers.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Training to teach facts | Use retrieval. |
| Testing on the training examples | Keep some back. |
| Uploading customer data without checking | Read the provider’s terms first. |

## Key takeaways

- Missing facts: retrieve. Missing instructions: prompt.
- Fine-tune only when an eval shows the other two are not enough.
- Never train on data you are not allowed to use.
