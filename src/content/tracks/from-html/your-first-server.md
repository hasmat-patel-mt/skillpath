---
title: "Your first server"
description: "Keep secrets and logic somewhere the visitor cannot see."
order: 9
minutes: 16
level: "Intermediate"
quiz:
  - question: "Why call a paid API from your server and not the page?"
    options: ["The key stays private", "Servers have faster screens", "Pages cannot send requests"]
    answer: 0
    explain: "Your server holds the key and decides who may use it."
  - question: "What should a server do with input from a visitor?"
    options: ["Check it before using it", "Trust it if the form checked it", "Save it first, check it later"]
    answer: 0
    explain: "Anyone can send a request without using your form."
  - question: "Which status code says the request itself was wrong?"
    options: ["400", "200", "500"]
    answer: 0
    explain: "4xx means the request, 5xx means the server."
task: "Add a POST /tasks route that accepts JSON with a title, rejects an empty title with status 400, and returns the new task with status 201."
solution: |
  if (request.method === 'POST' && request.url === '/tasks') {
    let body = '';
    for await (const chunk of request) body += chunk;
    let title = '';
    try { title = String(JSON.parse(body).title ?? '').trim(); } catch {}
    if (!title) return send(response, 400, { error: 'title is required' });
    const task = { id: tasks.length + 1, title };
    tasks.push(task);
    return send(response, 201, task);
  }
---

A server is a program that waits for requests and answers them. This is the step that takes you from building pages to building applications.

## A small server

```js
import { createServer } from 'node:http';

const tasks = [{ id: 1, title: 'Learn servers' }];

function send(response, status, data) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(data));
}

createServer(async (request, response) => {
  if (request.method === 'GET' && request.url === '/tasks') {
    return send(response, 200, tasks);
  }
  send(response, 404, { error: 'Not found' });
}).listen(3000);
```

Run it with `node server.js` and open `http://localhost:3000/tasks`.

## Real projects

Frameworks such as Astro, Express or Fastify do the routing for you, and a database keeps the data when the server restarts. The idea stays the same.

## You are ready

If you can build a page that sends input to your own server and shows the answer, you can start any of the three role courses.

## Worked example

Let the server accept new tasks, and refuse bad ones. Save as `server.js`:

```js
import { createServer } from 'node:http';

const tasks = [{ id: 1, title: 'Learn servers' }];

function send(response, status, data) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(data));
}

createServer(async (request, response) => {
  if (request.method === 'GET' && request.url === '/tasks') return send(response, 200, tasks);

  if (request.method === 'POST' && request.url === '/tasks') {
    let body = '';
    for await (const chunk of request) body += chunk;
    let title;
    try {
      title = String(JSON.parse(body).title ?? '').trim();
    } catch {
      return send(response, 400, { error: 'Send JSON' });
    }
    if (!title) return send(response, 400, { error: 'title is required' });
    const task = { id: tasks.length + 1, title };
    tasks.push(task);
    return send(response, 201, task);
  }

  send(response, 404, { error: 'Not found' });
}).listen(process.env.PORT ?? 3000);
```

```bash
curl -X POST http://localhost:3000/tasks -d '{"title":"Add POST"}'
```

| Sent | Answer |
|---|---|
| `{"title":"Add POST"}` | 201 with the new task |
| `oops` | 400 “Send JSON” |
| A title of spaces | 400 “title is required” |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| No answer for unknown addresses | Send 404. |
| Trusting the body | Parse inside `try` and check it. |
| Expecting tasks to survive a restart | Memory is cleared. Use a database. |

## Key takeaways

- The server is private; the page is public.
- Check every input on the server.
- Answer with honest status codes.
