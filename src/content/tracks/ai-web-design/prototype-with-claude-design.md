---
title: "Prototypes with Claude Design"
description: "Explore screens quickly before you build."
order: 6
section: "Module 2: Design it"
minutes: 14
level: "Beginner"
quiz:
  - question: "Where did the standalone Claude Design site go?"
    options: ["It closed, and you now use Claude Design within Claude","It became a Figma plugin","It never existed"]
    answer: 0
    explain: "It closed on 14 December 2026. Older tutorials show the old site."
  - question: "What does /design do in Claude Code?"
    options: ["Drafts screens and pages as mockups on a canvas","Deploys the site","Deletes CSS"]
    answer: 0
    explain: "Describe what you want after the command."
  - question: "What is a prototype for?"
    options: ["Deciding on a direction before building","Replacing testing","Going live"]
    answer: 0
    explain: "It is cheap to change."
task: "Create two home page directions for your brief, pick one and write why."
solution: |
  /design home page for a neighbourhood bakery: warm, editorial,
  order button visible at once, mobile first
  Picked B: the order form is reachable without scrolling.
---

Claude Design makes screens, flows and landing pages from a description. You use it inside Claude, or start from Claude Code:

```text
/design a mobile-first home page for a bakery, warm and editorial
```

The command needs Claude Code 2.1.265 or later and is not offered through every cloud provider. It counts toward your normal usage limits.

## Work in rounds

Change one thing at a time: hierarchy first, then type, then colour. When you are happy, use **Hand off to Claude Code** from the design's menu. Menus change, so see the [official guide](https://support.claude.com/en/articles/14604416-get-started-with-claude-design).

## Worked example

Three rounds, each with one job:

```text
1. Make the order button the most obvious thing on the first screen.
2. Use a serif for headings and make the body text larger.
3. Change the white background to cream, and keep the text easy to read.
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Ten changes in one message | Change one thing, look, then continue. |
| Looking only at a wide screen | Check the phone size. |
| Sample text treated as true | Replace it before the client sees it. |

## Key takeaways

- Explore before you polish.
- Put your real content in early.
- A good mockup is not yet a working page.
