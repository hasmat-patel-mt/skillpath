---
title: "Make your HTML respond"
description: "Use JavaScript to read a page, change it and react to people."
order: 5
minutes: 15
quiz:
  - question: "What is the DOM?"
    options: ["The page as objects that code can change", "A file that stores the page's styles", "The server that sends out the page"]
    answer: 0
    explain: "The browser turns your HTML into objects JavaScript can read and edit."
  - question: "Why set textContent rather than innerHTML for user input?"
    options: ["The input cannot run as markup", "The text appears on screen sooner", "innerHTML only works on buttons"]
    answer: 0
    explain: "innerHTML treats input as HTML, which lets someone inject a script."
  - question: "Why handle a form's submit event and not the button's click?"
    options: ["Pressing Enter also submits the form", "Buttons cannot have click events", "Submit events never need any code"]
    answer: 0
    explain: "The form event covers mouse, keyboard and assistive technology."
task: "Build a to-do list: a labelled text box, an Add button and a list. Adding an item puts it in the list and clears the box. Ignore empty input."
solution: |
  <form id="add">
    <label for="item">New task</label>
    <input id="item">
    <button>Add</button>
  </form>
  <ul id="list"></ul>

  <script>
    const form = document.querySelector('#add');
    const input = document.querySelector('#item');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      const li = document.createElement('li');
      li.textContent = text;
      document.querySelector('#list').append(li);
      input.value = '';
    });
  </script>
---

This is where your HTML and your new JavaScript meet, so it is a good place to practise.

## Find and change

```js
const title = document.querySelector('h1');
title.textContent = 'Changed by code';
title.classList.add('highlight');
```

## React to people

```html
<form id="greet">
  <label for="name">Your name</label>
  <input id="name">
  <button>Greet me</button>
</form>
<p id="output" role="status"></p>

<script>
  document.querySelector('#greet').addEventListener('submit', (event) => {
    event.preventDefault(); // stay on this page
    const name = document.querySelector('#name').value;
    document.querySelector('#output').textContent = `Hello, ${name}`;
  });
</script>
```

## The pattern to remember

Input, then logic, then output. A chat window, a search box and a shopping basket all follow it.

## Worked example

A to-do list where one listener serves every button. Save as `todo.html`:

```html
<form id="add">
  <label for="task">Task</label>
  <input id="task">
  <button>Add</button>
</form>
<ul id="list"></ul>
<p id="count" role="status"></p>

<script>
  const form = document.querySelector('#add');
  const list = document.querySelector('#list');
  const count = () => (document.querySelector('#count').textContent = `${list.children.length} tasks`);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = form.querySelector('#task').value.trim();
    if (!text) return;

    const item = document.createElement('li');
    item.textContent = text; // text, never HTML
    const remove = document.createElement('button');
    remove.textContent = 'Done';
    item.append(' ', remove);
    list.append(item);
    form.reset();
    count();
  });

  // one listener on the list handles every button, also ones added later
  list.addEventListener('click', (event) => {
    if (event.target.tagName !== 'BUTTON') return;
    event.target.closest('li').remove();
    count();
  });
  count();
</script>
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A listener on each new button | Listen on the list. |
| `innerHTML` with typed text | Use `textContent`. |
| The page reloads | Call `preventDefault()`. |

## Key takeaways

- `querySelector` finds, `addEventListener` reacts.
- Show user text with `textContent`.
- Your HTML knowledge keeps paying off here.
