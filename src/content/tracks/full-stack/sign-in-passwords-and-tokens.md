---
title: "Checkpoint 7: sign-in"
description: "Store passwords safely and know who is making each request."
order: 8
minutes: 21
level: "Intermediate"
quiz:
  - question: "What should the database store for a password?"
    options: ["A salted, slow hash of it", "The password as typed", "A reversible copy of it"]
    answer: 0
    explain: "You can check a password against a hash without being able to read it."
  - question: "Why put the token in an HttpOnly cookie?"
    options: ["Page scripts cannot read it", "It never expires that way", "It travels without HTTPS"]
    answer: 0
    explain: "That limits what a script injection can steal."
  - question: "A user is signed in. What must you still check?"
    options: ["That the item belongs to them", "That their browser is new enough", "That the page has a title"]
    answer: 0
    explain: "Signing in says who you are, not what you may do."
task: "Try to read another user's application by changing the number in the address. Fix the query until you get a 404."
solution: |
  SELECT id, company, status FROM applications
  WHERE id = $1 AND user_id = $2;
  -- user_id comes from the verified token, never from the request body
---

Sign-in is easy to get almost right. Follow the known pattern, or use a trusted sign-in service.

## Passwords

```ts
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt) as (password: string, salt: Buffer, length: number) => Promise<Buffer>;

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt, 64);
  return `${salt.toString('hex')}:${key.toString('hex')}`;
}

export async function checkPassword(password: string, stored: string) {
  const [salt, key] = stored.split(':');
  const actual = await derive(password, Buffer.from(salt, 'hex'), 64);
  return timingSafeEqual(actual, Buffer.from(key, 'hex'));
}
```

## A signed token (JWT)

```bash
npm install jose
```

```ts
import { jwtVerify, SignJWT } from 'jose';

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export const createToken = (userId: number) =>
  new SignJWT({ sub: String(userId) })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('2h')
    .sign(secret);

export async function readToken(token: string) {
  const { payload } = await jwtVerify(token, secret, { algorithms: ['HS256'] });
  return Number(payload.sub);
}
```

Send it as `Set-Cookie: token=...; HttpOnly; Secure; SameSite=Lax; Path=/`. A token is signed, not encrypted, so put nothing secret inside. If you must cancel sign-ins at once, keep sessions on the server.

## Also needed

Limit sign-in attempts, give the same message for a wrong email and a wrong password, and use HTTPS. See [security basics](/courses/software-engineering/security-basics/).

## Worked example

Save the two password functions above as `passwords.ts`. Then `auth.ts`:

```ts
import { checkPassword, hashPassword } from './passwords.ts';

const users = new Map<string, { id: number; hash: string }>();
const spare = await hashPassword('nobody has this'); // so both failures take as long

export async function register(email: string, password: string) {
  if (password.length < 10) return { error: 'Use at least 10 characters.' };
  const key = email.trim().toLowerCase();
  if (users.has(key)) return { error: 'Cannot create that account.' };
  users.set(key, { id: users.size + 1, hash: await hashPassword(password) });
  return { ok: true };
}

export async function signIn(email: string, password: string) {
  const user = users.get(email.trim().toLowerCase());
  const right = await checkPassword(password, user?.hash ?? spare);
  return user && right ? { userId: user.id } : { error: 'Wrong email or password.' };
}
```

Try it in `try-auth.mjs` and run `node try-auth.mjs`:

```js
import { register, signIn } from './auth.ts';

console.log(await register('sam@example.com', 'short'));
console.log(await register('sam@example.com', 'a long passphrase'));
console.log(await signIn('SAM@example.com ', 'a long passphrase'));
console.log(await signIn('sam@example.com', 'wrong password'));
console.log(await signIn('nobody@example.com', 'wrong password'));
```

```text
{ error: 'Use at least 10 characters.' }
{ ok: true }
{ userId: 1 }
{ error: 'Wrong email or password.' }
{ error: 'Wrong email or password.' }
```

A wrong password and an unknown email answer the same, so nobody can use the form to find out who has an account.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Saying “no such user” | Give one message for both failures. |
| Comparing hashes with `===` | Use `timingSafeEqual`. |
| A token in `localStorage` | Put it in an HTTP only cookie. |

## Key takeaways

- Hash passwords, never store them.
- Tokens expire.
- Check ownership on every request.
