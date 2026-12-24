---
title: "Checkpoint 11: monitoring"
description: "Find out that something is wrong before your users tell you."
order: 12
minutes: 10
level: "Intermediate"
quiz:
  - question: "What should a health check tell you?"
    options: ["Whether the app can do its job now", "How many lines of code it contains", "Which editor was used to write it"]
    answer: 0
    explain: "Include the things the app depends on, such as the database."
  - question: "What should never appear in logs?"
    options: ["Passwords and tokens", "The time of a request", "The status of a reply"]
    answer: 0
    explain: "Logs are read by many people and kept for a long time."
  - question: "When is an alert useful?"
    options: ["When someone needs to act on it", "When anything at all has happened", "Once a minute to show it works"]
    answer: 0
    explain: "Too many alerts get ignored."
task: "Stop your database and check what your health address and logs say. Make the message clear enough to act on."
solution: |
  if (pathname === '/health') {
    try {
      await pool.query('SELECT 1');
      return send(res, 200, { ok: true });
    } catch {
      return send(res, 503, { ok: false, reason: 'database' });
    }
  }
---

A running server can still be broken. Watch it from the user's point of view.

## Three things to watch

1. **Is it up?** Call `/health` from outside your server.
2. **Is it working?** Count errors and slow requests.
3. **Is it running out?** Check disk, memory and processor use.

## Useful logs

Write one line per event, with the time, the request and the result. Structured logs are easy to search.

```ts
console.log(JSON.stringify({ at: new Date().toISOString(), method: 'POST', path: '/applications', status: 201 }));
```

## Monit

Monit watches processes on the server and can restart them.

```text
check process tracker matching "node server.ts"
  start program = "/usr/bin/systemctl start tracker"
  stop program  = "/usr/bin/systemctl stop tracker"
  if failed port 3000 protocol http request "/health" then restart
```

```bash
sudo monit -t   # check the file for mistakes
```

Restarting hides a fault but does not fix it, so read why it happened.

## Key takeaways

- Check health from outside.
- Log events, not secrets.
- Alert only when action is needed.
