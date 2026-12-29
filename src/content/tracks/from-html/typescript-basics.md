---
title: "TypeScript: catching mistakes early"
description: "Say what shape your data has and let the editor check it."
order: 8
minutes: 12
level: "Intermediate"
quiz:
  - question: "When does TypeScript report a type mistake?"
    options: ["While you write or check the code", "Only after users have run it", "When the server is restarted"]
    answer: 0
    explain: "Finding mistakes before the program runs is the point."
  - question: "Data arrives from an API. Do your types guarantee its shape?"
    options: ["No, so check it while the program runs", "Yes, because the type names the fields", "Yes, if the file ends in .ts"]
    answer: 0
    explain: "Types are removed before running. Outside data needs a real check."
  - question: "What does a question mark mean in age?: number"
    options: ["The property may be missing", "The value may be any type", "The editor should ignore it"]
    answer: 0
    explain: "Code that reads it has to handle undefined."
task: "Write a type for a support ticket with an id, a title, a status that is only open or closed, and an optional assignee. Then write a function that returns the open ones."
solution: |
  interface Ticket {
    id: number;
    title: string;
    status: 'open' | 'closed';
    assignee?: string;
  }
  const openTickets = (tickets: Ticket[]) =>
    tickets.filter((t) => t.status === 'open');
---

TypeScript is JavaScript with types added. The role courses use it.

## Add types

```ts
interface Product {
  name: string;
  price: number;
  tags?: string[];
}

function label(product: Product): string {
  return `${product.name}: ${product.price}`;
}

label({ name: 'Mug', price: 'nine' }); // error: price must be a number
```

## Run it

Node 22.18 or newer runs `.ts` files directly. It removes the types **without checking them**, so check with the compiler too:

```bash
node shop.ts
npm install --save-dev typescript
npx tsc --noEmit --strict shop.ts
```

## Let the editor help

Hover over a name to see its type. Autocomplete works because the types say what exists.

## Worked example

Node runs this file without checking it. Save as `shop.ts`:

```ts
interface Product {
  name: string;
  price: number;
}

const fromForm = { name: 'Mug', price: '9' }; // a form gives text

function label(product: Product): string {
  return `${product.name}: ${product.price.toFixed(2)}`;
}

console.log(label(fromForm));
```

`npx tsc --noEmit --strict shop.ts` reports the mistake before anyone meets it:

```text
shop.ts(12,19): error TS2345: Argument of type '{ name: string; price: string; }' is not assignable to parameter of type 'Product'.
  Types of property 'price' are incompatible.
    Type 'string' is not assignable to type 'number'.
```

Running it with `node shop.ts` instead crashes: `product.price.toFixed is not a function`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Believing `node file.ts` checks types | It only removes them. |
| `any` to silence errors | Fix the value. |
| Types on everything | Start with what functions receive. |

## Key takeaways

- Types describe the shape of data.
- They help while writing, not while running.
- Validate anything that comes from outside.
