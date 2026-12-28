---
title: "Typography for screens"
description: "Choose and size text so it is comfortable to read."
order: 3
minutes: 10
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

## Key takeaways

- A small scale beats many sizes.
- Test with real, long text.
- Never make text smaller just to fit more in.
