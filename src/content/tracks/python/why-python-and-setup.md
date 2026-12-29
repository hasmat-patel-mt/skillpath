---
title: "Why Python, and setting up"
description: "Install the tools and run your first program."
order: 1
minutes: 14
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

## Worked example

The course builds one small expense tracker. Start it like this, in `main.py`:

```python
import sys

print("Python", sys.version.split()[0])
name = input("Your name: ").strip() or "friend"
print(f"Hello, {name}. Let's track some expenses.")
```

Run it with `uv run main.py`. It prints your Python version, asks your name and greets you. Press Enter without typing and it calls you “friend”.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Typing `python` opens the Microsoft Store | Use `uv run`, which finds the right Python for the project. |
| `IndentationError` | Indent blocks by four spaces, and do not mix in tabs. |
| A package you added cannot be imported | Run the script with `uv run` from inside the project. |

## Key takeaways

- Indentation is part of the language.
- One environment per project.
- Run often, in small steps.
