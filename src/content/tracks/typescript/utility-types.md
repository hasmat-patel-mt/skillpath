---
title: "Utility types"
description: "Make new types from existing ones."
order: 11
minutes: 12
level: "Intermediate"
quiz:
  - question: "Which type makes all properties optional?"
    options: ["Partial","Required","Readonly"]
    answer: 0
    explain: "Useful for updates."
  - question: "What does Omit do?"
    options: ["Removes named properties","Removes null values","Removes a whole union"]
    answer: 0
    explain: "The rest stay as they were."
  - question: "What does ReturnType give?"
    options: ["The type a function returns","The value a function returns","The name of the function"]
    answer: 0
    explain: "It reads the function's type."
task: "From one User type, make the types for creating, updating and showing a user publicly."
solution: |
  type NewUser = Omit<User, 'id'>;
  type Update = Partial<NewUser>;
  type Public = Pick<User, 'id' | 'name'>;
---

```ts
interface User { id: number; name: string; email: string; password: string }

type NewUser = Omit<User, 'id'>;
type Update = Partial<NewUser>;
type PublicUser = Pick<User, 'id' | 'name'>;
type Frozen = Readonly<User>;
type ByRole = Record<'admin' | 'member', PublicUser[]>;

type Colour = 'red' | 'green' | 'blue';
type NotRed = Exclude<Colour, 'red'>;
type OnlyRed = Extract<Colour, 'red'>;
type Name = NonNullable<string | null | undefined>;

async function getUser(id: number) {
  return { id, name: 'Asha' };
}
type Loaded = Awaited<ReturnType<typeof getUser>>;
type Args = Parameters<typeof getUser>; // [id: number]
```

Also `Required` and `InstanceType`.

## Why it matters

One source of truth: change `User`, and the other types follow.

## Worked example

A reply must not contain the password hash:

```ts
interface User {
  id: number;
  email: string;
  passwordHash: string;
}

type PublicUser = Omit<User, 'passwordHash'>;

const reply: PublicUser = { id: 1, email: 'sam@example.com', passwordHash: 'x' };
```

The compiler says:

```text
utility.ts(9,62): error TS2353: Object literal may only specify known properties, and 'passwordHash' does not exist in type 'PublicUser'.
```

The type stops it in code you write. Data from a database still needs you to choose the columns.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Believing `Omit` removes the value at run time | It only changes the type. Delete or select the fields. |
| Copying a type by hand | Derive it with a utility type. |
| `Partial` for a create form | Say which fields are required. |

## Key takeaways

- Derive, do not copy.
- `Pick` and `Omit` shape data.
- `Awaited<ReturnType<...>>` follows your functions.
