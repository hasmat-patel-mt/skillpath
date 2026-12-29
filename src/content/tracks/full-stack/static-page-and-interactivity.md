---
title: "Checkpoint 1: a page that works"
description: "Build the tracker with HTML, CSS and plain JavaScript."
order: 2
minutes: 18
level: "Beginner"
quiz:
  - question: "Why use a form element to add an item?"
    options: ["The Enter key and screen readers work", "It saves the data on a server for you", "It makes the page load more quickly"]
    answer: 0
    explain: "Built-in elements bring keyboard and accessibility behaviour."
  - question: "Why set textContent instead of innerHTML for typed text?"
    options: ["Typed text cannot then run as code", "The text is then shown in bold", "The page no longer needs a style"]
    answer: 0
    explain: "innerHTML would treat the input as markup."
  - question: "Where does localStorage keep data?"
    options: ["In that one browser", "In a shared database", "Inside the HTML file"]
    answer: 0
    explain: "Other devices cannot see it. You will fix that with a server."
task: "Add a delete button to each application and a count at the top. Check that the whole page works with only the keyboard."
solution: |
  const remove = document.createElement('button');
  remove.textContent = 'Delete';
  remove.setAttribute('aria-label', `Delete ${company}`);
  remove.addEventListener('click', () => {
    items = items.filter((item) => item !== company);
    save();
    draw();
  });
---

Start with what you know. A page that works without any framework teaches you what a framework later does for you.

## The page

```html
<main>
  <h1>Job applications</h1>
  <form id="add">
    <label for="company">Company</label>
    <input id="company" required>
    <button>Add</button>
  </form>
  <ul id="list"></ul>
</main>
<script src="app.js" defer></script>
```

## The behaviour

```js
const form = document.querySelector('#add');
const input = document.querySelector('#company');
const list = document.querySelector('#list');
let items = JSON.parse(localStorage.getItem('applications') ?? '[]');

function draw() {
  list.replaceChildren(
    ...items.map((company) => {
      const li = document.createElement('li');
      li.textContent = company;
      return li;
    }),
  );
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const company = input.value.trim();
  if (!company) return;
  items.push(company);
  localStorage.setItem('applications', JSON.stringify(items));
  form.reset();
  draw();
});

draw();
```

## Make it look right

Use Flexbox or Grid for layout and check a narrow screen first. Keep focus outlines visible.

## Worked example

A complete `app.js` with an empty state and a remove button. Use it in place of the script above:

```js
const form = document.querySelector('#add');
const input = document.querySelector('#company');
const list = document.querySelector('#list');
let items = JSON.parse(localStorage.getItem('applications') ?? '[]');

function save() {
  localStorage.setItem('applications', JSON.stringify(items));
  draw();
}

function draw() {
  if (items.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'No applications yet.';
    return list.replaceChildren(empty);
  }
  list.replaceChildren(
    ...items.map((company, index) => {
      const li = document.createElement('li');
      li.textContent = company; // as text, never as HTML
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', `Remove ${company}`);
      remove.addEventListener('click', () => {
        items.splice(index, 1);
        save();
      });
      li.append(' ', remove);
      return li;
    }),
  );
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const company = input.value.trim();
  if (!company) return;
  items.push(company);
  form.reset();
  save();
});

draw();
```

Try adding `<img src=x onerror=alert(1)>`. It appears as text and nothing runs, because `textContent` never reads HTML. Then reload: the list is still there.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Setting `innerHTML` with typed text | Use `textContent`. |
| The page reloads on submit | Call `event.preventDefault()`. |
| Changing the screen but not the data | Change the array, save, then redraw. |

## Key takeaways

- Real elements give you accessibility for free.
- Keep the data in one place and redraw from it.
- Never insert typed text as HTML.
