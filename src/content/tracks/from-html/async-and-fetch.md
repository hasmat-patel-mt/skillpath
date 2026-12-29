---
title: "Waiting and fetching data"
description: "Ask another computer for data and handle the wait."
order: 6
minutes: 14
level: "Intermediate"
quiz:
  - question: "What does await do?"
    options: ["Pauses this function until the result arrives", "Stops the whole browser until it is done", "Runs the request twice to be certain"]
    answer: 0
    explain: "The rest of the page stays responsive while the function waits."
  - question: "A request comes back with status 404. What does fetch do by default?"
    options: ["Returns a response you must check", "Throws an error for you to catch", "Tries the same request once more"]
    answer: 0
    explain: "fetch only throws when no response arrives. Check response.ok yourself."
  - question: "Why must a secret API key never be in browser code?"
    options: ["Any visitor can read it", "The browser cannot store text", "It slows the page down"]
    answer: 0
    explain: "Everything sent to the browser is public."
task: "Fetch a list from a free public test API such as https://jsonplaceholder.typicode.com/users and show the names on a page, with a message while loading and one if it fails."
solution: |
  const output = document.querySelector('#output');
  output.textContent = 'Loading...';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error(response.status);
    const users = await response.json();
    output.textContent = users.map((u) => u.name).join(', ');
  } catch {
    output.textContent = 'Could not load the list. Try again.';
  }
  // Use <script type="module"> so await works at the top level.
---

Some work takes time: a request over the network, a database query, a model writing a reply. JavaScript lets you wait without freezing everything.

## async and await

```js
async function loadPost(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

const post = await loadPost(1);
console.log(post.title);
```

## Always plan three states

| State | What the person sees |
|---|---|
| Loading | That something is happening |
| Success | The result |
| Failure | What went wrong and what to do |

## APIs

An API is a way for programs to ask each other for things. You send a request to an address and get data back, usually as JSON. Calling an AI model is exactly this.

## Worked example

All three states, against a small server in the same file so no internet is needed. Save as `states.js`:

```js
import { createServer } from 'node:http';

// a tiny server to ask, so this runs without the internet
const server = createServer((request, response) => {
  if (request.url !== '/posts/1') return response.writeHead(404).end();
  response.end(JSON.stringify({ title: 'Hello' }));
});
await new Promise((resolve) => server.listen(0, resolve));
const base = `http://localhost:${server.address().port}`;

async function show(id) {
  console.log('Loading post', id);
  try {
    const response = await fetch(`${base}/posts/${id}`);
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    console.log('Success:', (await response.json()).title);
  } catch (error) {
    console.log('Failed:', error.message);
  }
}

await show(1);
await show(2);
server.close();
server.closeAllConnections();
```

It prints:

```text
Loading post 1
Success: Hello
Loading post 2
Failed: Request failed: 404
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Forgetting `await` | You get a promise, not the data. |
| Assuming a reply means success | Check `response.ok`. |
| No loading state | People press again. |

## Key takeaways

- `await` waits for the result.
- Check `response.ok`.
- Secrets stay off the browser.
