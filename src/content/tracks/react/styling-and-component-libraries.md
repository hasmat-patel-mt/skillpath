---
title: "Styling and component libraries"
description: "Keep styles manageable and do not rebuild hard widgets."
order: 11
minutes: 14
level: "Intermediate"
quiz:
  - question: "What do CSS Modules give you?"
    options: ["Class names that stay local to a component", "Styles that are written in a database", "A set of ready-made page designs"]
    answer: 0
    explain: "Two components can both use a class called title."
  - question: "What is a headless component library?"
    options: ["It gives behaviour and leaves the look to you", "It works only on pages without headings", "It renders components only on a server"]
    answer: 0
    explain: "Keyboard handling and focus are done for you."
  - question: "Why not build your own dialog from a div?"
    options: ["Focus and keyboard behaviour are easy to get wrong", "A div cannot be placed in the middle", "React does not allow a div to be hidden"]
    answer: 0
    explain: "Use the dialog element or a tested library."
task: "Style the same card with CSS Modules and then with Tailwind. Write down which was easier to change a week later."
solution: |
  /* Card.module.css */
  .card { border: 1px solid #ddd; border-radius: 8px; padding: 1rem; }
  // Card.tsx
  import styles from './Card.module.css';
  <article className={styles.card}>...</article>
  // Tailwind: <article className="rounded-lg border p-4">...</article>
---

Your CSS skills carry straight over. The choice is only about where the styles live.

## Common choices

| Choice | What it is | Good for |
|---|---|---|
| CSS Modules | Normal CSS, scoped per file | Full control, little to learn |
| Tailwind CSS | Small utility classes in the markup | Fast work with shared spacing and colours |
| Panda CSS and similar | Styles written in TypeScript | Typed design tokens |

## Component libraries

| Kind | Examples |
|---|---|
| Styled, ready to use | Material UI, Chakra UI |
| Headless: behaviour only | Radix, React Aria, Ark UI |
| Copy the code into your project | shadcn/ui |

For menus, dialogs, date pickers and combo boxes, start from a tested library. Then check it with the keyboard yourself.

## Design tokens

Name your colours, spacing and type sizes once and reuse them. It keeps screens consistent, and it helps AI tools follow your design instead of inventing one.

## Motion

Use CSS transitions first. Libraries such as Motion or GSAP help with complex sequences. Respect `prefers-reduced-motion`.

## Worked example

A CSS Module keeps class names local. `status.module.css`:

`src/status.module.css`:

```css
.badge { padding: 0.2rem 0.6rem; border-radius: 999px; font-weight: 700; }
.applied { background: #e0e7ff; color: #1e3a8a; }
.interview { background: #fef3c7; color: #78350f; }
```

`src/App.tsx`:

```tsx
import styles from './status.module.css';

function Status({ value }: { value: 'applied' | 'interview' }) {
  return <span className={`${styles.badge} ${styles[value]}`}>{value}</span>;
}

export default function App() {
  return (
    <>
      <Status value="applied" /> <Status value="interview" />
    </>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A global class that clashes | Use a module. |
| Building class names from free text | Map known values. |
| A large library for one button | Write the button. |

## Key takeaways

- Pick one styling method per project.
- Do not rebuild hard widgets.
- Test with a keyboard.
