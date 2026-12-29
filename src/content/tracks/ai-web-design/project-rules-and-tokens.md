---
title: "Project rules and design tokens"
description: "Tell Claude once how this site should be built."
order: 8
section: "Module 3: Build it"
minutes: 10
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

## Key takeaways

- Rules stop repeated corrections.
- Tokens keep design and code together.
- Short files get followed.
