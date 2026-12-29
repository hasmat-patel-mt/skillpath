---
title: "Figma with AI coding tools"
description: "Let a tool read your design, and check what it builds."
order: 15
section: "Module 5: Build it"
minutes: 13
level: "Intermediate"
quiz:
  - question: "What does the Figma MCP server do?"
    options: ["Lets an AI tool read design data","Hosts your website","Draws logos by itself"]
    answer: 0
    explain: "Layout, variables and components."
  - question: "What limits apply?"
    options: ["Read limits that depend on plan and seat","None at all","Only on weekends"]
    answer: 0
    explain: "Free plans get very few reads."
  - question: "What makes the generated code better?"
    options: ["Tidy layers, auto layout and variables","One flattened image","Random layer names"]
    answer: 0
    explain: "The tool reads your structure."
task: "Ask an AI tool to build one component from your file and list three things you had to correct."
solution: |
  Example corrections: div used instead of button,
  hard coded colour, no focus style
---

With the **Figma MCP server**, tools such as Claude Code can read a frame you link to:

```bash
claude plugin install figma@claude-plugins-official
```

Reading is limited. At the time of writing, free Starter users and View or Collab seats get up to 20 tool calls a month, and paid Dev and Full seats get far more. Limits can change, so check [Figma's page](https://help.figma.com/hc/en-us/articles/39252411778583).

Figma also keeps adding its own AI and motion features. Read the release notes before relying on one.

## Worked example

A request that gets code you can keep:

```text
Build this frame as one semantic HTML file.
Use the variable names as CSS custom properties.
Use flex and grid, no absolute positions.
The picture stacks above the text on narrow screens.
Add a visible focus style to the button.
```

Then run the same checks you would run on your own code.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Pasting the result unread | Read every line. |
| A messy file as input | Name layers and use auto layout first. |
| Spending tool calls on whole pages | Link one frame at a time. |

## Key takeaways

- A clean file gives better code.
- Review every line.
- The AI-assisted web design course covers this workflow in full.
