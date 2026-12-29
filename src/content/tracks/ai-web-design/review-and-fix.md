---
title: "Check the work: screens, access and speed"
description: "Test what was built before anyone else does."
order: 10
section: "Module 3: Build it"
minutes: 17
level: "Intermediate"
quiz:
  - question: "AI says the page is accessible. What do you do?"
    options: ["Test it yourself","Believe it","Add more animation"]
    answer: 0
    explain: "A claim is not a test."
  - question: "What contrast does normal text need at WCAG AA?"
    options: ["At least 4.5:1","1:1","At least 10:1"]
    answer: 0
    explain: "Large text needs 3:1."
  - question: "What should happen on a 360px screen?"
    options: ["No sideways scrolling of the page","Text becomes 6px","Buttons disappear"]
    answer: 0
    explain: "Check real narrow widths."
task: "Run the checklist on your site and fix the three biggest problems."
solution: |
  Phone width, keyboard only, contrast, alt text, headings, forms
  Lighthouse run on the built site
  Fixed: image sizes, focus outline, form labels
---

## Checklist

- Phone, tablet and desktop widths
- Keyboard only, with a visible focus
- Contrast, headings, labels and alt text
- Forms with empty and wrong input
- Images with width, height and a sensible size
- **Lighthouse** in browser tools

Automated checks find only some problems. Use the page as a visitor would.

## Worked example

A quick check you can run on any page. Open the browser console, paste this and press Enter:

```js
(() => {
  const found = [];
  const say = (problem, element) => found.push(`${problem}: ${element.outerHTML.slice(0, 50)}`);

  document.querySelectorAll('img:not([alt])').forEach((el) => say('image without alt', el));
  document.querySelectorAll('img:not([width]), img:not([height])').forEach((el) => say('image without size', el));
  document.querySelectorAll('input:not([type=hidden]), select, textarea').forEach((el) => {
    if (!el.labels.length && !el.ariaLabel && !el.hasAttribute('aria-labelledby')) say('field without label', el);
  });

  let last = 0;
  document.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((el) => {
    const level = Number(el.tagName[1]);
    if (level > last + 1) say(`heading level skipped before h${level}`, el);
    last = level;
  });

  const extra = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  if (extra > 0) found.push('the page scrolls sideways');
  return found;
})();
```

To try it, open this practice page with faults, `faulty.html`:

```html
<!doctype html>
<meta name="viewport" content="width=device-width, initial-scale=1">
<h1>Practice page with faults</h1>
<h3>Opening hours</h3>
<img src="shop.jpg">
<input type="email" placeholder="Email">
<div style="width: 900px">A box that is too wide for a phone</div>
```

On a phone width it reports five problems: no `alt`, no image size, a field with no label, a skipped heading level and sideways scrolling. It cannot judge whether an `alt` text is any good.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Testing only with a mouse | Tab through the page. |
| Stopping at a good score | Use the page as a visitor. |
| A placeholder as the only label | Add a real `<label>`. |

## Key takeaways

- Test the built site, not the mockup.
- Fix access problems before decoration.
- Ask Claude to fix one finding at a time.
