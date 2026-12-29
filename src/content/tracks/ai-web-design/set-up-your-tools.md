---
title: "Set up your tools"
description: "Claude, Claude Code, Figma, Node.js and Git."
order: 2
section: "Module 1: Plan the site"
minutes: 12
level: "Beginner"
quiz:
  - question: "How do you check that Claude Code is installed?"
    options: ["claude --version","claude --paint","node --claude"]
    answer: 0
    explain: "It prints the version number."
  - question: "What do you need to use Claude Code?"
    options: ["A paid Claude plan, a Console account or a supported cloud provider","Only a Figma file","A custom domain"]
    answer: 0
    explain: "Check current plans on Anthropic's site."
  - question: "Why use Git from the start?"
    options: ["You can see and undo changes","It makes images smaller","It designs the page"]
    answer: 0
    explain: "Important when a tool edits many files."
task: "Install the tools, make an empty project folder, start Claude in it and ask it to explain what is in the folder."
solution: |
  mkdir my-site
  cd my-site
  git init
  claude
---

## You need

- A Claude account. Claude Code needs a paid plan (such as Pro), a Claude Console account or a supported cloud provider.
- Figma
- Node.js, Git and a code editor

## Install Claude Code

macOS, Linux or WSL:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Windows PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

On Windows, installing Git for Windows is recommended. Check with `claude --version`, then run `claude` inside your project folder and sign in.

Install commands change, so compare with the official [quickstart](https://code.claude.com/docs/en/quickstart) before you run them.

## Worked example

Check each tool before you start. Each command should print a version number:

```bash
node --version
git --version
claude --version
```

If one is not found, install it, then close the terminal and open a new one.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Running `claude` in your home folder | Open your project folder first. |
| An install command from a random page | Use the official one. |
| Changing files with no Git | Run `git init` and commit first. |

## Key takeaways

- Run it inside one project folder.
- Put the project under Git before asking for changes.
- Read what it wants to run before you approve it.
