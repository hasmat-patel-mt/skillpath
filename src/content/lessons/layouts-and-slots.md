---
title: Layouts & slots
description: Share one page shell across your site with layouts, then pass markup into any component with slots.
module: building
order: 2
minutes: 14
level: Beginner
quiz:
  - question: What does <slot /> do in a layout?
    options:
      - Imports the stylesheet that the layout should use
      - Marks where the wrapped page content goes
      - Creates a new route for each page that uses the layout
      - Hydrates the components inside
    answer: 1
  - question: Why use a layout?
    options:
      - To avoid repeating the head and navigation
      - To delay rendering until the whole page is ready
      - To let TypeScript check the HTML inside each page
      - To turn each page that uses it into an API endpoint
    answer: 0
  - question: A component has <slot>Click me</slot>. What shows when the caller writes <Button>Save</Button>?
    options:
      - Click me
      - Save
      - Click me Save
      - Nothing
    answer: 1
    explain: Fallback content only appears when the caller passes nothing.
  - question: How do you send two elements to a named slot without adding a wrapper element?
    options:
      - Wrap them in <template:slot name="x">
      - Wrap them in <Fragment slot="x">
      - Give each of the two elements a name="x"
      - List both of them in the slot's fallback content
    answer: 1
  - question: Why does a scoped style in Card.astro not change a <p> passed into its slot?
    options:
      - Slots strip the class names from paragraphs that pass through them
      - Slot content belongs to the parent, so its styles apply
      - Scoped styles only work in layouts
      - The slot content is rendered in the browser after the styles load
    answer: 1
    explain: Use :global() in the child, for example .card :global(p), to style content passed in.
---

Most pages share the same skeleton: a `<head>`, a header, a footer. A **layout** is just a component that holds that skeleton and uses a **slot** for the part that changes. Props pass **data** into a component; slots pass **markup**.

## A basic layout

```astro
---
// src/layouts/BaseLayout.astro
interface Props {
  title: string;
}
const { title } = Astro.props;
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{title}</title>
  </head>
  <body>
    <header><a href="/">My Site</a></header>
    <main>
      <slot />
    </main>
    <footer>© 2026</footer>
  </body>
</html>
```

Wrap any page in it:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="About">
  <h1>About us</h1>
  <p>This content lands inside the layout's slot.</p>
</BaseLayout>
```

Change the header once and every page updates.

## Named slots

When a component has more than one area, give each slot a `name`:

```astro
---
// src/components/Card.astro
---
<article class="card">
  <header><slot name="title" /></header>
  <div class="body"><slot /></div>
  <footer><slot name="actions" /></footer>
</article>
```

The caller marks each piece with `slot="..."`:

```astro
<Card>
  <h2 slot="title">Islands</h2>
  <p>Hydrate one widget and leave the rest static.</p>
  <a slot="actions" href="/lessons/islands/">Read</a>
  <a slot="actions" href="/cheatsheet/">Cheat sheet</a>
</Card>
```

- Content **without** a `slot` attribute goes to the default `<slot />`.
- Several elements can target the **same** named slot. They appear in the order written.
- Content for a slot name the component does not have is **dropped**, without an error.

## Fallback content

Anything inside `<slot>…</slot>` shows only when the caller passes nothing:

```astro
<button class="btn">
  <slot>Click me</slot>
</button>
```

```astro
<Button />
<Button>Save</Button>
```

The first button says "Click me", the second "Save".

## Nesting layouts

Layouts are components, so they can wrap each other. A blog layout can use the base layout and add its own structure:

```astro
---
import BaseLayout from './BaseLayout.astro';
const { title } = Astro.props;
---

<BaseLayout title={title}>
  <article class="post">
    <slot />
  </article>
</BaseLayout>
```

## Several elements without a wrapper

`slot="..."` goes on one element. To send several elements, or plain text, without adding an extra `<div>`, wrap them in a `Fragment`:

```astro
<Card>
  <Fragment slot="title">
    Islands <span class="badge">New</span>
  </Fragment>
</Card>
```

`Fragment` is built into Astro, so there is nothing to import. It renders only its children.

## Check whether a slot was filled

`Astro.slots.has(name)` is useful when an empty slot would leave an empty wrapper behind:

```astro
---
const hasActions = Astro.slots.has('actions');
---
<article class="card">
  <slot />
  {hasActions && (
    <footer class="card-footer">
      <slot name="actions" />
    </footer>
  )}
</article>
```

Without the check, a card with no actions would still render an empty `<footer>`, border and padding included. The default slot is called `'default'`.

## Slot content as a string

`Astro.slots.render(name)` returns a slot's HTML as a string, so you can inspect or change it:

```astro
---
const html = await Astro.slots.render('default');
const isEmpty = html.trim() === '';
---
```

It can also call a **function** passed as the slot content, which lets the component hand data back to the caller:

```astro
<List items={['a', 'b', 'c']}>
  {(item) => <li>{item.toUpperCase()}</li>}
</List>
```

```astro
---
// src/components/List.astro
const { items } = Astro.props;
const rendered = await Promise.all(items.map((item) => Astro.slots.render('default', [item])));
---
<ul set:html={rendered.join('')} />
```

This is an advanced pattern. Most components never need it.

## Forward a slot to another component

A wrapper component can pass its slot content on to a component inside it. Use a `<slot>` that also has a `slot` attribute:

```astro
---
// src/layouts/DocsLayout.astro
import BaseLayout from './BaseLayout.astro';
---
<BaseLayout>
  <slot name="head" slot="head" />
  <main class="docs"><slot /></main>
</BaseLayout>
```

Read `<slot name="head" slot="head" />` as: take what was passed to my `head` slot, and put it in BaseLayout's `head` slot.

## Which styles apply

Slot content is **written in the parent**, so the **parent's** scoped styles apply to it. The child component's scoped `<style>` does not reach it:

```astro
<article class="card"><slot /></article>

<style>
  /* Does not affect a <p> passed in: */
  p { color: gray; }

  /* Does: */
  .card :global(p) { color: gray; }
</style>
```

The same goes for variables: slot content can use the parent's variables, not the child's. When the child needs to share data with the content, use props, or the function pattern above.

## Slots in React, Svelte and Vue components

When an Astro file passes content to a framework component:

- **React, Preact and Solid**: the default slot arrives as `children`. Named slots arrive as props, with kebab-case names turned into camelCase, so `slot="social-links"` becomes `props.socialLinks`.
- **Svelte and Vue**: use their own slot syntax, `<slot />` and named slots in Svelte, `<slot>` and `v-slot` in Vue.

```astro
<ReactCard client:load>
  <h2 slot="title">Hi</h2>
  <p>Body</p>
</ReactCard>
```

Here the heading arrives as `props.title` and the paragraph as `props.children`.

## Rules to remember

| You want to… | Use |
| --- | --- |
| Put the caller's content in one place | `<slot />` |
| Show something when nothing is passed | `<slot>Fallback</slot>` |
| Fill several areas | `<slot name="x" />` and `slot="x"` |
| Send several elements without a wrapper | `<Fragment slot="x">` |
| Hide a wrapper when a slot is empty | `Astro.slots.has('x')` |
| Forward a slot to an inner component | `<slot name="x" slot="x" />` |
| Pass a value, not markup | A prop |

Use a **prop** for a value: a title string, a URL, `true` or `false`. Use a **slot** for markup: paragraphs, images, buttons, other components.

## Key takeaways

- A layout is a component with a `<slot />` where page content goes, so the header and footer live in one place.
- Named slots fill several areas; content inside a `<slot>` is the fallback.
- `Fragment` sends several elements to one slot, and `Astro.slots` lets a component react to what was passed.
- Slot content belongs to the parent: its styles and variables, not the child's.
