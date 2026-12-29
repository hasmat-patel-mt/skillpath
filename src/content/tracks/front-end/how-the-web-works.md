---
title: "How the web works"
description: "Follow a page from its address to your screen."
order: 1
minutes: 14
level: "Beginner"
quiz:
  - question: "What does DNS do?"
    options: ["Turns a domain name into an address", "Draws the page on the screen", "Stores the passwords of visitors"]
    answer: 0
    explain: "Computers connect to IP addresses, and DNS looks them up."
  - question: "What does a 404 status mean?"
    options: ["The thing asked for was not found", "The server has crashed completely", "The page loaded without a problem"]
    answer: 0
    explain: "4xx codes are problems with the request, 5xx with the server."
  - question: "What does HTTPS add to HTTP?"
    options: ["Encryption and proof of the server", "Faster images and smaller files", "Automatic backups of the site"]
    answer: 0
    explain: "It stops others on the network reading or changing the traffic."
task: "Open your browser's Network tab, load a site and find: the first request, its status, one cached file and the largest file."
solution: |
  Look for: the document request (status 200 or 301), response headers
  such as content-type and cache-control, "(memory cache)" or status 304,
  and sort the Size column to find the largest file.
---

When you open an address, several things happen in a fraction of a second.

1. The browser asks **DNS** for the server's IP address.
2. It connects, and agrees on encryption for HTTPS.
3. It sends an **HTTP request**.
4. The server replies with a **status**, headers and usually HTML.
5. The browser reads the HTML, fetches CSS, scripts and images, and draws the page.

## A request and a reply

```text
GET /courses/ HTTP/1.1
Host: example.com

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: max-age=3600
```

## Status codes worth knowing

| Code | Meaning |
|---|---|
| 200 | Fine |
| 301 | Moved for good |
| 304 | Not changed, use your copy |
| 401 / 403 | Sign in / not allowed |
| 404 | Not found |
| 500 | The server failed |

## Domains and hosting

A **domain** is the name you rent. **Hosting** is where the files or application run. A **CDN** keeps copies close to visitors so pages load sooner.

## Worked example

See four status codes for yourself. Save as `status.mjs` and run `node status.mjs`:

```js
import { createServer } from 'node:http';

const server = createServer((request, response) => {
  if (request.url === '/old-rooms') return response.writeHead(301, { location: '/rooms' }).end();
  if (request.url !== '/rooms') return response.writeHead(404).end('Not found');

  const version = '"v1"'; // an ETag: the label of this copy of the page
  if (request.headers['if-none-match'] === version) return response.writeHead(304).end();
  response.writeHead(200, { 'content-type': 'text/html', etag: version }).end('<h1>Rooms</h1>');
});

await new Promise((resolve) => server.listen(0, resolve));
const base = `http://localhost:${server.address().port}`;

async function ask(path, headers = {}) {
  const response = await fetch(base + path, { headers, redirect: 'manual' });
  console.log(path.padEnd(11), response.status, response.headers.get('location') ?? '');
}

await ask('/rooms');
await ask('/rooms', { 'if-none-match': '"v1"' }); // "I already have this copy"
await ask('/old-rooms');
await ask('/nothing');
server.close();
server.closeAllConnections();
```

You should see:

```text
/rooms      200 
/rooms      304 
/old-rooms  301 /rooms
/nothing    404
```

The second request says “I already have version 1”, so the server answers 304 and sends nothing again.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Refreshing and thinking nothing changed | Check the Network tab: the file may come from the cache. |
| Treating every error as a browser problem | 4xx points at the request, 5xx at the server. |
| Using 302 for a permanent move | Use 301, so links and search engines follow. |

## Key takeaways

- Name, connect, request, reply, draw.
- Status codes tell you where to look.
- The Network tab shows you all of it.
