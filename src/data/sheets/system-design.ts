/**
 * The System design course's cheat sheet. Each section links to an official page to read next.
 * The comment after a console.log is what Node prints, so keep the two together when editing.
 */
import type { Section } from '../cheatsheet';

export const intro =
  'The ideas and code you reach for when you design a system. Every code example was run, and the trickier rules were checked against the official docs in December 2026.';
export const placeholder = 'Filter: cache, retry, shard…';

const azure = 'https://learn.microsoft.com/en-us/azure/architecture';
const sre = 'https://sre.google/sre-book';

export const sections: Section[] = [
  {
    id: 'approach',
    title: 'Start a design',
    note: 'Write down what the system must do, and for how many people, before you draw boxes. Use this at the start of every design.',
    lesson: ['how-to-approach-a-design', 'Needs and numbers first'],
    source: ['AWS Well-Architected Framework', 'https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html'],
    icon: 'iconoir:design-pencil',
    items: [
      {
        label: 'Five steps',
        lang: 'text',
        code: `1. Needs      What must it do? What will you not build?
2. Qualities  How fast, how available, how safe?
3. Numbers    Users, requests, data
4. Design     The fewest parts that work
5. Stress     What breaks first, and what then?

With every choice, say what you give up.`,
      },
      {
        label: 'Turn users into requests a second',
        lang: 'js',
        code: `const perSecond = (perDay) => perDay / 86_400; // a day has 86,400 seconds

const average = perSecond(1_000_000 * 10); // 1 million users, 10 requests each
console.log(Math.round(average));          // 116
console.log(Math.round(average * 4));      // 463  (a peak of 4 times the average)`,
      },
      {
        label: 'Estimate new data',
        lang: 'js',
        code: `const gigabytes = (writes, bytes) => (writes * bytes) / 1e9;

const aDay = gigabytes(1_000_000, 1_000); // 1 million writes of 1 KB
console.log(aDay);                        // 1       (GB a day)
console.log((aDay * 365 * 5) / 1000);     // 1.825   (TB in 5 years)`,
      },
      {
        label: 'Put the design on one page',
        lang: 'text',
        code: `Needs:       upload a photo, share a link to it
Not needed:  editing, comments
Quality:     a shared photo opens in under 1 second
Numbers:     100,000 uploads a day x 2 MB = 200 GB a day
Design:      app servers -> file storage -> CDN
First risk:  the cost of storage, then upload traffic`,
      },
    ],
  },
  {
    id: 'speed',
    title: 'Speed and scale',
    note: 'Find out which problem you have before you fix it. `p95` is the time that 95 in 100 requests stay within.',
    lesson: ['performance-and-scalability', 'Latency and throughput'],
    source: ['Google SRE: service level objectives', `${sre}/service-level-objectives/`],
    icon: 'iconoir:timer',
    items: [
      {
        label: 'Which problem is it?',
        lang: 'text',
        code: `Slow even for one user        -> a performance problem
Fast alone, slow under load   -> a scaling problem

Latency     the time for one request
Throughput  the requests handled each second

Batching can raise throughput while each request waits longer.`,
      },
      {
        label: 'The average hides the slow requests',
        lang: 'ts',
        code: `export function percentile(values: number[], p: number) {
  const sorted = [...values].sort((a, b) => a - b);
  const rank = Math.ceil((p / 100) * sorted.length);
  return sorted[Math.max(rank - 1, 0)];
}

// 90 quick requests, 8 slow ones and 2 very slow ones, in milliseconds
const times = [...Array(90).fill(40), ...Array(8).fill(300), ...Array(2).fill(2000)];
console.log(times.reduce((a, b) => a + b) / times.length); // 100  (the average)
console.log(percentile(times, 50)); // 40
console.log(percentile(times, 95)); // 300
console.log(percentile(times, 99)); // 2000`,
      },
      {
        label: 'Two ways to grow',
        lang: 'text',
        code: `Vertical     a bigger machine.  Simple, up to the largest machine there is.
Horizontal   more machines.     Survives one failing. Needs a load balancer and
                                stateless servers.

Stateless: the server keeps nothing between requests, so any copy can answer.
Put sessions and files in a shared store.`,
      },
    ],
  },
  {
    id: 'available',
    title: 'Availability and consistency',
    note: 'Spare copies keep a system working when one machine fails. Copies take time to agree, so choose what each feature needs.',
    table: {
      head: ['Level', 'A read after a write', 'Use it for'],
      rows: [
        ['Strong', 'Sees it', 'Payments, stock'],
        ['Eventual', 'Sees it soon', 'Feeds, counters'],
        ['Weak', 'May never see it', 'Live video, games'],
      ],
    },
    lesson: ['availability-and-consistency', 'Availability, consistency'],
    source: ['Google SRE: availability table', `${sre}/availability-table/`],
    icon: 'iconoir:server-connection',
    items: [
      {
        label: 'When the network splits (CAP)',
        lang: 'text',
        code: `Parts of the system cannot reach each other. Now choose:

Consistency (CP)    answer with the latest value, or refuse
Availability (AP)   always answer, even with an older value`,
      },
      {
        label: 'Read your own writes',
        lang: 'js',
        code: `const primary = new Map([['price', 10]]);
const replica = new Map(primary);
let wroteAt = 0;

function write(key, value) {
  primary.set(key, value);
  wroteAt = Date.now();
  setTimeout(() => replica.set(key, value), 100); // the copy arrives later
}
// for a short time after writing, the writer reads from the primary
const read = (key, isWriter) =>
  (isWriter && Date.now() - wroteAt < 500 ? primary : replica).get(key);

write('price', 12);
console.log(read('price', false)); // 10  (a visitor, at once)
console.log(read('price', true));  // 12  (the writer, at once)
setTimeout(() => console.log(read('price', false)), 200); // 12`,
      },
      {
        label: 'Downtime allowed in a year, in hours',
        lang: 'js',
        code: `const hoursDown = (up) => ((1 - up) * 365 * 24).toFixed(1);

console.log(hoursDown(0.99));   // 87.6  (about 3.7 days)
console.log(hoursDown(0.999));  // 8.8
console.log(hoursDown(0.9999)); // 0.9   (about 53 minutes)`,
      },
      {
        label: 'In a row, or side by side',
        lang: 'ts',
        code: `export const inSeries = (...parts: number[]) =>
  parts.reduce((total, a) => total * a, 1); // you need every part
export const inParallel = (...parts: number[]) =>
  1 - parts.reduce((fail, a) => fail * (1 - a), 1); // one spare is enough

const percent = (up: number) => (up * 100).toFixed(2) + '%';
const apps = inParallel(0.99, 0.99); // two copies that fail separately

console.log(percent(inSeries(0.99, 0.999))); // 98.90%  (one app, one database)
console.log(percent(inSeries(apps, 0.999))); // 99.89%  (two apps, one database)`,
      },
      {
        label: 'Replication and failover',
        lang: 'text',
        code: `normal:    app --> primary ==copies==> replica   (a replica can lag behind)
failure:   app --> primary (down)      replica
failover:  app --------------------->  replica, now the primary

Active-passive: a standby takes over. Active-active: every copy already serves.
A replica is not a backup: it copies your mistakes too.`,
      },
    ],
  },
  {
    id: 'traffic',
    title: 'DNS, CDN and load balancers',
    note: 'These decide where a request goes before your code runs. Use them to serve people from nearby and to avoid broken servers.',
    lesson: ['dns-cdn-and-load-balancers', 'DNS, CDNs, load balancers'],
    source: ['nginx: load balancing', 'https://nginx.org/en/docs/http/load_balancing.html'],
    icon: 'iconoir:network',
    items: [
      {
        label: 'The path of a request',
        lang: 'text',
        code: `browser -> DNS            finds the address
        -> CDN            answers for files it already has
        -> load balancer  -> app A | app B | app C -> database`,
      },
      {
        label: 'Round robin: each server in turn',
        lang: 'ts',
        code: `export function roundRobin<T>(servers: T[]) {
  let next = 0;
  return () => servers[next++ % servers.length];
}

const pick = roundRobin(['A', 'B', 'C']);
console.log(pick(), pick(), pick(), pick()); // A B C A`,
      },
      {
        label: 'Skip a server that is down',
        lang: 'js',
        code: `const servers = [
  { name: 'A', healthy: true },
  { name: 'B', healthy: false }, // a health check sets this
  { name: 'C', healthy: true },
];
let next = 0;

function pick() {
  const healthy = servers.filter((s) => s.healthy);
  if (healthy.length === 0) return null;
  return healthy[next++ % healthy.length];
}
console.log(pick().name, pick().name, pick().name); // A C A`,
      },
      {
        label: 'Ways to share the load',
        lang: 'text',
        code: `Round robin         each server in turn
Least connections   the least busy server
Hash of a key       the same server for the same key

Layer 4 works with connections. Layer 7 reads HTTP, so it can send /api and
/images to different servers. The balancer needs a spare too.`,
      },
      {
        label: 'Cache files for a long time',
        lang: 'text',
        code: `A new version gets a new file name, so each file can be cached for a year:

/assets/app.3f9a2c.js    Cache-Control: public, max-age=31536000, immutable

Pull CDN: fetches a file from you on the first request.
Push CDN: you upload files ahead of time.
DNS answers are cached until the TTL ends: lower it a day before a move.`,
      },
    ],
  },
  {
    id: 'services',
    title: 'Monoliths and services',
    note: 'Start with one application. Split a part out only when you can name the problem that the split solves.',
    lesson: ['monoliths-and-services', 'Monoliths and services'],
    source: ['Azure: microservices style', `${azure}/guide/architecture-styles/microservices`],
    icon: 'iconoir:cube',
    items: [
      {
        label: 'One application, or many services',
        lang: 'text',
        code: `            One application   Services
Calls       a function call   a network request that can fail
Releasing   all at once       each on its own
Data        one database      each service owns its data
Debugging   one place         needs tracing across services

Middle way: a modular monolith, with clear borders inside one application.`,
      },
      {
        label: 'A network call needs a plan',
        lang: 'js',
        code: `import { createServer } from 'node:http';

let delay = 50; // how slow the other service is
const service = createServer((req, res) => setTimeout(() => res.end('12'), delay));
await new Promise((resolve) => service.listen(0, resolve));
const url = \`http://localhost:\${service.address().port}\`;

async function price() {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(1000) });
    return await response.text();
  } catch (error) {
    return error.name; // decide here what the user sees
  }
}
console.log(await price()); // 12
delay = 3000;
console.log(await price()); // TimeoutError
service.close();
service.closeAllConnections();
console.log(await price()); // TypeError  (nothing is listening)`,
      },
      {
        label: 'If you split',
        lang: 'text',
        code: `- Give each service its own data.
- Find running copies with service discovery, often built into the platform.
- Set a timeout on every call.
- Decide what the user sees when one service is down.`,
      },
    ],
  },
  {
    id: 'data',
    title: 'Choose and scale a database',
    note: 'List your reads and writes first, then choose a store. When it gets slow, try the cheap fixes before you split the data.',
    table: {
      head: ['Kind', 'Examples', 'Good for'],
      rows: [
        ['Relational', 'PostgreSQL, MySQL', 'Most applications'],
        ['Key-value', 'Redis, DynamoDB', 'Sessions, caches'],
        ['Document', 'MongoDB', 'Reading a whole record'],
        ['Wide column', 'Cassandra', 'Very many writes'],
        ['Graph', 'Neo4j', 'Connections'],
      ],
    },
    lesson: ['scaling-a-database', 'Scaling a database'],
    source: ['SQLite: EXPLAIN QUERY PLAN', 'https://sqlite.org/eqp.html'],
    icon: 'iconoir:database',
    items: [
      {
        label: 'A transaction: both changes, or neither',
        lang: 'js',
        code: `import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec(\`CREATE TABLE account (name TEXT PRIMARY KEY, cents INTEGER CHECK (cents >= 0));
  INSERT INTO account VALUES ('ana', 100), ('ben', 50);\`); // money in cents
const change = db.prepare('UPDATE account SET cents = cents + ? WHERE name = ?');

db.exec('BEGIN');
try {
  change.run(500, 'ben');
  change.run(-500, 'ana'); // fails: the balance would go below zero
  db.exec('COMMIT');
} catch {
  db.exec('ROLLBACK');     // takes back Ben's 500 too
}
const rows = db.prepare('SELECT cents FROM account ORDER BY name').all();
console.log(rows.map((row) => row.cents).join(', ')); // 100, 50`,
      },
      {
        label: 'Read the plan, then add an index',
        lang: 'sql',
        code: `-- SQLite. PostgreSQL uses EXPLAIN, and its output looks different.
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer INTEGER, total INTEGER);

EXPLAIN QUERY PLAN SELECT SUM(total) FROM orders WHERE customer = 42;
-- SCAN orders    (reads every row)

CREATE INDEX orders_customer ON orders (customer);

EXPLAIN QUERY PLAN SELECT SUM(total) FROM orders WHERE customer = 42;
-- SEARCH orders USING INDEX orders_customer (customer=?)`,
      },
      {
        label: 'Fix a slow database in this order',
        lang: 'text',
        code: `1. Tune the query: EXPLAIN, an index, only the columns you need
2. Use a bigger machine
3. Cache what is read often
4. Add read replicas (they can lag; writes still go to the primary)
5. Federate: one database for each area, such as users and orders
6. Shard: split the rows of one table across machines

Stop when the problem is gone.`,
      },
      {
        label: 'Choose a shard by key',
        lang: 'ts',
        code: `export function shardFor(key: string, shards: number) {
  let hash = 2166136261;
  for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  return hash % shards;
}

const keys = Array.from({ length: 10_000 }, (_, i) => \`user-\${i}\`);
const moved = keys.filter((key) => shardFor(key, 4) !== shardFor(key, 5));
console.log(Math.round((moved.length / keys.length) * 100) + '%'); // 80%  (4 to 5)`,
      },
      {
        label: 'Consistent hashing moves fewer keys',
        lang: 'js',
        code: `function position(text) { // the same hash as above: a point on a circle
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  return hash;
}
function ring(shards) {
  const points = [];
  for (let s = 0; s < shards; s++) {
    for (let i = 0; i < 200; i++) points.push([position(\`\${i}:shard-\${s}\`), s]);
  }
  points.sort((a, b) => a[0] - b[0]);
  // a key belongs to the next point after its own position
  return (key) => (points.find(([p]) => p >= position(key)) ?? points[0])[1];
}
const keys = Array.from({ length: 10_000 }, (_, i) => \`user-\${i}\`);
const [four, five] = [ring(4), ring(5)];
const moved = keys.filter((key) => four(key) !== five(key)).length;
console.log(Math.round((moved / keys.length) * 100) + '%'); // 21%  (4 to 5)`,
      },
    ],
  },
  {
    id: 'caching',
    title: 'Caching',
    note: 'A cache keeps a copy in a faster or closer place. Use it for data that is read often and changes little.',
    table: {
      head: ['Strategy', 'How it works', 'Watch out'],
      rows: [
        ['Cache-aside', 'The app loads on a miss', 'A miss is slower'],
        ['Write-through', 'Writes cache and database', 'Slower writes'],
        ['Write-behind', 'Cache now, database later', 'Data can be lost'],
        ['Refresh-ahead', 'Reloads popular items early', 'Can load unused items'],
      ],
    },
    lesson: ['caching', 'Caching'],
    source: ['Azure: Cache-Aside pattern', `${azure}/patterns/cache-aside`],
    icon: 'iconoir:flash',
    items: [
      {
        label: 'Cache-aside with expiry',
        lang: 'ts',
        code: `export function createCache<T>(
  load: (key: string) => Promise<T>, ttlMs: number, now = Date.now,
) {
  const store = new Map<string, { value: T; expires: number }>();
  return {
    async get(key: string) {
      const hit = store.get(key);
      if (hit && hit.expires > now()) return hit.value;
      const value = await load(key);
      store.set(key, { value, expires: now() + ttlMs });
      return value;
    },
    invalidate(key: string) {
      store.delete(key); // call this after every write
    },
  };
}`,
      },
      {
        label: 'Load, expire, invalidate',
        lang: 'js',
        code: `import { createCache } from './cache.ts'; // save the function above as cache.ts

let loads = 0;
let time = 0;
const cache = createCache(async (key) => \`\${key} v\${++loads}\`, 1000, () => time);

console.log(await cache.get('home')); // home v1
console.log(await cache.get('home')); // home v1  (from the cache)
time = 1500;                          // the entry has expired
console.log(await cache.get('home')); // home v2
cache.invalidate('home');             // the page was edited
console.log(await cache.get('home')); // home v3`,
      },
      {
        label: 'Stop a cache stampede',
        lang: 'js',
        code: `// share a load that is already running
function shared(load) {
  const running = new Map();
  return (key) => {
    if (!running.has(key)) running.set(key, load(key).finally(() => running.delete(key)));
    return running.get(key);
  };
}

let loads = 0;
const slow = shared(async (key) => {
  loads++;
  await new Promise((resolve) => setTimeout(resolve, 100));
  return \`page \${key}\`;
});
await Promise.all(Array.from({ length: 100 }, () => slow('home')));
console.log(loads); // 1  (100 requests, one load)`,
      },
      {
        label: 'Before you add a cache',
        lang: 'text',
        code: `- Put the user in the key, or one person may see another's data.
- Delete the key when the data changes.
- Give entries expiry times that differ a little, so they do not end together.
- Set a memory limit and decide what is removed, often the least recently used.
- The system must still cope when the cache is empty.`,
      },
    ],
  },
  {
    id: 'queues',
    title: 'Queues and messages',
    note: 'A queue holds work until a worker is free. Use it for slow work that the user does not need to wait for.',
    lesson: ['queues-and-background-jobs', 'Queues and background jobs'],
    source: [
      'AWS: SQS dead-letter queues',
      'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html',
    ],
    icon: 'iconoir:mail',
    items: [
      {
        label: 'A queue with a limit',
        lang: 'ts',
        code: `export function createQueue<T>(limit: number) {
  const jobs: T[] = [];
  return {
    add(job: T) {
      if (jobs.length >= limit) return false; // back pressure: tell the caller
      jobs.push(job);
      return true;
    },
    take: () => jobs.shift(),
    size: () => jobs.length,
  };
}
const queue = createQueue<string>(2);
console.log(queue.add('a'), queue.add('b'), queue.add('c')); // true true false`,
      },
      {
        label: 'Try again, then set the job aside',
        lang: 'js',
        code: `const queue = [{ id: 'welcome', tries: 0 }, { id: 'broken', tries: 0 }];
const deadLetters = [];

async function send(job) {
  if (job.id === 'broken') throw new Error('bad address');
}
let job;
while ((job = queue.shift())) {
  try {
    await send(job);
  } catch {
    if (++job.tries < 3) queue.push(job); // a real worker waits first
    else deadLetters.push(job.id);        // a person looks at these
  }
}
console.log(deadLetters); // [ 'broken' ]`,
      },
      {
        label: 'Answer now, do the work later',
        lang: 'js',
        code: `import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';

const jobs = new Map();
createServer((request, response) => {
  if (request.method === 'POST') {
    const id = randomUUID();
    jobs.set(id, 'waiting'); // a worker takes it from here
    return response.writeHead(202, { Location: \`/jobs/\${id}\` }).end(id);
  }
  const state = jobs.get(request.url.slice('/jobs/'.length));
  response.writeHead(state ? 200 : 404).end(state); // the client asks again later
}).listen(3000);`,
      },
      {
        label: 'Choose how two parts talk',
        lang: 'text',
        code: `REST     resources and HTTP methods           public APIs
gRPC     call a function on another machine   internal services
GraphQL  the client chooses the fields        varied screens over much data
Events   announce that something happened     loose coupling

A direct call waits, and fails if the other side is down.
A message does not wait, but the result comes later.
TCP delivers in order and reliably. UDP is lighter and may lose data.`,
      },
      {
        label: 'Add fields, do not rename them',
        lang: 'js',
        code: `const oldClient = (item) => \`Item: \${item.title}\`; // written for version 1

console.log(oldClient({ title: 'Book' }));            // Item: Book
console.log(oldClient({ title: 'Book', price: 12 })); // Item: Book  (a field added)
console.log(oldClient({ name: 'Book', price: 12 }));  // Item: undefined  (renamed)`,
      },
    ],
  },
  {
    id: 'resilience',
    title: 'Retries and limits',
    note: 'Network calls fail, so plan for it. These stop one failure from spreading to everything else.',
    lesson: ['resilience-and-retries', 'Retries and limits'],
    source: ['Azure: Retry pattern', `${azure}/patterns/retry`],
    icon: 'iconoir:shield',
    items: [
      {
        label: 'Retry with backoff',
        lang: 'ts',
        code: `export async function retry<T>(work: () => Promise<T>, attempts = 3, baseMs = 100) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await work();
    } catch (error) {
      if (attempt + 1 >= attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, baseMs * 2 ** attempt));
    }
  }
}

let calls = 0;
const answer = await retry(async () => {
  if (++calls < 3) throw new Error('busy');
  return \`ok on call \${calls}\`;
});
console.log(answer); // ok on call 3`,
      },
      {
        label: 'Add jitter, so callers spread out',
        lang: 'ts',
        code: `export function delayFor(attempt: number, baseMs = 100) {
  const delay = baseMs * 2 ** attempt;
  return delay / 2 + Math.random() * (delay / 2); // half fixed, half random
}
const wait = delayFor(2);
console.log(wait >= 200 && wait <= 400); // true`,
      },
      {
        label: 'Circuit breaker: fail fast',
        lang: 'ts',
        code: `export function breaker<T>(
  work: () => Promise<T>, limit = 3, coolMs = 5000, now = Date.now,
) {
  let failures = 0;
  let openedAt = 0;
  return async () => {
    if (failures >= limit && now() - openedAt < coolMs) throw new Error('circuit open');
    try {
      const result = await work();
      failures = 0;
      return result;
    } catch (error) {
      failures++;
      openedAt = now();
      throw error;
    }
  };
}`,
      },
      {
        label: 'What the breaker does',
        lang: 'js',
        code: `import { breaker } from './breaker.ts'; // save the function above as breaker.ts

let reached = 0;
const call = breaker(async () => {
  reached++;
  throw new Error('service down');
}, 2); // open after 2 failures

for (let i = 0; i < 4; i++) console.log(await call().catch((error) => error.message));
// prints service down / service down / circuit open / circuit open
console.log(reached); // 2`,
      },
      {
        label: 'Idempotency key: safe to send twice',
        lang: 'js',
        code: `const payments = new Map();
function pay(key, amount) {
  if (!payments.has(key)) payments.set(key, { amount });
  return payments.get(key);
}
pay('order-42', 30);
pay('order-42', 30); // the reply was lost, so the client tried again
console.log(payments.size); // 1`,
      },
      {
        label: 'Rate limit: token bucket',
        lang: 'js',
        code: `// up to size requests at once, then perSecond more each second
function bucket(size, perSecond, now) {
  let tokens = size;
  let last = now();
  return () => {
    tokens = Math.min(size, tokens + ((now() - last) / 1000) * perSecond);
    last = now();
    if (tokens < 1) return false;
    tokens -= 1;
    return true;
  };
}
let time = 0;
const allow = bucket(3, 1, () => time);
console.log(allow(), allow(), allow(), allow()); // true true true false
time = 2000; // two seconds later
console.log(allow(), allow(), allow());          // true true false`,
      },
    ],
  },
  {
    id: 'patterns',
    title: 'Cloud design patterns',
    note: 'A pattern is a name for a fix that many teams have needed. Use one only when you have its problem.',
    table: {
      head: ['Problem', 'Pattern to look at'],
      rows: [
        ['Replace a system while it runs', 'Strangler Fig'],
        ['File too large for a message', 'Claim check'],
        ['A report that is slow to build', 'Materialised view'],
        ['Phone and web need other data', 'Backends for frontends'],
        ['Upload straight to storage', 'Valet key'],
      ],
    },
    lesson: ['design-patterns-for-the-cloud', 'Cloud design patterns'],
    source: ['Azure: cloud design patterns', `${azure}/patterns/`],
    icon: 'iconoir:puzzle',
    items: [
      {
        label: 'Patterns by job',
        lang: 'text',
        code: `Changing   Strangler Fig       move to a new system a part at a time
           Sidecar             a helper that runs beside the application
           API gateway         one entry point for routing and shared checks
           Anti-corruption     translate between an old model and a new one
Data       Claim check         store the large item, send its reference
           Materialised view   keep a ready-made result for fast reads
           CQRS                separate models for reading and writing
           Event sourcing      store every change, build state from them
Security   Gatekeeper          check requests before they reach important parts
           Valet key           narrow, short access to one resource
           Federated identity  another service confirms who someone is`,
      },
      {
        label: 'Publisher and subscriber',
        lang: 'js',
        code: `const listeners = [];
const publish = (event) => listeners.forEach((listener) => listener(event));

listeners.push((order) => console.log('email got', order));
listeners.push((order) => console.log('stock got', order));
publish('order-1'); // prints email got order-1 / stock got order-1`,
      },
      {
        label: 'Competing consumers: one job, one worker',
        lang: 'js',
        code: `const jobs = ['photo-1', 'photo-2', 'photo-3'];
const done = [];

async function worker(name, ms) {
  let job;
  while ((job = jobs.shift())) {
    await new Promise((resolve) => setTimeout(resolve, ms)); // the work
    done.push(\`\${name}:\${job}\`);
  }
}
await Promise.all([worker('fast', 100), worker('slow', 250)]);
console.log(done); // [ 'fast:photo-1', 'fast:photo-3', 'slow:photo-2' ]`,
      },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring and slow code',
    note: 'You cannot fix what you cannot see. Watch what users feel: errors and slow replies.',
    lesson: ['monitoring-and-antipatterns', 'Monitoring'],
    source: ['Google SRE: monitoring', `${sre}/monitoring-distributed-systems/`],
    icon: 'iconoir:activity',
    items: [
      {
        label: 'What to watch',
        lang: 'text',
        code: `Logs     what happened
Metrics  how much and how often
Traces   where one request spent its time

Four signals: latency, traffic, errors and saturation (how full it is).
Set a target, such as "95% of requests under 300 ms this month".
Never log passwords or tokens. Give every request an ID.`,
      },
      {
        label: 'A log line you can search',
        lang: 'js',
        code: `const log = (fields) => console.log(JSON.stringify(fields));

log({ level: 'error', request: 'a1f3', route: '/checkout', ms: 2140 });
// prints {"level":"error","request":"a1f3","route":"/checkout","ms":2140}`,
      },
      {
        label: 'Chatty I/O: use one join, not a loop',
        lang: 'sql',
        code: `CREATE TABLE author (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE post (id INTEGER PRIMARY KEY, author INTEGER, title TEXT);

-- chatty: one query for the list, then one more for every row
SELECT * FROM post;
SELECT name FROM author WHERE id = 1; -- and again for 2, 3, 4...

-- better: one trip to the database
SELECT post.title, author.name FROM post JOIN author ON author.id = post.author;`,
      },
      {
        label: 'Common performance mistakes',
        lang: 'text',
        code: `Busy database        heavy logic in queries      -> move it to the application
Chatty I/O           a query inside a loop       -> batch or join
Extraneous fetching  loading more than you show  -> select and paginate
No caching           the same work repeated      -> cache it
Synchronous I/O      threads waiting             -> asynchronous calls
Noisy neighbour      one tenant slows the rest   -> limits and isolation
Retry storm          retries overload a service  -> backoff and breakers`,
      },
    ],
  },
  {
    id: 'shortener',
    title: 'A link shortener and interviews',
    note: 'The ideas together on one small system. In an interview, show how you think: needs first, then a simple design.',
    lesson: ['worked-example-url-shortener', 'A link shortener'],
    source: ['MDN: 302 Found', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/302'],
    icon: 'iconoir:link',
    items: [
      {
        label: 'The design',
        lang: 'text',
        code: `browser -> load balancer -> app servers -> cache -> database
                                      \\-> queue -> click counter

Following links is far more common than making them: cache popular links.
The app servers are stateless. The database has a replica for failover.
7 characters from 62 letters and digits give about 3.5 trillion codes.`,
      },
      {
        label: 'Short codes that are hard to guess',
        lang: 'ts',
        code: `const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

export function randomCode(length = 7) {
  let code = '';
  while (code.length < length) {
    const [byte] = crypto.getRandomValues(new Uint8Array(1));
    if (byte < 248) code += alphabet[byte % 62]; // 248 = 4 x 62: no letter is favoured
  }
  return code;
}
console.log(randomCode().length); // 7`,
      },
      {
        label: 'Redirect now, count later',
        lang: 'js',
        code: `import { createServer } from 'node:http';

const links = new Map([['abc1234', 'https://example.com/']]);
const clicks = []; // a queue: the redirect never waits for counting

createServer((request, response) => {
  const code = request.url.slice(1);
  const target = links.get(code);
  if (!target) return response.writeHead(404).end();
  clicks.push(code);
  response.writeHead(302, { Location: target }).end(); // a 301 may be cached
}).listen(3000);`,
      },
      {
        label: 'Accept only web addresses',
        lang: 'js',
        code: `const isWeb = (text) => ['http:', 'https:'].includes(URL.parse(text)?.protocol);

console.log(isWeb('https://example.com')); // true
console.log(isWeb('javascript:alert(1)')); // false
console.log(isWeb('nonsense'));            // false`,
      },
      {
        label: 'A plan for a 40 minute interview',
        lang: 'text',
        code: ` 5 min   agree on needs and scale
 5 min   estimate, and list the main data
10 min   draw the simple design
15 min   go deep where it is hard
 5 min   weak points and what to do next

Say: "I would choose this, and what we give up is..."`,
      },
    ],
  },
];
