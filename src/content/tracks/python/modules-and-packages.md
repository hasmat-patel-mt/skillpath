---
title: "Modules, packages and projects"
description: "Split code into files and add libraries."
order: 8
minutes: 15
level: "Intermediate"
quiz:
  - question: "What is a module?"
    options: ["A file of Python code","A kind of number","A running server"]
    answer: 0
    explain: "Import it by name."
  - question: "Which file describes a project and its dependencies?"
    options: ["pyproject.toml","index.html","package.json"]
    answer: 0
    explain: "It is the standard settings file."
  - question: "What does the name check for __main__ do?"
    options: ["Runs code only when executed directly","Makes a function private to a class","Imports every file in the folder"]
    answer: 0
    explain: "Importing then has no side effects."
task: "Move your functions into a module and import them from a second file."
solution: |
  # pricing.py holds total(); main.py does: from pricing import total
---

```python
# pricing.py
def total(prices):
    return sum(prices)

if __name__ == "__main__":
    print(total([1, 2]))
```

```python
# main.py
from pricing import total
```

## Packages

```bash
uv add requests
uv run main.py
uv remove requests
```

`uv` records dependencies in `pyproject.toml` and exact versions in `uv.lock`. You will also meet `pip`, Poetry, Conda and Pipenv. **PyPI** is the public package index.

Check a package's name and upkeep before installing: fake look-alike names exist.

Do not name your file `random.py` or `email.py`. It would hide the standard module.

## Worked example

Split the tracker by job. Save the money rules as `money.py`:

```python
from decimal import Decimal, InvalidOperation


def parse_amount(text):
    """'149.5' becomes 14950 paise. Anything odd raises ValueError."""
    try:
        amount = Decimal(text.strip())
    except InvalidOperation:
        raise ValueError(f"not a number: {text!r}") from None
    if not amount.is_finite() or amount <= 0 or amount.as_tuple().exponent < -2:
        raise ValueError(f"not a valid amount: {text!r}")
    return int(amount * 100)


def rupees(paise):
    return f"₹{paise / 100:.2f}"


if __name__ == "__main__":
    print(rupees(parse_amount("149.50")))
```

Then `main.py` can use it with `from money import parse_amount, rupees`. The last two lines run only when you start `money.py` itself.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Code runs as soon as a file is imported | Put it under `if __name__ == "__main__":`. |
| Two files that import each other | Move the shared part into a third file. |
| Installing with `pip` in a `uv` project | Use `uv add`, so the project records it. |

## Key takeaways

- One module, one topic.
- Commit the lock file.
- The standard library is large: look there first.
