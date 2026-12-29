---
title: "Organising CSS"
description: "Keep styles predictable as a project grows."
order: 6
minutes: 15
level: "Intermediate"
quiz:
  - question: "What problem does a naming method such as BEM address?"
    options: ["Styles clashing and being hard to find", "Images loading slowly on a phone", "Forms being sent more than once"]
    answer: 0
    explain: "The name tells you which block a class belongs to."
  - question: "What are custom properties good for?"
    options: ["Values you want to change in one place", "Running code when a button is clicked", "Loading fonts from another server"]
    answer: 0
    explain: "They also work for themes, because they can change at run time."
  - question: "What should you try before adding !important?"
    options: ["Make the selectors simpler", "Add it to every rule instead", "Repeat the rule many times"]
    answer: 0
    explain: "Fighting specificity with force makes the next change harder."
task: "Move every repeated colour and spacing value in a stylesheet into custom properties. Then add a dark theme by changing only those."
solution: |
  :root { --bg: #fff; --ink: #17191f; --space: 1rem; }
  @media (prefers-color-scheme: dark) { :root { --bg: #111; --ink: #eee; } }
  body { background: var(--bg); color: var(--ink); }
---

CSS is easy to write and hard to change later. A few habits help.

## Tokens and layers

```css
@layer base, components, utilities;

:root { --brand: #2358da; --radius: 0.5rem; }

@layer components {
  .card { border-radius: var(--radius); }
  .card__title { color: var(--brand); }
  .card--featured { border: 2px solid var(--brand); }
}
```

`@layer` decides which group wins, so you fight specificity less. The class names follow **BEM**: block, element, modifier.

## Nesting

Browsers now support nesting:

```css
.card {
  padding: 1rem;
  & a { color: var(--brand); }
}
```

## Tools

| Tool | Use |
|---|---|
| Sass | Mixins and functions in older and larger codebases |
| PostCSS | Transforms CSS, such as adding prefixes |
| Tailwind | Utility classes, see the [React course](/courses/react/styling-and-component-libraries/) |

In Sass, use `@use` rather than the old `@import`.

## Worked example

Proof that layers beat specificity. Save as `layers.html`:

```html
<!doctype html>
<style>
  @layer base, components, utilities; /* later wins, whatever the selectors */

  @layer base {
    :root { --brand: #2358da; }
  }
  @layer utilities {
    .mt-0 { margin-top: 0; }
  }
  @layer components {
    .card .card__title { margin-top: 2rem; color: var(--brand); }
  }
</style>
<div class="card"><h2 class="card__title mt-0">Atlas</h2></div>
```

`.mt-0` is a weaker selector than `.card .card__title`, yet the margin is 0, because `utilities` is the later layer.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `!important` to win a fight | Use layers or a simpler selector. |
| Selectors four levels deep | Name the element with one class. |
| The same colour typed in many places | Make it a custom property. |

## Key takeaways

- One method per project, used consistently.
- Put repeated values in custom properties.
- Keep selectors short.
