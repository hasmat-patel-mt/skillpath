---
title: "Checkpoint 8: Redis"
description: "Cache slow reads and limit repeated attempts."
order: 9
minutes: 17
level: "Intermediate"
quiz:
  - question: "What is Redis mostly used for in this app?"
    options: ["Short-lived data that must be fast", "The only copy of every application", "Storing the source code safely"]
    answer: 0
    explain: "Keep the real data in PostgreSQL."
  - question: "What must you do when cached data changes?"
    options: ["Delete or replace the cached value", "Restart the whole web server", "Ask users to clear the browser"]
    answer: 0
    explain: "Otherwise people keep seeing the old value."
  - question: "Why set an expiry on a cache entry?"
    options: ["So stale data cannot live forever", "So the value becomes encrypted", "So it is copied to the database"]
    answer: 0
    explain: "It is a safety net when you forget to clear something."
task: "Cache the list of applications for one user. Clear it when that user adds or deletes one, and test that the new list appears at once."
solution: |
  const key = `applications:${userId}`;
  // read:  cached(key, 60, () => listFor(userId))
  // write: after the INSERT or DELETE -> await redis.del(key)
---

Redis keeps data in memory, so it answers very quickly. Add it when you have measured a need.

## Set up

```bash
npm install redis
```

```ts
import { createClient } from 'redis';

const redis = await createClient({ url: process.env.REDIS_URL })
  .on('error', (error) => console.error('Redis error', error))
  .connect();

export async function cached<T>(key: string, seconds: number, load: () => Promise<T>): Promise<T> {
  const hit = await redis.get(key);
  if (hit !== null) return JSON.parse(hit);
  const value = await load();
  await redis.set(key, JSON.stringify(value), { EX: seconds });
  return value;
}

export async function tooManyAttempts(address: string) {
  const key = `login:${address}`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, 60);
  return count > 5;
}
```

## Care points

- Put the user's ID in the key, or one user may receive another's data.
- The app should still work, more slowly, if the cache is empty.
- Never expose Redis to the internet.

## Worked example

Try the logic without a Redis server, using a small stand-in. Save as `fake-redis.mjs`:

```js
// A small stand-in with the four Redis commands used here, so the logic can be tried without Redis.
export function fakeRedis(now = Date.now) {
  const data = new Map();
  const live = (key) => {
    if (data.get(key)?.until <= now()) data.delete(key);
    return data.get(key);
  };
  return {
    async get(key) { return live(key)?.value ?? null; },
    async set(key, value, { EX }) { data.set(key, { value, until: now() + EX * 1000 }); },
    async incr(key) {
      const item = live(key) ?? { value: 0, until: Infinity };
      item.value++;
      data.set(key, item);
      return item.value;
    },
    async expire(key, seconds) { live(key).until = now() + seconds * 1000; },
  };
}
```

And `try-redis.mjs`, then run `node try-redis.mjs`:

```js
import { fakeRedis } from './fake-redis.mjs';

let time = 0;
const redis = fakeRedis(() => time);

// the same two functions as above, without the types
async function cached(key, seconds, load) {
  const hit = await redis.get(key);
  if (hit !== null) return JSON.parse(hit);
  const value = await load();
  await redis.set(key, JSON.stringify(value), { EX: seconds });
  return value;
}
async function tooManyAttempts(address) {
  const key = `login:${address}`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, 60);
  return count > 5;
}

let loads = 0;
const load = async () => ({ load: ++loads });
await cached('applications:1', 30, load);
await cached('applications:1', 30, load);
console.log('two reads, loaded', loads, 'time');
time = 31_000;
await cached('applications:1', 30, load);
console.log('after 31 seconds, loaded', loads, 'times');

const answers = [];
for (let i = 0; i < 6; i++) answers.push(await tooManyAttempts('203.0.113.5'));
console.log('six attempts:', answers.join(' '));
time += 61_000;
console.log('a minute later:', await tooManyAttempts('203.0.113.5'));
```

```text
two reads, loaded 1 time
after 31 seconds, loaded 2 times
six attempts: false false false false false true
a minute later: false
```

With real Redis, delete the cached list whenever you write:

```ts
await redis.del(`applications:${userId}`);
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A cache key without the user | One person will see another’s list. |
| No expiry time | Old data stays for ever and memory fills. |
| The app fails when Redis is down | Catch the error and read the database. |

## Key takeaways

- Cache what is read often and changes rarely.
- Clear the cache when you write.
- A limit on attempts slows down password guessing.
