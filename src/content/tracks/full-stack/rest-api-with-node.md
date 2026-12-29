---
title: "Checkpoint 5: a REST API"
description: "Let the front end read and change data over HTTP."
order: 6
minutes: 20
level: "Intermediate"
quiz:
  - question: "Which status code fits a newly created item?"
    options: ["201", "404", "500"]
    answer: 0
    explain: "201 means created."
  - question: "Why check the request body on the server?"
    options: ["Anyone can send any data to the address", "The browser sends it in a random order", "JSON cannot hold text with spaces"]
    answer: 0
    explain: "Your form is not the only thing that can call the API."
  - question: "Which method is meant to read without changing anything?"
    options: ["GET", "POST", "DELETE"]
    answer: 0
    explain: "Caches and browsers rely on that."
task: "Add DELETE /applications/:id. Return 204 when it works and 404 when there is no such item."
solution: |
  const match = pathname.match(/^\/applications\/(\d+)$/);
  if (req.method === 'DELETE' && match) {
    const index = applications.findIndex((a) => a.id === Number(match[1]));
    if (index < 0) return send(res, 404, { error: 'Not found' });
    applications.splice(index, 1);
    res.writeHead(204);
    return res.end();
  }
---

An API is a set of addresses your front end can call. REST uses the address for the thing and the method for the action.

| Request | Meaning |
|---|---|
| `GET /applications` | List them |
| `POST /applications` | Add one |
| `PATCH /applications/7` | Change one |
| `DELETE /applications/7` | Remove one |

## With Node alone

```ts
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';

interface Application { id: number; company: string; status: string }
const applications: Application[] = [];
let nextId = 1;

function send(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

async function readJson(req: IncomingMessage) {
  let text = '';
  for await (const chunk of req) {
    text += chunk;
    if (text.length > 10_000) throw new Error('Body too large');
  }
  return JSON.parse(text);
}

export const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');

  if (req.method === 'GET' && pathname === '/health') return send(res, 200, { ok: true });
  if (req.method === 'GET' && pathname === '/applications') return send(res, 200, applications);

  if (req.method === 'POST' && pathname === '/applications') {
    const body = await readJson(req).catch(() => null);
    const company = typeof body?.company === 'string' ? body.company.trim() : '';
    if (!company) return send(res, 400, { error: 'company is required' });
    const item = { id: nextId++, company, status: 'applied' };
    applications.push(item);
    return send(res, 201, item);
  }

  send(res, 404, { error: 'Not found' });
});

server.listen(Number(process.env.PORT ?? 3000));
```

```bash
curl -X POST http://localhost:3000/applications -d '{"company":"Acme"}'
curl http://localhost:3000/applications
```

Teams usually add a framework such as Express, Fastify or Hono. The ideas stay the same. The data here vanishes on restart, which the next checkpoint fixes.

## Worked example

Add change and remove. Put this list under `let nextId = 1;`:

```ts
const STATUSES = ['applied', 'interview', 'offer', 'rejected'];
```

And put this before the last `send`, which answers “Not found”:

```ts
const match = pathname.match(/^\/applications\/(\d+)$/);
if (match) {
  const index = applications.findIndex((a) => a.id === Number(match[1]));
  if (index === -1) return send(res, 404, { error: 'Not found' });

  if (req.method === 'PATCH') {
    const body = await readJson(req).catch(() => null);
    if (!STATUSES.includes(body?.status)) return send(res, 400, { error: 'unknown status' });
    applications[index].status = body.status;
    return send(res, 200, applications[index]);
  }
  if (req.method === 'DELETE') {
    applications.splice(index, 1);
    res.writeHead(204).end();
    return;
  }
}
```

```bash
curl -X PATCH http://localhost:3000/applications/1 -d '{"status":"interview"}'
curl -i -X DELETE http://localhost:3000/applications/1
```

A change answers 200 with the item. A removal answers 204 with no body, and an unknown number answers 404.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| 200 for every answer | Use 201, 204, 400 and 404 as they apply. |
| Reading a body of any size | Stop after a limit. |
| A crash on bad JSON | Catch it and answer 400. |

## Key takeaways

- Address for the thing, method for the action.
- Check every input and limit its size.
- Return honest status codes.
