---
title: "Typography for screens"
description: "Choose and size text so it is comfortable to read."
order: 3
minutes: 13
level: "Beginner"
quiz:
  - question: "What is a comfortable line length for body text?"
    options: ["About 45 to 75 characters","About 150 characters","Under 15 characters"]
    answer: 0
    explain: "Long lines make it hard to find the next line."
  - question: "Which body text size is a sensible starting point on the web?"
    options: ["16px","9px","30px"]
    answer: 0
    explain: "16px is the browser default."
  - question: "How many font families does most interfaces need?"
    options: ["One or two","At least five","One per page"]
    answer: 0
    explain: "Vary weight and size before adding fonts."
task: "Make a type scale with five styles (page title, section title, card title, body, small) for one font. Note size, weight and line height."
solution: |
  Page title    40px / 700 / 1.1
  Section title 28px / 700 / 1.2
  Card title    20px / 600 / 1.3
  Body          16px / 400 / 1.6
  Small         14px / 400 / 1.5
---

Most of an interface is text, so type does most of the work.

## Basics

- Body text around **16px**, line height about **1.5**.
- Headings need tighter line height than body text.
- Keep lines to about **45 to 75 characters**.
- Left-align long text.

## A type scale

Pick a few sizes and reuse them. In CSS, use `rem` so text grows when people change their browser settings.

## Worked example

A scale where each step is 1.25 times the one before. Save as `type.html`:

```html
<!doctype html>
<meta charset="utf-8">
<title>Type scale</title>
<style>
  /* each step is 1.25 times the one before */
  :root { --text: 1rem; --h3: 1.25rem; --h2: 1.563rem; --h1: 1.953rem; }
  body { max-width: 65ch; margin: 2rem auto; padding: 0 1rem; font: var(--text)/1.5 system-ui, sans-serif; }
  h1, h2, h3 { line-height: 1.2; margin: 1.5em 0 0.5em; }
  h1 { font-size: var(--h1); }
  h2 { font-size: var(--h2); }
  h3 { font-size: var(--h3); }
</style>
<h1>Today's lunch menu</h1>
<h2>Wraps</h2>
<h3>Paneer and roasted pepper</h3>
<p>Grilled paneer, roasted pepper and mint chutney in a whole wheat wrap, made when you order so it reaches you warm.</p>
```

The sizes come to 16, 20, 25 and about 31 pixels. Raise the browser’s text size and all of them grow, because they are in `rem`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Many sizes that are nearly the same | Keep a few clear steps. |
| Lines across the whole screen | Limit them, here with `65ch`. |
| Text sized in pixels only | Use `rem`. |

## Key takeaways

- A small scale beats many sizes.
- Test with real, long text.
- Never make text smaller just to fit more in.
