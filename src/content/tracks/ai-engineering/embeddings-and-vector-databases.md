---
title: "Embeddings and vector databases"
description: "Turn text into numbers you can search, and store them well."
order: 8
minutes: 16
level: "Intermediate"
quiz:
  - question: "You change to a different embedding model. What must you do?"
    options: ["Embed all your passages again", "Keep the old vectors and embed only new text", "Raise the number of results you return"]
    answer: 0
    explain: "Vectors from different models are not comparable, even when they are the same length."
  - question: "Why keep the heading with each passage?"
    options: ["So the passage still makes sense on its own", "So the database can sort passages by name", "So the model writes its answer in that style"]
    answer: 0
    explain: "A paragraph cut away from its heading often loses what it is about."
  - question: "When is a plain array searched in memory good enough?"
    options: ["With a few thousand passages that fit in memory", "Whenever the documents are written in English", "Only while no user has signed in yet"]
    answer: 0
    explain: "Start simple. Move to a database when size, updates or access rules call for it."
task: "Split three pages of documentation into passages, embed them, and search with five questions. Note which questions return the wrong passage and why."
solution: |
  question                    expected     got          cause
  How do I reset my password  account.md   account.md
  Why was I charged twice     billing.md   account.md   passage too long
  Fix: split billing.md by heading, embed again and rerun all five.
---

An embedding is a list of numbers that stands for the meaning of a piece of text. Texts that mean similar things get lists that sit close together, so you can search by meaning and not only by matching words.

## Make embeddings

You can call a provider, or run a small open model on your own machine. This runs locally with Transformers.js and downloads the model on first use.

```bash
npm install @huggingface/transformers
```

```ts
import { pipeline } from '@huggingface/transformers';

const extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');

const embed = async (texts: string[]): Promise<number[][]> =>
  (await extractor(texts, { pooling: 'mean', normalize: true })).tolist();
```

With `normalize: true` every vector has length 1, so a simple dot product tells you how close two texts are.

## Split documents into passages

Split where the writer already split: at headings, then paragraphs.

```ts
function chunk(markdown: string, max = 800) {
  return markdown.split(/\n(?=## )/).flatMap((section) => {
    const [heading, ...body] = section.split('\n');
    const passages: string[] = [];
    let current = heading;
    for (const paragraph of body.join('\n').split(/\n{2,}/).filter((p) => p.trim())) {
      if (current !== heading && current.length + paragraph.length > max) {
        passages.push(current);
        current = heading;
      }
      current += '\n\n' + paragraph.trim();
    }
    return current === heading ? passages : [...passages, current];
  });
}
```

## Store and search

| Where | Good for |
|---|---|
| An array in memory | Trying ideas, small and stable sets |
| Postgres with `pgvector` | Apps that already use Postgres |
| A vector database such as Qdrant, Chroma or Pinecone | Large sets and search-heavy products |

```sql
CREATE EXTENSION vector;
CREATE TABLE passages (id bigserial PRIMARY KEY, source text, body text, embedding vector(384));

-- <=> is cosine distance: smallest first
SELECT source, body FROM passages ORDER BY embedding <=> $1 LIMIT 5;
```

The number in `vector(384)` must match your model's output. Save the model's name beside the vectors, and update a passage's vector whenever its text changes.

## Other uses

The same vectors can group similar support tickets, suggest related articles and flag text that is unlike anything seen before.

## Worked example

See what the splitter above makes. Add `export` in front of `function chunk`, save it as `chunk.ts`, and save this as `try-chunk.ts`:

```ts
import { chunk } from './chunk.ts';

const handbook = `## Leave
Staff get 20 days of paid leave.

Ask your manager two weeks ahead.

## Laptops
Take a broken laptop to the IT desk.`;

for (const passage of chunk(handbook, 60)) console.log(JSON.stringify(passage));
```

With a limit of 60 it prints three passages:

```text
"## Leave\n\nStaff get 20 days of paid leave."
"## Leave\n\nAsk your manager two weeks ahead."
"## Laptops\n\nTake a broken laptop to the IT desk."
```

Each passage keeps its heading, so “Ask your manager” is still known to be about leave.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Splitting every 500 characters | Split at headings and paragraphs. |
| Comparing vectors from two models | Use one model, and store its name. |
| Old vectors after the text changed | Embed it again. |

## Key takeaways

- One model for both documents and questions.
- Split by meaning, and keep the heading.
- Test search with real questions before you tune prompts.
