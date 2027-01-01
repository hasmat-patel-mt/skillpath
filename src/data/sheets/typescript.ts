/**
 * The TypeScript course's cheat sheet. Each section links to the official page to read next.
 * A line marked "// error:" is one the type checker must refuse, so keep the two together when editing.
 */
import type { Section } from '../cheatsheet';

export const intro =
  'The code you reach for most, run with Node 24 and checked with TypeScript 5.9; installs, ESLint and Prettier were not run. Rules, including what changed in TypeScript 6 and 7, were checked against the official docs in December 2026.';
export const placeholder = 'Filter: unknown, satisfies, Pick…';

const ts = 'https://www.typescriptlang.org';
const handbook = `${ts}/docs/handbook`;

export const sections: Section[] = [
  {
    id: 'run',
    title: 'Run and check',
    lesson: ['why-typescript', 'Why TypeScript'],
    source: ['TypeScript handbook: The Basics', `${handbook}/2/basic-types.html`],
    icon: 'iconoir:play',
    note: '`node file.ts` removes the types and runs the code, type errors and all, so check with `tsc --noEmit`. TypeScript 6 and 7 give an error if you name a file in a folder with a `tsconfig.json`.',
    items: [
      {
        label: 'Start a project',
        lang: 'bash',
        code: `npm init -y
npm pkg set type=module     # use import and export
npm install -D typescript   # installs TypeScript 7 today
npx tsc --init              # writes tsconfig.json
npx tsc --noEmit            # checks the project, once it has .ts files`,
      },
      {
        label: 'One file, with no tsconfig.json',
        lang: 'bash',
        code: `npx tsc --noEmit --strict shop.ts   # checks the types, writes nothing
node shop.ts                        # Node 22.18+ runs it, types are not checked`,
      },
      {
        label: 'Catch a mistake before it runs',
        lang: 'ts',
        code: `function total(prices: number[], discount: number) {
  return prices.reduce((sum, price) => sum + price, 0) - discount;
}

console.log(total([200, 100], 50)); // 250
total([200, 100], '50');            // error: a string is not a number`,
      },
    ],
  },
  {
    id: 'basics',
    title: 'Basic types and inference',
    lesson: ['basic-types', 'Basic types'],
    source: ['TypeScript handbook: Everyday Types', `${handbook}/2/everyday-types.html`],
    icon: 'iconoir:cube',
    note: 'Write types where TypeScript cannot know them, mostly on function parameters. Elsewhere, let it work the type out.',
    table: {
      head: ['Type', 'What it means', 'Using the value'],
      rows: [
        ['`any`', 'Checking is off', 'Anything is allowed'],
        ['`unknown`', 'Could be anything', 'Check it first'],
        ['`never`', 'Cannot happen', 'There is no value'],
        ['`void`', 'Returns nothing useful', 'Nothing to use'],
      ],
    },
    items: [
      {
        label: 'The simple kinds',
        lang: 'ts',
        code: `const course: string = 'TypeScript';
const lessons: number = 17;
const published: boolean = true;
let nickname: string | null = null;
let middle: string | undefined; // no value yet`,
      },
      {
        label: 'Lists and tuples',
        lang: 'ts',
        code: `const tags: string[] = ['css', 'html'];
const size: [width: number, height: number] = [800, 600];
const [width, height] = size;
console.log(tags.length, width * height); // 2 480000
tags.push(5);                             // error: 5 is not a string`,
      },
      {
        label: 'Let TypeScript work it out',
        lang: 'ts',
        code: `const count = 3;                            // type: 3
let score = 10;                             // type: number
const names = ['Asha', 'Ravi'];             // type: string[]
const lengths = names.map((n) => n.length); // type: number[]
score = 'ten';                              // error: not a number`,
      },
      {
        label: 'unknown: check before you use',
        lang: 'ts',
        code: `function shout(raw: unknown): string {
  return typeof raw === 'string' ? raw.toUpperCase() : 'no text';
}
console.log(shout('hi'), shout(7)); // HI no text

const careful: unknown = 'x';
careful.toUpperCase();              // error: check it first`,
      },
      {
        label: 'never: a function that always throws',
        lang: 'ts',
        code: `function fail(message: string): never {
  throw new Error(message);
}

try {
  fail('No price');
} catch (error) {
  if (error instanceof Error) console.log(error.message); // No price
}`,
      },
    ],
  },
  {
    id: 'objects',
    title: 'Objects, interfaces, aliases',
    lesson: ['objects-interfaces-and-types', 'Objects and interfaces'],
    source: ['TypeScript handbook: Object Types', `${handbook}/2/objects.html`],
    icon: 'iconoir:code-brackets',
    note: 'Describe the shape of your data first. TypeScript matches types by their shape, not by their names.',
    table: {
      head: ['To', '`interface`', '`type`'],
      rows: [
        ['Describe an object', 'Yes', 'Yes'],
        ['Name a union `A | B`', 'No', 'Yes'],
        ['Name a tuple or `string`', 'No', 'Yes'],
        ['Add fields by declaring it again', 'Yes', 'No'],
        ['Build on another', '`extends`', '`&`'],
      ],
    },
    items: [
      {
        label: 'Optional and readonly fields',
        lang: 'ts',
        code: `interface Person {
  readonly id: number;
  name: string;
  email?: string; // may be left out
}

const person: Person = { id: 1, name: 'Asha' };
console.log(person.email?.toUpperCase()); // undefined
person.id = 2;                            // error: id is readonly`,
      },
      {
        label: 'Build on a shape, and name a function',
        lang: 'ts',
        code: `interface Person { name: string }
interface Student extends Person { courses: string[] }

type Id = string | number;
type Greeter = (person: Person) => string;

const hello: Greeter = (person) => \`Hello \${person.name}\`;
const asha: Student = { name: 'Asha', courses: ['ts'] };
console.log(hello(asha)); // Hello Asha`,
      },
      {
        label: 'Shape is what counts',
        lang: 'ts',
        code: `interface Point { x: number; y: number }
const distance = (p: Point) => Math.hypot(p.x, p.y);

const pin = { x: 3, y: 4, label: 'home' };
console.log(distance(pin));              // 5  (it has x and y, so it fits)
distance({ x: 3, y: 4, label: 'home' }); // error: extra property in a literal`,
      },
      {
        label: 'Many keys of one kind',
        lang: 'ts',
        code: `const stock: Record<string, number> = { pen: 4 };
console.log(stock['pen']); // 4
console.log(stock['ink']); // undefined  (the type still says number)`,
      },
    ],
  },
  {
    id: 'unions',
    title: 'Unions and narrowing',
    lesson: ['narrowing', 'Narrowing and type guards'],
    source: ['TypeScript handbook: Narrowing', `${handbook}/2/narrowing.html`],
    icon: 'iconoir:filter',
    note: 'A union means “one of these”. Check which one you have (`typeof`, `instanceof`, `in`, `===`), and TypeScript follows your check inside that branch.',
    items: [
      {
        label: 'One of a few values',
        lang: 'ts',
        code: `type Size = 'small' | 'medium' | 'large';
type Id = string | number;

function show(id: Id, size: Size) {
  return \`\${id} \${size}\`;
}
console.log(show(7, 'small')); // 7 small
show(7, 'tiny');               // error: not in the list`,
      },
      {
        label: 'Combine two shapes with &',
        lang: 'ts',
        code: `interface Named { name: string }
interface Dated { createdAt: Date }
type Entry = Named & Dated; // needs everything from both

const entry: Entry = { name: 'Logo', createdAt: new Date(0) };
console.log(entry.createdAt.getTime()); // 0`,
      },
      {
        label: 'One shape for each state',
        lang: 'ts',
        code: `type Load =
  | { state: 'loading' }
  | { state: 'done'; items: string[] }
  | { state: 'failed'; message: string };

function show(load: Load): string {
  if (load.state === 'done') return load.items.join(', ');
  if (load.state === 'failed') return load.message;
  return 'Loading…';
}
console.log(show({ state: 'done', items: ['a', 'b'] })); // a, b
const peek = (load: Load) => load.items; // error: not every state has items`,
      },
      {
        label: 'Narrow with typeof and instanceof',
        lang: 'ts',
        code: `function format(value: string | number | Date | null) {
  if (value === null) return 'nothing';
  if (typeof value === 'string') return value.trim();
  if (value instanceof Date) return value.toISOString();
  return value.toFixed(2); // only a number is left
}
console.log(format('  hi '), format(7), format(null)); // hi 7.00 nothing
console.log(format(new Date(0))); // 1970-01-01T00:00:00.000Z`,
      },
      {
        label: 'Write your own type guard',
        lang: 'ts',
        code: `interface User { name: string }

function isUser(value: unknown): value is User {
  return typeof value === 'object' && value !== null
    && 'name' in value && typeof value.name === 'string';
}

const data: unknown = JSON.parse('{"name":"Asha"}');
if (isUser(data)) console.log(data.name); // Asha`,
      },
      {
        label: 'never finds the case you forgot',
        lang: 'ts',
        code: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle': return Math.PI * shape.radius ** 2;
    case 'square': return shape.side ** 2;
    default: {
      const missed: never = shape; // fails to compile if a new kind is added
      return missed;
    }
  }
}
console.log(area({ kind: 'square', side: 3 })); // 9`,
      },
    ],
  },
  {
    id: 'functions',
    title: 'Functions',
    lesson: ['functions', 'Typing functions'],
    source: ['TypeScript handbook: More on Functions', `${handbook}/2/functions.html`],
    icon: 'iconoir:puzzle',
    note: 'Type the parameters, unless the function’s type already does. A written return type helps on shared functions; reach for overloads last.',
    items: [
      {
        label: 'Optional, default and rest parameters',
        lang: 'ts',
        code: `function label(name: string, title?: string) {
  return title ? \`\${title} \${name}\` : name;
}
function price(value: number, currency = 'INR') {
  return \`\${currency} \${value}\`;
}
function total(...prices: number[]): number {
  return prices.reduce((sum, p) => sum + p, 0);
}
console.log(label('Asha'), '|', label('Rao', 'Dr')); // Asha | Dr Rao
console.log(price(9), '|', total(1, 2, 3));          // INR 9 | 6`,
      },
      {
        label: 'A type for a function',
        lang: 'ts',
        code: `type Compare<T> = (a: T, b: T) => number;
const byLength: Compare<string> = (a, b) => a.length - b.length;

console.log(['ccc', 'a', 'bb'].sort(byLength)); // [ 'a', 'bb', 'ccc' ]
[3, 1].sort(byLength);                          // error: it compares text`,
      },
      {
        label: 'async returns a Promise',
        lang: 'ts',
        code: `async function load(url: string): Promise<unknown> {
  const response = await fetch(url);
  return response.json(); // unknown: check it before you use it
}

// a data: URL works without a server
load('data:application/json,{"ok":true}').then((d) => console.log(d)); // { ok: true }`,
      },
      {
        label: 'Overloads: result follows the input',
        lang: 'ts',
        code: `function parse(value: string): number;
function parse(value: string[]): number[];
function parse(value: string | string[]) {
  return Array.isArray(value) ? value.map(Number) : Number(value);
}

const one = parse('4');    // type: number
const many = parse(['4']); // type: number[]
console.log(one + 1, many); // 5 [ 4 ]`,
      },
    ],
  },
  {
    id: 'assertions',
    title: 'as const and satisfies',
    lesson: ['assertions-and-satisfies', 'Assertions and satisfies'],
    source: ['TypeScript 4.9 notes: satisfies', `${handbook}/release-notes/typescript-4-9.html`],
    icon: 'iconoir:check-circle',
    note: '`as` and `!` only change what the compiler believes: nothing is checked when the code runs. Prefer a real check.',
    table: {
      head: ['You write', 'Checked against `T`?', 'Type you get'],
      rows: [
        ['`const x: T = value`', 'Yes', 'The declared `T`'],
        ['`value as T`', 'Only loosely', '`T`'],
        ['`value satisfies T`', 'Yes', 'The value’s own'],
        ['`value as const`', 'No `T`', 'Exact, `readonly`'],
      ],
    },
    items: [
      {
        label: 'as const: keep the exact values',
        lang: 'ts',
        code: `const roles = ['admin', 'editor'] as const;
type Role = (typeof roles)[number]; // 'admin' | 'editor'

const role: Role = 'admin';
console.log(role);   // admin
roles.push('guest'); // error: the list is readonly`,
      },
      {
        label: 'satisfies: checked, detail kept',
        lang: 'ts',
        code: `interface Route { path: string; title: string }

const routes = {
  home: { path: '/', title: 'Home' },
  help: { path: '/help', title: 'Help' },
} satisfies Record<string, Route>;

console.log(routes.home.path); // /
routes.shop;                   // error: there is no shop key`,
      },
      {
        label: 'satisfies catches a spelling mistake',
        lang: 'ts',
        code: `type Status = 'applied' | 'interview' | 'offer';

const labels = {
  applied: 'Applied',
  interview: 'Interview',
  ofer: 'Offer', // error: did you mean 'offer'?
} satisfies Record<Status, string>;`,
      },
      {
        label: 'Check instead of asserting',
        lang: 'ts',
        code: `const field = document.querySelector('#name');
if (field instanceof HTMLInputElement) field.focus(); // safe

// the ! only hides the null: with no h1, this line crashes
const heading = document.querySelector('h1')!.textContent;`,
      },
    ],
  },
  {
    id: 'classes',
    title: 'Classes',
    lesson: ['classes', 'Classes'],
    source: ['TypeScript handbook: Classes', `${handbook}/2/classes.html`],
    icon: 'iconoir:box-iso',
    note: 'Use a class when data and the functions that use it belong together. For plain data, an interface is enough.',
    items: [
      {
        label: 'Fields, private and readonly',
        lang: 'ts',
        code: `class Counter {
  private count = 0; // only this class may use it
  readonly label: string;

  constructor(label: string) {
    this.label = label;
  }
  add(): string {
    this.count++;
    return \`\${this.label}: \${this.count}\`;
  }
}

const counter = new Counter('Likes');
console.log(counter.add()); // Likes: 1
counter.count = 0;          // error: count is private`,
      },
      {
        label: '# stays private when the code runs',
        lang: 'ts',
        code: `class Safe {
  #pin = 1234;
  check(guess: number) {
    return guess === this.#pin;
  }
}

console.log(new Safe().check(1111)); // false
console.log(Object.keys(new Safe())); // []`,
      },
      {
        label: 'abstract and override',
        lang: 'ts',
        code: `abstract class Notice {
  protected to: string; // subclasses can use it
  constructor(to: string) {
    this.to = to;
  }
  abstract format(): string;
}

class Email extends Notice {
  override format() {
    return \`Email to \${this.to}\`;
  }
}

console.log(new Email('a@example.com').format()); // Email to a@example.com
new Notice('x'); // error: an abstract class cannot be created`,
      },
    ],
  },
  {
    id: 'generics',
    title: 'Generics',
    lesson: ['generics', 'Generics'],
    source: ['TypeScript handbook: Generics', `${handbook}/2/generics.html`],
    icon: 'iconoir:data-transfer-both',
    note: 'Use a generic when the result type depends on the type you pass in. If `T` appears only once, you probably do not need it.',
    items: [
      {
        label: 'A function that keeps the type',
        lang: 'ts',
        code: `function first<T>(items: T[]): T | undefined {
  return items[0];
}

const n = first([1, 2, 3]); // type: number | undefined
const s = first(['a']);     // type: string | undefined
console.log(n, s);          // 1 a`,
      },
      {
        label: 'A generic type',
        lang: 'ts',
        code: `interface ApiResult<T> {
  data: T;
  error?: string;
}

const result: ApiResult<string[]> = { data: ['ok'] };
console.log(result.data.length); // 1`,
      },
      {
        label: 'extends limits what is accepted',
        lang: 'ts',
        code: `function longest<T extends { length: number }>(a: T, b: T) {
  return a.length >= b.length ? a : b;
}

console.log(longest('abc', 'ab')); // abc
console.log(longest([1], [1, 2])); // [ 1, 2 ]
longest(1, 2);                     // error: numbers have no length`,
      },
      {
        label: 'Only real keys, with keyof',
        lang: 'ts',
        code: `function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const jobs = [{ company: 'Acme', days: 3 }];
console.log(pluck(jobs, 'days')); // [ 3 ]
pluck(jobs, 'salary');            // error: there is no salary key`,
      },
    ],
  },
  {
    id: 'derive',
    title: 'Types from other types',
    lesson: ['utility-types', 'Utility types'],
    source: ['TypeScript handbook: Utility Types', `${handbook}/utility-types.html`],
    icon: 'iconoir:git-fork',
    note: 'Keep one source of truth and derive the other types from it. These change types only: `Omit` does not remove a value from a real object.',
    table: {
      head: ['Utility', 'Works on', 'Gives'],
      rows: [
        ['`Partial<T>`', 'An object', 'All fields optional'],
        ['`Required<T>`', 'An object', 'All fields required'],
        ['`Pick<T, K>`', 'An object', 'Only the keys `K`'],
        ['`Omit<T, K>`', 'An object', 'All keys but `K`'],
        ['`Exclude<U, X>`', 'A union', 'Members not in `X`'],
        ['`Extract<U, X>`', 'A union', 'Members also in `X`'],
      ],
    },
    items: [
      {
        label: 'New, update and public shapes',
        lang: 'ts',
        code: `interface User { id: number; name: string; email: string; password: string }

type NewUser = Omit<User, 'id'>;
type UserUpdate = Partial<NewUser>;
type PublicUser = Pick<User, 'id' | 'name'>;

const update: UserUpdate = { name: 'Asha' };
const shown: PublicUser = { id: 1, name: 'Asha', password: 'x' }; // error: not public`,
      },
      {
        label: 'Omit changes the type only',
        lang: 'ts',
        code: `interface Account { email: string; passwordHash: string }
type SafeAccount = Omit<Account, 'passwordHash'>;

const row: Account = { email: 'sam@example.com', passwordHash: 'x' };
const reply: SafeAccount = row;          // allowed: it has an email
console.log(Object.keys(reply));         // [ 'email', 'passwordHash' ]

const { passwordHash, ...clean } = row;  // this really leaves it out
console.log(Object.keys(clean));         // [ 'email' ]`,
      },
      {
        label: 'Unions, null and Record',
        lang: 'ts',
        code: `type Colour = 'red' | 'green' | 'blue';
type NotRed = Exclude<Colour, 'red'>;   // 'green' | 'blue'
type OnlyRed = Extract<Colour, 'red'>;  // 'red'
type Name = NonNullable<string | null>; // string
type ByRole = Record<'admin' | 'member', string[]>; // both keys are required`,
      },
      {
        label: 'Types taken from a function',
        lang: 'ts',
        code: `async function getUser(id: number) {
  return { id, name: 'Asha' };
}

type Loaded = Awaited<ReturnType<typeof getUser>>; // { id: number; name: string }
type Args = Parameters<typeof getUser>;            // [id: number]`,
      },
      {
        label: 'keyof and mapped types',
        lang: 'ts',
        code: `interface Settings { theme: string; size: number }

type Key = keyof Settings; // 'theme' | 'size'
type Flags<T> = { [K in keyof T]: boolean };

const changed: Flags<Settings> = { theme: true, size: false };`,
      },
      {
        label: 'Conditional, template and recursive',
        lang: 'ts',
        code: `type ElementOf<T> = T extends (infer U)[] ? U : T;
type Item = ElementOf<string[]>; // string

type Route = \`/users/\${number}\`;
const good: Route = '/users/7';
const bad: Route = '/users/me';  // error: me is not a number

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
const data: Json = { list: [1, { done: true }] };`,
      },
    ],
  },
  {
    id: 'modules',
    title: 'Modules and declarations',
    lesson: ['modules-and-declarations', 'Modules and declarations'],
    source: ['TypeScript handbook: Modules', `${handbook}/2/modules.html`],
    icon: 'iconoir:package',
    note: 'A file with `import` or `export` is a module: its names stay inside unless exported. A declaration only promises that something exists.',
    items: [
      {
        label: 'Export, import and import type',
        lang: 'ts',
        code: `// lessons.ts
export interface Lesson { title: string }
export const count = (lessons: Lesson[]) => lessons.length;

// app.ts
import { count } from './lessons.ts';
import type { Lesson } from './lessons.ts'; // a type only: removed when built

const all: Lesson[] = [{ title: 'Types' }];
console.log(count(all)); // 1`,
      },
      {
        label: 'Declare code loaded by a script tag',
        lang: 'ts',
        code: `declare function track(event: string, data?: Record<string, unknown>): void;
declare const APP_VERSION: string;

track('signup', { version: APP_VERSION });
track(5); // error: the event name must be a string`,
      },
      {
        label: 'Add to a type that already exists',
        lang: 'ts',
        code: `declare global {
  interface Window {
    analytics?: { send(name: string): void };
  }
}

window.analytics?.send('page view');

export {}; // makes this file a module`,
      },
      {
        label: 'Types for a library',
        lang: 'bash',
        code: `npm install zod                # ships its own types
npm install react
npm install -D @types/react    # types published separately
npm install -D @types/node     # types for Node's own modules`,
      },
    ],
  },
  {
    id: 'settings',
    title: 'Settings, tools, decorators',
    lesson: ['tsconfig', 'Configuring TypeScript'],
    source: ['TypeScript: TSConfig reference', `${ts}/tsconfig/`],
    icon: 'iconoir:settings',
    note: 'Since TypeScript 6, `strict` is on by default and `types` is empty, so list `node` there for Node code. `typescript-eslint` still needs TypeScript 6 or older.',
    items: [
      {
        label: 'A strict tsconfig.json for Node',
        lang: 'json',
        code: `{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "allowImportingTsExtensions": true,
    "noEmit": true,
    "types": ["node"]
  },
  "include": ["src"]
}`,
      },
      {
        label: 'With noUncheckedIndexedAccess on',
        lang: 'ts',
        code: `const counts: Record<string, number> = { applied: 3 };
const offers = counts['offer'];

console.log(offers.toFixed(0)); // error: 'offers' is possibly 'undefined'
// With the option off this compiles, then crashes:
// TypeError: Cannot read properties of undefined (reading 'toFixed')`,
      },
      {
        label: 'With erasableSyntaxOnly on',
        lang: 'ts',
        code: `type SizeName = 'small' | 'large';         // fine: simply removed
enum Size { Small, Large }                 // error: an enum makes real JavaScript

class Job {
  constructor(readonly company: string) {} // error: so does this shorthand
}`,
      },
      {
        label: 'A decorator (needs tsc, not just node)',
        lang: 'ts',
        code: `// save as decorators.ts, in a "type": "module" folder with no tsconfig.json, then:
//   npx tsc --target es2022 --module nodenext decorators.ts
//   node decorators.js
function logged<T extends (...args: never[]) => unknown>(
  method: T,
  context: ClassMethodDecoratorContext,
) {
  return function (this: unknown, ...args: Parameters<T>) {
    console.log('calling', String(context.name));
    return method.apply(this, args);
  } as T;
}

class Summary {
  @logged
  build() {
    return '3 applications';
  }
}

console.log(new Summary().build());
// calling build
// 3 applications`,
      },
      {
        label: 'Lint and format',
        lang: 'bash',
        code: `npm install -D typescript@6 eslint @eslint/js typescript-eslint prettier
npx eslint .           # needs the eslint.config.mjs below
npx prettier --check . # lists files that are not formatted`,
      },
      {
        label: 'eslint.config.mjs',
        lang: 'js',
        code: `import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig({
  files: ['**/*.{js,ts}'],
  extends: [js.configs.recommended, tseslint.configs.recommended],
});`,
      },
      {
        label: 'One script that checks everything',
        lang: 'json',
        code: `{
  "scripts": {
    "check": "tsc --noEmit && eslint . && prettier --check ."
  }
}`,
      },
    ],
  },
  {
    id: 'outside',
    title: 'Data from outside',
    lesson: ['validating-real-data', 'Data from outside'],
    source: ['Zod: basic usage', 'https://zod.dev/basics'],
    icon: 'iconoir:shield-check',
    note: 'Forms, APIs, files and storage can hold anything, and types cannot check them. Validate once where data comes in, then trust the type.',
    items: [
      {
        label: 'One schema gives a check and a type',
        lang: 'ts',
        code: `import { z } from 'zod'; // npm install zod

const User = z.object({ id: z.number(), name: z.string().min(1) });
type User = z.infer<typeof User>; // { id: number; name: string }

console.log(User.safeParse({ id: 1, name: '' }).success); // false`,
      },
      {
        label: 'Read JSON text safely',
        lang: 'ts',
        code: `function readUser(text: string): User | null {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return null; // not JSON at all
  }
  const result = User.safeParse(raw);
  return result.success ? result.data : null;
}

console.log(readUser('{"id":1,"name":"Asha"}')); // { id: 1, name: 'Asha' }
console.log(readUser('{oops'));                  // null`,
      },
      {
        label: 'Name each problem',
        lang: 'ts',
        code: `const Application = z.object({
  company: z.string().min(1),
  status: z.enum(['applied', 'interview', 'offer']),
});

const bad = Application.safeParse({ company: '', status: 'hired' });
for (const issue of bad.error?.issues ?? []) {
  console.log(\`\${issue.path.join('.')}: \${issue.message}\`);
}
// company: Too small: expected string to have >=1 characters
// status: Invalid option: expected one of "applied"|"interview"|"offer"`,
      },
      {
        label: 'Saved settings, with a fallback',
        lang: 'ts',
        code: `const Settings = z.object({ theme: z.enum(['light', 'dark']) });
const defaults: z.infer<typeof Settings> = { theme: 'light' };

function loadSettings(raw: string | null) {
  try {
    const result = Settings.safeParse(JSON.parse(raw ?? ''));
    return result.success ? result.data : defaults;
  } catch {
    return defaults;
  }
}

console.log(loadSettings('{"theme":"dark"}').theme); // dark
console.log(loadSettings('{"theme":7}').theme);      // light`,
      },
    ],
  },
];
