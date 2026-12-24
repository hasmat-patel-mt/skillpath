---
title: "Worked example: a link shortener"
description: "Put the ideas together on one small system."
order: 15
minutes: 18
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

## Key takeaways

- Find the common path and make it cheap.
- Side work goes to a queue.
- Think about abuse, not only load.
