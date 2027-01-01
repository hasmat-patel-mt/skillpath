/**
 * The React course's cheat sheet. Each section links to the official page to read next.
 * Code for React Router, TanStack Query, Zustand, React Hook Form and Testing Library was
 * not run (they were not installed): compare it with their docs when you edit it.
 */
import type { Section } from '../cheatsheet';

export const intro =
  'The code you reach for most. Examples that need only React, Zod, Node or Vite were run; npm commands and code for other libraries were compared with the official docs in December 2026, not run.';
export const placeholder = 'Filter: key, reducer, portal…';

const react = 'https://react.dev';

export const sections: Section[] = [
  {
    id: 'jsx',
    title: 'Components and JSX',
    icon: 'iconoir:code-brackets',
    note: 'You write components as functions that return what to show, with names that start with a capital letter. JSX is the HTML-like markup you write inside JavaScript.',
    table: {
      head: ['HTML', 'JSX'],
      rows: [
        ['`class`', '`className`'],
        ['`for`', '`htmlFor`'],
        ['`style="margin-top: 24px"`', '`style={{ marginTop: 24 }}`'],
        ['`onclick`', '`onClick`'],
        ['`<br>`', '`<br />`'],
      ],
    },
    lesson: ['components-and-jsx', 'Components and JSX'],
    source: ['react.dev: JSX', `${react}/learn/writing-markup-with-jsx`],
    items: [
      {
        label: 'Create a project with Vite',
        lang: 'bash',
        code: `npm create vite@latest my-app -- --template react-ts  # Node 20.19+ or 22.12+
cd my-app
npm install
npm run dev`,
      },
      {
        label: 'A component that remembers a number',
        lang: 'tsx',
        code: `import { useState } from 'react';

export default function App() {
  const [likes, setLikes] = useState(0);

  return (
    <button type="button" onClick={() => setLikes(likes + 1)}>
      Likes: {likes}
    </button>
  );
}`,
      },
      {
        label: 'Braces take an expression',
        lang: 'tsx',
        code: `const user = { name: 'Asha', unread: 3 };

export default function Welcome() {
  return (
    <>
      <h1>Hello, {user.name.toUpperCase()}</h1> {/* Hello, ASHA */}
      <p>{user.unread > 0 ? 'You have mail' : 'No mail'}</p> {/* You have mail */}
      {/* an if statement cannot go inside braces: it gives no value */}
    </>
  );
}`,
      },
      {
        label: 'Children, a fragment and JSX names',
        lang: 'tsx',
        code: `import type { ReactNode } from 'react';

function Panel({ children }: { children: ReactNode }) {
  return <section className="panel">{children}</section>;
}

export default function App() {
  return (
    <> {/* a component returns one thing: a fragment holds several */}
      <Panel>
        <label htmlFor="search">Search</label>
        <input id="search" type="search" />
      </Panel>
      <footer style={{ marginTop: 24 }}>No extra div needed</footer>
    </>
  );
}`,
      },
    ],
  },
  {
    id: 'state',
    title: 'Props, state and events',
    icon: 'iconoir:data-transfer-both',
    note: 'A parent passes data down as props, and a component remembers its own data in state. To send something back up, the child calls a function that the parent gave it.',
    table: {
      head: ['Question', 'Props', 'State'],
      rows: [
        ['Comes from', 'the parent', 'the component itself'],
        ['Can the component change it?', 'no, read only', 'yes, with the setter'],
        ['Looks like', '`price={60}`', '`useState(0)`'],
      ],
    },
    lesson: ['props-state-and-events', 'Props, state and events'],
    source: ['react.dev: Adding interactivity', `${react}/learn/adding-interactivity`],
    items: [
      {
        label: 'Typed props with a default',
        lang: 'tsx',
        code: `interface PriceProps {
  name: string;
  price: number;
  currency?: string; // may be left out
}

function Price({ name, price, currency = '₹' }: PriceProps) {
  return <p>{name}: {currency}{price}</p>;
}

export default function App() {
  return (
    <>
      <Price name="Notebook" price={60} />        {/* Notebook: ₹60 */}
      <Price name="Pen" price={2} currency="$" /> {/* Pen: $2 */}
    </>
  );
}`,
      },
      {
        label: 'Build on the latest value',
        lang: 'tsx',
        code: `import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  function fromOld() {
    setCount(count + 1);
    setCount(count + 1); // same old count: adds only 1
  }
  function fromLatest() {
    setCount((c) => c + 1);
    setCount((c) => c + 1); // adds 2
  }

  return (
    <>
      <p>{count}</p>
      <button type="button" onClick={fromOld}>Old value</button>
      <button type="button" onClick={fromLatest}>Latest value</button>
    </>
  );
}`,
      },
      {
        label: 'Send an event up to the parent',
        lang: 'tsx',
        code: `import { useState } from 'react';

function Product({ name, onAdd }: { name: string; onAdd: (name: string) => void }) {
  return <button type="button" onClick={() => onAdd(name)}>Add {name}</button>;
}

export default function Shop() {
  const [cart, setCart] = useState<string[]>([]);
  const add = (name: string) => setCart((items) => [...items, name]); // a new array

  return (
    <>
      <p role="status">In cart: {cart.length}</p>
      <Product name="Notebook" onAdd={add} />
      <Product name="Pen" onAdd={add} />
    </>
  );
}`,
      },
      {
        label: 'Replace objects and arrays',
        lang: 'tsx',
        code: `import { useState } from 'react';

export default function Profile() {
  const [user, setUser] = useState({ name: 'Asha', city: 'Surat' });
  const [tags, setTags] = useState(['html', 'css']);

  function update() {
    setUser({ ...user, city: 'Pune' });                    // change one field
    setTags((all) => all.filter((t) => t !== 'html'));     // remove
    setTags((all) => all.map((t) => t.toUpperCase()));     // change
    setTags((all) => [...all, 'react']);                   // add
  }

  // after one click: Asha, Pune: CSS react
  return (
    <button type="button" onClick={update}>
      {user.name}, {user.city}: {tags.join(' ')}
    </button>
  );
}`,
      },
      {
        label: 'A form that reports to its parent',
        lang: 'tsx',
        code: `import { useState } from 'react';

function AddForm({ onAdd }: { onAdd: (company: string) => void }) {
  const [company, setCompany] = useState('');

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault(); // stop the page reload
        if (!company.trim()) return;
        onAdd(company.trim());
        setCompany('');
      }}
    >
      <label>
        Company <input value={company} onChange={(e) => setCompany(e.target.value)} />
      </label>
      <button>Add</button>
    </form>
  );
}

export default function App() {
  const [all, setAll] = useState<string[]>([]); // the parent owns the list
  return (
    <>
      <AddForm onAdd={(company) => setAll((list) => [...list, company])} />
      <p>Applications: {all.length}</p>
    </>
  );
}`,
      },
    ],
  },
  {
    id: 'lists',
    title: 'Lists and conditions',
    icon: 'iconoir:list',
    note: 'Use `map` to turn an array into elements, and give each one a stable `key`, such as an ID from your data. Decide what to show when the list is empty.',
    lesson: ['lists-conditions-and-composition', 'Lists and conditions'],
    source: ['react.dev: Rendering lists', `${react}/learn/rendering-lists`],
    items: [
      {
        label: 'One element for each item',
        lang: 'tsx',
        code: `const courses = [
  { id: 'html', title: 'HTML', done: true },
  { id: 'react', title: 'React', done: false },
];

export default function Courses() {
  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>
          {course.title} {course.done && <span>(done)</span>}
        </li>
      ))}
    </ul>
  );
} // two rows: "HTML (done)" and "React"`,
      },
      {
        label: 'Conditions, and the 0 trap',
        lang: 'tsx',
        code: `export default function Inbox() {
  const messages: string[] = [];

  return (
    <>
      <p>{messages.length && 'New mail'}</p>                {/* shows 0 */}
      <p>{messages.length > 0 && 'New mail'}</p>            {/* shows nothing */}
      <p>{messages.length > 0 ? 'Open them' : 'All read'}</p> {/* shows All read */}
    </>
  );
}`,
      },
      {
        label: 'Filter while drawing',
        lang: 'tsx',
        code: `import { useState } from 'react';

const ALL = [
  { id: 1, company: 'Acme', status: 'applied' },
  { id: 2, company: 'Globex', status: 'interview' },
];

export default function App() {
  const [status, setStatus] = useState('all'); // store the choice, not the result
  const shown = ALL.filter((a) => status === 'all' || a.status === status);

  return (
    <>
      {['all', 'applied', 'offer'].map((s) => (
        <button key={s} type="button" aria-pressed={s === status}
          onClick={() => setStatus(s)}>
          {s}
        </button>
      ))}
      {shown.length === 0 ? (
        <p>Nothing with this status yet.</p>
      ) : (
        <ul>{shown.map((a) => <li key={a.id}>{a.company}</li>)}</ul>
      )}
    </>
  );
}`,
      },
      {
        label: 'A box that takes any content',
        lang: 'tsx',
        code: `import type { ReactNode } from 'react';

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <Card title="Your courses">
      <p>You have not started a course.</p>
    </Card>
  );
}`,
      },
    ],
  },
  {
    id: 'effects',
    title: 'Effects and refs',
    icon: 'iconoir:refresh-double',
    note: 'An effect keeps something outside React in step, such as a timer or the browser storage. A ref keeps a value or points to an element, and changing it does not redraw the screen.',
    table: {
      head: ['You want to', 'Do this'],
      rows: [
        ['Work out a value from state', 'calculate it while drawing'],
        ['React to a click', 'use the click handler'],
        ['Reset when an ID changes', 'give it `key={id}`'],
        ['Run a timer or socket', 'use an effect'],
      ],
    },
    lesson: ['effects-and-refs', 'Effects and refs'],
    source: ['react.dev: Effects', `${react}/learn/synchronizing-with-effects`],
    items: [
      {
        label: 'A timer that cleans up',
        lang: 'tsx',
        code: `import { useEffect, useState } from 'react';

export default function Stopwatch() {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id); // runs when running changes, or on removal
  }, [running]);

  return (
    <>
      <p>{seconds} s</p>
      <button type="button" onClick={() => setRunning((r) => !r)}>
        {running ? 'Stop' : 'Start'}
      </button>
    </>
  );
}`,
      },
      {
        label: 'Focus an element with a ref',
        lang: 'tsx',
        code: `import { useRef } from 'react';

export default function Search() {
  const input = useRef<HTMLInputElement>(null);

  return (
    <>
      <input ref={input} aria-label="Search" />
      <button type="button" onClick={() => input.current?.focus()}>
        Go to search
      </button>
    </>
  );
}`,
      },
      {
        label: 'Keep a draft after a reload',
        lang: 'tsx',
        code: `import { useEffect, useState } from 'react';

export default function Draft() {
  // the function inside useState is used for the first draw only
  const [text, setText] = useState(() => localStorage.getItem('draft') ?? '');

  useEffect(() => {
    localStorage.setItem('draft', text);
  }, [text]); // runs again when text changes

  return <textarea aria-label="Draft" value={text}
    onChange={(e) => setText(e.target.value)} />;
}`,
      },
      {
        label: 'Start again with a new key',
        lang: 'tsx',
        code: `import { useState } from 'react';

function Note({ person }: { person: string }) {
  const [text, setText] = useState('');
  return <input aria-label={\`Note for \${person}\`} value={text}
    onChange={(e) => setText(e.target.value)} />;
}

export default function App() {
  const [person, setPerson] = useState('Asha');
  return (
    <>
      <button type="button" onClick={() => setPerson('Ben')}>Write to Ben</button>
      <Note key={person} person={person} /> {/* a new key empties the box */}
    </>
  );
}`,
      },
      {
        label: 'Strict mode tests your clean-up',
        lang: 'tsx',
        code: `import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

function Chat() {
  useEffect(() => {
    console.log('connect');
    return () => console.log('disconnect');
  }, []);
  return <p>Chat</p>;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Chat />
  </StrictMode>,
); // in development it prints: connect, disconnect, connect`,
      },
    ],
  },
  {
    id: 'context',
    title: 'Context and reducers',
    icon: 'iconoir:network',
    note: 'A reducer keeps all the rules for changing state in one plain function. Context lets a deeply placed component read a value without passing it through every level.',
    lesson: ['context-and-reducers', 'Context and reducers'],
    source: ['react.dev: Reducer and context', `${react}/learn/scaling-up-with-reducer-and-context`],
    items: [
      {
        label: 'A reducer (reducer.ts)',
        lang: 'ts',
        code: `type Status = 'applied' | 'interview';
export type Application = { id: number; company: string; status: Status };

export type Action =
  | { type: 'added'; company: string }
  | { type: 'moved'; id: number }
  | { type: 'removed'; id: number };

// never change the old list: return a new one
export function reducer(all: Application[], action: Action): Application[] {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...all.map((a) => a.id)) + 1;
      return [...all, { id, company: action.company, status: 'applied' }];
    }
    case 'moved':
      return all.map((a) => (a.id === action.id ? { ...a, status: 'interview' } : a));
    case 'removed':
      return all.filter((a) => a.id !== action.id);
  }
}`,
      },
      {
        label: 'Use it with useReducer',
        lang: 'tsx',
        code: `import { useReducer } from 'react';
import { reducer } from './reducer.ts';

export default function App() {
  const [all, dispatch] = useReducer(reducer, []);

  return (
    <>
      <button type="button" onClick={() => dispatch({ type: 'added', company: 'Acme' })}>
        Add Acme
      </button>
      <p>Applications: {all.length}</p>
    </>
  );
}`,
      },
      {
        label: 'Share dispatch with context',
        lang: 'tsx',
        code: `import { createContext, use, useReducer, type Dispatch } from 'react';
import { reducer, type Action } from './reducer.ts';

const DispatchContext = createContext<Dispatch<Action> | null>(null);

function AddButton() {
  const dispatch = use(DispatchContext)!; // no prop needed
  return (
    <button type="button" onClick={() => dispatch({ type: 'added', company: 'Globex' })}>
      Add Globex
    </button>
  );
}

export default function App() {
  const [all, dispatch] = useReducer(reducer, []);
  return (
    <DispatchContext value={dispatch}> {/* older: DispatchContext.Provider */}
      <AddButton />
      <p>{all.map((a) => a.company).join(', ')}</p>
    </DispatchContext>
  );
}`,
      },
      {
        label: 'Fail clearly with no provider',
        lang: 'tsx',
        code: `import { createContext, useContext } from 'react';

const Theme = createContext<'light' | 'dark' | null>(null);

function useTheme() {
  const theme = useContext(Theme);
  if (!theme) throw new Error('useTheme needs a Theme provider above it');
  return theme;
}

function Badge() {
  return <p>Theme: {useTheme()}</p>;
}

export default function App() {
  return (
    <Theme value="dark">
      <Badge /> {/* Theme: dark */}
    </Theme>
  );
}`,
      },
    ],
  },
  {
    id: 'hooks',
    title: 'Custom hooks and speed',
    icon: 'iconoir:puzzle',
    note: 'A custom hook is a function named `use…` that calls other hooks: it shares logic, not data. For speed, measure first, then reach for `useMemo`, `useCallback` or `memo`.',
    lesson: ['custom-hooks-and-performance', 'Custom hooks and speed'],
    source: ['react.dev: Custom hooks', `${react}/learn/reusing-logic-with-custom-hooks`],
    items: [
      {
        label: 'State that survives a reload (use-stored.ts)',
        lang: 'ts',
        code: `import { useEffect, useState } from 'react';

export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      return initial; // damaged or blocked storage
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}`,
      },
      {
        label: 'Use your hook like useState',
        lang: 'tsx',
        code: `import { useStored } from './use-stored.ts';

export default function App() {
  const [name, setName] = useStored('name', '');
  return (
    <label>
      Name <input value={name} onChange={(e) => setName(e.target.value)} />
    </label>
  );
}`,
      },
      {
        label: 'The rules of hooks',
        lang: 'tsx',
        code: `import { useState } from 'react';

export default function Panel({ open }: { open: boolean }) {
  const [count, setCount] = useState(0); // right: at the top, on every draw

  // wrong: if (open) { const [x, setX] = useState(0); }
  // wrong: a hook inside a loop or inside a click handler

  if (!open) return null; // return early only after all your hooks
  return <button type="button" onClick={() => setCount(count + 1)}>{count}</button>;
}`,
      },
      {
        label: 'useMemo: keep a calculated value',
        lang: 'tsx',
        code: `import { useMemo, useState } from 'react';

const prices = [15, 9, 120];

export default function App() {
  const [highFirst, setHighFirst] = useState(false);
  const [dark, setDark] = useState(false);

  // sorts again when highFirst changes, not when dark changes
  const sorted = useMemo(
    () => prices.toSorted((a, b) => (highFirst ? b - a : a - b)),
    [highFirst],
  );

  return (
    <>
      <p>{sorted.join(' ')}</p> {/* 9 15 120 */}
      <button type="button" onClick={() => setHighFirst(true)}>High first</button>
      <button type="button" onClick={() => setDark(!dark)}>
        {dark ? 'Dark' : 'Light'}
      </button>
    </>
  );
}`,
      },
      {
        label: 'memo: skip redrawing a child',
        lang: 'tsx',
        code: `import { memo, useCallback, useState } from 'react';

const AddButton = memo(function AddButton({ onAdd }: { onAdd: () => void }) {
  console.log('draw button'); // a click does not print this again
  return <button type="button" onClick={onAdd}>Add</button>;
});

export default function App() {
  const [count, setCount] = useState(0);
  const add = useCallback(() => setCount((c) => c + 1), []); // the same function

  return (
    <>
      <p>{count}</p>
      <AddButton onAdd={add} />
    </>
  );
}`,
      },
    ],
  },
  {
    id: 'routing',
    title: 'Routing',
    icon: 'iconoir:path-arrow',
    note: 'A router gives each screen its own address, so people can share it and use the back button. React Router is a common choice; use its `Link` for links inside the app.',
    lesson: ['routing', 'Routing'],
    source: ['React Router: Routing', 'https://reactrouter.com/start/data/routing'],
    items: [
      {
        label: 'Install React Router',
        lang: 'bash',
        code: 'npm install react-router',
      },
      {
        label: 'Routes, links and a loader',
        lang: 'tsx',
        code: `import { createBrowserRouter, Link, useLoaderData } from 'react-router';
import { RouterProvider } from 'react-router/dom';

const courses = [{ id: 'react', title: 'React' }, { id: 'astro', title: 'Astro' }];

function Home() {
  return (
    <ul>
      {courses.map((c) => (
        <li key={c.id}><Link to={\`/courses/\${c.id}\`}>{c.title}</Link></li>
      ))}
    </ul>
  );
}

function Course() {
  const course = useLoaderData() as (typeof courses)[number] | undefined;
  return <h1>{course?.title ?? 'Course not found'}</h1>;
}

const router = createBrowserRouter([
  { path: '/', Component: Home },
  {
    path: '/courses/:id', // :id is the part that changes
    loader: ({ params }) => courses.find((c) => c.id === params.id), // runs first
    Component: Course,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}`,
      },
      {
        label: 'Read the address with useParams',
        lang: 'tsx',
        code: `import { Link, useParams } from 'react-router';

// for a route such as { path: '/courses/:id', Component: Course }
export default function Course() {
  const { id } = useParams();

  return (
    <>
      <h1>Course: {id}</h1>
      <Link to="/">All courses</Link>
    </>
  );
}`,
      },
      {
        label: 'What a router does, with no library',
        lang: 'tsx',
        code: `import { useSyncExternalStore } from 'react';

const subscribe = (changed: () => void) => {
  addEventListener('hashchange', changed);
  return () => removeEventListener('hashchange', changed);
};
// the part of the address after #, kept up to date
const useHash = () =>
  useSyncExternalStore(subscribe, () => location.hash.slice(1) || '/');

export default function App() {
  const path = useHash();
  return (
    <>
      <nav><a href="#/">Home</a> <a href="#/about">About</a></nav>
      <h1>{path === '/' ? 'Home' : path === '/about' ? 'About' : 'Page not found'}</h1>
    </>
  );
}`,
      },
    ],
  },
  {
    id: 'data',
    title: 'Fetching data',
    icon: 'iconoir:cloud-download',
    note: 'Data from a server can be slow, fail or go out of date, so show loading, error, empty and success. A data library such as TanStack Query also caches and retries for you.',
    lesson: ['fetching-data', 'Fetching data'],
    source: ['TanStack Query: Overview', 'https://tanstack.com/query/latest/docs/framework/react/overview'],
    items: [
      {
        label: 'Load, and drop old requests (use-courses.ts)',
        lang: 'ts',
        code: `import { useEffect, useState } from 'react';

type State =
  | { status: 'loading' }
  | { status: 'done'; list: string[] }
  | { status: 'failed' };

export function useCourses(search: string) {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });

    fetch(\`/api/courses?q=\${encodeURIComponent(search)}\`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(\`Request failed: \${response.status}\`);
        return response.json() as Promise<string[]>;
      })
      .then((list) => setState({ status: 'done', list }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ status: 'failed' });
      });

    return () => controller.abort(); // a newer search cancels the older one
  }, [search]);

  return state;
}`,
      },
      {
        label: 'Show every state',
        lang: 'tsx',
        code: `import { useState } from 'react';
import { useCourses } from './use-courses.ts';

export default function App() {
  const [search, setSearch] = useState('');
  const result = useCourses(search);

  return (
    <>
      <input aria-label="Search" value={search}
        onChange={(e) => setSearch(e.target.value)} />
      {result.status === 'loading' && <p role="status">Loading…</p>}
      {result.status === 'failed' && <p role="alert">Could not load.</p>}
      {result.status === 'done' && <p>{result.list.join(', ') || 'No matches.'}</p>}
    </>
  );
}`,
      },
      {
        label: 'TanStack Query: useQuery',
        lang: 'tsx',
        code: `// npm install @tanstack/react-query
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';

type Todo = { id: number; title: string };

async function getTodos(): Promise<Todo[]> {
  const response = await fetch('/api/todos');
  if (!response.ok) throw new Error(\`Request failed: \${response.status}\`);
  return response.json();
}

function Todos() {
  // the query key is the name of this data in the cache
  const { data, isPending, error } = useQuery({ queryKey: ['todos'], queryFn: getTodos });

  if (isPending) return <p role="status">Loading...</p>;
  if (error) return <p role="alert">{error.message}</p>;
  if (data.length === 0) return <p>No todos.</p>;
  return <ul>{data.map((todo) => <li key={todo.id}>{todo.title}</li>)}</ul>;
}

const client = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={client}>
      <Todos />
    </QueryClientProvider>
  );
}`,
      },
      {
        label: 'Send a change, then refresh the list',
        lang: 'tsx',
        code: `import { useMutation, useQueryClient } from '@tanstack/react-query';

// use it inside the QueryClientProvider
export default function AddTodo() {
  const queryClient = useQueryClient();
  const add = useMutation({
    mutationFn: async (title: string) => {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!response.ok) throw new Error(\`Request failed: \${response.status}\`);
    },
    // the old list is out of date now: load it again
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  return (
    <button type="button" disabled={add.isPending} onClick={() => add.mutate('Read')}>
      Add todo
    </button>
  );
}`,
      },
    ],
  },
  {
    id: 'forms',
    title: 'Forms and validation',
    icon: 'iconoir:input-field',
    note: '`useActionState` gives a form its result and its waiting state. Checks in the browser only help the user, so the server must check everything again.',
    lesson: ['forms-and-validation', 'Forms and validation'],
    source: ['react.dev: useActionState', `${react}/reference/react/useActionState`],
    items: [
      {
        label: 'A small form with useActionState',
        lang: 'tsx',
        code: `import { useActionState } from 'react';

async function subscribe(_previous: string, data: FormData) {
  const email = String(data.get('email'));
  if (!email.includes('@')) return 'Enter a valid email address.';
  return 'Thank you. You are subscribed.'; // send it to your server here
}

export default function Newsletter() {
  const [message, action, isPending] = useActionState(subscribe, '');
  return (
    <form action={action} noValidate>
      <label>Email <input name="email" type="email" /></label>
      <button disabled={isPending}>{isPending ? 'Sending...' : 'Subscribe'}</button>
      <p role="status">{message}</p>
    </form>
  );
}`,
      },
      {
        label: 'Keep the typed text after an error',
        lang: 'tsx',
        code: `import { useActionState } from 'react';

type State = { error: string; typed: string };

async function save(_previous: State, data: FormData): Promise<State> {
  const typed = String(data.get('company'));
  if (typed.trim().length < 2) return { error: 'Enter the company name.', typed };
  return { error: '', typed: '' };
}

export default function App() {
  const [state, action, pending] = useActionState(save, { error: '', typed: '' });
  // React clears the form after its action, so give the text back as defaultValue
  return (
    <form action={action} noValidate>
      <label>Company <input name="company" defaultValue={state.typed} /></label>
      {state.error && <p role="alert">{state.error}</p>}
      <button disabled={pending}>Save</button>
    </form>
  );
}`,
      },
      {
        label: 'Check data with a Zod schema',
        lang: 'ts',
        code: `import { z } from 'zod';

const Schema = z.object({
  email: z.email('Enter a valid email'),
  password: z.string().min(8, 'Use at least 8 characters'),
});
type SignUp = z.infer<typeof Schema>; // the type comes from the schema

const bad = Schema.safeParse({ email: 'asha', password: '123' });
console.log(bad.success); // false
console.log(bad.error?.issues.map((issue) => issue.message));
// [ 'Enter a valid email', 'Use at least 8 characters' ]

const form: SignUp = { email: 'asha@example.com', password: 'long enough' };
console.log(Schema.safeParse(form).success); // true`,
      },
      {
        label: 'React Hook Form with Zod',
        lang: 'tsx',
        code: `// npm install react-hook-form @hookform/resolvers zod
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const Schema = z.object({ name: z.string().min(2, 'Enter your name') });

export default function Profile() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(Schema),
  });

  return (
    <form onSubmit={handleSubmit((values) => console.log(values))} noValidate>
      <label htmlFor="name">Name</label>
      <input id="name" {...register('name')}
        aria-invalid={Boolean(errors.name)} aria-describedby="name-error" />
      <p id="name-error">{errors.name?.message}</p>
      <button>Save</button>
    </form>
  );
}`,
      },
    ],
  },
  {
    id: 'shared',
    title: 'Styles and shared state',
    icon: 'iconoir:box-iso',
    note: 'CSS Modules give every file its own class names, so two files can both use `.badge`. Keep state close to where it is used, and add a state library only when you feel the need.',
    table: {
      head: ['Kind of data', 'Where it goes'],
      rows: [
        ['One component uses it', '`useState`'],
        ['A few nearby share it', 'the closest common parent'],
        ['App-wide, changes rarely', 'context'],
        ['App-wide, changes often', 'a state library'],
        ['Comes from a server', 'a data library'],
        ['Should survive a shared link', 'the address'],
      ],
    },
    lesson: ['shared-state', 'Shared state'],
    source: ['react.dev: External stores', `${react}/reference/react/useSyncExternalStore`],
    items: [
      {
        label: 'A CSS Module (status.module.css)',
        lang: 'css',
        code: `.badge { padding: 0.2rem 0.6rem; border-radius: 999px; font-weight: 700; }
.applied { background: #e0e7ff; color: #1e3a8a; }
.interview { background: #fef3c7; color: #78350f; }`,
      },
      {
        label: 'Use the module in a component',
        lang: 'tsx',
        code: `import styles from './status.module.css';

function Status({ value }: { value: 'applied' | 'interview' }) {
  return <span className={\`\${styles.badge} \${styles[value]}\`}>{value}</span>;
}

export default function App() {
  return (
    <>
      <Status value="applied" /> <Status value="interview" />
    </>
  );
}`,
      },
      {
        label: 'A small store outside React (store.ts)',
        lang: 'ts',
        code: `import { useSyncExternalStore } from 'react';

let saved: string[] = [];
const listeners = new Set<() => void>();

export function save(company: string) {
  saved = [...saved, company]; // a new array, so React sees the change
  listeners.forEach((changed) => changed());
}

function subscribe(changed: () => void) {
  listeners.add(changed);
  return () => {
    listeners.delete(changed);
  };
}

export const useSaved = () => useSyncExternalStore(subscribe, () => saved);`,
      },
      {
        label: 'Two components, one store',
        lang: 'tsx',
        code: `import { save, useSaved } from './store.ts';

function Header() {
  return <p>Saved jobs: {useSaved().length}</p>;
}

export default function App() {
  return (
    <>
      <Header />
      <button type="button" onClick={() => save('Acme')}>Save Acme</button>
    </>
  );
}`,
      },
      {
        label: 'Zustand: a ready-made store',
        lang: 'tsx',
        code: `// npm install zustand
import { create } from 'zustand';

type Cart = { items: string[]; add: (item: string) => void };

const useCart = create<Cart>()((set) => ({
  items: [],
  add: (item) => set((state) => ({ items: [...state.items, item] })),
}));

export default function Header() {
  // select one value: other changes in the store do not redraw this
  const count = useCart((state) => state.items.length);
  const add = useCart((state) => state.add);
  return <button type="button" onClick={() => add('Pen')}>Cart ({count})</button>;
}`,
      },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    icon: 'iconoir:check-circle',
    note: 'Test what a person sees and does, and find things by role and name. Break the code once, to see that the test really fails.',
    lesson: ['testing', 'Testing React apps'],
    source: ['Testing Library: React', 'https://testing-library.com/docs/react-testing-library/example-intro/'],
    items: [
      {
        label: 'Install the test tools',
        lang: 'bash',
        code: `npm install -D vitest jsdom @testing-library/react @testing-library/dom
npm install -D @testing-library/user-event @testing-library/jest-dom`,
      },
      {
        label: 'Give tests a browser (vite.config.ts)',
        lang: 'ts',
        code: `/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom' }, // a pretend browser
});`,
      },
      {
        label: 'A component test (App.test.tsx)',
        lang: 'tsx',
        code: `import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import App from './App'; // the Likes counter from "Components and JSX"

afterEach(cleanup);

test('counts likes', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Likes: 0' }));
  expect(screen.getByRole('button')).toHaveTextContent('Likes: 1');
}); // run it with: npx vitest`,
      },
      {
        label: 'Test a reducer with Node alone',
        lang: 'js',
        code: `// reducer.test.mjs, beside reducer.ts from "Context and reducers"
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { reducer } from './reducer.ts'; // Node 22.18+ can read a .ts file

const one = [{ id: 1, company: 'Acme', status: 'applied' }];

test('adds with a new id', () => {
  assert.equal(reducer(one, { type: 'added', company: 'Globex' })[1].id, 2);
});

test('moves one without changing the old list', () => {
  assert.equal(reducer(one, { type: 'moved', id: 1 })[0].status, 'interview');
  assert.equal(one[0].status, 'applied');
});
// run it with: node --test`,
      },
    ],
  },
  {
    id: 'suspense',
    title: 'Suspense, errors and portals',
    icon: 'iconoir:warning-triangle',
    note: '`Suspense` shows a fallback while a lazy part loads, and an error boundary shows one when a part breaks while drawing. A portal draws something outside its parent box.',
    lesson: ['suspense-errors-and-portals', 'Suspense and errors'],
    source: ['react.dev: Suspense', `${react}/reference/react/Suspense`],
    items: [
      {
        label: 'Load a part only when it is needed',
        lang: 'tsx',
        code: `// Chart.tsx holds: export default function Chart() { return <p>Chart</p>; }
import { lazy, Suspense } from 'react';

const Chart = lazy(() => import('./Chart.tsx')); // outside the component

export default function Dashboard() {
  return (
    <Suspense fallback={<p role="status">Loading chart...</p>}>
      <Chart />
    </Suspense>
  );
}`,
      },
      {
        label: 'Catch errors with a boundary',
        lang: 'tsx',
        code: `import { Component, type ReactNode } from 'react';

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return <p role="alert">This part failed.</p>;
    return this.props.children;
  }
}

function Broken(): ReactNode {
  throw new Error('no data'); // errors in click handlers are not caught: use try
}

export default function App() {
  return (
    <>
      <h1>Dashboard</h1> {/* still shown */}
      <ErrorBoundary>
        <Broken />
      </ErrorBoundary>
    </>
  );
}`,
      },
      {
        label: 'Draw outside the parent with a portal',
        lang: 'tsx',
        code: `import { useState } from 'react';
import { createPortal } from 'react-dom';

export default function Save() {
  const [saved, setSaved] = useState(false);

  return (
    <div style={{ overflow: 'hidden' }}>
      <button type="button" onClick={() => setSaved(true)}>Save</button>
      {saved && createPortal(<p role="status">Saved</p>, document.body)}
    </div>
  );
}`,
      },
    ],
  },
];
