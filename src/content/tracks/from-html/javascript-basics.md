---
title: "JavaScript: values, decisions and functions"
description: "The first building blocks of every program."
order: 3
minutes: 12
quiz:
  - question: "When should you use let instead of const?"
    options: ["When the name will be given a new value", "When the value is a number or a piece of text", "When the line is inside a function"]
    answer: 0
    explain: "Use const by default. It tells the reader the name will not be reassigned."
  - question: "What does a return statement do?"
    options: ["Hands a value back to the caller", "Prints a value in the console", "Starts the function again"]
    answer: 0
    explain: "console.log only shows a value. return lets other code use it."
  - question: "What is the result of the comparison \"5\" === 5?"
    options: ["false, because the types differ", "true, because both show five", "An error that stops the program"]
    answer: 0
    explain: "=== compares type and value. Text and number are different types."
task: "Write a function called ticketPrice(age) that returns 0 under 5, 6 from 5 to 15, and 10 for everyone else. Test it with 4, 5, 15 and 16."
solution: |
  function ticketPrice(age) {
    if (age < 5) return 0;
    if (age <= 15) return 6;
    return 10;
  }
  console.log(ticketPrice(4), ticketPrice(5), ticketPrice(15), ticketPrice(16));
  // 0 6 6 10
---

Open your browser's developer tools and use the **Console** tab. You can run every example there.

## Values and names

```js
const siteName = 'SkillPath';  // text (a string)
let visitors = 0;              // a number that will change
const isOpen = true;           // true or false

visitors = visitors + 1;
console.log(`${siteName} has ${visitors} visitor`);
```

## Decisions

```js
const hour = 14;

if (hour < 12) {
  console.log('Good morning');
} else if (hour < 18) {
  console.log('Good afternoon');
} else {
  console.log('Good evening');
}
```

## Functions

A function is a named set of steps. It takes input and gives back a result.

```js
function addTax(price, rate) {
  return price + price * rate;
}

const total = addTax(100, 0.2); // 120
```

## Read the errors

A red message names the problem and the line. Read it before changing anything: it is the most useful thing on the screen.

## Worked example

Split a bill, and refuse input that makes no sense. Save as `bill.js`:

```js
function splitBill(amount, people, tip = 0.1) {
  if (!Number.isFinite(amount) || amount < 0) return 'Enter the bill amount.';
  if (!Number.isInteger(people) || people < 1) return 'Enter how many people.';
  const each = (amount * (1 + tip)) / people;
  return `Each pays ${each.toFixed(2)}`;
}

console.log(splitBill(1200, 4));
console.log(splitBill(1200, 0));
console.log(splitBill(Number('abc'), 2));
```

It prints:

```text
Each pays 330.00
Enter how many people.
Enter the bill amount.
```

The checks come first, so the sum only runs with good values.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `=` where you meant `===` | `=` stores; `===` compares. |
| Text added to a number | Convert with `Number()`. |
| Forgetting `return` | The function gives `undefined`. |

## Key takeaways

- `const` first, `let` when the value changes.
- `===` for comparing.
- Functions take input and `return` output.
