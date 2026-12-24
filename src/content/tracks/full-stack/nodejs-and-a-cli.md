---
title: "Checkpoint 4: Node.js and a command line app"
description: "Run JavaScript outside the browser and work with files."
order: 5
minutes: 11
level: "Beginner"
quiz:
  - question: "What can Node.js do that a web page cannot?"
    options: ["Read and write files on the computer", "Show a heading and a paragraph", "Respond when a key is pressed"]
    answer: 0
    explain: "Node runs on the machine, not inside a browser sandbox."
  - question: "Where are command line arguments found?"
    options: ["process.argv", "window.args", "document.input"]
    answer: 0
    explain: "The first two entries are Node and the script."
  - question: "What should a failed command do?"
    options: ["Set a non-zero exit code", "Print nothing and finish", "Restart the whole computer"]
    answer: 0
    explain: "Other programs use the exit code to know it failed."
task: "Add a remove command that takes a number, and print a helpful message when the number does not exist."
solution: |
  if (command === 'remove') {
    const index = Number(words[0]) - 1;
    if (!list[index]) { console.error('No application with that number'); process.exitCode = 1; }
    else { list.splice(index, 1); writeFileSync(file, JSON.stringify(list, null, 2)); }
  }
---

Before building a server, get comfortable with Node on its own.

## A small tool

Save this as `cli.ts`. Recent Node versions run TypeScript files directly, as long as they use only types that can be removed.

```ts
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const file = 'applications.json';
const list: string[] = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : [];
const [command, ...words] = process.argv.slice(2);
const name = words.join(' ');

if (command === 'add' && name) {
  list.push(name);
  writeFileSync(file, JSON.stringify(list, null, 2));
  console.log(`Added ${name}`);
} else if (command === 'list') {
  list.forEach((item, i) => console.log(`${i + 1}. ${item}`));
} else {
  console.log('Usage: node cli.ts add <company> | list');
  process.exitCode = 1;
}
```

```bash
node cli.ts add Acme Ltd
node cli.ts list
```

## Why it matters

You just wrote input, rules and storage. A web server is the same three things, with requests instead of commands.

## Key takeaways

- Node gives JavaScript files, processes and networking.
- Check input and explain how to use the tool.
- Exit codes tell others what happened.
