---
title: "Ideas, wireframes and prototypes"
description: "Explore cheaply before you commit."
order: 9
minutes: 18
level: "Beginner"
quiz:
  - question: "Why start with rough sketches?"
    options: ["They are cheap to change or discard","They look like the finished product","They need no feedback from anyone"]
    answer: 0
    explain: "People give freer feedback on rough work."
  - question: "What is a wireframe for?"
    options: ["Layout and content without detail","The final colours and images","The server code of a feature"]
    answer: 0
    explain: "It keeps attention on structure."
  - question: "What decides how detailed a prototype should be?"
    options: ["The question you want answered","The newest tool available today","How much free time you have"]
    answer: 0
    explain: "Build only what the test needs."
task: "Sketch six different ways to show application progress in ten minutes. Pick two and combine them."
solution: |
  Ideas: checklist, progress bar, timeline, status cards, email summary, map of steps.
  Real content only, no placeholder text.
---

The first idea is rarely the best. Make several.

## Generate

Brainstorm, mind map or sketch quickly. Judge later. Sketching alone first, then sharing, gives quieter people a voice.

## Levels of detail

| Level | Good for |
|---|---|
| Paper sketch | Exploring many options |
| Wireframe | Layout, order and content |
| Clickable prototype | Testing a flow |
| Coded prototype | Real data, motion and devices |

## Use real content

Long names, empty lists and awkward numbers reveal problems that neat placeholder text hides.

With your HTML skills, a simple coded prototype can be faster than you expect and teaches you more about phones and keyboards.

## Worked example

Three rough options before any detail:

```text
A: checklist            B: one step at a time   C: progress bar
+--------------------+  +--------------------+  +--------------------+
| 1 missing          |  | Step 3 of 3        |  | ######----  66%    |
| [x] identity       |  | Proof of income    |  | Almost there!      |
| [x] reference      |  |                    |  |                    |
| [ ] income   [Add] |  |     [ Add photo ]  |  |     [ Continue ]   |
+--------------------+  +--------------------+  +--------------------+
```

A shows everything. B is calm but hides what is done. C looks friendly but never says what is missing, which is the problem. So prototype A. Save this as `prototype.html` and open it in a browser:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Documents</title>
<style>
  body { max-width: 24rem; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, sans-serif; }
  li { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: 0.5rem 0; }
  ul { padding: 0; }
  button { min-height: 2.75rem; padding: 0.5rem 1rem; }
</style>

<h1>Your documents</h1>
<p id="count" role="status"></p>
<ul>
  <li><span>Proof of identity</span> <button>Add photo</button></li>
  <li><span>Proof of income</span> <button>Add photo</button></li>
  <li><span>Reference from a previous landlord</span> <button>Add photo</button></li>
</ul>
<button id="send">Send application</button>

<script>
  const buttons = [...document.querySelectorAll('li button')];
  const show = () => {
    const added = buttons.filter((b) => b.disabled).length;
    document.querySelector('#count').textContent = `${added} of ${buttons.length} added`;
    document.querySelector('#send').disabled = added < buttons.length;
  };
  buttons.forEach((button) => button.addEventListener('click', () => {
    button.textContent = 'Added ✓'; // a prototype: no real upload
    button.disabled = true;
    show();
  }));
  show();
</script>
```

It pretends to upload, which is enough to test whether people understand the list.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Polishing the first idea | Sketch several before choosing. |
| Placeholder text | Use real document names and long ones. |
| Building real features into a prototype | Fake whatever is not being tested. |

## Key takeaways

- Many rough ideas before one polished one.
- Prototype to answer a question.
- Use realistic content.
