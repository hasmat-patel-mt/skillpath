---
title: "Interface design and states"
description: "Design components for every situation they meet."
order: 12
minutes: 16
level: "Intermediate"
quiz:
  - question: "Which states should a list screen design?"
    options: ["Loading, empty, error and full","Full with perfect data only","Hover and the company logo"]
    answer: 0
    explain: "Users meet all of them."
  - question: "What is a design token?"
    options: ["A named value such as a colour or space","A password used to open a design file","A reward given for finishing a screen"]
    answer: 0
    explain: "Design and code can share the same names."
  - question: "Why follow a familiar pattern?"
    options: ["People already know how it works","It removes the need for testing","It is the only legal choice"]
    answer: 0
    explain: "Invent only where it helps the user."
task: "Design one button and one input in every state: default, hover, focus, active, disabled, loading and error."
solution: |
  Focus must be visible. Disabled controls should explain why when possible.
---

A screen is not one picture. It is many situations.

## States to design

| Situation | Show |
|---|---|
| Nothing yet | What this is and what to do first |
| Loading | That work is happening |
| Error | What went wrong and how to fix it |
| Success | What happened and what is next |
| Too much | Search, filters or pages |

## Components and patterns

A **component** is a reusable part such as a button. A **pattern** is a proven way to do a task, such as a step by step checkout.

## Tokens

```css
:root { --colour-action: #2358da; --space-2: 0.5rem; --radius: 8px; }
```

Name values once, and use the same names in design files and code.

## Worked example

Four states of one upload:

![Four cards showing the empty state with an instruction, a progress bar while sending, an error about file size, and a success message](./images/states.png)

Save as `states.html`:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Upload states</title>
<style>
  :root { --action: #2358da; --error: #b91c1c; --ok: #15803d; --space: 0.5rem; --radius: 8px; }
  body { margin: 0; padding: 24px; display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); font-family: system-ui, sans-serif; background: #f3f4f6; color: #1f2937; }
  section { padding: 16px; border-radius: 12px; background: #fff; }
  h2 { margin: 0 0 var(--space); font-size: 13px; text-transform: uppercase; color: #4b5563; }
  p { margin: 0 0 var(--space); }
  button { padding: var(--space) 1rem; border: 0; border-radius: var(--radius); background: var(--action); color: #fff; font-weight: 600; }
  progress { width: 100%; accent-color: var(--action); }
  .error { color: var(--error); font-weight: 600; }
  .ok { color: var(--ok); font-weight: 600; }
</style>

<section>
  <h2>Nothing yet</h2>
  <p>Add a payslip from the last three months. A clear photo is fine.</p>
  <button>Add proof of income</button>
</section>

<section>
  <h2>Loading</h2>
  <p id="sending">Sending payslip.jpg</p>
  <progress value="60" max="100" aria-labelledby="sending">60%</progress>
</section>

<section>
  <h2>Error</h2>
  <p class="error" role="alert">This file is too large. The limit is 10 MB.</p>
  <button>Take a new photo</button>
</section>

<section>
  <h2>Success</h2>
  <p class="ok" role="status">✓ Proof of income received</p>
  <p>All documents are here. We reply within 2 days.</p>
</section>
```

The empty, loading and error states are where people give up, so design them before the success screen.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| “Something went wrong” | Say what happened and what to do. |
| A spinner with no words | Name what is happening. |
| A blank screen when there is nothing yet | Say what goes there and how to add it. |

## Key takeaways

- Design the empty and error states early.
- Reuse components.
- Share tokens with developers.
