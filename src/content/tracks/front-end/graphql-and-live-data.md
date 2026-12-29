---
title: "GraphQL and live data"
description: "Ask for exactly what you need, and receive updates as they happen."
order: 13
minutes: 16
level: "Intermediate"
quiz:
  - question: "What can a GraphQL client choose?"
    options: ["Which fields come back", "Which database is used", "How the server is hosted"]
    answer: 0
    explain: "The query lists the data it wants."
  - question: "Which fits updates that flow from server to browser only?"
    options: ["Server-sent events", "A form submission", "A redirect"]
    answer: 0
    explain: "It is simple and reconnects by itself."
  - question: "When do you need a WebSocket?"
    options: ["Both sides send messages at any time", "The page is loaded a single time", "The data never changes at all"]
    answer: 0
    explain: "Chat and shared editing are examples."
task: "Show a list that updates by itself using server-sent events, and a message when the connection is lost."
solution: |
  const source = new EventSource('/events');
  source.onmessage = (event) => addItem(JSON.parse(event.data));
  source.onerror = () => (status.textContent = 'Reconnecting...');
---

Most APIs are REST, but you will meet other shapes.

## GraphQL

```js
const query = `query { course(id: "front-end") { title lessons { title } } }`;

const response = await fetch('/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query }),
});
const { data, errors } = await response.json();
```

A GraphQL reply can carry `errors` even with status 200, so check both. Clients such as Apollo and Relay add caching.

## Live updates

| Way | Direction | Use |
|---|---|---|
| Polling | Ask again on a timer | Rare changes, simplest |
| Server-sent events | Server to browser | Feeds, progress, notifications |
| WebSocket | Both ways | Chat, games, shared editing |

Plan for dropped connections: reconnect, and fetch what was missed.

## Worked example

Seats that update by themselves, with server-sent events. Save as `live.mjs`, run it and open `http://localhost:3000`:

```js
import { createServer } from 'node:http';

createServer((request, response) => {
  if (request.url !== '/events') {
    response.setHeader('content-type', 'text/html');
    return response.end(`<p>Seats left: <b id="seats">…</b></p>
<script>
  const events = new EventSource('/events');
  events.addEventListener('seats', (event) => {
    document.querySelector('#seats').textContent = JSON.parse(event.data).left;
  });
</script>`);
  }

  response.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache' });
  let left = 8;
  const send = () => response.write(`event: seats\ndata: ${JSON.stringify({ left })}\n\n`);
  send();
  const timer = setInterval(() => {
    if (left > 0) left--;
    send();
  }, 1000);
  request.on('close', () => clearInterval(timer));
}).listen(3000);
```

The number counts down each second. Stop the server and start it again: the browser reconnects by itself.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A WebSocket when data flows one way | Server-sent events are simpler. |
| No cleanup when the visitor leaves | Clear timers on `close`. |
| Reading only `data` from GraphQL | Check `errors` too. |

## Key takeaways

- REST is a fine default.
- Choose the simplest way that is fresh enough.
- Networks drop; design for it.
