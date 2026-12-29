---
title: "What you already know"
description: "Your HTML skills count. Here is what carries over and what is new."
order: 2
minutes: 8
quiz:
  - question: "What is the biggest new idea when moving from HTML to JavaScript?"
    options: ["Telling the computer what to do, step by step", "Writing tags that have longer names", "Choosing colours and fonts for a page"]
    answer: 0
    explain: "HTML describes what is on a page. A programming language describes what should happen."
  - question: "Which habit from HTML work helps most with code?"
    options: ["Checking the result in the browser often", "Writing the whole page before looking", "Copying a layout without reading it"]
    answer: 0
    explain: "Small change, look, repeat: programmers work the same way."
  - question: "You copy code that works but cannot explain it. What should you do?"
    options: ["Change parts of it until you can explain it", "Keep it, because working code is enough", "Delete it and never use examples again"]
    answer: 0
    explain: "Experimenting turns borrowed code into your own knowledge."
task: "Make two lists for yourself: five things you can do today, and five things your target job asks for that you cannot do yet."
solution: |
  Can do: semantic HTML, CSS layout, responsive pages, browser dev
  tools, explaining a design problem to a client.
  Cannot yet: write a function, call an API, use Git with a team,
  write a test, deploy something with a server.
  The second list is your plan. Cross items off as you finish lessons.
---

You are not starting from zero. You already work with files, a browser, developer tools and people who want something built.

## What carries over

| You know | It becomes |
|---|---|
| HTML structure | The page your code reads and changes |
| Forms | The input your programs receive |
| Browser dev tools | Your debugger |
| Accessibility and layout | Interfaces people can actually use |
| Turning a design into a page | Turning a request into working software |

## What is new

- **Logic:** decisions, repetition and reusable steps.
- **Data:** storing it, moving it and keeping it correct.
- **Servers:** code that runs somewhere the user cannot see.
- **Failure:** planning for things that go wrong.

## How to learn it

Type the examples instead of copying them. Predict what will happen, run it, and find out why you were wrong. That last step is where most learning happens.

## Worked example

HTML you know, plus five lines of behaviour. Save as `password.html`:

```html
<label for="password">Password</label>
<input id="password" type="password">
<label><input id="show" type="checkbox"> Show password</label>

<script>
  const password = document.querySelector('#password');
  document.querySelector('#show').addEventListener('change', (event) => {
    password.type = event.target.checked ? 'text' : 'password';
  });
</script>
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Thinking you start from nothing | You know forms, labels and the browser. |
| A `div` made clickable | The checkbox already works with a keyboard. |
| Waiting to feel ready | Build something small today. |

## Key takeaways

- Your front-end skills are a real head start.
- The new part is logic, data and servers.
- Type, predict, run.
