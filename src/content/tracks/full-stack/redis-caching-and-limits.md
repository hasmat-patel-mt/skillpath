---
title: "Checkpoint 8: Redis"
description: "Cache slow reads and limit repeated attempts."
order: 9
minutes: 11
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

## Key takeaways

- Cache what is read often and changes rarely.
- Clear the cache when you write.
- A limit on attempts slows down password guessing.
