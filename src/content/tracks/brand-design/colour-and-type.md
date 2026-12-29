---
title: "Colour and type for an identity"
description: "A palette and type choice that work on screen and paper."
order: 6
section: "Module 2: Direction and logo"
minutes: 15
level: "Beginner"
quiz:
  - question: "What should brand colours still do on a website?"
    options: ["Keep text readable","Replace all neutrals","Flash"]
    answer: 0
    explain: "Contrast rules still apply."
  - question: "What must you check for a typeface?"
    options: ["The licence covers how the client will use it","It is very new","It has one weight"]
    answer: 0
    explain: "Web, app and print may differ."
  - question: "How do you describe a colour for delivery?"
    options: ["With values such as HEX and RGB, and print values if printed","By a feeling only","As the nice blue"]
    answer: 0
    explain: "Others must reproduce it."
task: "Build a palette and two type styles, and record licences and contrast results."
solution: |
  Primary #9b2c4a, ink #2b1d16, cream #fdf8f1
  Headings: a licensed serif; body: an open-licence sans
  Text on cream: passes 4.5:1
---

Pick a small palette: one or two brand colours, neutrals and support colours. Choose type that fits the personality and reads well.

## Worked example

Check which pairs of the palette can carry text. Save as `brand-contrast.mjs` and run `node brand-contrast.mjs`:

```js
const luminance = (hex) => [1, 3, 5].reduce((sum, at, i) => {
  const v = parseInt(hex.slice(at, at + 2), 16) / 255;
  return sum + [0.2126, 0.7152, 0.0722][i] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
}, 0);
const contrast = (a, b) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

const colours = { crust: '#3f2a14', marigold: '#b45309', butter: '#fef3c7', flour: '#f5f0e6', white: '#ffffff' };
for (const [text, back] of [['crust', 'flour'], ['crust', 'butter'], ['white', 'marigold'], ['marigold', 'flour'], ['butter', 'white']]) {
  const ratio = contrast(colours[text], colours[back]);
  console.log(`${text} on ${back}`.padEnd(20), ratio.toFixed(2).padStart(5), ratio >= 4.5 ? 'text' : ratio >= 3 ? 'large text only' : 'decoration only');
}
```

You should see:

```text
crust on flour       11.91 text
crust on butter      12.15 text
white on marigold     5.02 text
marigold on flour     4.42 large text only
butter on white       1.11 decoration only
```

The orange is fine behind white, but too weak for small text on cream. So the rule: orange for buttons and marks, brown for reading.

| Use | Type |
|---|---|
| Headings and name | Georgia, bold |
| Everything else | The device’s own sans serif |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A brand colour used for body text without checking | Check the pair. |
| Four typefaces | Two are plenty. |
| A font with no web licence | Read the licence. |

## Key takeaways

- Test contrast before presenting.
- Keep licence proof.
- Fewer choices, stronger recognition.
