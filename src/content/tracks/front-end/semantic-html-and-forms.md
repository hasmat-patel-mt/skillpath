---
title: "Semantic HTML and forms"
description: "Choose elements for their meaning, and get browser behaviour free."
order: 2
minutes: 16
level: "Beginner"
quiz:
  - question: "Which element should perform an action on the page?"
    options: ["button", "div", "span"]
    answer: 0
    explain: "A button works with the keyboard and is announced as a button."
  - question: "Why connect a label to its input?"
    options: ["Screen readers read it and clicks focus the input", "The input is then validated on the server", "The form can then be sent without a button"]
    answer: 0
    explain: "A placeholder is not a replacement for a label."
  - question: "What should a page have exactly one of?"
    options: ["main", "section", "list"]
    answer: 0
    explain: "It marks the main content so users can jump to it."
task: "Take a page you built with many divs and replace them with the right elements. Check the headings read well on their own."
solution: |
  <header> <nav> <main> <article> <section> <aside> <footer>
  h1 once, then h2 for sections and h3 inside them, with no skipped levels.
---

HTML describes what things **are**. Browsers, search engines and screen readers all rely on that.

## A page with meaning

```html
<header>
  <nav aria-label="Main"><a href="/">Home</a> <a href="/courses/">Courses</a></nav>
</header>
<main>
  <article>
    <h1>Booking a room</h1>
    <section>
      <h2>Your details</h2>
    </section>
  </article>
</main>
<footer>Contact us</footer>
```

## Forms that help

```html
<form action="/book" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required>

  <label for="date">Date</label>
  <input id="date" name="date" type="date" required>

  <button>Book</button>
</form>
```

The right `type` gives the right phone keyboard and basic checks. `autocomplete` lets browsers fill details in.

## Built-in parts to use first

`<dialog>` for popups, `<details>` for show and hide, `<table>` for tabular data only.

## Worked example

A booking form that works before any script. Save as `booking.html`:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Book a room</title>
<style>
  body { max-width: 28rem; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, sans-serif; }
  form, fieldset, label { display: grid; gap: 0.5rem; }
  form { gap: 1rem; }
  input, button { font: inherit; padding: 0.6rem; }
  input:user-invalid { border: 2px solid #b91c1c; }
  :focus-visible { outline: 3px solid #2358da; outline-offset: 2px; }
</style>

<main>
  <h1>Book a room</h1>
  <form action="/book" method="post">
    <fieldset>
      <legend>Your details</legend>
      <label>Name <input name="name" autocomplete="name" required></label>
      <label>Email <input name="email" type="email" autocomplete="email" required></label>
    </fieldset>
    <fieldset>
      <legend>Your visit</legend>
      <label>Date <input name="date" type="date" required></label>
      <label>People <input name="people" type="number" min="1" max="8" value="1" required></label>
    </fieldset>
    <button>Book</button>
  </form>
</main>
```

Press Book with the fields empty and the browser stops you. Try 9 people: the `max` of 8 refuses it.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A placeholder used instead of a label | It disappears when typing starts. Keep a visible label. |
| `<div>` where a `<button>` belongs | A button works with the keyboard and screen readers. |
| Trusting the browser’s checks | Check the same rules on the server. |

## Key takeaways

- Pick elements by meaning, style them after.
- Every input has a visible label.
- Browser checks help people; the server must check again.
