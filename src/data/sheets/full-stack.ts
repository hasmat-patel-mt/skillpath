/**
 * The Full stack course's cheat sheet: one app, checkpoint by checkpoint. Each section links to an
 * official page to read next. Where a comment shows output, keep the two together when editing.
 */
import type { Section } from '../cheatsheet';

export const intro =
  'The code you reach for at each checkpoint. Most page, React, Node and Git examples were run. Code for PostgreSQL, Redis, jose, Linux servers, GitHub Actions, Monit, Ansible and Terraform could not be run for real, so it was checked against the official docs in December 2026.';
export const placeholder = 'Filter: cookie, branch, health…';

const node = 'https://nodejs.org/api';

export const sections: Section[] = [
  {
    id: 'page',
    title: 'A page that works',
    note: 'Build the tracker with plain HTML and JavaScript first. It shows you what a framework later does for you.',
    lesson: ['static-page-and-interactivity', 'A page that works'],
    source: ['MDN: Web forms', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms'],
    icon: 'iconoir:page',
    items: [
      {
        label: 'The page',
        lang: 'html',
        code: `<main>
  <h1>Job applications</h1>
  <form id="add">
    <label for="company">Company</label>
    <input id="company" required>
    <button>Add</button>
  </form>
  <ul id="list"></ul>
</main>
<script src="app.js" defer></script>`,
      },
      {
        label: 'app.js: add, save and draw',
        lang: 'js',
        code: `const form = document.querySelector('#add');
const input = document.querySelector('#company');
const list = document.querySelector('#list');
let items = JSON.parse(localStorage.getItem('applications') ?? '[]');

function draw() {
  list.replaceChildren(
    ...items.map((company) => {
      const li = document.createElement('li');
      li.textContent = company; // as text, never as HTML
      return li;
    }),
  );
}

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stay on this page
  const company = input.value.trim();
  if (!company) return;
  items.push(company);
  localStorage.setItem('applications', JSON.stringify(items));
  form.reset();
  draw();
});

draw();`,
      },
      {
        label: 'An empty state and a remove button',
        lang: 'js',
        code: `// use this draw() in place of the one above
function draw() {
  if (items.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'No applications yet.';
    return list.replaceChildren(empty);
  }
  list.replaceChildren(
    ...items.map((company, index) => {
      const li = document.createElement('li');
      li.textContent = company;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', \`Remove \${company}\`);
      remove.addEventListener('click', () => {
        items.splice(index, 1);
        localStorage.setItem('applications', JSON.stringify(items));
        draw();
      });
      li.append(' ', remove);
      return li;
    }),
  );
}`,
      },
    ],
  },
  {
    id: 'git',
    title: 'npm, Git and GitHub',
    note: 'npm brings in libraries and Git records your changes. Use a branch and a pull request for every change.',
    table: {
      head: ['Command', 'What it does', 'When'],
      rows: [
        ['`npm init -y`', 'Creates `package.json`', 'A new project'],
        ['`npm install <name>`', 'Adds a library', 'You need a new one'],
        ['`npm ci`', 'Installs the locked versions', 'CI and releases'],
      ],
    },
    lesson: ['npm-git-and-github', 'Packages and teamwork'],
    source: ['GitHub Docs: GitHub flow', 'https://docs.github.com/en/get-started/using-github/github-flow'],
    icon: 'iconoir:git-branch',
    items: [
      {
        label: 'Packages',
        lang: 'bash',
        code: `npm init -y            # creates package.json
npm install date-fns   # adds a library, and records its version
npm ci                 # installs exactly what package-lock.json says`,
      },
      {
        label: '.gitignore, before the first commit',
        lang: 'text',
        code: `node_modules
dist
.env`,
      },
      {
        label: 'The first commit',
        lang: 'bash',
        code: `git init -b main
git add .
git commit -m "First working page"
git log --oneline`,
      },
      {
        label: 'A branch for each change',
        lang: 'bash',
        code: `git switch -c show-status
# change a file, then:
git commit -am "Show the status"   # -a takes changed files, but not new ones
git push -u origin show-status     # needs your GitHub repository added as origin
# now open a pull request on GitHub`,
      },
      {
        label: 'Or merge on your own machine',
        lang: 'bash',
        code: `git switch main
git merge --no-ff show-status -m "Merge show-status"
git branch -d show-status
git log --graph --format=%s   # draws the branch joining back`,
      },
    ],
  },
  {
    id: 'react',
    title: 'React and Tailwind',
    note: 'Move to React when keeping the screen and the data in step gets hard. Keep all reading and writing of data in `api.ts`.',
    lesson: ['react-and-tailwind-front-end', 'React and Tailwind'],
    source: ['Tailwind CSS: install with Vite', 'https://tailwindcss.com/docs/installation/using-vite'],
    icon: 'iconoir:puzzle',
    items: [
      {
        label: 'Set up',
        lang: 'bash',
        code: `npm create vite@latest tracker -- --template react-ts
cd tracker
npm install tailwindcss @tailwindcss/vite
npm run dev`,
      },
      {
        label: 'vite.config.ts',
        lang: 'ts',
        code: `import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});`,
      },
      {
        label: 'src/index.css',
        lang: 'css',
        code: `@import "tailwindcss";`,
      },
      {
        label: 'src/Item.tsx: one component',
        lang: 'tsx',
        code: `export default function Item({ company }: { company: string }) {
  return (
    <li className="flex items-center justify-between rounded-lg border p-4">
      <span className="font-semibold">{company}</span>
    </li>
  );
}`,
      },
      {
        label: 'src/api.ts: the only file that knows the data',
        lang: 'ts',
        code: `export type Application = { id: number; company: string };

const read = (): Application[] =>
  JSON.parse(localStorage.getItem('applications') ?? '[]');

export async function list() {
  return read();
}

export async function add(company: string) {
  const item = { id: Date.now(), company };
  localStorage.setItem('applications', JSON.stringify([...read(), item]));
  return item;
}`,
      },
      {
        label: 'src/App.tsx: load, add and show',
        lang: 'tsx',
        code: `import { useEffect, useState } from 'react';
import * as api from './api';
import Item from './Item';

export default function App() {
  const [items, setItems] = useState<api.Application[]>([]);

  useEffect(() => {
    api.list().then(setItems);
  }, []);

  async function add(data: FormData) {
    const company = String(data.get('company')).trim();
    if (!company) return;
    const item = await api.add(company);
    setItems((now) => [...now, item]); // a new array, not push
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-bold">Job applications</h1>
      <form action={add} className="my-4 flex items-end gap-2">
        <label className="grid flex-1 gap-1">
          Company
          <input name="company" required className="rounded-lg border p-2" />
        </label>
        <button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Add</button>
      </form>
      {items.length === 0 && <p>No applications yet.</p>}
      <ul className="grid gap-2">
        {items.map((item) => (
          <Item key={item.id} company={item.company} />
        ))}
      </ul>
    </main>
  );
}`,
      },
    ],
  },
  {
    id: 'cli',
    title: 'Node.js and a command line app',
    note: 'A command line tool is input, rules and storage. A web server is the same three things, with requests instead of commands.',
    lesson: ['nodejs-and-a-cli', 'Node.js and a CLI'],
    source: ['Node.js: process', `${node}/process.html`],
    icon: 'iconoir:terminal',
    items: [
      {
        label: 'cli.ts: add and list',
        lang: 'ts',
        code: `import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const file = 'applications.json';
const list: string[] = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : [];
const [command, ...words] = process.argv.slice(2); // skip node and the file name
const name = words.join(' ');

if (command === 'add' && name) {
  list.push(name);
  writeFileSync(file, JSON.stringify(list, null, 2));
  console.log(\`Added \${name}\`);
} else if (command === 'list') {
  list.forEach((item, i) => console.log(\`\${i + 1}. \${item}\`));
} else {
  console.log('Usage: node cli.ts add <company> | list');
  process.exitCode = 1;
}`,
      },
      {
        label: 'Run it (Node 22.18 or newer runs .ts files)',
        lang: 'bash',
        code: `node cli.ts add Acme Ltd   # Added Acme Ltd
node cli.ts add Globex     # Added Globex
node cli.ts list           # 1. Acme Ltd, then 2. Globex`,
      },
      {
        label: 'Check what was typed, and fail clearly',
        lang: 'ts',
        code: `const STATUSES = ['applied', 'interview', 'offer', 'rejected'];
const [newStatus] = process.argv.slice(2);

if (!STATUSES.includes(newStatus)) {
  console.error(\`Status must be one of: \${STATUSES.join(', ')}\`);
  process.exitCode = 1; // tells other programs that it failed
}`,
      },
    ],
  },
  {
    id: 'api',
    title: 'A REST API',
    note: 'The address names the thing and the method names the action. Check everything that arrives: anyone can call your API.',
    table: {
      head: ['Request', 'Meaning', 'Answers'],
      rows: [
        ['`GET /applications`', 'List them', '200'],
        ['`POST /applications`', 'Add one', '201 or 400'],
        ['`PATCH /applications/7`', 'Change one', '200, 400 or 404'],
        ['`DELETE /applications/7`', 'Remove one', '204 or 404'],
      ],
    },
    lesson: ['rest-api-with-node', 'A REST API'],
    source: ['Node.js: HTTP', `${node}/http.html`],
    icon: 'iconoir:server',
    items: [
      {
        label: 'server.ts, part 1: data and helpers',
        lang: 'ts',
        code: `import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';

interface Application { id: number; company: string; status: string }
const applications: Application[] = [];
let nextId = 1;

function send(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

async function readJson(req: IncomingMessage) {
  let text = '';
  for await (const chunk of req) {
    text += chunk;
    if (text.length > 10_000) throw new Error('Body too large');
  }
  return JSON.parse(text);
}`,
      },
      {
        label: 'server.ts, part 2: list and add',
        lang: 'ts',
        code: `export const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');

  if (req.method === 'GET' && pathname === '/health') return send(res, 200, { ok: true });
  if (req.method === 'GET' && pathname === '/applications') {
    return send(res, 200, applications);
  }
  if (req.method === 'POST' && pathname === '/applications') {
    const body = await readJson(req).catch(() => null); // bad JSON gives null
    const company = typeof body?.company === 'string' ? body.company.trim() : '';
    if (!company) return send(res, 400, { error: 'company is required' });
    const item = { id: nextId++, company, status: 'applied' };
    applications.push(item);
    return send(res, 201, item);
  }
  // part 3 goes here
  send(res, 404, { error: 'Not found' });
});

server.listen(Number(process.env.PORT ?? 3000));`,
      },
      {
        label: 'server.ts, part 3: change and remove',
        lang: 'ts',
        code: `const STATUSES = ['applied', 'interview', 'offer', 'rejected'];
const match = pathname.match(/^\\/applications\\/(\\d+)$/);
if (match) {
  const index = applications.findIndex((a) => a.id === Number(match[1]));
  if (index === -1) return send(res, 404, { error: 'Not found' });

  if (req.method === 'PATCH') {
    const body = await readJson(req).catch(() => null);
    if (!STATUSES.includes(body?.status)) {
      return send(res, 400, { error: 'unknown status' });
    }
    applications[index].status = body.status;
    return send(res, 200, applications[index]);
  }
  if (req.method === 'DELETE') {
    applications.splice(index, 1);
    res.writeHead(204).end(); // done, and no body
    return;
  }
}`,
      },
      {
        label: 'Call it: macOS, Linux or Git Bash',
        lang: 'bash',
        code: `curl -X POST http://localhost:3000/applications -d '{"company":"Acme"}'
curl http://localhost:3000/applications
curl -X PATCH http://localhost:3000/applications/1 -d '{"status":"offer"}'
curl -i -X DELETE http://localhost:3000/applications/1`,
      },
      {
        label: 'Call it: Windows PowerShell',
        lang: 'powershell',
        code: `$url = 'http://localhost:3000/applications'
Invoke-RestMethod $url -Method Post -Body '{"company":"Acme"}'
Invoke-RestMethod $url
Invoke-RestMethod "$url/1" -Method Patch -Body '{"status":"offer"}'
Invoke-RestMethod "$url/1" -Method Delete`,
      },
    ],
  },
  {
    id: 'postgres',
    title: 'Data in PostgreSQL',
    note: 'A database keeps data after a restart. Pass every value as a parameter, and name the owner in the query itself.',
    lesson: ['postgresql-crud', 'Data in PostgreSQL'],
    source: ['PostgreSQL: constraints', 'https://www.postgresql.org/docs/current/ddl-constraints.html'],
    icon: 'iconoir:database',
    items: [
      {
        label: 'The tables',
        lang: 'sql',
        code: `CREATE TABLE users (
  id serial PRIMARY KEY,
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL
);

CREATE TABLE applications (
  id serial PRIMARY KEY,
  user_id int NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company text NOT NULL,
  status text NOT NULL DEFAULT 'applied'
    CHECK (status IN ('applied', 'interview', 'offer', 'rejected')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX ON applications (user_id);`,
      },
      {
        label: 'Create, read, update, delete',
        lang: 'sql',
        code: `INSERT INTO applications (user_id, company) VALUES ($1, $2) RETURNING id, status;

SELECT id, company, status FROM applications
WHERE user_id = $1 ORDER BY created_at DESC;

UPDATE applications SET status = $1 WHERE id = $2 AND user_id = $3
RETURNING id, status; -- no row back: not found, or not yours

DELETE FROM applications WHERE id = $1 AND user_id = $2;
-- without WHERE, UPDATE and DELETE change every row`,
      },
      {
        label: 'Query from Node (npm install pg)',
        lang: 'ts',
        code: `import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function listFor(userId: number) {
  const { rows } = await pool.query(
    'SELECT id, company, status FROM applications WHERE user_id = $1',
    [userId], // $1 is filled with this value
  );
  return rows;
}`,
      },
      {
        label: 'Change only your own row',
        lang: 'ts',
        code: `export async function setStatus(userId: number, id: number, status: string) {
  const { rowCount } = await pool.query(
    'UPDATE applications SET status = $1 WHERE id = $2 AND user_id = $3',
    [status, id, userId],
  );
  return rowCount === 1; // false: not found, or not yours
}`,
      },
      {
        label: 'Why parameters matter (try it with SQLite)',
        lang: 'js',
        code: `import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec(\`CREATE TABLE app (user_id INTEGER, company TEXT);
  INSERT INTO app VALUES (1, 'Acme'), (2, 'Globex');\`);

const typed = "x' OR '1'='1";
const glued = \`SELECT * FROM app WHERE user_id = 1 AND company = '\${typed}'\`;
console.log(db.prepare(glued).all().length); // 2  (both users: SQL injection)

const safe = db.prepare('SELECT * FROM app WHERE user_id = 1 AND company = ?');
console.log(safe.all(typed).length);         // 0`,
      },
    ],
  },
  {
    id: 'auth',
    title: 'Sign-in',
    note: 'Signing in says who someone is, not what they may do. Still check that each row belongs to them.',
    table: {
      head: ['Kind', 'Can it be read back?', 'Used here for'],
      rows: [
        ['Hashed', 'No', 'Stored passwords'],
        ['Signed', 'Yes, by anyone', 'The sign-in token'],
        ['Encrypted', 'Yes, with a key', 'Traffic, with HTTPS'],
      ],
    },
    lesson: ['sign-in-passwords-and-tokens', 'Sign-in'],
    source: ['Node.js: crypto', `${node}/crypto.html`],
    icon: 'iconoir:lock',
    items: [
      {
        label: 'passwords.ts: hash and check',
        lang: 'ts',
        code: `import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt) as (
  password: string, salt: Buffer, length: number, options: ScryptOptions,
) => Promise<Buffer>;
const cost = { p: 5 }; // with Node's other defaults, this is an OWASP setting

export async function hashPassword(password: string) {
  const salt = randomBytes(16); // new for every password
  const key = await derive(password, salt, 64, cost);
  return \`\${salt.toString('hex')}:\${key.toString('hex')}\`;
}

export async function checkPassword(password: string, stored: string) {
  const [salt, key] = stored.split(':');
  const actual = await derive(password, Buffer.from(salt, 'hex'), 64, cost);
  return timingSafeEqual(actual, Buffer.from(key, 'hex'));
}`,
      },
      {
        label: 'One message for both failures',
        lang: 'ts',
        code: `import { checkPassword, hashPassword } from './passwords.ts';

const users = new Map([['sam@example.com', await hashPassword('a long passphrase')]]);
const spare = await hashPassword('nobody has this'); // so both failures take as long

async function signIn(email: string, password: string) {
  const stored = users.get(email.trim().toLowerCase());
  const right = await checkPassword(password, stored ?? spare);
  return stored && right ? 'signed in' : 'Wrong email or password.';
}
console.log(await signIn('SAM@example.com ', 'a long passphrase')); // signed in
console.log(await signIn('sam@example.com', 'wrong')); // Wrong email or password.
console.log(await signIn('no@example.com', 'wrong'));  // Wrong email or password.`,
      },
      {
        label: 'A signed token (npm install jose)',
        lang: 'ts',
        code: `import { jwtVerify, SignJWT } from 'jose';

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
}`,
      },
      {
        label: 'Send the token in a cookie',
        lang: 'js',
        code: `// inside the server, after the password was right
response.setHeader(
  'Set-Cookie',
  \`token=\${token}; HttpOnly; Secure; SameSite=Lax; Path=/\`,
);
// HttpOnly: page scripts cannot read it.  Secure: sent only over HTTPS.`,
      },
    ],
  },
  {
    id: 'redis',
    title: 'Redis: cache and limits',
    note: 'Redis keeps data in memory, so it answers fast. Add it when you have measured a need, and keep the real data in PostgreSQL.',
    lesson: ['redis-caching-and-limits', 'Redis'],
    source: ['Redis: node-redis guide', 'https://redis.io/docs/latest/develop/clients/nodejs/'],
    icon: 'iconoir:flash',
    items: [
      {
        label: 'Cache a slow read (npm install redis)',
        lang: 'ts',
        code: `import { createClient } from 'redis';

const redis = await createClient({ url: process.env.REDIS_URL })
  .on('error', (error) => console.error('Redis error', error))
  .connect();

export async function cached<T>(key: string, seconds: number, load: () => Promise<T>) {
  const hit = await redis.get(key);
  if (hit !== null) return JSON.parse(hit) as T;
  const value = await load();
  await redis.set(key, JSON.stringify(value), {
    expiration: { type: 'EX', value: seconds }, // expire after this many seconds
  });
  return value;
}`,
      },
      {
        label: 'Limit sign-in attempts',
        lang: 'ts',
        code: `// more than 5 tries in a minute from one address is too many
export async function tooManyAttempts(address: string) {
  const key = \`login:\${address}\`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, 60);
  return count > 5;
}`,
      },
      {
        label: 'Use the cache, and clear it on every write',
        lang: 'ts',
        code: `const key = \`applications:\${userId}\`; // the user is part of the key
const list = await cached(key, 60, () => listFor(userId));

await redis.del(key); // after each add, change or delete`,
      },
    ],
  },
  {
    id: 'deploy',
    title: 'Deploy on Linux and AWS',
    note: 'The server must restart your app by itself, and you need a way back to the last release. Set a budget alert first.',
    lesson: ['deploy-on-linux-and-aws', 'Deploy to AWS'],
    source: ['systemd: service files', 'https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html'],
    icon: 'iconoir:cloud-upload',
    items: [
      {
        label: '/etc/systemd/system/tracker.service',
        lang: 'text',
        code: `[Unit]
Description=Tracker API
After=network.target

[Service]
User=tracker
WorkingDirectory=/srv/tracker/current
EnvironmentFile=/etc/tracker.env
# running server.ts needs Node 22.18 or newer
ExecStart=/usr/bin/node server.ts
Restart=on-failure

[Install]
WantedBy=multi-user.target`,
      },
      {
        label: 'Start it and check it',
        lang: 'bash',
        code: `sudo systemctl daemon-reload          # after you change the service file
sudo systemctl enable --now tracker   # start now, and at every boot
systemctl status tracker
curl -i https://your-domain.example/health
sudo reboot                           # then check that the app came back`,
      },
      {
        label: 'release.sh: a release you can undo',
        lang: 'bash',
        code: `#!/usr/bin/env bash
set -euo pipefail   # stop at the first mistake

folder=/srv/tracker/releases/$(date +%Y%m%d-%H%M%S)
mkdir -p "$folder"
cp -r . "$folder"
(cd "$folder" && npm ci --omit=dev)

ln -sfn "$folder" /srv/tracker/current
sudo systemctl restart tracker
curl --fail --retry 5 --retry-connrefused http://localhost:3000/health`,
      },
      {
        label: 'Go back to an older release',
        lang: 'bash',
        code: `ls /srv/tracker/releases
ln -sfn /srv/tracker/releases/20261201-101500 /srv/tracker/current   # an older one
sudo systemctl restart tracker`,
      },
      {
        label: 'Check before you share the address',
        lang: 'text',
        code: `[ ] Only ports 80 and 443 open to everyone, and SSH only to you
[ ] The database is not open to the internet
[ ] The app runs as its own user, not as root
[ ] Automatic security updates are on
[ ] You have restored a database backup once
[ ] You know how to go back to the last version`,
      },
    ],
  },
  {
    id: 'ci',
    title: 'Checks with GitHub Actions',
    note: 'CI tests every change before it is merged. CD then releases it the same way each time.',
    lesson: ['github-actions-ci-cd', 'CI and CD'],
    source: ['GitHub Actions: Node.js', 'https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs'],
    icon: 'iconoir:check-circle',
    items: [
      {
        label: '.github/workflows/ci.yml',
        lang: 'yaml',
        code: `name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read   # only what the job needs

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build --if-present`,
      },
      {
        label: 'package.json: the test script',
        lang: 'json',
        code: `{
  "scripts": {
    "test": "node --test"
  }
}`,
      },
      {
        label: 'test/api.test.mjs: test the running API',
        lang: 'js',
        code: `import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { after, before, test } from 'node:test';

const url = 'http://localhost:3999';
let server;

before(async () => {
  const env = { ...process.env, PORT: '3999' };
  server = spawn(process.execPath, ['server.ts'], { env });
  for (let i = 0; i < 50; i++) {
    try {
      return await fetch(\`\${url}/health\`);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error('the server did not start');
});
after(() => server.kill());

test('refuses bad input', async () => {
  for (const body of ['{}', 'nonsense', '{"company":"  "}']) {
    const response = await fetch(\`\${url}/applications\`, { method: 'POST', body });
    assert.equal(response.status, 400);
  }
});`,
      },
      {
        label: 'Run the tests',
        lang: 'bash',
        code: `npm test
# a line for each test, then totals such as:
# ℹ pass 1
# ℹ fail 0`,
      },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring',
    note: 'A running server can still be broken. Check it from outside, as a user would, and alert only when someone must act.',
    lesson: ['monitoring-with-logs-and-monit', 'Monitoring'],
    source: ['Monit manual', 'https://mmonit.com/monit/documentation/monit.html'],
    icon: 'iconoir:activity',
    items: [
      {
        label: 'A health address that checks the database',
        lang: 'ts',
        code: `// in server.ts, in place of the simple /health line
if (req.method === 'GET' && pathname === '/health') {
  try {
    await pool.query('SELECT 1');
    return send(res, 200, { ok: true });
  } catch {
    return send(res, 503, { ok: false, reason: 'database' });
  }
}`,
      },
      {
        label: 'One log line for each event',
        lang: 'js',
        code: `console.log(JSON.stringify({
  at: new Date().toISOString(),
  method: 'POST', path: '/applications', status: 201,
}));
// prints a line such as:
// {"at":"2026-12-31T09:15:02.025Z","method":"POST","path":"/applications","status":201}`,
      },
      {
        label: 'check.mjs: check from another machine',
        lang: 'js',
        code: `const url = process.argv[2] ?? 'http://localhost:3000/health';
const started = Date.now();

let result;
try {
  const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
  result = { up: response.ok, status: response.status };
} catch (error) {
  result = { up: false, error: error.cause?.code ?? error.name };
}
const at = new Date().toISOString();
console.log(JSON.stringify({ at, url, ms: Date.now() - started, ...result }));
process.exitCode = result.up ? 0 : 1;`,
      },
      {
        label: 'Run it every 5 minutes (crontab -e)',
        lang: 'bash',
        code: `*/5 * * * * node /opt/check.mjs https://example.com/health >> $HOME/uptime.log`,
      },
      {
        label: 'Monit: restart the app when it stops answering',
        lang: 'text',
        code: `check process tracker matching "node server.ts"
  start program = "/usr/bin/systemctl start tracker"
  stop program  = "/usr/bin/systemctl stop tracker"
  if failed port 3000 protocol http request "/health" then restart

# check the file for mistakes:  sudo monit -t`,
      },
    ],
  },
  {
    id: 'automation',
    title: 'Ansible and Terraform',
    note: 'Keep the setup of your server in files in Git. Look at what would change before you apply it.',
    table: {
      head: ['Question', 'Terraform', 'Ansible'],
      rows: [
        ['Main job', 'Creates servers and networks', 'Sets them up'],
        ['See changes first', '`terraform plan`', '`--check --diff`'],
        ['Make the changes', '`terraform apply`', '`ansible-playbook`'],
      ],
    },
    lesson: ['automation-ansible-and-terraform', 'Automate the server'],
    source: [
      'Ansible: playbooks',
      'https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_intro.html',
    ],
    icon: 'iconoir:settings',
    items: [
      {
        label: 'inventory.ini: which servers',
        lang: 'text',
        code: `[web]
203.0.113.10 ansible_user=ubuntu`,
      },
      {
        label: 'site.yml: how they should be',
        lang: 'yaml',
        code: `- hosts: web
  become: true
  tasks:
    - name: Install nginx
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true

    - name: Copy the site settings
      ansible.builtin.copy:
        src: site.conf
        dest: /etc/nginx/conf.d/site.conf
      notify: Reload nginx

  handlers:
    - name: Reload nginx
      ansible.builtin.service:
        name: nginx
        state: reloaded`,
      },
      {
        label: 'Check, apply, then run it again',
        lang: 'bash',
        code: `ansible-playbook -i inventory.ini site.yml --check --diff
ansible-playbook -i inventory.ini site.yml
ansible-playbook -i inventory.ini site.yml   # again: it should report changed=0`,
      },
      {
        label: 'Terraform: read the plan first',
        lang: 'bash',
        code: `terraform init    # once, in a new folder
terraform plan    # shows what would change
terraform apply   # shows the plan and asks before it changes anything`,
      },
    ],
  },
];
