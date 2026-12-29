---
title: "Web components"
description: "Make your own HTML elements that work in any framework."
order: 11
minutes: 16
level: "Intermediate"
quiz:
  - question: "What must a custom element name contain?"
    options: ["A hyphen", "A number", "A capital"]
    answer: 0
    explain: "The hyphen keeps your names apart from built-in elements."
  - question: "What does shadow DOM give a component?"
    options: ["Its own styles that do not leak", "A faster network connection", "A copy saved on the server"]
    answer: 0
    explain: "Outside styles mostly stay out, and inside styles stay in."
  - question: "When are web components a good fit?"
    options: ["Widgets shared across different stacks", "Every part of every small website", "Code that only runs on a server"]
    answer: 0
    explain: "They work with plain HTML and with frameworks."
task: "Make a copy-button element that copies the text in its value attribute and confirms it to the user."
solution: |
  class CopyButton extends HTMLElement {
    connectedCallback() {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Copy';
      button.addEventListener('click', async () => {
        await navigator.clipboard.writeText(this.getAttribute('value') ?? '');
        button.textContent = 'Copied';
      });
      this.replaceChildren(button);
    }
  }
  customElements.define('copy-button', CopyButton);
---

Web components are a browser feature for creating new elements, with no framework.

## A counter element

```js
class LikeCounter extends HTMLElement {
  #count = 0;

  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>button { font: inherit; padding: 0.5rem 1rem; }</style>
      <button type="button"></button>`;
    const button = root.querySelector('button');
    const paint = () => (button.textContent = `${this.getAttribute('label') ?? 'Likes'}: ${this.#count}`);
    button.addEventListener('click', () => {
      this.#count++;
      paint();
      this.dispatchEvent(new CustomEvent('liked', { detail: this.#count, bubbles: true }));
    });
    paint();
  }
}

customElements.define('like-counter', LikeCounter);
```

```html
<like-counter label="Stars"></like-counter>
```

The markup inside `innerHTML` here is fixed text you wrote, so it is safe. Set user text with `textContent`.

## The parts

**Custom elements** define behaviour, **shadow DOM** contains styles, and **templates** hold markup to copy. Libraries such as Lit cut down the repetition.

## Worked example

A card that tells the page when someone books. Save as `room-card.js`:

```js
class RoomCard extends HTMLElement {
  static observedAttributes = ['name'];

  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>button { font: inherit; padding: 0.5rem 1rem; }</style>
      <h3></h3>
      <button type="button">Book</button>`;
    this.shadowRoot.querySelector('button').addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('book', { detail: this.getAttribute('name'), bubbles: true }));
    });
  }

  attributeChangedCallback() {
    this.shadowRoot.querySelector('h3').textContent = this.getAttribute('name');
  }
}

customElements.define('room-card', RoomCard);
```

Use it like any element, and listen on a parent:

```html
<div id="list">
  <room-card name="Atlas"></room-card>
</div>
<script src="room-card.js"></script>
<script>
  document.querySelector('#list').addEventListener('book', (event) => alert(event.detail));
</script>
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A name with no hyphen | Custom element names need one. |
| An event that does not reach the page | Set `bubbles: true`. |
| Changing an attribute with no effect | List it in `observedAttributes`. |

## Key takeaways

- A real element, usable anywhere.
- Communicate with attributes and events.
- Accessibility is still your job.
