---
title: "Why Python, and setting up"
description: "Install the tools and run your first program."
order: 1
minutes: 11
level: "Beginner"
quiz:
  - question: "What marks a block of code in Python?"
    options: ["Indentation","Curly braces","Semicolons"]
    answer: 0
    explain: "Spaces at the start of lines have meaning."
  - question: "What does uv help with?"
    options: ["Python versions, packages and environments","Drawing charts inside a web browser","Writing style sheets for a web page"]
    answer: 0
    explain: "One tool covers much of the setup."
  - question: "What is a virtual environment for?"
    options: ["Keeping each project's packages apart","Running code on another computer","Making the program run much faster"]
    answer: 0
    explain: "Projects can then need different versions."
task: "Create a project with uv and print your name."
solution: |
  uv init hello
  cd hello
  uv run main.py
---

Python is widely used for web back ends, automation, data and AI. Its code reads close to plain English.

## Install uv

On Windows, in PowerShell:

```powershell
winget install --id=astral-sh.uv -e
```

On macOS:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

## Your first program

```bash
uv init hello
cd hello
```

Create `main.py`, or edit the one that is there:

```python
name = "Asha"
print(f"Hello, {name}")
```

```bash
uv run main.py
```

The `f` before the string lets you put values inside `{}`.

## Key takeaways

- Indentation is part of the language.
- One environment per project.
- Run often, in small steps.
