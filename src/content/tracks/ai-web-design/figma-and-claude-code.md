---
title: "Figma with Claude Code"
description: "Connect your design file so code follows it."
order: 7
section: "Module 2: Design it"
minutes: 15
level: "Intermediate"
quiz:
  - question: "What connects Claude Code to a Figma file?"
    options: ["The Figma MCP server","An FTP account","A screenshot folder"]
    answer: 0
    explain: "It lets Claude read layout, variables and components."
  - question: "What makes the generated code better?"
    options: ["Named layers, auto layout and variables","Grouping everything as one image","Removing all text"]
    answer: 0
    explain: "A tidy file is a clear instruction."
  - question: "How much should you hand over at once?"
    options: ["One frame or component","The whole file","Every project you have"]
    answer: 0
    explain: "Small pieces are easier to check."
task: "Connect the server, then ask Claude to build one component from a frame and compare it with the design."
solution: |
  claude plugin install figma@claude-plugins-official
  restart, /plugin, open figma, authenticate
  Then: Build the card at <frame link> using our tokens.
---

The recommended setup is Figma's plugin for Claude Code:

```bash
claude plugin install figma@claude-plugins-official
```

Restart Claude Code, type `/plugin`, open the **Installed** tab, choose figma and sign in. To check the connection, ask it to use the Figma `whoami` tool.

Without the plugin you can add the server yourself, then sign in with `/mcp`:

```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

Some features depend on your Figma plan and seat. See the [setup page](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/).

## Worked example

A request that gives the limits as well as the design:

```text
Build this frame: (paste the frame link)
Use our CSS variables, not new colours. Semantic HTML, mobile first.
The card list wraps. Do not fix any heights.
Before you write code, tell me what in the frame is unclear.
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A link to the whole file | Link one frame. |
| Expecting an exact copy | Compare side by side and correct. |
| Client files in your own account | Check you may use them there. |

## Key takeaways

- Tidy the file first.
- Give a link to one frame.
- Compare in the browser, not from memory.
