---
title: "Visual foundations"
description: "Use type, colour and space to show what matters."
order: 11
minutes: 18
level: "Beginner"
quiz:
  - question: "What creates visual hierarchy?"
    options: ["Differences in size, weight and space","Giving everything the same emphasis","Adding a border around each word"]
    answer: 0
    explain: "The eye goes to what stands out."
  - question: "What should colour never do alone?"
    options: ["Carry an important meaning","Decorate the page background","Match the company brand"]
    answer: 0
    explain: "Some people cannot tell colours apart."
  - question: "Why use a spacing scale?"
    options: ["Layouts look consistent","Files become much smaller","Text is translated sooner"]
    answer: 0
    explain: "A few repeated steps create rhythm."
task: "Restyle a messy form using only one font, two weights, a spacing scale and one accent colour."
solution: |
  Spacing: 4, 8, 16, 24, 40. Related things closer than unrelated ones.
  One primary button per view.
---

Visual design directs attention.

## Hierarchy first

Decide what people should notice first, second and third. Show it with size, weight, colour and space.

## Type

- A small scale of sizes, reused.
- Line length around 45 to 75 characters.
- Line height near 1.5 for body text.

## Colour

One accent for actions, neutrals for most things, and set colours for success and error. Check contrast, at least 4.5:1 for normal text.

## Layout

Use a grid and a spacing scale. Things that belong together sit together. Leave room.

## Icons

Use one family and add text labels. Few icons are understood without words.

## Worked example

The same information, before and after giving it an order:

![Two cards. Before: small grey text and three buttons of equal weight. After: a bold heading, a highlighted missing document, a ticked list and one blue button](./images/hierarchy.png)

Save this as `hierarchy.html`, open it, and change one thing at a time:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hierarchy</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 24px; display: flex; align-items: flex-start; flex-wrap: wrap; gap: 24px; font-family: system-ui, sans-serif; background: #f3f4f6; }
  figure { width: 320px; margin: 0; }
  figcaption { margin-bottom: 8px; font-weight: 700; color: #1f2937; }
  section { padding: 20px; border-radius: 12px; background: #fff; }
  .before { color: #9ca3af; font-size: 14px; }
  .before button { margin: 4px 4px 0 0; padding: 8px 10px; border: 1px solid #d1d5db; border-radius: 6px; background: #f9fafb; color: #6b7280; }
  .after { color: #1f2937; }
  h2 { margin: 0 0 4px; font-size: 20px; }
  .missing { margin: 12px 0; padding: 12px; border-radius: 8px; background: #fef3c7; font-weight: 600; }
  ul { margin: 0 0 16px; padding: 0; list-style: none; line-height: 1.9; }
  .main { width: 100%; padding: 12px; border: 0; border-radius: 8px; background: #2358da; color: #fff; font-weight: 600; }
  a { display: block; margin-top: 12px; text-align: center; color: #2358da; }
</style>

<figure><figcaption>Before</figcaption>
<section class="before">
  <div>Your application</div>
  <div>Proof of identity: received. Proof of income: not received. References: received.</div>
  <button>Save</button><button>Upload</button><button>Help</button>
</section></figure>

<figure><figcaption>After</figcaption>
<section class="after">
  <h2>Your application</h2>
  <div class="missing">1 document missing: proof of income</div>
  <ul>
    <li>✓ Proof of identity</li>
    <li>✓ References</li>
    <li><strong>○ Proof of income</strong></li>
  </ul>
  <button class="main">Add proof of income</button>
  <a href="#">Save and finish later</a>
</section></figure>
```

Check the colours with numbers. Save as `contrast.mjs` and run `node contrast.mjs`:

```js
// The WCAG contrast ratio between two colours. Normal text needs at least 4.5.
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const value = parseInt(hex.slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

for (const colour of ['#9ca3af', '#6b7280', '#4b5563', '#2358da']) {
  const ratio = contrast(colour, '#ffffff');
  console.log(colour, 'on white:', ratio.toFixed(2), ratio >= 4.5 ? 'passes' : 'too faint for text');
}
```

You should see:

```text
#9ca3af on white: 2.54 too faint for text
#6b7280 on white: 4.83 passes
#4b5563 on white: 7.56 passes
#2358da on white: 6.03 passes
```

The grey used in “Before” is far below 4.5.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Pale grey text because it looks elegant | Check the ratio. |
| Several buttons that look equally important | One main action; make the rest quieter. |
| Colour as the only signal | Add words or a shape, as the ticks do. |

## Key takeaways

- Hierarchy before decoration.
- Space groups things.
- Check contrast.
