---
title: "Capstone: a fast, accessible site"
description: "Build a small site well enough to show an employer."
order: 17
minutes: 34
level: "Intermediate"
quiz:
  - question: "What makes this project stand out?"
    options: ["Measured quality you can explain", "The largest number of animations", "Using every library you have heard of"]
    answer: 0
    explain: "Show scores, tests you did and choices you made."
  - question: "How should you test accessibility?"
    options: ["With tools and by hand", "With one automatic tool only", "After the project is finished"]
    answer: 0
    explain: "Tools miss many problems."
  - question: "What belongs in the readme?"
    options: ["Choices, trade-offs and how to run it", "A copy of the whole source code", "Only the date you began the work"]
    answer: 0
    explain: "It shows how you think."
task: "Build and publish the site, then ask one person to use it on their phone while you watch without helping."
solution: |
  1. Content and HTML structure
  2. Layout for a phone, then wider screens
  3. Form with clear errors
  4. JavaScript only where it adds something
  5. Keyboard and screen reader pass
  6. Lighthouse, fix, publish
---

Build a site for a small real business, such as a room booking or a clinic.

## Must have

- At least three pages with semantic HTML.
- A layout that works from 320 pixels wide.
- A form with validation and helpful errors.
- Full keyboard use and visible focus.
- Unique titles and descriptions.
- Good Core Web Vitals in a Lighthouse run.

## Stretch goals

- A web component used on two pages.
- Offline support.
- A dark theme with custom properties.
- A rebuild of one part in React, with notes on what changed.

## Show your work

Put the live link and the code on GitHub. Include before and after measurements.

## Worked example

A check you can run on any page you build. Open the page, then paste `audit.js` into the DevTools console:

```js
// Paste into the DevTools console on any page you built.
const problems = [];
if (!document.documentElement.lang) problems.push('No language on <html>');
if (!document.title.trim()) problems.push('No title');
if (!document.querySelector('meta[name="description"]')) problems.push('No description');
if (!document.querySelector('meta[name="viewport"]')) problems.push('No viewport tag');
if (document.querySelectorAll('h1').length !== 1) problems.push('There should be one h1');
for (const image of document.images) {
  if (!image.hasAttribute('alt')) problems.push(`Image with no alt: ${image.getAttribute('src')}`);
}
for (const field of document.querySelectorAll('input:not([type="hidden"]), select, textarea')) {
  if (!field.labels.length && !field.getAttribute('aria-label')) problems.push(`Field with no label: ${field.name || field.type}`);
}
if (document.documentElement.scrollWidth > innerWidth) problems.push('The page scrolls sideways');
console.log(problems.length ? problems.join('\n') : 'These checks found no problems.');
```

On `booking.html` it reports one problem: there is no description. Add one and run it again. It cannot judge wording or keyboard use, so test those yourself.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Trusting a clean report | Use the page with a keyboard and a phone. |
| Many half-finished features | Finish the must haves. |
| No measurements | Record scores before and after. |

## Key takeaways

- Quality you can prove beats extra features.
- Watch a real person use it.
- Explain your decisions.
