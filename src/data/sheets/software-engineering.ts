/**
 * The Software engineering course's cheat sheet. Each section links to the official page to read next.
 * The comment after a console.log is what Node prints, so keep the two together when editing.
 */
import type { Section } from '../cheatsheet';

export const intro =
  'The code and checklists you reach for most; the code was run with Node 24, React 19 in Chrome and Git, except the Vite setup and the GitHub workflow. Facts were checked against official docs in December 2026.';
export const placeholder = 'Filter: commit, salt, timeout…';

export const sections: Section[] = [
  {
    id: 'git',
    title: 'Git and code review',
    lesson: ['version-control', 'Git and code review'],
    source: ['Git: the tutorial', 'https://git-scm.com/docs/gittutorial'],
    icon: 'iconoir:git-branch',
    note: 'Keep each commit to one logical change, with a message that says what and why. If you pushed a password, change it at once: deleting the line is not enough.',
    items: [
      {
        label: 'Start, and keep secrets out',
        lang: 'bash',
        code: `git init
echo ".env" >> .gitignore   # in Git Bash, macOS or Linux, before the first commit
git add .gitignore
git commit -m "Ignore secret files"`,
      },
      {
        label: 'The daily loop',
        lang: 'bash',
        code: `git switch -c fix-date-format            # new branch
git status                               # what changed?
git diff                                 # the changed lines, before you add them
git add src/date.ts                      # choose what goes in
git commit -m "Accept day-first dates"
git push -u origin fix-date-format       # then open a pull request`,
      },
      {
        label: 'Look back, and undo safely',
        lang: 'bash',
        code: `git log --oneline          # one line for each commit
git show HEAD              # what the last commit changed
git revert --no-edit HEAD  # a new commit that undoes the last one
git switch -               # back to the branch you were on before`,
      },
      {
        label: 'What a merge conflict looks like',
        lang: 'text',
        code: `<<<<<<< HEAD
title = "My tracker"
=======
title = "Job tracker"
>>>>>>> rename

Above the ======= line: the branch you are on. Below it: the one coming in.`,
      },
      {
        label: 'Fix the conflict and finish',
        lang: 'bash',
        code: `git merge rename      # CONFLICT (content): Merge conflict in config.txt
# edit config.txt: keep the text you want, delete the three marker lines
git add config.txt
git commit`,
      },
    ],
  },
  {
    id: 'readable',
    title: 'Code others can change',
    lesson: ['readable-code', 'Code others can change'],
    source: ['Google Engineering Practices', 'https://google.github.io/eng-practices/review/reviewer/looking-for.html'],
    icon: 'iconoir:design-pencil',
    note: 'You read far more code than you write. Name things after what they mean, keep nesting shallow, and use comments to say why.',
    items: [
      {
        label: 'Before and after',
        lang: 'ts',
        code: `// before: what does it answer?
function proc(d: any) {
  if (d) { if (d.u) { if (d.u.a) return d.u.a > 17; } }
  return false;
}

// after (age.ts): the name asks the question, the types say what it needs
export function isAdult(account?: { user?: { age?: number } }): boolean {
  const age = account?.user?.age;
  return age !== undefined && age >= 18;
}`,
      },
      {
        label: 'Named steps beat one clever line',
        lang: 'ts',
        code: `interface Order { status: 'paid' | 'open'; total: number }

function paidRevenue(orders: Order[]): number {
  return orders
    .filter((order) => order.status === 'paid')
    .reduce((sum, order) => sum + order.total, 0);
}

const orders: Order[] = [{ status: 'paid', total: 40 }, { status: 'open', total: 9 }];
console.log(paidRevenue(orders)); // 40`,
      },
      {
        label: 'Prove a rewrite behaves the same',
        lang: 'js',
        code: `// age.test.mjs, then: node --test
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isAdult } from './age.ts';

test('18 counts, 17 does not', () => {
  assert.equal(isAdult({ user: { age: 18 } }), true);
  assert.equal(isAdult({ user: { age: 17 } }), false);
});

test('no account is not an adult', () => {
  assert.equal(isAdult(undefined), false);
});`,
      },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    lesson: ['testing', 'Testing'],
    source: ['Node.js: test runner', 'https://nodejs.org/api/test.html'],
    icon: 'iconoir:flask',
    note: 'Test what the code does, not how it is written. Cover the normal case, the edges, bad input and every bug you have fixed.',
    table: {
      head: ['Kind', 'Checks', 'Speed'],
      rows: [
        ['Unit', 'One function', 'Very fast'],
        ['Integration', 'Pieces together', 'Slower'],
        ['End to end', 'A user’s path', 'Slowest'],
      ],
    },
    items: [
      {
        label: 'A test in Node',
        lang: 'js',
        code: `// math.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';

const total = (prices) => prices.reduce((a, b) => a + b, 0);

test('adds prices', () => assert.equal(total([200, 350]), 550));
test('an empty basket is zero', () => assert.equal(total([]), 0));`,
      },
      {
        label: 'Run your tests',
        lang: 'bash',
        code: `node --test                  # finds and runs your test files
node --test math.test.mjs    # just this file
node --test --watch          # runs again when you save`,
      },
      {
        label: 'Split a bill without losing a penny',
        lang: 'js',
        code: `// split.mjs
export function split(pennies, people) {
  if (!Number.isInteger(people) || people < 1) throw new RangeError('no people');
  const base = Math.floor(pennies / people);
  const extra = pennies % people;
  return Array.from({ length: people }, (_, i) => base + (i < extra ? 1 : 0));
}`,
      },
      {
        label: 'Compare lists, and expect an error',
        lang: 'js',
        code: `// split.test.mjs
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { split } from './split.mjs';

test('shares add up to the total', () => {
  assert.deepEqual(split(1000, 3), [334, 333, 333]);
});

test('rejects zero people', () => {
  assert.throws(() => split(1000, 0), RangeError);
});`,
      },
    ],
  },
  {
    id: 'debugging',
    title: 'Debugging',
    lesson: ['debugging', 'Debugging'],
    source: ['Node.js: debugger', 'https://nodejs.org/api/debugger.html'],
    icon: 'iconoir:bug',
    note: 'Reproduce the problem first. Then make one guess, test only that, and narrow down until you can explain the cause.',
    items: [
      {
        label: 'Read the stack trace from the top',
        lang: 'text',
        code: `TypeError: Cannot read properties of undefined (reading 'name')
    at formatUser (src/format.ts:12:21)
    at renderList (src/list.ts:40:9)

Line 12 of format.ts received nothing.
The real question: why did renderList pass it?`,
      },
      {
        label: 'Fix the cause of a crash',
        lang: 'js',
        code: `const users = [{ name: 'Asha', address: { city: 'Pune' } }, { name: 'Ravi' }];

// was: user.address.city
// TypeError: Cannot read properties of undefined (reading 'city')
const cityOf = (user) => user.address?.city ?? 'unknown';

for (const user of users) console.log(user.name, cityOf(user));
// Asha Pune
// Ravi unknown`,
      },
      {
        label: 'Pause and look inside',
        lang: 'bash',
        code: `node inspect report.mjs        # in the terminal: n = next line, c = continue
node --inspect-brk report.mjs  # waits at the start: open chrome://inspect
# a "debugger;" line in your code pauses there too`,
      },
      {
        label: 'Find the commit that broke it',
        lang: 'bash',
        code: `git bisect start
git bisect bad          # the commit you are on is broken
git bisect good v1.0    # this one still worked
# Git checks out a commit in the middle: test it, then answer
git bisect good         # or: git bisect bad, until Git names the commit
git bisect reset        # go back to where you started`,
      },
    ],
  },
  {
    id: 'react',
    title: 'React components',
    lesson: ['front-end-with-react', 'React components'],
    source: ['React: Quick Start', 'https://react.dev/learn'],
    icon: 'iconoir:atom',
    note: 'You describe the page from the data. Change the data with the state setter, always as a new list or object, and React draws the page again.',
    table: {
      head: ['To', 'Do this', 'Not this'],
      rows: [
        ['Add an item', '`[...list, item]`', '`list.push(item)`'],
        ['Change one', '`list.map(…)`', '`item.done = true`'],
        ['Remove one', '`list.filter(…)`', '`list.splice(…)`'],
        ['Show a count', 'Work it out', 'A second state'],
      ],
    },
    items: [
      {
        label: 'New project',
        lang: 'bash',
        code: `npm create vite@latest tasks -- --template react-ts
cd tasks
npm install
npm run dev`,
      },
      {
        label: 'State and a click',
        lang: 'tsx',
        code: `import { useState } from 'react';

export function Likes() {
  const [likes, setLikes] = useState(0);
  return (
    <button type="button" onClick={() => setLikes((n) => n + 1)}>
      Likes: {likes}
    </button>
  );
}`,
      },
      {
        label: 'A form that adds to a list',
        lang: 'tsx',
        code: `import { useState } from 'react';

interface Task { id: number; title: string; done: boolean }

export function TaskList({ initial }: { initial: Task[] }) {
  const [tasks, setTasks] = useState(initial);
  const [title, setTitle] = useState('');

  function add(event: { preventDefault(): void }) {
    event.preventDefault(); // do not reload the page
    const text = title.trim();
    if (!text) return;
    setTasks((list) => [...list, { id: Date.now(), title: text, done: false }]);
    setTitle('');
  }

  return (
    <>
      <form onSubmit={add}>
        <label htmlFor="title">New task</label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button>Add</button>
      </form>
      <ul>
        {tasks.map((task) => <li key={task.id}>{task.title}</li>)}
      </ul>
    </>
  );
}`,
      },
      {
        label: 'Change, remove and count',
        lang: 'tsx',
        code: `// inside TaskList, below add()
function toggle(id: number) {
  setTasks((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
}
function remove(id: number) {
  setTasks((list) => list.filter((t) => t.id !== id));
}
const left = tasks.filter((t) => !t.done).length; // worked out, never stored`,
      },
      {
        label: 'Rows that a keyboard can use',
        lang: 'tsx',
        code: `<p role="status">{left} left to do</p>
<ul>
  {tasks.map((task) => (
    <li key={task.id}>
      <label>
        <input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} />
        {task.title}
      </label>
      <button
        type="button"
        aria-label={\`Delete \${task.title}\`}
        onClick={() => remove(task.id)}
      >
        Delete
      </button>
    </li>
  ))}
</ul>`,
      },
      {
        label: 'Load data: waiting, failed, ready',
        lang: 'tsx',
        code: `import { useEffect, useState } from 'react';

interface User { id: number; name: string }

export function Users() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://jsonplaceholder.typicode.com/users', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(\`Request failed: \${response.status}\`);
        return response.json();
      })
      .then(setUsers)
      .catch((error) => {
        if (error.name !== 'AbortError') setFailed(true);
      });
    return () => controller.abort(); // cancel if the component goes away
  }, []);

  if (failed) return <p role="alert">Could not load the list. Reload to try again.</p>;
  if (!users) return <p role="status">Loading…</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}`,
      },
    ],
  },
  {
    id: 'data',
    title: 'Data, SQL and HTTP',
    lesson: ['data-and-apis', 'Data and APIs'],
    source: ['Node.js: SQLite', 'https://nodejs.org/api/sqlite.html'],
    icon: 'iconoir:database',
    note: 'Store each fact once and link tables by their IDs. Never build SQL by joining strings: send the values separately.',
    table: {
      head: ['Status', 'Means', 'For example'],
      rows: [
        ['`200`', 'It worked', 'The list comes back'],
        ['`400`', 'Bad request', 'The title is missing'],
        ['`401`', 'Not signed in', 'No valid session'],
        ['`403`', 'Not allowed', 'Signed in, not admin'],
        ['`404`', 'Not found', 'Or not yours to see'],
        ['`500`', 'Server failed', 'A bug in your code'],
      ],
    },
    items: [
      {
        label: 'Join two tables',
        lang: 'sql',
        code: `SELECT orders.id, customers.name
FROM orders
JOIN customers ON customers.id = orders.customer_id
WHERE orders.placed_on >= '2026-01-01'
ORDER BY orders.id;`,
      },
      {
        label: 'SQLite, built into Node',
        lang: 'js',
        code: `import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:'); // or a file name such as 'app.db'
db.exec('CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL)');
db.prepare('INSERT INTO users (email) VALUES (?)').run('asha@example.com');

const user = db.prepare('SELECT id, email FROM users WHERE id = ?').get(1);
console.log(user.email); // asha@example.com`,
      },
      {
        label: 'Why values travel separately',
        lang: 'js',
        code: `const input = "' OR '1'='1"; // typed by an attacker

// unsafe: the input becomes part of the command
const unsafe = db.prepare(\`SELECT * FROM users WHERE email = '\${input}'\`).all();
console.log(unsafe.length); // 1  (every user comes back)

// safe: it is only a value. PostgreSQL writes $1 in place of ?
const safe = db.prepare('SELECT * FROM users WHERE email = ?').all(input);
console.log(safe.length); // 0`,
      },
      {
        label: 'Methods say what you want',
        lang: 'text',
        code: `GET     /requests       read the list
POST    /requests       create one
PUT     /requests/7     replace number 7
PATCH   /requests/7     change part of number 7
DELETE  /requests/7     remove number 7`,
      },
      {
        label: 'Answer with an honest status',
        lang: 'js',
        code: `import { createServer } from 'node:http';

createServer((request, response) => {
  if (request.method === 'GET' && request.url === '/health') {
    return response.writeHead(200).end('ok');
  }
  response.writeHead(404).end('Not found');
}).listen(3000);`,
      },
    ],
  },
  {
    id: 'accounts',
    title: 'Passwords and sessions',
    lesson: ['databases-and-sign-in', 'Database and sign-in'],
    source: ['Node.js: crypto', 'https://nodejs.org/api/crypto.html'],
    icon: 'iconoir:lock',
    note: 'Learn how sign-in works, then use a well-tested sign-in library or service for real users. Never store the password itself.',
    table: {
      head: ['Stored as', 'Can it be read back?', 'For passwords'],
      rows: [
        ['Slow, salted hash', 'No', 'Yes'],
        ['Encrypted', 'Yes, with the key', 'No'],
        ['Plain text', 'Yes, by any reader', 'Never'],
      ],
    },
    items: [
      {
        label: 'Hash a password with its own salt',
        lang: 'js',
        code: `import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const cost = { N: 16384, r: 8, p: 5 }; // slow on purpose
const salt = randomBytes(16);           // new and random for each user
const hash = scryptSync('a long passphrase', salt, 64, cost);
console.log(salt.length, hash.length); // 16 64
// save the salt and the hash, never the password`,
      },
      {
        label: 'Check it at sign-in',
        lang: 'js',
        code: `const matches = (typed) => timingSafeEqual(scryptSync(typed, salt, 64, cost), hash);

console.log(matches('a long passphrase')); // true
console.log(matches('guess'));             // false
// give the same answer for a wrong email and a wrong password`,
      },
      {
        label: 'The session cookie',
        lang: 'js',
        code: `// in your server, after a good sign-in
const token = randomBytes(32).toString('hex'); // cannot be guessed
// save the token with the user id and an expiry time, then send it
response.setHeader('Set-Cookie',
  \`session=\${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=86400\`);
// HttpOnly: page scripts cannot read it.  Secure: HTTPS only (and localhost)
// SameSite=Lax: from another site, sent only on a visit such as a followed link`,
      },
      {
        label: 'Delete only what is yours',
        lang: 'ts',
        code: `// add to accounts.ts from the lesson
export function deleteTask(userId: number, taskId: number): boolean {
  const result = db
    .prepare('DELETE FROM tasks WHERE id = ? AND user_id = ?')
    .run(taskId, userId); // userId comes from the session, never from the request
  return result.changes > 0; // false: answer 404
}`,
      },
      {
        label: 'Test that others cannot touch it',
        lang: 'js',
        code: `// privacy.test.mjs, beside accounts.ts (delete app.db before each run)
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addTask, deleteTask, register, signIn, tasksFor, userFor } from './accounts.ts';

register('asha@example.com', 'a long passphrase');
register('ravi@example.com', 'another passphrase');
const asha = userFor(signIn('asha@example.com', 'a long passphrase'));
const ravi = userFor(signIn('ravi@example.com', 'another passphrase'));
addTask(asha, 'My private task');

test('I cannot read or delete your tasks', () => {
  const [task] = tasksFor(asha);
  assert.deepEqual(tasksFor(ravi), []);
  assert.equal(deleteTask(ravi, Number(task.id)), false);
  assert.equal(tasksFor(asha).length, 1);
});`,
      },
    ],
  },
  {
    id: 'design',
    title: 'System design',
    lesson: ['system-design', 'System design basics'],
    source: ['Azure: queue-based load leveling', 'https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling'],
    icon: 'iconoir:network',
    note: 'Start from the needs and the real load, not from tools. Split something out only when you can name the problem the split solves.',
    items: [
      {
        label: 'Questions to ask first',
        lang: 'text',
        code: `Who uses it, and how often?
How much data, now and in a year?
What happens if it is down for an hour?
What must never be lost, or seen by the wrong person?`,
      },
      {
        label: 'A shape that goes far',
        lang: 'text',
        code: `browser -> application -> database
                       -> queue -> worker
                       -> file storage`,
      },
      {
        label: 'Each fix has a cost',
        lang: 'text',
        code: `Slow reads        index, then cache      cost: data can be out of date
Slow work         queue and worker       cost: harder to follow
Too much traffic  more copies            cost: they must share state`,
      },
      {
        label: 'Record the decision',
        lang: 'text',
        code: `Decision:  keep one application and one database
Context:   4 developers, 40 users, one release a week
Options:   split the email sending into its own service
Why not:   one more thing to run; a queue in the app is enough
Revisit:   if sending slows saving, or a second team joins`,
      },
    ],
  },
  {
    id: 'security',
    title: 'Security habits',
    lesson: ['security-basics', 'Security basics'],
    source: ['OWASP Top 10:2025', 'https://top10.owasp.org/2025/'],
    icon: 'iconoir:shield',
    note: 'Treat every input as hostile until you have checked it. Check permissions on the server for every request: a hidden button protects nothing.',
    items: [
      {
        label: 'The risks to remember',
        lang: 'text',
        code: `Injection               parameterised queries, no shell strings
Scripts in pages        escape output; let the framework do it
Broken access control   check ownership on the server every time
Stolen passwords        trusted sign-in library, two-step sign-in
Leaked secrets          environment or secret store, never Git
Old dependencies        update often and read the advisories`,
      },
      {
        label: 'Put the owner in the query',
        lang: 'js',
        code: `// wrong: any signed-in person can read any request
db.prepare('SELECT * FROM requests WHERE id = ?').get(id);

// right: the owner is part of the question. No row? Answer 404.
db.prepare('SELECT * FROM requests WHERE id = ? AND user_id = ?').get(id, userId);`,
      },
      {
        label: 'Show user text as text',
        lang: 'js',
        code: `const comment = '<img src=x onerror="alert(1)">'; // typed by a visitor
const box = document.querySelector('#comment');

box.textContent = comment;  // safe: shown exactly as typed
// box.innerHTML = comment; // unsafe: the script in it would run

// React escapes text for you: <p>{comment}</p>`,
      },
      {
        label: 'Keep secrets out of the code',
        lang: 'js',
        code: `// .env holds API_KEY=... and is listed in .gitignore
// run with: node --env-file=.env app.mjs
const key = process.env.API_KEY;
if (!key) throw new Error('API_KEY is not set');`,
      },
      {
        label: 'Log the detail, show little',
        lang: 'js',
        code: `try {
  await saveRequest(data); // your own code
  response.writeHead(201).end();
} catch (error) {
  console.error(error); // for your logs, without passwords or tokens
  response.writeHead(500).end('Something went wrong'); // for the user
}`,
      },
    ],
  },
  {
    id: 'ship',
    title: 'Ship and run it',
    lesson: ['shipping-and-operating', 'Shipping and running it'],
    source: ['GitHub: build and test Node.js', 'https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs'],
    icon: 'iconoir:rocket',
    note: 'Release small changes often, so a fault is easy to find and undo. Let a machine build and test every push.',
    items: [
      {
        label: 'Test every push (GitHub Actions)',
        lang: 'yaml',
        code: `# .github/workflows/test.yml
name: test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - run: npm test`,
      },
      {
        label: 'The same two steps at home',
        lang: 'bash',
        code: `npm ci      # installs exactly what package-lock.json lists
npm test    # runs the "test" script from package.json`,
      },
      {
        label: 'Check right after a release',
        lang: 'js',
        code: `// smoke.mjs, run as: node smoke.mjs https://your-site.example
const base = process.argv[2] ?? 'http://localhost:3000';
let failed = 0;

for (const [path, expected] of [['/health', 200], ['/no-such-page', 404]]) {
  const signal = AbortSignal.timeout(5000);
  const response = await fetch(base + path, { signal }).catch(() => null);
  const status = response?.status ?? 'no answer';
  if (status !== expected) failed++;
  console.log(status === expected ? 'ok  ' : 'FAIL', path, status);
}

process.exitCode = failed ? 1 : 0; // a failing exit code stops the pipeline`,
      },
      {
        label: 'Know when it is broken',
        lang: 'text',
        code: `Logs      what happened
Metrics   how much and how fast
Alerts    someone should act now (alert on what users feel)

After a failure: restore service first. Then write down what happened,
why it was possible and what will change. Blame no one.`,
      },
    ],
  },
  {
    id: 'performance',
    title: 'Speed and reliability',
    lesson: ['advanced-performance-and-scale', 'Performance and reliability'],
    source: ['MDN: AbortSignal.timeout()', 'https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static'],
    icon: 'iconoir:timer',
    note: 'Measure first: find the biggest cost, change one thing, measure again. Give every call to another service a time limit.',
    items: [
      {
        label: 'Run independent work together',
        lang: 'js',
        code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const since = (start) => Math.round((performance.now() - start) / 100) * 100;

let start = performance.now();
await wait(200);
await wait(200);
console.log(since(start)); // 400  (about)

start = performance.now();
await Promise.all([wait(200), wait(200)]);
console.log(since(start)); // 200  (about)`,
      },
      {
        label: 'The average hides the slow ones',
        lang: 'js',
        code: `const times = [...Array(94).fill(80), ...Array(6).fill(1200)]; // in ms
times.sort((a, b) => a - b);

console.log(times.reduce((a, b) => a + b) / times.length); // 147.2
console.log(times[Math.ceil(times.length * 0.95) - 1]);    // 1200  (95th percentile)`,
      },
      {
        label: 'Give up after a time limit',
        lang: 'js',
        code: `try {
  await fetch('https://api.example.com/slow', { signal: AbortSignal.timeout(3000) });
} catch (error) {
  console.log(error.name); // TimeoutError
}`,
      },
      {
        label: 'Retry with growing waits',
        lang: 'js',
        code: `// only for work that is safe to do twice
async function retry(task, tries = 3, delay = 200) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await task();
    } catch (error) {
      if (attempt === tries) throw error;
      await new Promise((r) => setTimeout(r, delay * 2 ** (attempt - 1))); // 200, 400…
    }
  }
}

let calls = 0;
const flaky = async () => { if (++calls < 3) throw new Error('busy'); return 'done'; };
console.log(await retry(flaky), calls); // done 3`,
      },
      {
        label: 'One query, not one per row',
        lang: 'sql',
        code: `-- slow: one query for the list, then one more for each of its 50 rows
-- fast: join once
SELECT orders.id, customers.name
FROM orders
JOIN customers ON customers.id = orders.customer_id
ORDER BY orders.id DESC
LIMIT 50;`,
      },
    ],
  },
  {
    id: 'show',
    title: 'Capstone and interviews',
    lesson: ['capstone-project', 'Capstone: request tracker'],
    source: ['GitHub: About READMEs', 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes'],
    icon: 'iconoir:trophy',
    note: 'A small finished app with tests beats a large half-done one. Be able to explain and change every line, whoever typed it.',
    items: [
      {
        label: 'A README that works',
        lang: 'text',
        code: `What it is     one paragraph and a screenshot
Live version   the address, and a demo account with made-up data
Run it         the exact commands, from a fresh clone
Test it        npm test
Decisions      two or three choices and what you rejected
Limits         what is missing and what you would do next`,
      },
      {
        label: 'Write the key test first',
        lang: 'text',
        code: `Given  Asha has filed a request
When   Ravi asks for it by its number
Then   Ravi gets 404
And    the admin can still read it`,
      },
      {
        label: 'debounce: a common live task',
        lang: 'ts',
        code: `function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: A) => {
    clearTimeout(timer); // each call cancels the one still waiting
    timer = setTimeout(() => fn(...args), ms);
  };
}

const search = debounce((text: string) => console.log('search', text), 100);
search('re');
search('react'); // only this one runs, and prints: search react`,
      },
      {
        label: 'Answers to practise aloud',
        lang: 'text',
        code: `== or ===?               === compares type and value; == converts types first
Where to check access?   on the server, for every request
A page is slow?          measure, fix the biggest cost, measure again
A tool you never used?   say so, and compare it with one you have used
Stuck while coding?      say what you know and what you are checking
A mistake you made?      what happened, what you did, what you changed`,
      },
    ],
  },
];
