---
title: "Put the identity to work"
description: "Website, social posts and printed things."
order: 8
section: "Module 3: Identity"
minutes: 15
level: "Intermediate"
quiz:
  - question: "Why design applications before finishing the identity?"
    options: ["They reveal what does not work","They delay payment","They replace strategy"]
    answer: 0
    explain: "A logo on a blank page proves little."
  - question: "Which applications should you show?"
    options: ["The ones this business will actually use","Every possible object","Only a billboard"]
    answer: 0
    explain: "Be realistic."
  - question: "What should a web application include?"
    options: ["Buttons, links, forms and states","Only the logo","A printed card"]
    answer: 0
    explain: "Screens need behaviour."
task: "Apply the identity to a home page, a social post and one printed item. Fix one thing you discover."
solution: |
  Found: accent colour too weak for buttons
  Fix: darker shade for actions
---

Test the system on real touchpoints: a home page, an email, a post, a sign, a label.

## Worked example

One sheet that puts the pieces to work:

![A brand sheet with the flower logo, four colour swatches, a home page heading and order button, and a round box label](./images/brand-sheet.png)

Save this as `sheet.html` beside `logo.svg`:

```html
<!doctype html>
<meta charset="utf-8">
<title>Marigold brand sheet</title>
<style>
  body { margin: 0; padding: 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; width: 760px; background: #f5f0e6; color: #3f2a14; font-family: system-ui, sans-serif; }
  section { padding: 20px; border-radius: 12px; background: #fff; }
  h2 { margin: 0 0 12px; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #6b4f2e; }
  .swatches { display: flex; gap: 8px; }
  .swatches span { flex: 1; padding: 36px 6px 6px; border-radius: 8px; font-size: 12px; }
  .serif { font: 700 30px Georgia, serif; }
  .label { padding: 16px; border: 3px solid #b45309; border-radius: 999px; text-align: center; }
  .page button { padding: 10px 16px; border: 0; border-radius: 8px; background: #b45309; color: #fff; font-weight: 600; }
</style>
<section><h2>Logo</h2><img src="logo.svg" width="320" height="80" alt="Marigold bakery"></section>
<section><h2>Colour</h2><div class="swatches">
  <span style="background:#3f2a14;color:#fff">Crust<br>#3f2a14</span>
  <span style="background:#b45309;color:#fff">Marigold<br>#b45309</span>
  <span style="background:#fef3c7">Butter<br>#fef3c7</span>
  <span style="background:#f5f0e6">Flour<br>#f5f0e6</span>
</div></section>
<section class="page"><h2>Home page</h2><div class="serif">Warm bread from 7</div><p>Order by 8 tonight, collect in the morning.</p><button>Order for tomorrow</button></section>
<section><h2>Box label</h2><div class="label"><div class="serif">marigold</div>Sourdough, baked today</div></section>
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Mock-ups only on a plain white wall | Show it where it will be used. |
| A layout that needs a designer each time | Make templates. |
| Forgetting one-colour printing | Try the label in black. |

## Key takeaways

- Real content, real sizes.
- Adjust the system, not each item.
- Keep templates easy for the client.
