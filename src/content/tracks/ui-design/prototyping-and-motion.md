---
title: "Prototypes and motion"
description: "Test how a flow feels before it is built."
order: 10
minutes: 15
level: "Intermediate"
quiz:
  - question: "Why prototype before building?"
    options: ["Changes are cheap","It replaces development","It guarantees success"]
    answer: 0
    explain: "Find problems while they cost little."
  - question: "How long should a typical interface transition be?"
    options: ["Roughly 150 to 300 milliseconds","Five seconds","Twenty milliseconds"]
    answer: 0
    explain: "Quick enough not to delay, slow enough to follow."
  - question: "What should motion do?"
    options: ["Explain a change","Fill empty space","Show off the tool"]
    answer: 0
    explain: "Where did it come from, where did it go."
task: "Prototype a three-screen booking flow, including one mistake and the way back."
solution: |
  Choose date -> choose room -> confirm
  Mistake: past date -> message under the field, stays on screen
  Back: each screen keeps what was entered
---

A **prototype** is a clickable pretend version. Keep it as rough as the question allows.

## Motion

Use it to show cause and effect: a panel slides from the button that opened it. Keep it short and offer a still version when people ask for reduced motion.

## Worked example

A clickable prototype in one file, to test the flow before designing it finely. Save as `prototype.html`:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lunch prototype</title>
<style>
  body { max-width: 20rem; margin: 2rem auto; font-family: system-ui, sans-serif; }
  section { display: none; }
  section:target, body:not(:has(section:target)) #menu { display: block; }
  a { display: block; margin-top: 1rem; padding: 0.75rem; border-radius: 8px; background: #2358da; color: #fff; text-align: center; text-decoration: none; }
  a.quiet { background: none; color: #2358da; }
</style>
<section id="menu">
  <h1>Lunch</h1>
  <p>Paneer wrap, ₹120</p>
  <a href="#order">Order</a>
</section>
<section id="order">
  <h1>Your order</h1>
  <p>Paneer wrap, ₹120. Ready at 12:30.</p>
  <a href="#done">Pay</a>
  <a href="#menu" class="quiet">Back</a>
</section>
<section id="done">
  <h1>Order placed</h1>
  <p role="status">Collect at counter 2.</p>
  <a href="#menu" class="quiet">Back to the menu</a>
</section>
```

Menu, order, done and back. Hand it to someone and watch.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Polishing before testing the flow | Keep it rough. |
| No way back | Every screen needs one. |
| Animation that delays | Keep it short, and respect reduced motion. |

## Key takeaways

- Prototype the risky part, not everything.
- Include the mistake path.
- Motion should explain, not decorate.
