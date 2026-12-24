---
title: Conditional classes with class:list
description: Build the class attribute from strings, objects and conditions, on elements and on your own components.
module: foundations
order: 3.75
minutes: 9
level: Beginner
quiz:
  - question: "What does class:list={['card', { highlight }]} output when highlight is false?"
    options:
      - class="card highlight"
      - class="card false"
      - class="card"
      - class="highlight"
    answer: 2
  - question: "What is { highlight } short for inside class:list?"
    options:
      - "{ highlight: true }"
      - "{ highlight: highlight }"
      - "{ 'highlight': 'highlight' }"
      - An array with one item
    answer: 1
    explain: It is JavaScript shorthand. The class name is the key, and the variable with the same name decides whether it is added.
  - question: "Which of these values does class:list skip?"
    options:
      - "Every object"
      - "false, null, undefined and empty strings"
      - Arrays that are nested inside the main array
      - Any string that contains a space or a hyphen
    answer: 1
  - question: You pass class:list to your own component. How does the component receive it?
    options:
      - As a separate prop called Astro.props.classList
      - As the original array, in Astro.props.class:list
      - As a finished string in Astro.props.class
      - It can't, because directives stop at the parent
    answer: 2
    explain: "Astro resolves the list first and passes the result as the class prop. Read it with const { class: className } = Astro.props."
---

Elements often need classes that depend on something: the current page, a selected state, a variant. `class:list` builds the `class` attribute from a list of values, so you describe *when* each class applies instead of gluing strings together.

Astro turns the list into a plain string at build time, using the small `clsx` library. Nothing extra is sent to the browser.

## Remember this

- `class="..."` → classes that never change.
- `class:list={[...]}` → classes that depend on conditions. It can hold fixed classes too.
- `{ 'class-name': condition }` → adds `class-name` when the condition is true. The key is the class; the value is the condition.
- `{ name }` → shorthand for `{ name: name }`, for when the variable and the class have the same name. `{ isOpen }` adds a class called `isOpen`, not `open`.

Reference: [class:list in the Astro docs](https://docs.astro.build/en/reference/directives-reference/#classlist).

## The problem it solves

Building a class string by hand works for one condition:

```astro
<a class={`card${highlight ? ' highlight' : ''}`}>
```

With two or three conditions it gets hard to read, and it is easy to leave double spaces or the word `undefined` in the output. `class:list` replaces it with:

```astro
<a class:list={['card', { highlight }]}>
```

## Strings: always added

```astro
<div class:list={['card', 'shadow']}>
<!-- class="card shadow" -->
```

## Objects: added when the value is true

Each key is a class name. It is added only when its value is true:

```astro
---
const isActive = true;
const isDisabled = false;
---
<button class:list={[{ active: isActive, disabled: isDisabled }]}>
<!-- class="active" -->
```

When the variable has the same name as the class, write it once. `{ highlight }` is JavaScript shorthand for `{ highlight: highlight }`.

Class names with hyphens or colons need quotes:

```astro
<div class:list={[{ 'is-open': open, 'md:grid': wide }]}>
```

## Conditions with && and ? :

```astro
<div class:list={['row', isKey && 'highlight', isFile ? 'text-soft' : 'text-strong']}>
```

- `isKey && 'highlight'` gives `'highlight'` when `isKey` is true, and `false` otherwise.
- `isFile ? 'text-soft' : 'text-strong'` always gives one of the two.

## Nested arrays are flattened

Keep shared groups of classes in a variable and drop them in:

```astro
---
const base = ['btn', 'rounded'];
---
<a class:list={[base, 'btn-primary']}>
<!-- class="btn rounded btn-primary" -->
```

## What gets skipped

`false`, `null`, `undefined`, `0` and empty strings are ignored, and duplicate names are removed:

```astro
<div class:list={['card', 'card', null, undefined, false]}>
<!-- class="card" -->
```

So you never end up with `class="card false"` or `class="card undefined"`.

## Everything together

```astro
---
const { size = 'md', variant, disabled = false } = Astro.props;
---
<button
  class:list={[
    'btn',                        // always
    `btn-${size}`,                // btn-sm, btn-md or btn-lg
    variant && `btn-${variant}`,  // only when a variant was passed
    { 'is-disabled': disabled },  // only when disabled is true
  ]}
>
  <slot />
</button>
```

With `size="lg"`, no variant and `disabled` set, the result is `class="btn btn-lg is-disabled"`. Comments like `// always` are fine here, because they sit inside a JavaScript expression.

## With Tailwind

`class:list` works well with utility classes, because the always-on classes and the conditional ones stay apart:

```astro
---
const { current } = Astro.props;
---
<a
  href="/lessons/"
  class:list={[
    'rounded-full px-3 py-1.5 text-sm',
    current ? 'bg-brand-soft text-ink' : 'text-ink-soft hover:text-ink',
  ]}
>
  Lessons
</a>
```

A string with several classes, like the first item, is fine: it is added as it is.

## On your own components

`class:list` also works on components:

```astro
<Card class:list={['wide', { featured }]} title="Docs" href="/docs/" />
```

Astro resolves the list first and passes the finished string to the component as a prop called `class`. Inside the component, rename it, because `class` is a reserved word in JavaScript, and merge it with the component's own classes:

```astro
---
// src/components/Card.astro
const { title, href, class: className } = Astro.props;
---
<a href={href} class:list={['card', className]}>
  <h3>{title}</h3>
  <slot />
</a>
```

If no class was passed, `className` is `undefined` and is simply skipped.

## In this site

The folder tree on the home page styles each row with `class:list`:

```astro
<div class:list={['flex flex-wrap items-baseline gap-x-4', n.highlight && 'rounded-md bg-brand-soft -mx-2 px-2']}>
  <span
    class:list={[
      n.kind === 'file' ? 'text-ink-soft' : n.kind === 'generated' ? 'text-ink-faint' : 'text-ink font-semibold',
      n.highlight && 'text-brand',
    ]}
  >
    {n.name}
  </span>
</div>
```

Every row gets the layout classes. Highlighted rows, like `pages/`, also get a soft background, and the name's colour depends on whether the row is a file, a generated folder or a normal folder.

## Key takeaways

- `class:list` turns a list of values into one clean `class` string at build time.
- Strings are always added; object keys are added when their value is true; `&&` and `? :` handle conditions.
- `false`, `null`, `undefined` and empty strings are skipped, and duplicates are removed.
- On a component, the result arrives as the `class` prop: read it as `class: className`.
