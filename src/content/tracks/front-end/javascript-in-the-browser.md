---
title: "JavaScript in the browser"
description: "Change the page, handle events and fetch data."
order: 7
minutes: 17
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

## Worked example

A search box that waits for a pause and drops old requests. It expects an input `#search`, a paragraph `#results` and an address `/api/rooms?q=` that returns a list of names:

```js
const box = document.querySelector('#search');
const output = document.querySelector('#results');
let controller;
let timer;

box.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => search(box.value.trim()), 250); // wait until typing pauses
});

async function search(words) {
  controller?.abort(); // an older answer is no longer wanted
  controller = new AbortController();
  if (!words) return (output.textContent = '');

  output.textContent = 'Searching…';
  try {
    const response = await fetch(`/api/rooms?q=${encodeURIComponent(words)}`, { signal: controller.signal });
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    const rooms = await response.json();
    output.textContent = rooms.length ? rooms.join(', ') : 'No rooms found.';
  } catch (error) {
    if (error.name !== 'AbortError') output.textContent = 'Search failed. Try again.';
  }
}
```

Type `atl` quickly: one request is sent, not three.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A request on every key press | Wait for a short pause. |
| An old reply overwriting a new one | Abort the previous request. |
| No message when it fails | Say what happened. |

## Key takeaways

- Delegate events.
- Treat all input as text.
- Handle failure and cancellation.
