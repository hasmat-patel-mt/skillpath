---
title: "Errors and context managers"
description: "Handle problems and always clean up."
order: 6
minutes: 16
level: "Intermediate"
quiz:
  - question: "Which is better practice?"
    options: ["Catch the specific error you expect","Catch every error and ignore it","Never catch any error at all"]
    answer: 0
    explain: "Silent catches hide bugs."
  - question: "What does with open(...) guarantee?"
    options: ["The file is closed afterwards","The file can never be deleted","The file is read twice over"]
    answer: 0
    explain: "Even if an error occurs."
  - question: "Which block runs whether or not there was an error?"
    options: ["finally","except","else"]
    answer: 0
    explain: "Use it for clean up."
task: "Read a number from a file, and print a clear message if the file is missing or the content is not a number."
solution: |
  try:
      with open("count.txt", encoding="utf-8") as f:
          print(int(f.read()))
  except FileNotFoundError:
      print("count.txt is missing")
  except ValueError:
      print("count.txt does not hold a number")
---

```python
def parse_age(text: str) -> int:
    age = int(text)
    if age < 0:
        raise ValueError("age cannot be negative")
    return age

try:
    parse_age("-4")
except ValueError as error:
    print(f"Invalid: {error}")
```

## Context managers

`with` sets something up and always cleans it up.

```python
from contextlib import contextmanager
from time import perf_counter

@contextmanager
def timed(label):
    start = perf_counter()
    try:
        yield
    finally:
        print(label, f"{perf_counter() - start:.3f}s")

with timed("work"):
    sum(range(100_000))
```

## Worked example

Save the expenses to a file without losing them if something goes wrong:

```python
import json
from pathlib import Path

FILE = Path("expenses.json")


def load():
    try:
        with FILE.open(encoding="utf-8") as file:
            return json.load(file)
    except FileNotFoundError:
        return []                      # first run: nothing saved yet
    except json.JSONDecodeError as error:
        raise SystemExit(f"{FILE} is damaged: {error}")


def save(expenses):
    temporary = FILE.with_suffix(".tmp")
    temporary.write_text(json.dumps(expenses, indent=2), encoding="utf-8")
    temporary.replace(FILE)            # swaps in the finished file
```

Writing to a second file first means a crash half way leaves the old one whole.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A bare `except:` | Name the errors you can handle. |
| Hiding an error with `pass` | Log it or raise it, so you find out. |
| Strange characters on Windows | Pass `encoding="utf-8"` when you open text files. |

## Key takeaways

- Catch narrowly.
- Raise with a useful message.
- Use `with` for files and connections.
