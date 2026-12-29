---
title: "Worked project: a startup site"
description: "From a vague idea to a focused landing page."
order: 16.1
section: "Module 5: Projects"
minutes: 18
level: "Intermediate"
quiz:
  - question: "A founder says the product is for everyone. What do you do?"
    options: ["Agree one first audience","Design for everyone","Add more sections"]
    answer: 0
    explain: "Focus makes the message clear."
  - question: "There are no customers yet. What goes in the proof section?"
    options: ["What is true, such as a demo or the founder's background","Invented logos","Invented numbers"]
    answer: 0
    explain: "Honest proof or none."
  - question: "What is the page's one job?"
    options: ["One clear action, such as joining the list","Ten equal buttons","Showing every feature"]
    answer: 0
    explain: "One goal per page."
task: "Build the page: headline, problem, how it works, proof, one action."
solution: |
  Brief: app that splits house bills, for flat sharers
  H1: Split the bills without the arguments
  Action: join the waiting list
---

**Brief:** a new app splits household bills. No users yet. The founder wants sign ups.

## The thinking

The blank page is easier after one sentence: *who, what problem, what next*. Draft three headlines, show the product doing one thing, and leave out what does not exist.

## Build

Hero, problem, three steps, a real screenshot, questions, sign up form with a plain privacy note.

## Worked example

A hero and a sign up form. Save as `signup.html`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: system-ui, sans-serif; margin: 0 auto; max-width: 34rem; padding: 1rem; }
  h1 { font-size: clamp(2rem, 8vw, 3rem); line-height: 1.1; }
  input, button { font: inherit; padding: 0.75rem 1rem; }
  input { box-sizing: border-box; width: 100%; margin-block: 0.25rem 0.75rem; }
</style>

<h1>Split the bills, keep the friends</h1>
<p>Add a bill, choose who shares it, and everyone sees what they owe.</p>

<form action="/api/signup" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required>
  <button>Tell me when it opens</button>
  <p><small>We only use your address to tell you about the launch.</small></p>
</form>
```

The browser refuses an empty or wrong address. `/api/signup` is where your server would receive it, and the server must check it again.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Invented user numbers | There are no users yet: say what the app does. |
| Asking for name, phone and company | Ask only for the email. |
| No privacy note | Say what you will do with the address. |

## Key takeaways

- One audience, one action.
- Show, do not claim.
- Test the form.
