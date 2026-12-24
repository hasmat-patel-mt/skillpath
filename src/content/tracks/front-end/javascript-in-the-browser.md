---
title: "JavaScript in the browser"
description: "Change the page, handle events and fetch data."
order: 7
minutes: 14
level: "Intermediate"
quiz:
  - question: "Why listen on a parent instead of on every row?"
    options: ["One listener also covers rows added later", "Events then happen in a different order", "Rows can no longer be clicked twice"]
    answer: 0
    explain: "This is called event delegation."
  - question: "What should you use to show text from a user?"
    options: ["textContent", "innerHTML", "document.write"]
    answer: 0
    explain: "textContent never treats the text as markup."
  - question: "When does fetch reject its promise?"
    options: ["When the request itself fails", "Whenever the status is not 200", "Whenever the reply is empty"]
    answer: 0
    explain: "Check response.ok for error statuses."
task: "Build a search box that filters a list as you type, and shows a message when nothing matches."
solution: |
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    for (const li of list.children) {
      li.hidden = !li.textContent.toLowerCase().includes(q);
      if (!li.hidden) shown++;
    }
    status.textContent = shown ? `${shown} found` : 'Nothing matches';
  });
---

The **DOM** is the page as objects. JavaScript reads and changes it.

## Events and delegation

```js
const list = document.querySelector('#tasks');

list.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-remove]');
  if (!button) return;
  button.closest('li').remove();
});
```

## Fetching data

```js
async function load(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

const controller = new AbortController();
load('/api/tasks', controller.signal).catch((error) => {
  if (error.name !== 'AbortError') console.error(error);
});
```

Use the controller to cancel a request that is no longer needed, such as an old search.

## Load scripts well

`<script type="module" src="app.js"></script>` runs after the HTML is read and keeps its names to itself.

New to the language? Start with [the JavaScript course](/courses/from-html/), which also introduces TypeScript.

## Key takeaways

- Delegate events.
- Treat all input as text.
- Handle failure and cancellation.
