---
title: "Colour and contrast"
description: "Build a small palette that everyone can read."
order: 4
minutes: 14
level: "Beginner"
quiz:
  - question: "What contrast does WCAG AA require for normal-size text?"
    options: ["At least 4.5:1","At least 1.5:1","At least 12:1"]
    answer: 0
    explain: "Large text needs at least 3:1."
  - question: "A field shows an error only by turning red. What is wrong?"
    options: ["People who cannot see red well miss it","Red is not a web colour","Errors should be green"]
    answer: 0
    explain: "Add an icon and a message too."
  - question: "What is a sensible starting palette?"
    options: ["Neutrals, one main colour and colours for status","Every colour in equal amounts","Only pure black and pure red"]
    answer: 0
    explain: "Restraint makes the important action stand out."
task: "Choose a palette: background, text, muted text, border, main colour, error, success. Check each text pair with a contrast checker."
solution: |
  Background #ffffff   Text #17191f   Muted #5b6b7f   Border #e4e6f1
  Main #2358da         Error #bd3636  Success #157a47
  Check: every text colour on white is at least 4.5:1.
---

Colour should carry meaning and guide attention.

## A small system

- **Neutrals** for most of the screen.
- **One main colour** for the main action and links.
- **Status colours** for error, success and warning.

## Contrast

WCAG AA asks for **4.5:1** for normal text, **3:1** for large text, and **3:1** for the edges of controls and meaningful icons.

Never use colour as the only signal. Add text, an icon or a shape.

## Worked example

Check a palette with numbers, not by eye. Save as `contrast.mjs` and run `node contrast.mjs`:

```js
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const v = parseInt(hex.slice(at, at + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

// text colour, background, what it is used for, the ratio it needs
for (const [text, back, use, needs] of [
  ['#1f2937', '#ffffff', 'body text', 4.5],
  ['#ffffff', '#2358da', 'button label', 4.5],
  ['#9ca3af', '#ffffff', 'hint text', 4.5],
  ['#15803d', '#ffffff', 'success message', 4.5],
  ['#d1d5db', '#ffffff', 'input border', 3],
]) {
  const ratio = contrast(text, back);
  console.log(use.padEnd(16), ratio.toFixed(2).padStart(5), ratio >= needs ? 'pass' : `fail, needs ${needs}`);
}
```

You should see:

```text
body text        14.68 pass
button label      6.03 pass
hint text         2.54 fail, needs 4.5
success message   5.02 pass
input border      1.47 fail, needs 3
```

The pale hint and the light input border both fail. Darken them: `#6b7280` works for both.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Light grey for hints | Check the ratio. |
| Red and green as the only difference | Add words or an icon. |
| Text straight on a photo | Put it on a solid area. |

## Key takeaways

- Fewer colours, clearer screens.
- Check contrast, do not guess it.
- Say it twice: colour plus words.
