---
title: "SEO basics"
description: "Help search engines understand and show your pages."
order: 4
minutes: 9
level: "Beginner"
quiz:
  - question: "What should every page have of its own?"
    options: ["A clear title", "The same heading", "A hidden keyword list"]
    answer: 0
    explain: "The title appears in results and browser tabs."
  - question: "What does noindex ask a search engine to do?"
    options: ["Leave the page out of results", "Show the page at the very top", "Copy the page to another site"]
    answer: 0
    explain: "It is not a privacy control. Anyone with the link can still open the page."
  - question: "What helps most in the long run?"
    options: ["Useful content that answers a need", "Repeating a phrase many times", "Hidden text in the page colour"]
    answer: 0
    explain: "Tricks are detected and can lower your ranking."
task: "Check five pages for a unique title, description, one h1 and descriptive link text. Fix what is missing."
solution: |
  <title>Booking a meeting room - Acme</title>
  <meta name="description" content="Book a room in two steps.">
  Link text: "Read the booking rules", not "click here".
---

Search engines read your HTML. Clear structure helps them and helps people.

## In the head

```html
<title>Frontend course - SkillPath</title>
<meta name="description" content="Short lessons on HTML, CSS, browsers and performance.">
<link rel="canonical" href="https://example.com/courses/front-end/">
<meta property="og:title" content="Frontend course">
<meta property="og:image" content="https://example.com/og.png">
```

The `og:` tags control the preview when a link is shared.

## In the page

- One clear `h1` and sensible subheadings.
- Real links with words that say where they go.
- `alt` text on meaningful images.
- Pages that work on a phone and load quickly.

## Files that help

A **sitemap** lists your pages. **robots.txt** says what crawlers may visit. Neither hides anything from people.

## Key takeaways

- Unique titles and descriptions.
- Good structure serves search and accessibility together.
- Write for the reader first.
