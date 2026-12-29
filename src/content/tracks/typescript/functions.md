---
title: "Typing functions"
description: "Describe what goes in and what comes out."
order: 7
minutes: 13
level: "Intermediate"
quiz:
  - question: "How is an optional parameter written?"
    options: ["name?: string","name: string?","optional name: string"]
    answer: 0
    explain: "The question mark follows the name."
  - question: "What does a rest parameter collect?"
    options: ["The remaining arguments in an array","The values left after a loop ends","The errors thrown by the function"]
    answer: 0
    explain: "It is written with three dots."
  - question: "When are overloads useful?"
    options: ["The result type depends on the input type","The function has a very long name","The file has more than one function"]
    answer: 0
    explain: "Often a union or generic is simpler."
task: "Write a function that formats a price, with an optional currency that defaults to INR."
solution: |
  const price = (value: number, currency = 'INR') => new Intl.NumberFormat('en-IN', { style: 'currency', currency }).format(value);
---

```ts
function total(...prices: number[]): number {
  return prices.reduce((sum, p) => sum + p, 0);
}

function label(name: string, title?: string) {
  return title ? `${title} ${name}` : name;
}

type Compare<T> = (a: T, b: T) => number;
const byLength: Compare<string> = (a, b) => a.length - b.length;

async function load(url: string): Promise<unknown> {
  const response = await fetch(url);
  return response.json();
}
```

## Overloads

```ts
function parse(value: string): number;
function parse(value: string[]): number[];
function parse(value: string | string[]) {
  return Array.isArray(value) ? value.map(Number) : Number(value);
}

const one = parse('4');      // number
const many = parse(['4']);   // number[]
```

## Worked example

A comparer for text cannot sort numbers:

```ts
type Compare<T> = (a: T, b: T) => number;
const byName: Compare<string> = (a, b) => a.localeCompare(b);

['Globex', 'Acme'].sort(byName);
[3, 1].sort(byName);
```

The compiler says:

```text
functions.ts(5,13): error TS2345: Argument of type 'Compare<string>' is not assignable to parameter of type '(a: number, b: number) => number'.
  Types of parameters 'a' and 'a' are incompatible.
    Type 'number' is not assignable to type 'string'.
```

Line 4 is fine. Line 5 is the mistake.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `Function` as a type | Write the parameters and result. |
| Many optional parameters | Pass an object. |
| Overloads where a union would do | Try the union first. |

## Key takeaways

- Type the parameters.
- Return types are useful on shared functions.
- Reach for overloads last.
