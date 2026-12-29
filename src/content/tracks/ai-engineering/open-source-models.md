---
title: "Open models: Hugging Face and Ollama"
description: "Run a model yourself, and know when it is worth it."
order: 12
minutes: 14
level: "Intermediate"
quiz:
  - question: "What must you check before using an open model in a product?"
    options: ["Whether its licence allows your use", "Whether its name is well known online", "Whether it was released this month"]
    answer: 0
    explain: "Open to download does not always mean free to use in any way."
  - question: "Which is a real reason to run a model yourself?"
    options: ["Data must not leave your own machines", "It always gives better answers than an API", "It removes the need to test the answers"]
    answer: 0
    explain: "Control over data is a strong reason. Quality and testing still need work."
  - question: "What limits which model fits on your computer?"
    options: ["Mostly the memory the model needs", "The number of files in your project", "The version of your code editor"]
    answer: 0
    explain: "The whole model has to be held in memory to run well."
task: "Run one small local model and your usual API model on the same ten eval questions. Compare the score and the time each answer takes."
solution: |
  model        score   seconds per answer
  api model    9/10    ...
  local model  6/10    ...
  Then decide per task: the local model may be enough for tagging
  tickets and not enough for writing replies to customers.
---

An open-weight model is one you can download and run. You can find them on [Hugging Face](https://huggingface.co/models), a public hub where each model has a page describing its purpose, size and licence.

## Run one with Ollama

[Ollama](https://ollama.com) downloads models and serves them on your machine.

```bash
ollama pull gemma4   # download, several gigabytes
ollama run gemma4    # chat in the terminal
ollama ls            # what you have
ollama rm gemma4     # free the space
```

Names change quickly, so pick a current one from the Ollama library.

## Call it from TypeScript

```bash
npm install ollama
```

```ts
import ollama from 'ollama';

const response = await ollama.chat({
  model: 'gemma4',
  messages: [{ role: 'user', content: 'Label this ticket as billing, bug or question: I was charged twice.' }],
});
console.log(response.message.content);
```

The server listens on `http://localhost:11434`. Do not expose it to the internet as it is.

## Small jobs in JavaScript

Transformers.js runs smaller models in Node or in the browser, for work such as embeddings and classification. In the browser, the visitor downloads the model, so keep it small.

## Open model or API?

| Run it yourself | Use an API |
|---|---|
| Data stays with you | Nothing to host |
| You pay for hardware and upkeep | You pay per request |
| You update and monitor it | The provider does |
| Works offline | Usually the stronger models |

Let your eval set decide. Try the smallest model that passes.

## Worked example

Small models often answer in a sentence. Turn the reply into a label your code can use. Save as `label.ts`:

```ts
const labels = ['billing', 'bug', 'question'] as const;

// small models often add words: accept only when exactly one label appears
function toLabel(reply: string) {
  const found = labels.filter((label) => new RegExp(`\\b${label}\\b`, 'i').test(reply));
  return found.length === 1 ? found[0] : 'unknown';
}

for (const reply of ['billing', 'Label: **Bug**.', 'This could be billing or a question.', 'I am not sure.']) {
  console.log(JSON.stringify(reply), '->', toLabel(reply));
}
```

It prints:

```text
"billing" -> billing
"Label: **Bug**." -> bug
"This could be billing or a question." -> unknown
"I am not sure." -> unknown
```

An honest `unknown` is better than a guess. Count how often it happens when you compare models.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Expecting exactly one word | Parse the reply and allow `unknown`. |
| Choosing a model by its download count | Run your eval set. |
| Ignoring the licence | Read it before you ship. |

## Key takeaways

- Read the model page and the licence.
- Memory decides what you can run.
- Compare on your own examples, not on public rankings.
