---
title: "Retrieval: answering from your documents"
description: "Find the right passages first, then ask the question."
order: 7
minutes: 15
level: "Intermediate"
quiz:
  - question: "Your answers are wrong. What should you check first?"
    options: ["Whether the right passage was retrieved", "Whether the model can be swapped", "Whether the reply could be shorter"]
    answer: 0
    explain: "If the passage never reached the model, no prompt can fix the answer."
  - question: "What is an embedding?"
    options: ["A list of numbers that stands for meaning", "A compressed copy of the whole file", "A link from a question to its answer"]
    answer: 0
    explain: "Texts with similar meaning get vectors that sit close together."
  - question: "When might you skip retrieval altogether?"
    options: ["The whole set of documents fits in the prompt", "The documents change more than once a week", "The users write their questions in full"]
    answer: 0
    explain: "A small, stable set can simply be sent, and cached."
task: "Take five pages of any documentation. Write ten questions a user might ask and note which page answers each. This list is your retrieval test set."
solution: |
  [
    { "question": "How do I change my password?", "page": "account.md" },
    { "question": "Can I get an invoice?",        "page": "billing.md" }
  ]
  For each question, run your search and check that the expected page
  is in the top results. Fix this before tuning any prompt.
---

A model does not know your company's documents. Retrieval-augmented generation (RAG) finds relevant passages and puts them in the request.

## The pipeline

1. **Split** documents into passages, keeping each one able to stand alone (keep its heading).
2. **Index** them, by keywords, by embeddings, or both.
3. **Search** with the user's question and take the best few.
4. **Ask**, with those passages in the prompt.

## Search by meaning

An embedding model turns text into a vector. The Claude API does not offer one; Anthropic's [embeddings guide](https://platform.claude.com/docs/en/build-with-claude/embeddings) points to providers such as Voyage AI.

```ts
// embed() stands for your embedding provider's call.
const queryVector = await embed(question);

const similarity = (a: number[], b: number[]) => {
  let dot = 0, lenA = 0, lenB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    lenA += a[i] * a[i];
    lenB += b[i] * b[i];
  }
  return dot / Math.sqrt(lenA * lenB);
};

const best = passages
  .map((p) => ({ ...p, score: similarity(queryVector, p.vector) }))
  .sort((a, b) => b.score - a.score)
  .slice(0, 5);
```

For more than a few thousand passages, use a database with vector search. Keyword search still wins for exact codes and names, so many systems combine the two.

## Ask with sources

```ts
const content = `${best.map((p) => `<doc source="${p.source}">\n${p.text}\n</doc>`).join('\n')}

Question: ${question}
Answer only from the documents and name the source. If they do not say, tell me that.`;
```

Filter by what the user is allowed to read **before** searching.

## Worked example

Keyword search with the permission filter first. Save as `search.ts`:

```ts
const passages = [
  { source: 'handbook.md#leave', team: 'all', text: 'Staff get 20 days of paid leave each year.' },
  { source: 'handbook.md#laptops', team: 'all', text: 'Broken laptops go to the IT desk on floor two.' },
  { source: 'salaries.md#bands', team: 'hr', text: 'Salary bands are reviewed each April.' },
];

const words = (text: string) => new Set(text.toLowerCase().match(/[a-z]{3,}/g) ?? []);

function search(question: string, teams: string[]) {
  const asked = words(question);
  return passages
    .filter((p) => teams.includes(p.team)) // permissions come first
    .map((p) => ({ ...p, score: [...words(p.text)].filter((w) => asked.has(w)).length }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

const show = (question: string, teams: string[]) =>
  console.log(`${teams}:`, search(question, teams).map((p) => `${p.source} (${p.score})`).join(', ') || 'nothing found, so say so');

show('How many days of paid leave do I get?', ['all']);
show('When are salary bands reviewed?', ['all']);
show('When are salary bands reviewed?', ['all', 'hr']);
```

It prints:

```text
all: handbook.md#leave (4)
all: nothing found, so say so
all,hr: salaries.md#bands (4)
```

The salary passage never enters the request for someone outside HR. Matching words is crude: “holiday” would not find “leave”. Embeddings, in the next lesson, help with that.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Filtering after the model has answered | Filter before searching. |
| Passages with no source | Keep the file and heading with each one. |
| Blaming the model for a bad answer | First look at what the search returned. |

## Key takeaways

- Test search separately from answering.
- Ask for sources, and allow "the documents do not say".
- Apply access rules before retrieval.
