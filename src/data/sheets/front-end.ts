/**
 * The Front-end course's cheat sheet. Each section links to the official page to read next.
 * The comments that show output are what Node or Chrome prints, so keep the two together
 * when you edit a snippet.
 */
import type { Section } from '../cheatsheet';

export const intro =
  'The code you reach for most. Code that can run was run in Node or Chrome, and the rules were checked against the official docs in December 2026; the npm and npx commands were not run.';
export const placeholder = 'Filter: grid, cookie, fetch…';

const mdn = 'https://developer.mozilla.org/en-US/docs';

export const sections: Section[] = [
  {
    id: 'web',
    title: 'How the web works',
    icon: 'iconoir:globe',
    note: 'The browser asks a server for a page, and the server answers with a status, headers and usually HTML. Open the Network tab in DevTools to see each request.',
    table: {
      head: ['Status', 'What it means'],
      rows: [
        ['`200`', 'Fine'],
        ['`301`', 'Moved for good'],
        ['`304`', 'Not changed: use your copy'],
        ['`401` / `403`', 'Sign in first / not allowed'],
        ['`404`', 'Not found'],
        ['`500`', 'The server failed'],
      ],
    },
    lesson: ['how-the-web-works', 'How the web works'],
    source: ['MDN: Overview of HTTP', `${mdn}/Web/HTTP/Guides/Overview`],
    items: [
      {
        label: 'A request and its reply',
        lang: 'text',
        code: `GET /courses/ HTTP/1.1
Host: example.com

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: max-age=3600`,
      },
      {
        label: 'See status codes yourself (status.mjs)',
        lang: 'js',
        code: `import { createServer } from 'node:http';

const server = createServer((request, response) => {
  if (request.url === '/old')
    return response.writeHead(301, { location: '/rooms' }).end();
  if (request.url !== '/rooms') return response.writeHead(404).end('Not found');
  // an ETag is a label for this copy of the page
  if (request.headers['if-none-match'] === '"v1"') return response.writeHead(304).end();
  response.writeHead(200, { etag: '"v1"' }).end('<h1>Rooms</h1>');
});
await new Promise((resolve) => server.listen(0, resolve));

async function ask(path, headers) {
  const url = \`http://localhost:\${server.address().port}\${path}\`;
  const response = await fetch(url, { headers, redirect: 'manual' });
  console.log(path, response.status);
}
await ask('/rooms');                              // /rooms 200
await ask('/rooms', { 'if-none-match': '"v1"' }); // /rooms 304
await ask('/old');                                // /old 301
await ask('/nothing');                            // /nothing 404
server.close();
server.closeAllConnections();`,
      },
      {
        label: 'Headers that control the cache',
        lang: 'text',
        code: `Cache-Control: max-age=3600   the copy stays fresh for one hour
ETag: "v1"                    the server's label for this version
If-None-Match: "v1"           the browser asks: is "v1" still right?
304 Not Modified              yes: use your copy, the page is not sent again`,
      },
    ],
  },
  {
    id: 'html',
    title: 'Semantic HTML and forms',
    icon: 'iconoir:html5',
    note: 'Choose each element for what it means: browsers, search engines and screen readers rely on that. Give every input a visible label, and check everything again on the server.',
    lesson: ['semantic-html-and-forms', 'Semantic HTML and forms'],
    source: ['MDN: Web forms', `${mdn}/Learn_web_development/Extensions/Forms`],
    items: [
      {
        label: 'A page with meaning',
        lang: 'html',
        code: `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Book a room</title>

<header>
  <nav aria-label="Main"><a href="/">Home</a> <a href="/rooms/">Rooms</a></nav>
</header>
<main> <!-- one main per page -->
  <h1>Book a room</h1>
  <section>
    <h2>Your details</h2>
  </section>
</main>
<footer>Contact us</footer>`,
      },
      {
        label: 'A form that works with no script',
        lang: 'html',
        code: `<form action="/book" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required>

  <label for="date">Date</label>
  <input id="date" name="date" type="date" required>

  <label>People <input name="people" type="number" min="1" max="8" required></label>

  <button>Book</button> <!-- the browser checks the fields, then sends -->
</form>`,
      },
      {
        label: 'Mark a wrong field, but not too early',
        lang: 'css',
        code: `/* matches after the user has tried, not while the page is new */
input:user-invalid { border: 2px solid #b91c1c; }`,
      },
      {
        label: 'Built in: show and hide, and a popup',
        lang: 'html',
        code: `<details>
  <summary>Opening hours</summary>
  <p>Every day, 9 to 9.</p>
</details>

<button type="button" id="open">Rules</button>
<dialog id="rules">
  <p>No food in the rooms.</p>
  <form method="dialog"><button>Close</button></form>
</dialog>
<script>
  document.querySelector('#open').addEventListener('click', () => {
    document.querySelector('#rules').showModal();
  });
</script>`,
      },
    ],
  },
  {
    id: 'a11y',
    title: 'Accessibility',
    icon: 'iconoir:accessibility',
    note: 'Pages must work with a keyboard, a screen reader and zoom. Use the right HTML element first, and add ARIA only for what HTML cannot say.',
    lesson: ['accessibility', 'Accessibility'],
    source: ['W3C: WCAG', 'https://www.w3.org/WAI/standards-guidelines/wcag/'],
    items: [
      {
        label: 'Rules to check by hand',
        lang: 'text',
        code: `Keyboard   all you can click, you can also reach and use with the keyboard
Focus      you can always see where you are
Contrast   at least 4.5:1 for text, 3:1 for large text
Targets    at least 24 by 24 CSS pixels, or with space around them
Colour     never the only way to show meaning
Zoom       still usable at 200%`,
      },
      {
        label: 'Visible focus, and less motion',
        lang: 'css',
        code: `:focus-visible { outline: 3px solid #2358da; outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}`,
      },
      {
        label: 'Images: describe them or skip them',
        lang: 'html',
        code: `<!-- a useful picture: say what it shows -->
<img src="atlas.jpg" alt="The Atlas room: a round table and four chairs">

<!-- decoration only: an empty alt, so screen readers skip it -->
<img src="divider.svg" alt="">`,
      },
      {
        label: 'Announce a change',
        lang: 'html',
        code: `<!-- on the page from the start, still empty: text added later is announced -->
<p role="status"></p>

<!-- an error that needs attention now -->
<label>Email
  <input name="email" type="email" aria-invalid="true" aria-describedby="email-error">
</label>
<p id="email-error" role="alert">Enter an email such as name@example.com</p>`,
      },
      {
        label: 'Errors that everyone can find',
        lang: 'js',
        code: `// for a form whose inputs have a name and sit inside their labels
const form = document.querySelector('form');
form.noValidate = true; // we show our own messages

form.addEventListener('submit', (event) => {
  let first = null;
  for (const field of form.querySelectorAll('input')) {
    const id = \`\${field.name}-error\`;
    document.getElementById(id)?.remove();
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    if (field.validity.valid) continue;

    const message = document.createElement('p');
    message.id = id;
    message.textContent = field.validationMessage;
    field.closest('label').after(message);
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', id);
    first ??= field;
  }
  if (first) {
    event.preventDefault();
    first.focus(); // a screen reader reads the field and its message
  }
});`,
      },
    ],
  },
  {
    id: 'seo',
    title: 'SEO basics',
    icon: 'iconoir:search',
    note: 'Search engines read your HTML, so give every page its own title and description and a clear heading. Useful content helps more than any trick.',
    lesson: ['seo-basics', 'SEO basics'],
    source: ['Google: SEO starter guide', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
    items: [
      {
        label: 'Tags for the head of a page',
        lang: 'html',
        code: `<title>Meeting rooms by the hour | Harbor Rooms</title>
<meta name="description" content="Book a meeting room for two to eight people.">
<link rel="canonical" href="https://example.com/rooms/"> <!-- the main address -->

<!-- the preview when someone shares the link -->
<meta property="og:title" content="Meeting rooms by the hour">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.com/rooms/">
<meta property="og:image" content="https://example.com/rooms.jpg">`,
      },
      {
        label: 'Keep a page out of search results',
        lang: 'html',
        code: `<!-- this does not make the page private: anyone with the link can open it -->
<meta name="robots" content="noindex">
<!-- do not also block the page in robots.txt, or this tag is never read -->`,
      },
      {
        label: 'Structured data about a business',
        lang: 'html',
        code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Harbor Rooms",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12 Harbor Road",
    "addressLocality": "Surat",
    "addressCountry": "IN"
  },
  "openingHours": "Mo-Su 09:00-21:00"
}
</script>`,
      },
      {
        label: 'robots.txt, at the root of the site',
        lang: 'text',
        code: `# anyone can read this file, so it hides nothing
User-agent: *
Allow: /
Sitemap: https://example.com/sitemap.xml`,
      },
    ],
  },
  {
    id: 'layout',
    title: 'CSS layout',
    icon: 'iconoir:view-grid',
    note: 'Flexbox arranges things in one direction, and Grid in rows and columns together. Start with the narrow layout, and let boxes grow and shrink.',
    lesson: ['css-layout-and-responsive', 'CSS layout'],
    source: ['MDN: CSS grid layout', `${mdn}/Web/CSS/Guides/Grid_layout/Basic_concepts`],
    items: [
      {
        label: 'Flexbox: one direction',
        lang: 'css',
        code: `.toolbar {
  display: flex;
  flex-wrap: wrap; /* go to a new line when there is no room */
  gap: 0.5rem;
  align-items: center;
}`,
      },
      {
        label: 'Grid: as many columns as fit',
        lang: 'css',
        code: `.cards {
  display: grid;
  gap: 1rem;
  /* each column is at least 18rem, or the full width on a small screen */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
}`,
      },
      {
        label: 'Sizes that flex',
        lang: 'css',
        code: `*, *::before, *::after { box-sizing: border-box; } /* padding stays inside */
.page { width: min(70rem, 100% - 2rem); margin-inline: auto; } /* centred */
h1 { font-size: clamp(1.75rem, 4vw, 3rem); } /* smallest, preferred, largest */
img { max-width: 100%; height: auto; }`,
      },
      {
        label: 'Media query and container query',
        lang: 'css',
        code: `/* by the width of the screen */
.layout { display: grid; gap: 1rem; }
@media (min-width: 48rem) { .layout { grid-template-columns: 16rem 1fr; } }

/* by the width of a parent box: put .card inside .panel */
.panel { container-type: inline-size; }
@container (min-width: 30rem) { .card { display: flex; gap: 1rem; } }`,
      },
    ],
  },
  {
    id: 'css',
    title: 'Organising CSS',
    icon: 'iconoir:css3',
    note: 'Put repeated values in custom properties, keep selectors short and use one naming method. Cascade layers let you decide which group of rules wins.',
    lesson: ['organising-css', 'Organising CSS'],
    source: ['MDN: @layer', `${mdn}/Web/CSS/Reference/At-rules/@layer`],
    items: [
      {
        label: 'Custom properties and BEM names',
        lang: 'css',
        code: `:root { --brand: #2358da; --radius: 0.5rem; --space: 1rem; }

.card { padding: var(--space); border-radius: var(--radius); } /* block */
.card__title { color: var(--brand); }                          /* element */
.card--featured { border: 2px solid var(--brand); }            /* modifier */`,
      },
      {
        label: 'A dark theme: change only the values',
        lang: 'css',
        code: `:root { --bg: #ffffff; --ink: #17191f; }

@media (prefers-color-scheme: dark) {
  :root { --bg: #111111; --ink: #eeeeee; }
}

body { background: var(--bg); color: var(--ink); } /* this rule never changes */`,
      },
      {
        label: 'Layers decide which rule wins',
        lang: 'css',
        code: `@layer base, components, utilities; /* later layers win (!important reverses this) */

@layer components { .card .card__title { margin-top: 2rem; } }
@layer utilities { .mt-0 { margin-top: 0; } } /* wins, so the margin is 0 */`,
      },
      {
        label: 'Nesting',
        lang: 'css',
        code: `.card {
  padding: 1rem;
  & a { color: #2358da; }          /* the same as .card a */
  &:hover { background: #f3f4f6; } /* the same as .card:hover */
}`,
      },
    ],
  },
  {
    id: 'js',
    title: 'JavaScript in the browser',
    icon: 'iconoir:code',
    note: 'JavaScript reads and changes the page, answers events and fetches data. Treat everything a user types as text, and plan for requests that fail.',
    lesson: ['javascript-in-the-browser', 'JavaScript in the browser'],
    source: ['MDN: Event bubbling', `${mdn}/Learn_web_development/Core/Scripting/Event_bubbling`],
    items: [
      {
        label: 'Load a script',
        lang: 'html',
        code: `<!-- runs after the HTML is read, and keeps its names to itself -->
<script type="module" src="/app.js"></script>`,
      },
      {
        label: 'One listener for many buttons',
        lang: 'js',
        code: `const list = document.querySelector('#tasks');

list.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-remove]');
  if (!button) return;
  button.closest('li').remove(); // works for rows added later too
});`,
      },
      {
        label: 'Fetch, check the status, and cancel',
        lang: 'js',
        code: `async function load(url, signal) {
  const response = await fetch(url, { signal });
  // fetch does not fail for a 404 or 500, so check it yourself
  if (!response.ok) throw new Error(\`Request failed: \${response.status}\`);
  return response.json();
}

const controller = new AbortController();
load('/api/tasks', controller.signal).catch((error) => {
  if (error.name !== 'AbortError') console.error(error.message);
});
// controller.abort() cancels the request`,
      },
      {
        label: 'Search after a pause in typing',
        lang: 'js',
        code: `const box = document.querySelector('#search');
const output = document.querySelector('#results');
let controller;
let timer;

box.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => search(box.value.trim()), 250);
});

async function search(words) {
  controller?.abort(); // the older answer is no longer wanted
  controller = new AbortController();
  if (!words) return (output.textContent = '');

  output.textContent = 'Searching…';
  try {
    const url = \`/api/rooms?q=\${encodeURIComponent(words)}\`;
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(\`Request failed: \${response.status}\`);
    const rooms = await response.json();
    output.textContent = rooms.length ? rooms.join(', ') : 'No rooms found.';
  } catch (error) {
    if (error.name !== 'AbortError') output.textContent = 'Search failed.';
  }
}`,
      },
    ],
  },
  {
    id: 'tools',
    title: 'Packages and build tools',
    icon: 'iconoir:package',
    note: 'A build tool such as Vite combines and shrinks your files for release. A linter finds problems in your code, and a formatter sets its layout.',
    lesson: ['packages-build-tools-and-linters', 'Build tools and linters'],
    source: ['Vite: Getting started', 'https://vite.dev/guide/'],
    items: [
      {
        label: 'A Vite project, start to release',
        lang: 'bash',
        code: `npm create vite@latest site   # asks which template
cd site
npm install
npm run dev       # fast server while you work
npm run build     # optimised files in dist/
npm run preview   # try the built site on your computer`,
      },
      {
        label: 'Lint and format',
        lang: 'bash',
        code: `npm init @eslint/config@latest  # asks a few questions, writes a config file
npx eslint .                    # finds problems
npm install --save-dev --save-exact prettier
npx prettier --write .          # sets the layout`,
      },
      {
        label: 'What a build does',
        lang: 'js',
        code: `// src/main.js, loaded by <script type="module" src="/src/main.js"> in index.html
import './style.css'; // the build writes the CSS to its own file

const rooms = ['Atlas', 'Banyan', 'Cedar'];
document.querySelector('#title').textContent = \`\${rooms.length} rooms\`;

// npm run build writes names such as dist/assets/index-DYm6C9SH.js:
// the odd letters change when the file changes, so it can be cached for long`,
      },
      {
        label: 'What Git should not keep (.gitignore)',
        lang: 'text',
        code: `# made again by npm install and npm run build
node_modules/
dist/
# do commit the lock file, such as package-lock.json`,
      },
    ],
  },
  {
    id: 'security',
    title: 'Security and sign-in',
    icon: 'iconoir:lock',
    note: 'Everything sent to the browser can be read and changed, so keep secrets on the server and let the server decide who may do what. Use a trusted library for sign-in.',
    table: {
      head: ['Name', 'What it is', 'What helps'],
      rows: [
        ['XSS', 'someone\'s code runs in your page', '`textContent`, CSP'],
        ['CSRF', 'another site sends a request as you', '`SameSite`, tokens'],
        ['CORS', 'a rule for who may read replies', 'list the origins'],
      ],
    },
    lesson: ['web-security', 'Web security basics'],
    source: ['MDN: Web security', `${mdn}/Web/Security`],
    items: [
      {
        label: 'Show user text safely',
        lang: 'js',
        code: `const list = document.querySelector('#messages');
const name = '<img src="x" onerror="alert(1)">'; // typed by a user

// unsafe: list.innerHTML = \`<li>\${name}</li>\`  would run that code
const item = document.createElement('li');
item.textContent = name; // shown as text, never run
list.append(item);`,
      },
      {
        label: 'Response headers that help',
        lang: 'text',
        code: `Content-Security-Policy: default-src 'self'; img-src 'self' data:
    your own files, plus data: images; inline scripts and styles are blocked
Strict-Transport-Security: max-age=31536000
    use only HTTPS for this site for a year (sent over HTTPS)
X-Content-Type-Options: nosniff
    do not guess the type of a file`,
      },
      {
        label: 'Let one other site read your API (CORS)',
        lang: 'js',
        code: `import { createServer } from 'node:http';

createServer((request, response) => {
  // pages from this origin may read the reply; other sites may not
  response.setHeader('Access-Control-Allow-Origin', 'https://app.example.com');
  response.setHeader('Content-Type', 'application/json');
  response.end('{"rooms":3}');
}).listen(3000);`,
      },
      {
        label: 'A safe session cookie',
        lang: 'text',
        code: `Set-Cookie: session=4f9c2a; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600

HttpOnly      scripts cannot read it
Secure        sent over HTTPS only
SameSite=Lax  another site's fetches and form posts do not get it
Max-Age       the browser removes it after this many seconds`,
      },
      {
        label: 'Sessions on the server (session.mjs)',
        lang: 'js',
        code: `import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';

const sessions = new Map(); // session ID -> user name

createServer((request, response) => {
  const id = request.headers.cookie?.match(/session=([\\w-]+)/)?.[1];

  if (request.method === 'POST' && request.url === '/api/login') {
    const session = randomUUID(); // a real server checks the password first
    sessions.set(session, 'sam');
    const cookie = \`session=\${session}; HttpOnly; Secure; SameSite=Lax; Path=/\`;
    return response.writeHead(204, { 'set-cookie': cookie }).end();
  }
  if (request.method === 'POST' && request.url === '/api/logout') {
    sessions.delete(id); // end it on the server, not only in the browser
    return response.writeHead(204, { 'set-cookie': 'session=; Max-Age=0; Path=/' }).end();
  }
  if (!sessions.has(id)) return response.writeHead(401).end('Sign in first');
  response.end(\`Hello \${sessions.get(id)}\`);
}).listen(3000);`,
      },
      {
        label: 'Ask the server who is signed in',
        lang: 'js',
        code: `// your own origin gets cookies anyway; 'include' also allows another origin
const response = await fetch('/api/me', { credentials: 'include' });
if (response.status === 401) location.assign('/sign-in');`,
      },
      {
        label: 'Check your packages for known holes',
        lang: 'bash',
        code: 'npm audit',
      },
    ],
  },
  {
    id: 'components',
    title: 'Web components',
    icon: 'iconoir:puzzle',
    note: 'A web component is an HTML element of your own that works with or without a framework. It is a good fit for a widget that several sites or stacks share.',
    lesson: ['web-components', 'Web components'],
    source: ['MDN: Web components', `${mdn}/Web/API/Web_components`],
    items: [
      {
        label: 'Define an element (like-counter.js)',
        lang: 'js',
        code: `class LikeCounter extends HTMLElement {
  #count = 0;

  connectedCallback() {
    if (this.shadowRoot) return; // it runs again if the element is moved
    const root = this.attachShadow({ mode: 'open' }); // its styles stay inside
    root.innerHTML = '<style>button { font: inherit; }</style><button></button>';
    const button = root.querySelector('button');
    const paint = () => (button.textContent = \`Likes: \${this.#count}\`);
    button.addEventListener('click', () => {
      this.#count++;
      paint();
      const event = new CustomEvent('liked', { detail: this.#count, bubbles: true });
      this.dispatchEvent(event);
    });
    paint();
  }
}
customElements.define('like-counter', LikeCounter); // the name needs a hyphen`,
      },
      {
        label: 'Use it, and hear its event',
        lang: 'html',
        code: `<div id="list">
  <like-counter></like-counter>
</div>
<script src="like-counter.js"></script>
<script>
  // a parent can listen, because the event bubbles
  document.querySelector('#list').addEventListener('liked', (event) => {
    console.log(event.detail); // 1, then 2 on the next click
  });
</script>`,
      },
      {
        label: 'React when an attribute changes',
        lang: 'js',
        code: `class RoomName extends HTMLElement {
  static observedAttributes = ['name']; // only these are reported

  attributeChangedCallback() {
    this.textContent = \`Room \${this.getAttribute('name')}\`; // set as text
  }
}
customElements.define('room-name', RoomName);
// <room-name name="Atlas"></room-name> shows: Room Atlas`,
      },
      {
        label: 'Markup to copy with <template>',
        lang: 'html',
        code: `<ul id="rooms"></ul>
<template id="room">
  <li><strong></strong></li> <!-- not shown until it is copied -->
</template>
<script>
  const template = document.querySelector('#room');
  for (const name of ['Atlas', 'Banyan']) {
    const copy = template.content.cloneNode(true);
    copy.querySelector('strong').textContent = name;
    document.querySelector('#rooms').append(copy);
  }
</script>`,
      },
    ],
  },
  {
    id: 'live',
    title: 'Rendering and live data',
    icon: 'iconoir:antenna-signal',
    note: 'Choose where the HTML is made, and the simplest way to keep data fresh. Server-sent events go from server to browser; a WebSocket talks both ways.',
    table: {
      head: ['Way', 'HTML is made', 'Good for'],
      rows: [
        ['Static (SSG)', 'at build time', 'blogs and docs'],
        ['Server (SSR)', 'on each request', 'personal or fresh pages'],
        ['Client (CSR)', 'in the browser', 'apps behind sign-in'],
      ],
    },
    lesson: ['graphql-and-live-data', 'GraphQL and live data'],
    source: ['MDN: Server-sent events', `${mdn}/Web/API/Server-sent_events/Using_server-sent_events`],
    items: [
      {
        label: 'What arrives before any script (render.mjs)',
        lang: 'js',
        code: `import { createServer } from 'node:http';

const rooms = ['Atlas', 'Banyan'];
const pages = {
  // server rendered: the names are already in the HTML
  '/server': \`<ul>\${rooms.map((room) => \`<li>\${room}</li>\`).join('')}</ul>\`,
  // client rendered: the list is empty until a script has run
  '/client': '<ul></ul><script src="/draw.js"></script>',
};
const server = createServer((request, response) => response.end(pages[request.url]));
await new Promise((resolve) => server.listen(0, resolve));

for (const path of Object.keys(pages)) {
  const url = \`http://localhost:\${server.address().port}\${path}\`;
  const html = await (await fetch(url)).text();
  console.log(path, html.includes('Atlas')); // /server true, then /client false
}
server.close();
server.closeAllConnections();`,
      },
      {
        label: 'GraphQL: ask for the fields you need',
        lang: 'js',
        code: `const query = 'query { course(id: "front-end") { title lessons { title } } }';

const response = await fetch('/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query }),
});
const { data, errors } = await response.json();
// errors can arrive with status 200, so check them yourself
if (errors) console.log(errors[0].message);
else console.log(data.course.title);`,
      },
      {
        label: 'Server-sent events (live.mjs)',
        lang: 'js',
        code: `import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';

createServer((request, response) => {
  if (request.url === '/seats.js') { // the next snippet, saved in the same folder
    response.setHeader('content-type', 'text/javascript; charset=utf-8');
    return response.end(readFileSync('seats.js'));
  }
  if (request.url !== '/events') {
    response.setHeader('content-type', 'text/html; charset=utf-8');
    return response.end('<b id="seats">…</b><script src="/seats.js"></script>');
  }
  response.writeHead(200, { 'content-type': 'text/event-stream' });
  let left = 8;
  const send = () => response.write(\`event: seats\\ndata: \${left}\\n\\n\`);
  send();
  const timer = setInterval(() => {
    if (left > 0) left--;
    send();
  }, 1000);
  request.on('close', () => clearInterval(timer)); // the visitor left
}).listen(3000);`,
      },
      {
        label: 'Receive the events (seats.js)',
        lang: 'js',
        code: `const seats = document.querySelector('#seats');
const events = new EventSource('/events');

// a named event needs its own listener: onmessage does not get it
events.addEventListener('seats', (event) => {
  seats.textContent = event.data;
});
events.addEventListener('error', () => {
  seats.textContent = 'Reconnecting…'; // the browser tries again by itself
});`,
      },
    ],
  },
  {
    id: 'ship',
    title: 'Offline, speed and checks',
    icon: 'iconoir:rocket',
    note: 'A service worker can let a site open with no network. For speed, measure first, fix the biggest problem and measure again.',
    table: {
      head: ['Measure', 'Question', 'Good'],
      rows: [
        ['LCP', 'When does the main content show?', '2.5 s or less'],
        ['INP', 'How fast does it respond?', '200 ms or less'],
        ['CLS', 'How much does it jump?', '0.1 or less'],
      ],
    },
    lesson: ['offline-and-browser-apis', 'Offline apps'],
    source: ['MDN: Using service workers', `${mdn}/Web/API/Service_Worker_API/Using_Service_Workers`],
    items: [
      {
        label: 'Manifest, for an installable site',
        lang: 'json',
        code: `{
  "name": "Harbor Rooms",
  "short_name": "Rooms",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#2358da",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}`,
      },
      {
        label: 'Add the manifest and the worker',
        lang: 'html',
        code: `<link rel="manifest" href="/manifest.json">
<script>
  // needs HTTPS or localhost
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
</script>`,
      },
      {
        label: 'Show an offline page (sw.js)',
        lang: 'js',
        code: `const CACHE = 'rooms-v1'; // change the number when the files change

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.add('/offline.html')));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((names) =>
    Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)))));
});

// pages come from the network; with no network, show the offline page
self.addEventListener('fetch', (event) => {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(fetch(event.request).catch(() => caches.match('/offline.html')));
});`,
      },
      {
        label: 'Ask only when the user needs it',
        lang: 'js',
        code: `const button = document.querySelector('#near-me');
const output = document.querySelector('#where');

button.addEventListener('click', () => {
  if (!('geolocation' in navigator)) {
    output.textContent = 'Location is not available here.';
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (position) => (output.textContent = position.coords.latitude.toFixed(2)),
    () => (output.textContent = 'No location. Type your town instead.'),
  );
});`,
      },
      {
        label: 'Images and fonts that load well',
        lang: 'html',
        code: `<!-- a file to fit the screen; width and height keep its space free -->
<img src="room-800.webp" srcset="room-400.webp 400w, room-800.webp 800w"
     sizes="(min-width: 48rem) 50vw, 100vw" width="800" height="500" alt="Meeting room">

<!-- lower down: load it later. Never do this to the main picture at the top -->
<img src="map.webp" width="600" height="400" loading="lazy" alt="Map of the office">

<!-- in the head: fetch a font early; fonts need crossorigin here -->
<link rel="preload" href="/fonts/body.woff2" as="font" type="font/woff2" crossorigin>`,
      },
      {
        label: 'Check a page from the DevTools console',
        lang: 'js',
        code: `const problems = [];
if (!document.documentElement.lang) problems.push('No language on <html>');
if (!document.title.trim()) problems.push('No title');
if (!document.querySelector('meta[name="description"]')) problems.push('No description');
if (document.querySelectorAll('h1').length !== 1) problems.push('Use one h1');
for (const image of document.images) {
  if (!image.hasAttribute('alt')) problems.push(\`No alt: \${image.getAttribute('src')}\`);
}
const fields = 'input:not([type=hidden], [type=submit], [type=button]), select, textarea';
for (const field of document.querySelectorAll(fields)) {
  if (!field.labels.length && !field.getAttribute('aria-label')) {
    problems.push(\`No label: \${field.name || field.type}\`);
  }
}
console.log(problems.join('\\n') || 'These checks found no problems.');`,
      },
    ],
  },
];
