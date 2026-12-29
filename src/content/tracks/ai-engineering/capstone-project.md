---
title: "Capstone: an assistant that answers from documents"
description: "A complete AI feature with sources, evals, limits and a measured cost."
order: 16
minutes: 31
level: "Intermediate"
quiz:
  - question: "What should the assistant do when the documents do not cover a question?"
    options: ["Say so, and suggest where to ask", "Answer from general knowledge quietly", "Return the closest passage as the answer"]
    answer: 0
    explain: "A confident answer with no source is the failure that loses trust."
  - question: "Which evidence says most in an interview?"
    options: ["Eval scores before and after your changes", "A short video of one question going well", "The length and detail of the system prompt"]
    answer: 0
    explain: "Anyone can make one good example. Measured change shows engineering."
  - question: "Where is a daily spending limit enforced?"
    options: ["In your server code", "In the system prompt", "In the page script"]
    answer: 0
    explain: "A limit the model or the visitor can talk past is not a limit."
task: "Build the assistant, write 30 eval cases, and record the score and the cost per question for your first version and your best one."
solution: |
  A results table for the README (use your own numbers):
    Version   Passed    Cost per question   Slowest 5%
    first     __/30     $____               __ s
    best      __/30     $____               __ s
    Change that helped most: ______
    Still fails on: ______
---

Choose a set of documents you are **allowed to use**: your own notes, open documentation or a public handbook. Build a page where someone asks a question and gets an answer with its source. Never use an employer's or client's documents without permission.

## Must have

- Retrieval that returns the source of each passage.
- A clear "the documents do not say" answer.
- A streamed reply on a page that works with a keyboard and screen reader.
- The key on the server, and input length limited.
- A check of `stop_reason` and a message for each failure.
- One tool that changes something, with a confirmation step.
- Logs of tokens, time and errors for every request.
- A daily spending cap.

## The eval set

Thirty cases, in a file, run with one command:

| Kind | Cases |
|---|---|
| Ordinary questions | 15 |
| Answer spread over two documents | 5 |
| Not in the documents | 5 |
| Vague or misspelled | 3 |
| Trying to override the instructions | 2 |

For each, record which document should be found. Then you can tell a search failure from an answering failure.

## Score yourself

| Question | Ready when |
|---|---|
| How often is it right? | You give a number and how you measured it |
| What does one question cost? | You know, from your logs |
| What can a malicious document make it do? | Nothing without a person's approval |
| What did you try that did not help? | You have an example |

## Worked example

Tell a search failure from an answering failure. Save as `run-evals.ts`, and replace `app` with your own:

```ts
const cases = [
  { question: 'How many leave days do I get?', doc: 'leave.md', answer: '20' },
  { question: 'Where do broken laptops go?', doc: 'it.md', answer: 'floor two' },
  { question: 'Is there a gym?', doc: null, answer: 'do not say' },
];

// stands for your app: it returns what it found and what it said
async function app(question: string): Promise<{ found: string[]; text: string }> {
  if (/leave/i.test(question)) return { found: ['leave.md'], text: 'You get 20 days.' };
  if (/laptop/i.test(question)) return { found: ['leave.md'], text: 'The documents do not say.' };
  return { found: [], text: 'The documents do not say.' };
}

for (const c of cases) {
  const { found, text } = await app(c.question);
  const searchOk = c.doc === null || found.includes(c.doc);
  const answerOk = text.toLowerCase().includes(c.answer);
  const result = !searchOk ? 'search failed' : !answerOk ? 'answer failed' : 'ok';
  console.log(result.padEnd(14), c.question);
}
```

It prints:

```text
ok             How many leave days do I get?
search failed  Where do broken laptops go?
ok             Is there a gym?
```

The laptop question failed because the wrong document was found. Changing the prompt would not fix that.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Building the screen before the eval set | Write ten cases first. |
| No “not in the documents” cases | Add them. |
| Private documents | Use only what you may share. |

## Key takeaways

- Evals are the centre of the project, not an extra.
- Limits live in code.
- Publish what still fails; it shows judgement.
