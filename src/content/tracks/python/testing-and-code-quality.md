---
title: "Testing, formatting and documentation"
description: "Keep code correct and readable."
order: 16
minutes: 15
level: "Intermediate"
quiz:
  - question: "How does pytest find a test?"
    options: ["By names starting with test_","By a comment saying test","By the size of the file"]
    answer: 0
    explain: "Files and functions follow the pattern."
  - question: "What does ruff do?"
    options: ["Lints and formats code","Serves web pages","Stores data"]
    answer: 0
    explain: "It is very fast."
  - question: "What is a docstring?"
    options: ["A description inside the function","A string used as a password","A line that imports a module"]
    answer: 0
    explain: "help() shows it."
task: "Write two tests for your total function, including an empty list."
solution: |
  def test_empty():
      assert total([]) == 0
---

```python
# pricing.py
def total(prices: list[float]) -> float:
    """Return the sum of the prices."""
    return sum(prices)
```

```python
# test_pricing.py
from pricing import total

def test_adds_prices():
    assert total([10, 5]) == 15

def test_empty_list():
    assert total([]) == 0
```

```bash
uv add --dev pytest ruff
uv run pytest
uv run ruff check .
uv run ruff format .
```

You will also meet `unittest`, `doctest`, `tox`, Black and Sphinx for larger documentation.

## Worked example

Test the money rules from lesson 8, including the input you hope never arrives. Save as `test_money.py`:

```python
import pytest

from money import parse_amount


@pytest.mark.parametrize("text, paise", [("149.50", 14950), (" 45 ", 4500), ("0.01", 1)])
def test_accepts_amounts(text, paise):
    assert parse_amount(text) == paise


@pytest.mark.parametrize("text", ["", "abc", "0", "-5", "1.005", "inf"])
def test_refuses_bad_amounts(text):
    with pytest.raises(ValueError):
        parse_amount(text)
```

Run `uv run pytest`. Each value in a list is reported as its own test.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Testing only values that work | Add empty, huge, negative and nonsense input. |
| Tests that depend on your own files | Use pytest’s `tmp_path` folder. |
| Comparing decimals from `float` maths with `==` | Use `pytest.approx`, or whole numbers. |

## Key takeaways

- Test the edges.
- Let a tool format.
- Explain why, not only what.
