---
title: "Answering from your documents"
description: "Retrieval: find the right text, then answer from it."
order: 13
minutes: 16
level: "Intermediate"
quiz:
  - question: "What does retrieval do?"
    options: ["Finds relevant text to give the model","Retrains the model","Compresses images"]
    answer: 0
    explain: "The model answers from what you pass in."
  - question: "What helps a reader trust an answer?"
    options: ["A link to the source","More adjectives","A longer reply"]
    answer: 0
    explain: "They can check it."
  - question: "You have five short pages. What is simplest?"
    options: ["Send all of them","Build a vector database","Fine-tune a model"]
    answer: 0
    explain: "Add search only when it no longer fits."
task: "Answer questions from three text files and name the file used. Say you do not know when the answer is not there."
solution: |
  Read the files, wrap each in <doc name="..."> tags, and instruct:
  "Answer only from the documents and name the file. If it is not there, say so."
---

## Steps

1. Split documents into small pieces.
2. Find the pieces that match the question.
3. Give them to the model with the question.
4. Show the sources.

For small sets, send everything. For larger ones, use keyword search, or **embeddings** (numbers that capture meaning) from an embedding provider, stored in PostgreSQL with **pgvector**.

## Worked example

Search with sources, and skip the model when nothing matches. Save as `find.ts`:

```ts
const docs = {
  'billing.md': 'Invoices are sent on the first day of the month.\n\nYou can pay by card or bank transfer.',
  'support.md': 'Support replies within one working day.',
};

const pieces = Object.entries(docs).flatMap(([source, text]) => text.split('\n\n').map((body) => ({ source, body })));
const common = new Set(['the', 'can', 'you', 'how', 'are', 'and', 'there']);
const words = (text: string) => (text.toLowerCase().match(/[a-z]{3,}/g) ?? []).filter((word) => !common.has(word));

function find(question: string) {
  const asked = new Set(words(question));
  return pieces
    .map((piece) => ({ ...piece, score: words(piece.body).filter((word) => asked.has(word)).length }))
    .filter((piece) => piece.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
}

for (const question of ['How can I pay?', 'When does support reply?', 'Is there a discount?']) {
  const found = find(question);
  // nothing found: answer without calling the model at all
  console.log(question, '->', found.length ? found.map((piece) => piece.source).join(', ') : 'The documents do not say.');
}
```

It prints:

```text
How can I pay? -> billing.md
When does support reply? -> support.md
Is there a discount? -> The documents do not say.
```

This matches exact words only. “Payment” would not find “pay”.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Sending every document each time | Send the pieces that match. |
| An answer with no source | Show where it came from. |
| Calling the model when nothing was found | Say so directly. |

## Key takeaways

- Start simple.
- Test that the right pieces are found, not only the answer.
- Let the assistant say it does not know.
