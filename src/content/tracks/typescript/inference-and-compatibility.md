---
title: "Inference and compatibility"
description: "Let TypeScript work out types, and know when two match."
order: 3
minutes: 9
level: "Beginner"
quiz:
  - question: "Do you need to write a type on const n = 5?"
    options: ["No, it is inferred","Yes, always","Only inside functions"]
    answer: 0
    explain: "TypeScript already knows it is a number."
  - question: "How does TypeScript decide two object types match?"
    options: ["By their shape","By their names","By their file"]
    answer: 0
    explain: "This is called structural typing."
  - question: "Where are written types most useful?"
    options: ["On function parameters and public results","On every local variable you declare","On comments above each line"]
    answer: 0
    explain: "They document the boundary."
task: "Remove every type annotation that TypeScript can work out from a small file and check that nothing breaks."
solution: |
  const total = [1, 2, 3].reduce((sum, n) => sum + n, 0); // number
---

## Inference

```ts
const count = 3;                 // 3
let score = 10;                  // number
const names = ['Asha', 'Ravi'];  // string[]
const lengths = names.map((n) => n.length); // number[]
```

Write types where TypeScript cannot know them, mostly function parameters.

## Shape is what counts

```ts
interface Point { x: number; y: number }

function length(p: Point) {
  return Math.hypot(p.x, p.y);
}

const pin = { x: 3, y: 4, label: 'home' };
length(pin); // fine: it has x and y
// length({ x: 3, y: 4, label: 'home' }); // error: extra property in a literal
```

An object written directly in the call is checked for extra properties, which catches spelling mistakes.

## Key takeaways

- Let inference do the easy work.
- Matching is by shape.
- Annotate the edges of your code.
