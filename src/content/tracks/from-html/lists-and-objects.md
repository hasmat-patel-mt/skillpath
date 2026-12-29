---
title: "Lists and objects"
description: "Hold real data and work through it."
order: 4
minutes: 14
quiz:
  - question: "Which would you use to describe one product with a name and a price?"
    options: ["An object", "A list", "A boolean"]
    answer: 0
    explain: "An object groups named facts about one thing."
  - question: "What does filter give back?"
    options: ["A new list of the items that pass", "The first item that passes", "The old list with items removed"]
    answer: 0
    explain: "filter leaves the original list unchanged."
  - question: "What is the position of the first item in a list?"
    options: ["0", "1", "-1"]
    answer: 0
    explain: "Counting starts at zero."
task: "Given a list of books with a title and a pages number, print the titles of books over 300 pages, then the total number of pages."
solution: |
  const books = [
    { title: 'A', pages: 120 },
    { title: 'B', pages: 480 },
    { title: 'C', pages: 350 },
  ];
  const long = books.filter((b) => b.pages > 300).map((b) => b.title);
  const total = books.reduce((sum, b) => sum + b.pages, 0);
  console.log(long, total); // ['B', 'C'] 950
---

Most programs take a list of things and do something with each one. A product grid, a menu and a comment thread are all lists.

## Lists and objects

```js
const skills = ['HTML', 'CSS', 'JavaScript'];
console.log(skills[0]);     // HTML
console.log(skills.length); // 3

const product = { name: 'Mug', price: 9, inStock: true };
console.log(product.name);  // Mug
```

## Do something with each item

```js
const products = [
  { name: 'Mug', price: 9, inStock: true },
  { name: 'Poster', price: 15, inStock: false },
];

for (const item of products) {
  console.log(item.name);
}

const available = products.filter((p) => p.inStock);   // keep some
const names = products.map((p) => p.name);             // change each
const cheap = products.find((p) => p.price < 10);      // first match
```

`(p) => p.inStock` is a short way to write a function.

## Why this matters

The data you get from a server or an AI model arrives as lists and objects, usually written as **JSON**, which looks almost the same.

## Worked example

A shopping cart with `filter`, `map` and `reduce`. Save as `cart.js`:

```js
const cart = [
  { name: 'Mug', price: 9, quantity: 2 },
  { name: 'Poster', price: 15, quantity: 1 },
  { name: 'Sticker', price: 2, quantity: 0 },
];

const bought = cart.filter((item) => item.quantity > 0);
const lines = bought.map((item) => `${item.quantity} x ${item.name}`);
const total = bought.reduce((sum, item) => sum + item.price * item.quantity, 0);

console.log(lines.join(', '));
console.log('total', total);
console.log(JSON.stringify(bought[0]));
```

It prints:

```text
2 x Mug, 1 x Poster
total 33
{"name":"Mug","price":9,"quantity":2}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Changing the list while looping | Make a new list. |
| `map` when nothing is kept | Use `for...of`. |
| Reading a property of nothing | Check that `find` found something. |

## Key takeaways

- Lists for many things, objects for facts about one thing.
- `filter`, `map` and `find` cover most daily work.
- JSON is how this data travels.
