/**
 * The JavaScript course's cheat sheet. Each section links to the official page to read next.
 * The comment after a console.log is what Node prints, so keep the two together when editing.
 */
import type { Section } from '../cheatsheet';

export const intro =
  'The code you reach for most, with what it prints. Every example was run, and the trickier rules were checked against the official docs in December 2026.';
export const placeholder = 'Filter: map, fetch, interface…';

const mdn = 'https://developer.mozilla.org/en-US/docs';

export const sections: Section[] = [
  {
    id: 'values',
    title: 'Values and variables',
    note: 'Use `const` by default. Use `let` only for a value that will change.',
    table: {
      head: ['Word', 'New value later?', 'Where it exists'],
      rows: [
        ['`const`', 'No', 'Inside its `{ }` block'],
        ['`let`', 'Yes', 'Inside its `{ }` block'],
        ['`var` (old)', 'Yes', 'The whole function'],
      ],
    },
    lesson: ['javascript-basics', 'Values and functions'],
    source: ['MDN: Grammar and types', `${mdn}/Web/JavaScript/Guide/Grammar_and_types`],
    items: [
      {
        label: 'const stays, let changes',
        lang: 'js',
        code: `const siteName = 'SkillPath'; // cannot be given a new value
let visitors = 0;             // can change
visitors += 1;
const tags = [];
tags.push('js');              // allowed: const does not freeze a list
console.log(siteName, visitors, tags); // SkillPath 1 [ 'js' ]`,
      },
      {
        label: 'Kinds of value',
        lang: 'js',
        code: `console.log(typeof 'hi');       // string
console.log(typeof 42);         // number
console.log(typeof true);       // boolean
console.log(typeof undefined);  // undefined
console.log(typeof null);       // object  (an old quirk)
console.log(Array.isArray([])); // true`,
      },
      {
        label: 'Work with text',
        lang: 'js',
        code: `const name = 'Asha';
console.log(\`Hello, \${name}!\`);               // Hello, Asha!
console.log('  hi  '.trim());                 // hi
console.log('JavaScript'.includes('Script')); // true
console.log('a,b,c'.split(','));              // [ 'a', 'b', 'c' ]
console.log(name.toUpperCase());              // ASHA`,
      },
      {
        label: 'Turn text into a number',
        lang: 'js',
        code: `console.log(Number('42'));                   // 42
console.log(Number('abc'));                  // NaN
console.log(Number.isFinite(Number('abc'))); // false
console.log((99.5 * 1.18).toFixed(2));       // 117.41
console.log(0.1 + 0.2 === 0.3);              // false  (decimals are not exact)`,
      },
      {
        label: 'Compare, and fill gaps',
        lang: 'js',
        code: `console.log(1 === '1');          // false  (=== checks the type too)
const user = { visits: 0 };
console.log(user.visits || 10);  // 10  (|| replaces 0 and '')
console.log(user.visits ?? 10);  // 0   (?? only null and undefined)
console.log(user.address?.city); // undefined`,
      },
    ],
  },
  {
    id: 'flow',
    title: 'Decisions and loops',
    note: '`if` chooses between paths. A loop repeats work for each item in a list.',
    lesson: ['javascript-basics', 'Values and functions'],
    source: ['MDN: Control flow', `${mdn}/Web/JavaScript/Guide/Control_flow_and_error_handling`],
    items: [
      {
        label: 'if, else if, else',
        lang: 'js',
        code: `const hour = 14;

if (hour < 12) {
  console.log('Good morning');
} else if (hour < 18) {
  console.log('Good afternoon'); // Good afternoon
} else {
  console.log('Good evening');
}`,
      },
      {
        label: 'Pick one of two, or one of many',
        lang: 'js',
        code: `const stock = 0;
console.log(stock > 0 ? 'In stock' : 'Sold out'); // Sold out

switch (404) {
  case 200:
    console.log('OK');
    break;
  case 404:
    console.log('Not found'); // Not found
    break;
  default:
    console.log('Something else');
}`,
      },
      {
        label: 'Loop over a list',
        lang: 'js',
        code: `const skills = ['HTML', 'CSS'];

for (const skill of skills) {
  console.log(skill); // prints HTML / CSS
}
for (const [index, skill] of skills.entries()) {
  console.log(index, skill); // prints 0 HTML / 1 CSS
}`,
      },
    ],
  },
  {
    id: 'functions',
    title: 'Functions',
    note: 'A function is a named piece of work. Give it inputs, and `return` sends an answer back.',
    lesson: ['javascript-basics', 'Values and functions'],
    source: ['MDN: Functions', `${mdn}/Web/JavaScript/Guide/Functions`],
    items: [
      {
        label: 'Declare, with a default value',
        lang: 'js',
        code: `function addTax(price, rate = 0.18) {
  return price + price * rate;
}
console.log(addTax(100));      // 118
console.log(addTax(100, 0.2)); // 120`,
      },
      {
        label: 'Arrow functions',
        lang: 'js',
        code: `const double = (n) => n * 2;
const toUser = (name) => ({ name }); // wrap a new object in ( )
console.log(double(4));     // 8
console.log(toUser('Ana')); // { name: 'Ana' }`,
      },
      {
        label: 'Stop early on bad input',
        lang: 'js',
        code: `function share(amount, people) {
  if (!Number.isFinite(amount) || amount < 0) return 'Enter the amount.';
  if (!Number.isInteger(people) || people < 1) return 'Enter how many people.';
  return (amount / people).toFixed(2);
}
console.log(share(1200, 4)); // 300.00
console.log(share(1200, 0)); // Enter how many people.`,
      },
      {
        label: 'Any number of arguments',
        lang: 'js',
        code: `const sum = (...numbers) => numbers.reduce((total, n) => total + n, 0);
console.log(sum(1, 2, 3)); // 6`,
      },
    ],
  },
  {
    id: 'arrays',
    title: 'Lists (arrays)',
    note: 'An array is a list in order. `map` and `filter` give you a new list and leave the old one alone.',
    table: {
      head: ['Method', 'Gives you', 'Use it to'],
      rows: [
        ['`map`', 'A new list, same length', 'Change every item'],
        ['`filter`', 'A new list, same or shorter', 'Keep some items'],
        ['`find`', 'One item, or `undefined`', 'Get the first match'],
        ['`reduce`', 'One value', 'Add things up'],
      ],
    },
    lesson: ['lists-and-objects', 'Lists and objects'],
    source: ['MDN: Array', `${mdn}/Web/JavaScript/Reference/Global_Objects/Array`],
    items: [
      {
        label: 'Add and read',
        lang: 'js',
        code: `const skills = ['HTML', 'CSS'];
skills.push('JavaScript');           // add at the end
console.log(skills.length);          // 3
console.log(skills[0]);              // HTML
console.log(skills.at(-1));          // JavaScript
console.log(skills.includes('CSS')); // true
console.log(skills.join(', '));      // HTML, CSS, JavaScript`,
      },
      {
        label: 'map, filter, find, reduce',
        lang: 'js',
        code: `const cart = [
  { name: 'Mug', price: 9, qty: 2 },
  { name: 'Poster', price: 15, qty: 0 },
];
console.log(cart.map((p) => p.name));              // [ 'Mug', 'Poster' ]
console.log(cart.filter((p) => p.qty > 0).length); // 1
console.log(cart.find((p) => p.price > 10)?.name); // Poster
console.log(cart.reduce((sum, p) => sum + p.price * p.qty, 0)); // 18
console.log(cart.some((p) => p.qty === 0));        // true
console.log(cart.every((p) => p.price > 0));       // true`,
      },
      {
        label: 'Sort without changing the list',
        lang: 'js',
        code: `const prices = [15, 9, 120];
console.log(prices.toSorted((a, b) => a - b)); // [ 9, 15, 120 ]
console.log(prices.toSorted());                // [ 120, 15, 9 ]  (sorted as text)
console.log(prices.toReversed());              // [ 120, 9, 15 ]
console.log(prices);                           // [ 15, 9, 120 ]  (unchanged)`,
      },
      {
        label: 'Take a part, join, remove repeats',
        lang: 'js',
        code: `const list = ['a', 'b', 'c', 'd'];
console.log(list.slice(1, 3));              // [ 'b', 'c' ]
console.log([...list, 'e'].length);         // 5
console.log([...new Set(['a', 'b', 'a'])]); // [ 'a', 'b' ]`,
      },
    ],
  },
  {
    id: 'objects',
    title: 'Objects, Map and Set',
    note: 'An object holds named facts about one thing. A `Set` holds values with no repeats, and a `Map` pairs keys with values.',
    lesson: ['lists-and-objects', 'Lists and objects'],
    source: ['MDN: Working with objects', `${mdn}/Web/JavaScript/Guide/Working_with_objects`],
    items: [
      {
        label: 'Add and remove facts',
        lang: 'js',
        code: `const product = { name: 'Mug', price: 9 };
product.stock = 5;
delete product.price;
console.log(product);            // { name: 'Mug', stock: 5 }
console.log('stock' in product); // true`,
      },
      {
        label: 'Take apart and copy',
        lang: 'js',
        code: `const user = { name: 'Asha', role: 'designer', city: 'Surat' };
const { name, ...rest } = user;
console.log(name); // Asha
console.log(rest); // { role: 'designer', city: 'Surat' }

const updated = { ...user, role: 'developer' };
console.log(updated.role, user.role); // developer designer`,
      },
      {
        label: 'Go through an object',
        lang: 'js',
        code: `const scores = { html: 90, css: 80 };
console.log(Object.keys(scores));   // [ 'html', 'css' ]
console.log(Object.values(scores)); // [ 90, 80 ]
for (const [skill, score] of Object.entries(scores)) {
  console.log(\`\${skill}: \${score}\`); // prints html: 90 / css: 80
}`,
      },
      {
        label: 'Group, and copy deeply',
        lang: 'js',
        code: `const tasks = [
  { title: 'Logo', done: true },
  { title: 'Form', done: false },
  { title: 'Menu', done: true },
];
const groups = Object.groupBy(tasks, (t) => (t.done ? 'done' : 'open'));
console.log(groups.done.length, groups.open.length); // 2 1

const copy = structuredClone(tasks); // a deep copy (functions cannot be copied)
copy[0].title = 'Changed';
console.log(tasks[0].title);         // Logo`,
      },
      {
        label: 'Map and Set',
        lang: 'js',
        code: `const tags = new Set(['css', 'html']);
tags.add('css'); // already there
console.log(tags.size, tags.has('html')); // 2 true

const stock = new Map([['mug', 3]]);
stock.set('poster', 1);
console.log(stock.get('mug'), stock.size); // 3 2`,
      },
    ],
  },
  {
    id: 'page',
    title: 'Change the page',
    note: 'The browser turns your HTML into objects called the DOM. Change them and the page changes.',
    lesson: ['the-page-and-events', 'Make your HTML respond'],
    source: ['MDN: The DOM', `${mdn}/Web/API/Document_Object_Model`],
    items: [
      {
        label: 'Find elements',
        lang: 'js',
        code: `const title = document.querySelector('h1');       // the first match, or null
const items = document.querySelectorAll('.item'); // every match
items.forEach((item) => item.classList.add('seen'));`,
      },
      {
        label: 'Change text, classes and attributes',
        lang: 'js',
        code: `const title = document.querySelector('h1');
title.textContent = 'Changed by code'; // as text, never as HTML
title.classList.toggle('highlight');
title.setAttribute('data-state', 'new');`,
      },
      {
        label: 'Make, add and remove',
        lang: 'js',
        code: `const list = document.querySelector('ul');
const item = document.createElement('li');
item.textContent = 'New task';
list.append(item);
list.querySelector('li').remove(); // removes the first one`,
      },
    ],
  },
  {
    id: 'events',
    title: 'Events, forms and storage',
    note: 'An event is something that happens, such as a click. You say what code runs when it does.',
    lesson: ['the-page-and-events', 'Make your HTML respond'],
    source: ['MDN: Events', `${mdn}/Learn_web_development/Core/Scripting/Events`],
    items: [
      {
        label: 'Answer a click',
        lang: 'js',
        code: `const button = document.querySelector('button');
button.addEventListener('click', () => {
  button.textContent = 'Clicked';
});`,
      },
      {
        label: 'Read a form (each field needs a name)',
        lang: 'js',
        code: `const form = document.querySelector('form');
form.addEventListener('submit', (event) => {
  event.preventDefault(); // stay on this page
  const data = Object.fromEntries(new FormData(form));
  document.querySelector('output').textContent = \`Hello, \${data.name}\`;
});`,
      },
      {
        label: 'One listener for many buttons',
        lang: 'js',
        code: `const list = document.querySelector('ul');
list.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  button.closest('li').remove(); // works for items added later too
});`,
      },
      {
        label: 'Keep data in the browser',
        lang: 'js',
        code: `const tasks = [{ title: 'Learn events' }];
localStorage.setItem('tasks', JSON.stringify(tasks)); // only text is stored

const saved = JSON.parse(localStorage.getItem('tasks') ?? '[]');
console.log(saved[0].title); // Learn events`,
      },
    ],
  },
  {
    id: 'async',
    title: 'Waiting and fetching',
    note: '`await` pauses the function until the answer arrives. Always plan for waiting and for failure.',
    table: {
      head: ['Wait with', 'If one fails', 'You get'],
      rows: [
        ['`Promise.all`', 'It fails at once', 'A list of results'],
        ['`Promise.allSettled`', 'It waits for the rest', 'A status for each one'],
      ],
    },
    lesson: ['async-and-fetch', 'Waiting and fetching data'],
    source: ['MDN: Using fetch', `${mdn}/Web/API/Fetch_API/Using_Fetch`],
    items: [
      {
        label: 'Get JSON and check it worked',
        lang: 'js',
        code: `async function loadPost(id) {
  const response = await fetch(\`/api/posts/\${id}\`);
  // a 404 or 500 does not make fetch fail, so check it yourself
  if (!response.ok) throw new Error(\`Request failed: \${response.status}\`);
  return response.json();
}`,
      },
      {
        label: 'Show loading, result and failure',
        lang: 'js',
        code: `const status = document.querySelector('output');
status.textContent = 'Loading…';
try {
  const post = await loadPost(1);
  status.textContent = post.title;
} catch (error) {
  status.textContent = \`Could not load: \${error.message}\`;
}`,
      },
      {
        label: 'Send JSON',
        lang: 'js',
        code: `const response = await fetch('/api/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Add POST' }),
});
console.log(response.status);`,
      },
      {
        label: 'Give up after 5 seconds',
        lang: 'js',
        code: `try {
  await fetch('/api/slow', { signal: AbortSignal.timeout(5000) });
} catch (error) {
  console.log(error.name); // TimeoutError
}`,
      },
      {
        label: 'Wait for several at once',
        lang: 'js',
        code: `const wait = (ms, value) => new Promise((done) => setTimeout(done, ms, value));

const [a, b] = await Promise.all([wait(20, 'a'), wait(10, 'b')]);
console.log(a, b); // a b  (in the order you asked)

const results = await Promise.allSettled([wait(5, 'ok'), Promise.reject(new Error('no'))]);
console.log(results.map((r) => r.status)); // [ 'fulfilled', 'rejected' ]`,
      },
    ],
  },
  {
    id: 'errors',
    title: 'Errors and debugging',
    note: '`throw` stops with a message, `catch` handles it, and `finally` runs either way.',
    source: ['MDN: Error handling', `${mdn}/Web/JavaScript/Guide/Control_flow_and_error_handling`],
    items: [
      {
        label: 'Throw and catch',
        lang: 'js',
        code: `function readAge(text) {
  const age = Number(text);
  if (!Number.isInteger(age)) throw new Error(\`Not an age: \${text}\`);
  return age;
}

try {
  readAge('ten');
} catch (error) {
  console.log(error.message); // Not an age: ten
} finally {
  console.log('done');        // done
}`,
      },
      {
        label: 'Keep the first cause',
        lang: 'js',
        code: `try {
  try {
    JSON.parse('{oops');
  } catch (error) {
    throw new Error('Bad settings file', { cause: error });
  }
} catch (error) {
  console.log(error.message);    // Bad settings file
  console.log(error.cause.name); // SyntaxError
}`,
      },
      {
        label: 'Look inside while debugging',
        lang: 'js',
        code: `const user = { name: 'Asha', plan: 'free' };
console.log({ user });   // shows the name of the variable too
console.table([user]);   // rows and columns
console.error('Failed'); // shown as an error
debugger;                // pauses here when DevTools is open`,
      },
    ],
  },
  {
    id: 'node',
    title: 'Modules, Node, npm and Git',
    note: 'Node runs JavaScript outside the browser. npm adds libraries, and Git keeps your history.',
    lesson: ['terminal-node-and-git', 'Terminal, Node and npm'],
    source: ['Node.js: command line', 'https://nodejs.org/api/cli.html'],
    items: [
      {
        label: 'Export and import',
        lang: 'js',
        code: `// math.js
export const add = (a, b) => a + b;
export default function half(n) {
  return n / 2;
}

// app.js
import half, { add } from './math.js';
console.log(add(2, 3), half(10)); // 5 5`,
      },
      {
        label: 'Run your code',
        lang: 'bash',
        code: `node --version
node hello.js
node --watch hello.js   # runs again each time you save
node --test             # runs your test files`,
      },
      {
        label: 'A project and its packages',
        lang: 'bash',
        code: `npm init -y               # creates package.json
npm pkg set type=module   # allows import and top-level await
npm install zod           # a library your code uses
npm install -D typescript # a tool used only while you build
npm run dev               # runs a script from package.json`,
      },
      {
        label: 'Write a test (save as math.test.js)',
        lang: 'js',
        code: `import assert from 'node:assert/strict';
import { test } from 'node:test';

const double = (n) => n * 2;
test('doubles a number', () => assert.equal(double(4), 8));`,
      },
      {
        label: 'Save your history',
        lang: 'bash',
        code: `git init
git add .
git commit -m "Add the form"
git status
git log --oneline`,
      },
    ],
  },
  {
    id: 'typescript',
    title: 'TypeScript basics',
    note: 'TypeScript adds types to JavaScript, so many mistakes show before you run the code.',
    lesson: ['typescript-basics', 'Catching mistakes early'],
    source: ['TypeScript handbook: everyday types', 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'],
    items: [
      {
        label: 'Types on values and functions',
        lang: 'ts',
        code: `let count: number = 0;
const tags: string[] = [];

function greet(name: string, excited = false): string {
  return excited ? \`Hi \${name}!\` : \`Hi \${name}\`;
}

greet(42); // error: a number is not a string`,
      },
      {
        label: 'Describe an object',
        lang: 'ts',
        code: `interface Product {
  name: string;
  price: number;
  tags?: string[]; // may be left out
}

const mug: Product = { name: 'Mug', price: 9 };
const pen: Product = { name: 'Pen', price: '2' }; // error: price must be a number`,
      },
      {
        label: 'One of several',
        lang: 'ts',
        code: `type Status = 'idle' | 'loading' | 'done';
let state: Status = 'idle';
state = 'finished'; // error: not in the list

function size(value: string | string[] | null) {
  if (value === null) return 0;
  return value.length; // safe: null is ruled out above
}`,
      },
      {
        label: 'Check data you did not make',
        lang: 'ts',
        code: `function isUser(data: unknown): data is { name: string } {
  return typeof data === 'object' && data !== null && 'name' in data && typeof data.name === 'string';
}

const data: unknown = JSON.parse('{"name":"Asha"}');
if (isUser(data)) console.log(data.name); // Asha`,
      },
      {
        label: 'Run and check a file',
        lang: 'bash',
        code: `node shop.ts                       # Node 22.18+: runs it, types are not checked
npm install -D typescript
npx tsc --noEmit --strict shop.ts  # checks one file, in a folder with no tsconfig.json
npx tsc --noEmit                   # checks a project that has a tsconfig.json`,
      },
    ],
  },
  {
    id: 'server',
    title: 'A first server',
    note: 'A server waits for requests and sends back answers. Check everything it receives.',
    lesson: ['your-first-server', 'Your first server'],
    source: ['Node.js: HTTP', 'https://nodejs.org/api/http.html'],
    items: [
      {
        label: 'Answer with JSON',
        lang: 'js',
        code: `import { createServer } from 'node:http';

const tasks = [{ id: 1, title: 'Learn servers' }];

createServer((request, response) => {
  if (request.method === 'GET' && request.url === '/tasks') {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    return response.end(JSON.stringify(tasks));
  }
  response.writeHead(404).end();
}).listen(process.env.PORT ?? 3000);`,
      },
      {
        label: 'Read what was sent, and check it',
        lang: 'js',
        code: `// for POST /tasks, inside: createServer(async (request, response) => { ... })
let body = '';
for await (const chunk of request) body += chunk;

let title = '';
try {
  title = String(JSON.parse(body).title ?? '').trim();
} catch {
  return response.writeHead(400).end('Send JSON');
}
if (!title) return response.writeHead(400).end('title is required');`,
      },
      {
        label: 'Try it on macOS, Linux or Git Bash',
        lang: 'bash',
        code: `curl http://localhost:3000/tasks
curl -X POST http://localhost:3000/tasks -d '{"title":"Add POST"}'`,
      },
      {
        label: 'Try it from Windows PowerShell',
        lang: 'powershell',
        code: `Invoke-RestMethod http://localhost:3000/tasks
# this one works once your server handles POST /tasks
Invoke-RestMethod http://localhost:3000/tasks -Method Post -ContentType 'application/json' -Body '{"title":"Add POST"}'`,
      },
    ],
  },
];
