---
title: "AI code components"
description: "Describe a component and check what you get."
order: 9
section: "Module 3: Webflow AI"
minutes: 16
level: "Intermediate"
quiz:
  - question: "What does the AI assistant generate here?"
    options: ["A React component you can adjust and reuse","A printed page","A domain name"]
    answer: 0
    explain: "Add properties and place it on pages."
  - question: "What must you test?"
    options: ["Keyboard use, phones, bad input and speed","Only the colour","Nothing"]
    answer: 0
    explain: "Generated code needs review."
  - question: "What may publishing require?"
    options: ["A suitable paid plan","A new computer","A print licence"]
    answer: 0
    explain: "Check before you promise it."
task: "Ask for a price calculator with a clear description, then test five edge cases."
solution: |
  Empty, negative, very large, keyboard only, narrow screen
---

Good uses: calculators, multi step forms, galleries. Describe the inputs, the result, the error cases and the style.

## Worked example

A price calculator with its error case. Practise it as `calculator.html`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<form class="calc" novalidate>
  <label for="rooms">Number of rooms</label>
  <input id="rooms" type="number" min="1" max="20" step="1" inputmode="numeric">
  <p role="status"></p>
</form>

<script>
  document.querySelectorAll('.calc').forEach((form) => {
    const input = form.querySelector('input');
    const output = form.querySelector('[role=status]');
    form.addEventListener('submit', (event) => event.preventDefault());
    input.addEventListener('input', () => {
      const rooms = input.valueAsNumber;
      const ok = Number.isInteger(rooms) && rooms >= 1 && rooms <= 20;
      output.textContent = ok ? `About $${40 + rooms * 25} a visit` : 'Enter a number from 1 to 20.';
    });
  });
</script>
```

For 3 rooms it shows $115; for 0, 2.5 or nothing it asks for a number from 1 to 20. On your site, paste it into a Code Embed element and test on the staging address. Custom code needs a plan that allows it.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Asking only for the happy path | Describe the error cases. |
| An `id` that repeats when used twice | Find elements inside each form, as here. |
| A secret key in the script | Visitors can read it. |

## Key takeaways

- Specify behaviour, not only looks.
- Test like any code.
- Keep it simple enough to maintain.
