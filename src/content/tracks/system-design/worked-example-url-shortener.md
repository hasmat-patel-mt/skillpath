---
title: "Worked example: a link shortener"
description: "Put the ideas together on one small system."
order: 15
minutes: 30
level: "Advanced"
quiz:
  - question: "Which operation happens far more often in a link shortener?"
    options: ["Following a short link", "Creating a short link", "Deleting a short link"]
    answer: 0
    explain: "So design the read path to be fast and cacheable."
  - question: "Why might you avoid codes from a simple counter?"
    options: ["People can guess other links", "Counters cannot pass one hundred", "The codes would contain spaces"]
    answer: 0
    explain: "Use random codes if links should be hard to guess."
  - question: "Where can click counting be done?"
    options: ["In the background, after the redirect", "Before the redirect, while users wait", "Only in the browser of the creator"]
    answer: 0
    explain: "Do not slow the main task for a secondary one."
task: "Add custom names chosen by the user. Decide what happens when a name is taken and which names you must block."
solution: |
  Unique index on code; on conflict reply 409.
  Block reserved words (api, admin, login) and offensive names.
  Check destinations to limit phishing, and allow people to report links.
---

**Needs:** create a short link, redirect to the original, count clicks. Redirects must be fast and highly available.

## Numbers

Suppose 1 million new links a day and 100 redirects for each new one. That is about 12 writes and 1,200 reads a second. Five years is about 1.8 billion links.

## Codes

Seven characters from 62 letters and digits give about 3.5 trillion codes.

```ts
const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

export function randomCode(length = 7) {
  let code = '';
  while (code.length < length) {
    const [byte] = crypto.getRandomValues(new Uint8Array(1));
    if (byte < 248) code += alphabet[byte % 62]; // 248 = 4 x 62, so each letter is equally likely
  }
  return code;
}
```

Save with a unique index and try again on a clash.

## The design

```text
browser -> load balancer -> app servers -> cache -> database
                                      \-> queue -> click counter
```

- The app servers are stateless.
- Popular links are answered from the cache.
- The database has a replica for failover.
- A `302` redirect lets you keep counting; a `301` may be cached by browsers.

## What breaks first

The cache going empty sends every read to the database. Keep spare capacity, and share popular keys well.

## Build it

The design above in one small program. Save `randomCode` and `alphabet` above as `code.ts`, and this as `shortener.mjs`:

```js
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { randomCode } from './code.ts';

const db = new DatabaseSync(':memory:');
db.exec('CREATE TABLE link (code TEXT PRIMARY KEY, url TEXT NOT NULL, clicks INTEGER NOT NULL DEFAULT 0)');

const cache = new Map(); // popular links
const clicks = [];       // a queue, so a redirect never waits for counting

const app = createServer(async (request, response) => {
  if (request.method === 'POST' && request.url === '/links') {
    let body = '';
    for await (const chunk of request) body += chunk;
    const url = URL.parse(body);
    if (!url || !['http:', 'https:'].includes(url.protocol)) return response.writeHead(400).end();

    for (let tries = 0; tries < 5; tries++) {
      const code = randomCode();
      try {
        db.prepare('INSERT INTO link (code, url) VALUES (?, ?)').run(code, url.href);
        return response.writeHead(201).end(code);
      } catch {} // the code is taken, so make another
    }
    return response.writeHead(500).end();
  }

  const code = request.url.slice(1);
  let target = cache.get(code);
  if (!target) {
    target = db.prepare('SELECT url FROM link WHERE code = ?').get(code)?.url;
    if (!target) return response.writeHead(404).end();
    cache.set(code, target);
  }
  clicks.push(code);
  response.writeHead(302, { location: target }).end();
});

// the worker: count the queued clicks
function countClicks() {
  const add = db.prepare('UPDATE link SET clicks = clicks + 1 WHERE code = ?');
  while (clicks.length) add.run(clicks.shift());
}
setInterval(countClicks, 1000).unref();

// try it
await new Promise((resolve) => app.listen(0, resolve));
const base = `http://localhost:${app.address().port}`;
const create = (body) => fetch(`${base}/links`, { method: 'POST', body });
const open = (code) => fetch(`${base}/${code}`, { redirect: 'manual' });

const made = await create('https://example.com/a/very/long/address');
const code = await made.text();
console.log('create:     ', made.status, `a code of ${code.length} characters`);
const first = await open(code);
console.log('open:       ', first.status, first.headers.get('location'));
await open(code);
console.log('not a link: ', (await create('javascript:alert(1)')).status);
console.log('unknown:    ', (await open('nothing')).status);
countClicks();
console.log('clicks:     ', db.prepare('SELECT clicks FROM link WHERE code = ?').get(code).clicks);
app.close();
app.closeAllConnections();
```

You should see:

```text
create:      201 a code of 7 characters
open:        302 https://example.com/a/very/long/address
not a link:  400
unknown:     404
clicks:      2
```

The `Map` plays the cache, the array plays the queue and SQLite is the database. In production each becomes its own service.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Using `301` while counting clicks | Browsers may remember it and stop asking. Use `302`. |
| Counting inside the redirect | Queue the click, so the person is not kept waiting. |
| Accepting any text as an address | Allow only `http` and `https`, and limit how many links one caller can make. |

## Key takeaways

- Find the common path and make it cheap.
- Side work goes to a queue.
- Think about abuse, not only load.
