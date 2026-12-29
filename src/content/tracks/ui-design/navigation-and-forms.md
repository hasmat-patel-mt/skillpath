---
title: "Navigation and forms"
description: "Help people move around and give information without friction."
order: 6
minutes: 14
level: "Beginner"
quiz:
  - question: "Where should a field's label be?"
    options: ["Visible, outside the field","Only as placeholder text","Only in the error message"]
    answer: 0
    explain: "Placeholders vanish when people type."
  - question: "What helps people know where they are?"
    options: ["A highlighted current item in the menu","Changing the menu order on each page","Hiding the page title"]
    answer: 0
    explain: "Orientation should be constant."
  - question: "What makes a good error message?"
    options: ["Says what went wrong and how to fix it","Says only Error 400","Blames the user"]
    answer: 0
    explain: "Put it next to the field."
task: "Redesign a ten-field sign-up form. Remove what is not needed now and write an error message for each remaining field."
solution: |
  Keep: name, email, password
  Email error: "Enter an email address like name@example.com"
  Password error: "Use at least 8 characters"
---

## Navigation

Keep the main menu short, use the words your users use, and mark the current page. On small screens, keep the most used items visible.

## Forms

- Ask only for what you need now.
- One column is easiest to follow.
- Visible labels, helpful hints, errors beside the field.
- Use the right input type so phones show the right keyboard.

## Worked example

An order form that asks only what is needed:

```html
<form>
  <label for="name">Name for the order</label>
  <input id="name" autocomplete="given-name" required>

  <label for="phone">Phone, so we can tell you it is ready</label>
  <input id="phone" type="tel" autocomplete="tel" inputmode="tel" required>

  <label for="note">Anything to leave out? (optional)</label>
  <input id="note">

  <button class="button">Place order</button>
</form>
```

The phone field opens a number keypad, and `autocomplete` lets the phone fill in what it knows.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Asking for an address to collect lunch | Ask only what the task needs. |
| Placeholders instead of labels | Keep labels visible. |
| “Invalid input” | Say what to type. |

## Key takeaways

- Every extra field loses some people.
- Never rely on placeholder text.
- Error messages are part of the design.
