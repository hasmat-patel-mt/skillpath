---
title: Astro components
description: The anatomy of an .astro file, expressions, props, and composing components.
module: foundations
order: 3
minutes: 10
level: Beginner
quiz:
  - question: Where does the code between the --- fences run?
    options:
      - In the visitor's browser, after the HTML has loaded
      - On the server, at build or request time
      - In a web worker
      - In the dev server only, and never in a production build
    answer: 1
    explain: The component script never reaches the browser. That's why you can safely read files or call APIs there.
  - question: How do you read props passed to a component?
    options:
      - this.props
      - Astro.props
      - props()
      - useProps()
    answer: 1
  - question: What does {items.map(...)} inside the template do?
    options:
      - Raises an error, since templates can't contain loops
      - Renders a list of elements from an array
      - Runs in the browser and fills the list after loading
      - Registers each item as a new component for the page
    answer: 1
---

An **Astro component** is a `.astro` file with two parts: a script section and a template. Almost everything you build is made of them.

## Anatomy

```astro
---
// Component script: runs on the server only
const name = 'World';
const items = ['HTML', 'CSS', 'JS'];
---

<!-- Template: HTML with {expressions} -->
<h1>Hello, {name}!</h1>

<ul>
  {items.map((item) => <li>{item}</li>)}
</ul>
```

- The **code fence** (`---`) holds JavaScript or TypeScript. It runs on the server and is never sent to the browser.
- The **template** is HTML plus JSX-like expressions in `{}`.

## Expressions in the template

```astro
---
const loggedIn = true;
const price = 19.99;
---

<p>{loggedIn ? 'Welcome back!' : 'Please sign in.'}</p>
{loggedIn && <button>Log out</button>}
<p>Total: ${price.toFixed(2)}</p>
```

Use ternaries and `&&` for conditions, and `.map()` for lists.

## Props

Components accept data through **props**. Declare them with a TypeScript `interface`:

```astro
---
// src/components/Card.astro
interface Props {
  title: string;
  href: string;
  highlight?: boolean;
}

const { title, href, highlight = false } = Astro.props;
---

<a href={href} class:list={['card', { highlight }]}>
  <h3>{title}</h3>
  <slot />
</a>
```

Use it from another file:

```astro
---
import Card from '../components/Card.astro';
---

<Card title="Read the docs" href="https://docs.astro.build" highlight>
  Everything you need to know.
</Card>
```

Notes:

- Components must be **imported** before use and have a **capitalized** name.
- Strings pass as `title="..."`; any other value passes in braces, like `count={3}`.
- `<slot />` renders whatever is placed between the opening and closing tags. The next lessons cover slots in depth.

[Props in depth](/lessons/component-props/) covers passing values, types, defaults and `...rest`, and [Conditional classes with class:list](/lessons/class-list/) covers `class:list`.

## Handy template directives

| Directive | Use |
| --- | --- |
| `class:list` | Build class strings from arrays and objects |
| `set:html` | Insert a raw HTML string (trusted content only) |
| `is:inline` | Leave a `<script>` or `<style>` untouched by Astro |
| `define:vars` | Pass frontmatter variables into CSS or inline scripts |

## Key takeaways

- A component has a server-only script and an HTML template.
- Props arrive through `Astro.props`; type them with `interface Props`.
- Import components, capitalize their names, and compose them like HTML tags.
