---
title: "Project rules and design tokens"
description: "Tell Claude once how this site should be built."
order: 8
section: "Module 3: Build it"
minutes: 15
level: "Intermediate"
quiz:
  - question: "What is CLAUDE.md?"
    options: ["A file of instructions Claude reads for this project","The home page","An image format"]
    answer: 0
    explain: "It keeps your rules in one place."
  - question: "What does /init do?"
    options: ["Starts a CLAUDE.md for the project","Publishes the site","Removes Git"]
    answer: 0
    explain: "Then edit it yourself."
  - question: "Why define colours as variables?"
    options: ["One change updates every place","They load images","Browsers require them"]
    answer: 0
    explain: "Consistency without searching."
task: "Start an Astro project, run /init, and add your tokens and five rules."
solution: |
  npm create astro@latest
  CLAUDE.md: use tokens only; semantic HTML; mobile first;
  no new libraries without asking; every image has alt text
---

Start a small project, for example with Astro:

```bash
npm create astro@latest
```

Run `claude`, then `/init`, and edit the `CLAUDE.md` it writes. Keep it short.

```css
:root {
  --color-text: #2b1d16;
  --color-surface: #fdf8f1;
  --color-accent: #9b2c4a;
  --space-3: 1rem;
}
```

## Good rules

Use the tokens. Semantic HTML. Mobile first. Ask before adding a library. Never invent content.

## Worked example

Use the tokens in a real button. Save as `tokens.html`:

```html
<style>
  :root {
    --color-text: #2b1d16;
    --color-surface: #fdf8f1;
    --color-accent: #9b2c4a;
    --space-3: 1rem;
  }
  body { background: var(--color-surface); color: var(--color-text); font-family: system-ui, sans-serif; }
  .button {
    display: inline-block;
    background: var(--color-accent);
    color: var(--color-surface);
    padding: var(--space-3) calc(var(--space-3) * 2);
    border-radius: 0.5rem;
  }
  .button:focus-visible { outline: 3px solid var(--color-text); outline-offset: 3px; }
</style>

<h1>Fresh bread from 8am</h1>
<a class="button" href="#order">Order for tomorrow</a>
```

Then measure the colours instead of judging by eye. Save as `contrast.mjs`:

```js
const tokens = { text: '#2b1d16', accent: '#9b2c4a', muted: '#a89a90' };
const surface = '#fdf8f1';

// relative luminance and contrast ratio, as WCAG defines them
const channel = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

for (const [name, colour] of Object.entries(tokens)) {
  const value = ratio(colour, surface);
  console.log(name.padEnd(7), value.toFixed(1).padStart(4), value >= 4.5 ? 'passes for body text' : 'too weak for body text');
}
```

`node contrast.mjs` prints:

```text
text    15.4 passes for body text
accent   7.0 passes for body text
muted    2.6 too weak for body text
```

The `muted` grey looks gentle and is too weak to read.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Colour values typed everywhere | Use the variables. |
| A very long `CLAUDE.md` | Keep the rules that matter. |
| No focus style | Add `:focus-visible`. |

## Key takeaways

- Rules stop repeated corrections.
- Tokens keep design and code together.
- Short files get followed.
