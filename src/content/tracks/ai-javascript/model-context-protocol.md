---
title: "Model Context Protocol (MCP)"
description: "A standard way to connect models to tools and data."
order: 8
minutes: 9
level: "Intermediate"
quiz:
  - question: "What problem does MCP solve?"
    options: ["Each app writing its own connector for each tool","Slow CSS","Image formats"]
    answer: 0
    explain: "One server can serve many apps."
  - question: "What does an MCP server offer?"
    options: ["Tools and data a model can use","A new model","Web hosting only"]
    answer: 0
    explain: "The app decides which to allow."
  - question: "Should you connect any server you find?"
    options: ["No, only ones you trust","Yes","Only on Fridays"]
    answer: 0
    explain: "A server can see requests and influence the model."
task: "List three tools your team uses that would be useful through MCP, and what each should be allowed to do."
solution: |
  Issue tracker: read and create, never delete
  Docs: read only
  Analytics: read only
---

**MCP** lets a tool be written once and used by many AI apps. The official TypeScript package is `@modelcontextprotocol/sdk`.

With a connected MCP client, the Claude SDK can pass its tools to the tool runner:

```ts
import { mcpTools } from '@anthropic-ai/sdk/helpers/beta/mcp';

// mcpClient is a connected Client from @modelcontextprotocol/sdk
const { tools } = await mcpClient.listTools();
const list = mcpTools(tools, mcpClient as never);
```

Pass `list` as `tools` to `toolRunner`, as in the last lesson. See [modelcontextprotocol.io](https://modelcontextprotocol.io/) to build your own server.

## Key takeaways

- Reuse instead of rewriting connectors.
- Give the smallest access that works.
- Trust matters: a server is part of your app.
