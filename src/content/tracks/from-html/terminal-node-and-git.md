---
title: "Terminal, Node and npm"
description: "Run JavaScript outside the browser and use other people's code."
order: 7
minutes: 13
quiz:
  - question: "What is Node?"
    options: ["A way to run JavaScript outside a browser", "A type of HTML tag for loading scripts", "A company that hosts static websites"]
    answer: 0
    explain: "Node is what runs your server code and build tools."
  - question: "What is package.json for?"
    options: ["It lists the project and what it depends on", "It holds a copy of every installed library", "It stores the passwords the project needs"]
    answer: 0
    explain: "The libraries themselves go in node_modules, which you do not commit."
  - question: "Which belongs in .gitignore?"
    options: ["node_modules and .env", "package.json and src", "README.md and tests"]
    answer: 0
    explain: "Dependencies can be reinstalled, and secrets must not be shared."
task: "Create a folder, run npm init -y, write a script that prints the number of files in the folder, run it, and commit it with Git."
solution: |
  npm init -y
  npm pkg set type=module
  # count.js
  import { readdir } from 'node:fs/promises';
  const files = await readdir('.');
  console.log(`${files.length} items here`);

  node count.js
  git init && git add . && git commit -m "Count files"
---

The terminal is a text way to tell your computer what to do. It looks strange for a week and then saves you hours.

## A few commands

```bash
pwd              # where am I?
ls               # what is here?
cd my-project    # move into a folder
mkdir notes      # make a folder
```

## Run your first program

Install Node, then:

```bash
node --version
node hello.js
```

## Use other people's code

```bash
npm init -y               # start a project
npm pkg set type=module   # use import and top-level await
npm install zod           # add a library
```

```js
import { z } from 'zod';
const Email = z.email();
console.log(Email.safeParse('a@b.com').success); // true
```

## Save your history

`git add` chooses what to save and `git commit` saves it. The software engineering course covers Git with a team.

## Worked example

A first tool that reads a file you name. Save as `words.js`, and put a sentence in `notes.txt`:

```js
import { readFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.log('Usage: node words.js <file>');
  process.exit(1);
}

const words = readFileSync(file, 'utf8').split(/\s+/).filter(Boolean);
console.log(`${words.length} words`);
```

```bash
node words.js notes.txt
node words.js
```

The first counts the words. The second prints how to use it and ends with exit code 1.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Running the command in the wrong folder | Check with `pwd`. |
| No message when an argument is missing | Say how to use it. |
| Committing `node_modules` | List it in `.gitignore`. |

## Key takeaways

- Node runs JavaScript on your machine and on servers.
- npm installs libraries listed in `package.json`.
- Never commit `.env` or `node_modules`.
