---
title: "Objects, interfaces and type aliases"
description: "Describe the shape of your data."
order: 4
minutes: 13
level: "Beginner"
quiz:
  - question: "What does a question mark after a property mean?"
    options: ["It may be left out","It is secret","It is a number"]
    answer: 0
    explain: "Check for undefined before using it."
  - question: "What does readonly prevent?"
    options: ["Reassigning the property","Reading the property","Printing the object"]
    answer: 0
    explain: "It is a check while you code."
  - question: "Which can an interface do that a type alias cannot?"
    options: ["Be merged by a second declaration","Describe an object with methods","Be used for a function argument"]
    answer: 0
    explain: "Two interfaces of one name combine."
task: "Type a course with an id that cannot change, a title, optional description and a list of lessons."
solution: |
  interface Course { readonly id: string; title: string; description?: string; lessons: Lesson[] }
---

```ts
interface Person {
  readonly id: number;
  name: string;
  email?: string;
}

interface Student extends Person {
  courses: string[];
}

type Id = string | number;
type Greeter = (person: Person) => string;

const hello: Greeter = (person) => `Hello ${person.name}`;
const asha: Student = { id: 1, name: 'Asha', courses: ['ts'] };
hello(asha);
// asha.id = 2; // error: readonly
```

## interface or type?

Both describe objects. Use `type` for unions, tuples and functions. Use either for objects, and be consistent.

## Many keys

```ts
const stock: Record<string, number> = { pen: 4 };
const missing = stock['ink']; // may be undefined at run time
```

The `noUncheckedIndexedAccess` option makes TypeScript remind you.

## Worked example

Two mistakes the types catch:

```ts
interface Application {
  readonly id: number;
  company: string;
  note?: string;
}

const application: Application = { id: 1, company: 'Acme' };
application.id = 2;
application.note.trim();
```

The compiler says:

```text
objects.ts(8,13): error TS2540: Cannot assign to 'id' because it is a read-only property.
objects.ts(9,1): error TS18048: 'application.note' is possibly 'undefined'.
```

Fix the second with `application.note?.trim()`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Using an optional property without a check | Use `?.` or an `if`. |
| Believing `readonly` protects at run time | It is only checked by the compiler. |
| Mixing `interface` and `type` at random | Pick a rule for your project. |

## Key takeaways

- Model the data first.
- Optional means check first.
- Extend rather than copy.
