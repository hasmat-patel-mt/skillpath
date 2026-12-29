---
title: "Your own code components"
description: "Bring React components from your repository."
order: 10
section: "Module 3: Webflow AI"
minutes: 11
level: "Intermediate"
quiz:
  - question: "What are code components written in?"
    options: ["React","PHP","SQL"]
    answer: 0
    explain: "Designers then use them on the canvas."
  - question: "Which command sends them to Webflow?"
    options: ["webflow devlink import","webflow paint","npm delete"]
    answer: 0
    explain: "It reads your webflow.json settings."
  - question: "Where does the API token belong?"
    options: ["In an environment file kept out of Git","In the component","On the public page"]
    answer: 0
    explain: "It gives access to the workspace."
task: "Read the quick start and write the steps for sharing one button component."
solution: |
  install CLI packages -> webflow.json -> token in .env -> devlink import
---

```bash
npm i --save-dev @webflow/webflow-cli @webflow/data-types @webflow/react
npx webflow devlink import
```

You also need a `webflow.json` naming your library and components, and a Workspace API token, which a workspace admin creates. Follow the current [documentation](https://developers.webflow.com/code-components/introduction) for how to declare a component.

## Key takeaways

- Code where the canvas is not enough.
- Protect the token.
- Document the properties for editors.
