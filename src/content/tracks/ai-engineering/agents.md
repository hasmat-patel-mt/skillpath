---
title: "Agents, and when not to build one"
description: "Choose the simplest design that does the job."
order: 10
minutes: 13
level: "Intermediate"
quiz:
  - question: "What makes something an agent?"
    options: ["The model chooses its own next steps", "The program calls the model many times", "The reply is shown in a chat window"]
    answer: 0
    explain: "If your code fixes the order of steps, it is a workflow, even with many calls."
  - question: "The steps are always the same three. What should you build?"
    options: ["A workflow written in code", "An agent with three tools", "Three agents that talk"]
    answer: 0
    explain: "Known steps in code are cheaper, faster and easier to debug."
  - question: "What limits the damage a confused agent can do?"
    options: ["Narrow tools, limits and approvals", "A longer and stricter system prompt", "A model with a larger context window"]
    answer: 0
    explain: "Instructions can be misread. Permissions in code cannot."
task: "For each, choose single call, workflow or agent: (a) translate a product description; (b) read an invoice, check it against an order, then file it; (c) find why a test is failing in a codebase."
solution: |
  (a) Single call.
  (b) Workflow: the steps are known. A model reads, code compares and files.
  (c) Agent: what to open next depends on what was just found, and a
      test run shows whether it succeeded.
---

There are three broad designs. Start at the top and move down only when you must.

| Design | Who decides the steps | Good for |
|---|---|---|
| Single call | Nobody: one step | Classify, extract, summarise, answer |
| Workflow | Your code | Known stages, each possibly a model call |
| Agent | The model | Open tasks where the path cannot be known ahead |

## An agent is a loop

It is the tool loop from lesson 6, with tools broad enough that the model plans its own route.

```ts
import { betaZodTool } from '@anthropic-ai/sdk/helpers/beta/zod';
import { z } from 'zod';

const readFile = betaZodTool({
  name: 'read_file',
  description: 'Read one file from the project.',
  inputSchema: z.object({ path: z.string() }),
  run: async ({ path }) => readInsideProject(path), // refuses paths outside it
});

const result = await client.beta.messages.toolRunner({
  model: 'claude-opus-5-6',
  max_tokens: 16000,
  max_iterations: 15,
  tools: [readFile, runTests],
  messages: [{ role: 'user', content: 'Find out why the date test fails.' }],
});
```

You host this loop. Anthropic also offers Managed Agents (beta), which runs the loop and a sandbox for you.

## Before you build one

- Can success be checked, by a test or a person?
- Is a mistake cheap to undo?
- Is the value worth the extra time and cost?

A "no" to any of these points to a simpler design.

## Worked example

The agent above reads files through `readInsideProject`. Here is one that cannot be talked out of the project folder. Make a folder `project` with `notes.txt` in it, and a `secret.txt` beside the folder.

Save as `read-file.ts`:

```ts
import { readFileSync, realpathSync } from 'node:fs';
import { resolve, sep } from 'node:path';

const root = realpathSync('project');

function readInsideProject(path: string): string {
  try {
    const full = realpathSync(resolve(root, path)); // follows links too
    if (!full.startsWith(root + sep)) return 'Refused: outside the project.';
    return readFileSync(full, 'utf8').trim();
  } catch {
    return 'Cannot read that file.';
  }
}

for (const path of ['notes.txt', '../secret.txt', 'missing.txt']) console.log(path, '->', readInsideProject(path));
```

It prints:

```text
notes.txt -> The date test fails on Mondays.
../secret.txt -> Refused: outside the project.
missing.txt -> Cannot read that file.
```

The path is worked out first and then checked. Looking for `..` in the text is not enough.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| An agent for a fixed set of steps | Write a workflow. |
| A tool that runs any command | Give narrow tools. |
| No limit on turns | Set `max_iterations`. |

## Key takeaways

- Known steps belong in code.
- Give agents a way to check their own work.
- Limit turns, tools and permissions.
