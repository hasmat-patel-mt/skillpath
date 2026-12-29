---
title: "Sign-in from the front end"
description: "Know the common methods and what the browser should hold."
order: 10
minutes: 18
level: "Intermediate"
quiz:
  - question: "What is OAuth used for in a sign-in button?"
    options: ["Letting another service confirm who you are", "Saving your password inside the web page", "Encrypting the style sheets of the site"]
    answer: 0
    explain: "Your app never sees the other service's password."
  - question: "Why avoid keeping tokens in localStorage?"
    options: ["Any script on the page can read them", "It is cleared every time you scroll", "It can only hold numbers and dates"]
    answer: 0
    explain: "An HttpOnly cookie is out of reach of scripts."
  - question: "What does hiding an admin button achieve?"
    options: ["Tidier screens, but no protection", "Full protection of the admin data", "Encryption of the admin requests"]
    answer: 0
    explain: "Only the server can enforce permissions."
task: "Sign in to any site, open the storage panel of your browser tools and look at its cookies. Note which have HttpOnly, Secure and SameSite."
solution: |
  A good session cookie: HttpOnly, Secure, SameSite=Lax or Strict,
  with a limited lifetime.
---

The front end collects credentials and shows the result. The server decides who you are.

## Common methods

| Method | How it works |
|---|---|
| Session cookie | The server stores the session and the browser holds its ID |
| Token (JWT) | A signed token the server can check without storing it |
| OAuth / OpenID Connect | Another service confirms the identity |
| SSO | One company sign-in for many apps |
| Passkeys | A key on your device replaces the password |

For a browser app using OAuth, use the **authorization code flow with PKCE**.

## In your code

```js
const response = await fetch('/api/me', { credentials: 'include' });
if (response.status === 401) location.assign('/sign-in');
```

## Prefer not to build it yourself

Use your framework's library or a trusted identity service. If you want to see how it works underneath, read [checkpoint 7 of the Full stack course](/courses/full-stack/sign-in-passwords-and-tokens/).

## Worked example

A small server with a session cookie. Save as `session.mjs`:

```js
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';

const sessions = new Map(); // session ID -> user name

export const server = createServer((request, response) => {
  const id = request.headers.cookie?.match(/session=([\w-]+)/)?.[1];
  const send = (status, body, headers = {}) =>
    response.writeHead(status, { 'content-type': 'application/json', ...headers }).end(JSON.stringify(body));

  if (request.method === 'POST' && request.url === '/api/login') {
    // a real server checks a password here
    const session = randomUUID();
    sessions.set(session, 'sam');
    return send(200, { name: 'sam' }, { 'set-cookie': `session=${session}; HttpOnly; Secure; SameSite=Lax; Path=/` });
  }
  if (request.method === 'POST' && request.url === '/api/logout') {
    sessions.delete(id);
    return send(200, {}, { 'set-cookie': 'session=; Max-Age=0; Path=/' });
  }
  if (request.url === '/api/me') {
    return sessions.has(id) ? send(200, { name: sessions.get(id) }) : send(401, { error: 'Sign in first' });
  }
  send(404, {});
});
```

Then `try-session.mjs`, and run `node try-session.mjs`:

```js
import { server } from './session.mjs';

await new Promise((resolve) => server.listen(0, resolve));
const base = `http://localhost:${server.address().port}`;
let cookie = '';

async function call(method, path) {
  const response = await fetch(base + path, { method, headers: { cookie } });
  const sent = response.headers.get('set-cookie');
  if (sent) cookie = sent.split(';')[0];
  console.log(method.padEnd(4), path.padEnd(11), response.status);
}

await call('GET', '/api/me');
await call('POST', '/api/login');
await call('GET', '/api/me');
const old = cookie;
await call('POST', '/api/logout');
cookie = old; // someone kept a copy of the cookie
await call('GET', '/api/me');
server.close();
server.closeAllConnections();
```

You should see:

```text
GET  /api/me     401
POST /api/login  200
GET  /api/me     200
POST /api/logout 200
GET  /api/me     401
```

After signing out, even a saved copy of the cookie gets 401: the server forgot the session.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Deciding who someone is in the browser | Ask the server. |
| A token in `localStorage` | Use an `HttpOnly` cookie, which scripts cannot read. |
| Sign out that only deletes the cookie | End the session on the server too. |

## Key takeaways

- The server enforces, the page displays.
- Cookies with HttpOnly, Secure and SameSite.
- Use proven libraries.
