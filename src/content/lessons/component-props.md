---
title: Props in depth
description: Pass data into components with Astro.props, type it, give it defaults, and pass attributes through.
module: foundations
order: 3.5
minutes: 10
level: Intermediate
quiz:
  - question: You write <Card order="2" />. What does Astro.props.order contain?
    options:
      - The number 2
      - The string "2"
      - undefined
      - "true"
    answer: 1
    explain: Quotes always pass a string. Use braces, order={2}, to pass the number.
  - question: A component has const { level = 'Beginner' } = Astro.props. When is the default used?
    options:
      - When level is missing or undefined
      - When level is any falsy value, including false and 0
      - Only when level is null
      - Always; the passed value is ignored
    answer: 0
  - question: "Why do components read the class prop as const { class: className } = Astro.props?"
    options:
      - Astro requires every prop to be renamed before the template uses it
      - class is a reserved word, so it can't be a variable name
      - It makes the class private to the component
      - It converts the value into an array that class:list is able to read
    answer: 1
---

The previous lesson showed that components take **props**. This one goes further: how values are passed, how to type them, defaults, and passing attributes through.

## A component, line by line

```astro
---
// src/components/Card.astro
// The frontmatter runs on the server at build time. It never reaches the browser.

// Props lists what the component accepts, like the attributes of an HTML tag.
interface Props {
  title: string;        // required
  href: string;         // required
  highlight?: boolean;  // optional: the ? means it may be left out
}

// Astro.props holds the values passed in. Destructuring gives each one a variable.
// highlight = false is a default, used when the caller leaves it out.
const { title, href, highlight = false } = Astro.props;
---

<!-- class:list adds "card" always, and "highlight" only when highlight is true -->
<a href={href} class:list={['card', { highlight }]}>
  <h3>{title}</h3>
  <!-- whatever is written between <Card> and </Card> appears here -->
  <slot />
</a>
```

Using it:

```astro
---
import Card from '../components/Card.astro';
---

<!-- A bare attribute like highlight means true -->
<Card title="Read the docs" href="https://docs.astro.build" highlight>
  Everything you need to know.
</Card>
```

The HTML that is built:

```html
<a href="https://docs.astro.build" class="card highlight">
  <h3>Read the docs</h3>
  Everything you need to know.
</a>
```

No JavaScript is sent to the browser. The component is plain HTML once it is built.

## What Astro.props is

`Astro.props` is an object with every value passed to the component:

```astro
<Greeting name="Asha" count={3} />
```

```astro
---
// Inside Greeting.astro
console.log(Astro.props); // { name: 'Asha', count: 3 }
const { name, count } = Astro.props;
---
<p>Hello {name}, you have {count} messages.</p>
```

## Passing values

```astro
<Card
  title="Plain text"
  order={2}
  tags={['astro', 'cms']}
  author={{ name: 'Asha' }}
  featured
  onSale={false}
/>
```

| Written as | Value received |
| --- | --- |
| `title="Plain text"` | The string `"Plain text"` |
| `order={2}` | The number `2` (but `order="2"` is the string `"2"`) |
| `tags={['astro', 'cms']}` | An array |
| `author={{ name: 'Asha' }}` | An object: the outer braces hold the expression, the inner braces are the object |
| `featured` | `true` |
| `onSale={false}` | `false`: it has to be written out |

To pass every field of an object at once, **spread** it:

```astro
---
const lesson = { title: 'Islands', href: '/lessons/islands/' };
---
<!-- the same as <Card title="Islands" href="/lessons/islands/" /> -->
<Card {...lesson} />
```

## Typing props

When a component declares `interface Props`, Astro uses it as the type of `Astro.props`:

```astro
---
interface Props {
  title: string;
  level?: 'Beginner' | 'Intermediate';
  minutes?: number;
}
const { title, level = 'Beginner', minutes } = Astro.props;
---
```

Your editor autocompletes the props, and `npx astro check` reports a missing `title` or a value like `level="Expert"`. Types are checked by the editor and by `astro check` only. At runtime a missing prop is simply `undefined`.

## Defaults

Defaults go in the destructuring:

```ts
const { level = 'Beginner', minutes = 8 } = Astro.props;
```

A default is used when the prop is **missing or `undefined`**. It is not used for `null`, `false` or `0`, because those are values the caller chose.

## Passing attributes through

`...rest` collects every prop you did not name. Spread it onto an element to pass HTML attributes straight through:

```astro
---
// src/components/Button.astro
import type { HTMLAttributes } from 'astro/types';

interface Props extends HTMLAttributes<'a'> {
  variant?: 'primary' | 'ghost';
}

const { variant = 'primary', class: className, ...rest } = Astro.props;
---
<a class:list={['btn', `btn-${variant}`, className]} {...rest}>
  <slot />
</a>
```

```astro
<Button href="/lessons/" target="_blank" aria-label="All lessons">Go</Button>
```

`href`, `target` and `aria-label` all reach the `<a>` through `rest`. `extends HTMLAttributes<'a'>` tells TypeScript that every valid `<a>` attribute is allowed.

`class` is renamed to `className` because `class` is a reserved word in JavaScript and cannot be a variable name.

## Content between the tags is not a prop

```astro
<Card title="Docs">Everything you need to know.</Card>
```

`title` arrives in `Astro.props`. The text between the tags goes to `<slot />`. To check whether any was passed, use `Astro.slots.has('default')` in the frontmatter.

## Props on pages

Pages get props too, from `getStaticPaths`. This site's lesson pages work this way:

```astro
---
// src/pages/lessons/[slug].astro
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const lessons = await getCollection('lessons');
  return lessons.map((lesson) => ({
    params: { slug: lesson.id }, // fills [slug] in the URL
    props: { lesson },           // becomes Astro.props for that page
  }));
}

const { lesson } = Astro.props;
---
```

`params` decides the URL; `props` carries the data, so the page does not have to load it again.

## Classes that depend on props

The `Card` above uses `class:list` to add `highlight` only when the prop is true, and the `Button` merges `className` the same way. [Conditional classes with class:list](/lessons/class-list/) covers it in full.

## Rules to remember

- **Props flow down only.** A child cannot send values back to its parent.
- **Props exist on the server.** They are read when the page is built. Changing a variable afterwards does nothing in the browser, because nothing re-renders there.
- **Islands need plain data.** A React, Svelte or Vue component with `client:load` has its props copied to the browser, so pass strings, numbers, arrays and plain objects, not functions.
- **Treat props as read-only.** Put a changed value in a new variable instead of overwriting the prop.

## Key takeaways

- `Astro.props` holds every value passed to a component; destructure it and give optional props defaults.
- Quotes pass strings; braces pass any value; a bare attribute passes `true`.
- `interface Props` types the props, and `...rest` passes extra attributes through.
- Content between the tags goes to `<slot />`, not to `Astro.props`.
