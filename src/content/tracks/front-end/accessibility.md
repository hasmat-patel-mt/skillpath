---
title: "Accessibility"
description: "Make pages work for people who use them differently."
order: 3
minutes: 13
level: "Beginner"
quiz:
  - question: "What is the quickest first accessibility test?"
    options: ["Use the page with only the keyboard", "Check the page on a very large screen", "Count how many images the page has"]
    answer: 0
    explain: "You will find focus problems and unreachable controls at once."
  - question: "What should alt text on a decorative image be?"
    options: ["Empty", "The file name", "The word image"]
    answer: 0
    explain: "alt=\"\" tells a screen reader to skip it."
  - question: "When should you add ARIA?"
    options: ["When no HTML element does the job", "On every element to be safe", "Instead of using HTML elements"]
    answer: 0
    explain: "Wrong ARIA is worse than none."
task: "Run one of your pages with the keyboard only, then at 200% zoom, then with a screen reader. Write down three problems and fix them."
solution: |
  Common finds: no visible focus, a clickable div, a form error that is
  not announced, text that is cut off when zoomed, low contrast grey text.
---

Some people use a keyboard, a screen reader, zoom or voice control. Good HTML already does much of the work.

## The basics

- Everything you can click, you can reach and use with a keyboard.
- Focus is always visible.
- Text contrast is at least **4.5:1**, or 3:1 for large text.
- Targets are at least 24 by 24 CSS pixels, and larger is better.
- Colour is never the only way to show meaning.
- Images have useful `alt` text, or `alt=""` when decorative.

```css
:focus-visible { outline: 3px solid #2358da; outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

## Announce changes

```html
<p role="status">3 results found</p>
<p id="email-error" role="alert">Enter an email address such as name@example.com</p>
```

## How to check

Automatic tools such as Lighthouse or axe find some problems, not all. Test by hand too, and follow [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) as your standard.

## Key takeaways

- Keyboard first.
- HTML before ARIA.
- A tool's green score does not prove it works.
