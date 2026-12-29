---
title: "Interactions and accessibility"
description: "Add movement without shutting people out."
order: 6
section: "Module 2: From design to site"
minutes: 15
level: "Intermediate"
quiz:
  - question: "What must work without a mouse?"
    options: ["Every action","Nothing","Only links"]
    answer: 0
    explain: "Test with the keyboard."
  - question: "What should images carry?"
    options: ["Alt text","A drop shadow","An animation"]
    answer: 0
    explain: "Or be marked as decorative."
  - question: "What if a visitor prefers reduced motion?"
    options: ["Reduce or remove the movement","Add more","Hide the page"]
    answer: 0
    explain: "Check it in the published site."
task: "Add one interaction, then pass a keyboard and contrast check."
solution: |
  Visible focus, labelled fields, motion reduced when asked
---

Use interactions to show cause and effect. Then check headings, focus, labels, contrast and reduced motion on the published page.

## Worked example

A reveal on scroll that never hides content from people who should see it. Give a section the class `reveal`. Practise it as `reveal.html`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  .hidden { opacity: 0; transform: translateY(1rem); }
  .reveal { transition: opacity 400ms ease, transform 400ms ease; }
</style>

<div style="height: 150vh">Scroll down</div>
<section class="reveal">
  <h2>How we work</h2>
</section>

<script>
  // content is hidden only when this script runs and the visitor accepts motion
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove('hidden');
        watcher.unobserve(entry.target);
      }
    });
    for (const element of document.querySelectorAll('.reveal')) {
      element.classList.add('hidden');
      watcher.observe(element);
    }
  }
</script>
```

In Chrome the section starts hidden and appears when scrolled to. It is visible at once with reduced motion, and visible if the script does not run.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Hiding content in CSS alone | Hide it from the script, so no script means no hiding. |
| Motion on every section | Use it where it explains. |
| Testing only on the canvas | Test the published page. |

## Key takeaways

- Content never waits for animation.
- Test the published site.
- Fix access before effects.
