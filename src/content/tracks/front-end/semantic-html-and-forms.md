---
title: "Semantic HTML and forms"
description: "Choose elements for their meaning, and get browser behaviour free."
order: 2
minutes: 12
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

## Key takeaways

- Pick elements by meaning, style them after.
- Every input has a visible label.
- Browser checks help people; the server must check again.
