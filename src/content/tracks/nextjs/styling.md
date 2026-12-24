---
title: "Styling"
description: "Choose how styles are written."
order: 14
minutes: 9
level: "Beginner"
quiz:
  - question: "Where is global CSS usually imported?"
    options: ["The root layout","Every component file","The package.json file"]
    answer: 0
    explain: "It then applies to the whole app."
  - question: "What do CSS Modules give?"
    options: ["Class names local to a component","Styles that run on the database","Automatic translation of text"]
    answer: 0
    explain: "Names do not clash."
  - question: "Which is set up by default by create-next-app?"
    options: ["Tailwind CSS","Bootstrap","Sass only"]
    answer: 0
    explain: "You can use others as well."
task: "Style one card with a CSS Module and another with Tailwind."
solution: |
  import styles from './card.module.css';
---

```tsx
import styles from './card.module.css';

export function Card() {
  return (
    <div className={styles.card}>
      <p className="text-lg font-semibold">Tailwind works too</p>
    </div>
  );
}
```

| Option | Note |
|---|---|
| Global CSS | Base styles, imported in the root layout |
| CSS Modules | `name.module.css`, scoped |
| Tailwind CSS | Utility classes, set up by default |
| Sass | Add the `sass` package |
| CSS in JS | Check support with Server Components first |

## Key takeaways

- Pick one main method.
- Keep global CSS small.
- Server Components prefer styles without runtime code.
