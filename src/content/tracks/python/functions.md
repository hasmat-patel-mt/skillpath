---
title: "Functions"
description: "Name a piece of work and reuse it."
order: 5
minutes: 12
level: "Beginner"
quiz:
  - question: "What does a function return without a return statement?"
    options: ["None","0","An error"]
    answer: 0
    explain: "Every function returns something."
  - question: "Why is def add(item, items=[]) risky?"
    options: ["The same list is shared between calls","Lists cannot be used as arguments","The function can then only run once"]
    answer: 0
    explain: "Use None and create the list inside."
  - question: "What is a lambda?"
    options: ["A small unnamed function","A kind of loop","A package manager"]
    answer: 0
    explain: "Handy as a sort key."
task: "Write a function that returns the total of any number of prices with an optional tax rate."
solution: |
  def total(*prices: float, tax: float = 0.0) -> float:
      return sum(prices) * (1 + tax)
---

```python
def greet(name: str, title: str = "") -> str:
    return f"{title} {name}".strip()

greet("Asha")
greet(name="Ravi", title="Dr")

def add(item, items=None):
    items = [] if items is None else items
    items.append(item)
    return items
```

## *args and **kwargs

`*prices` collects extra positional arguments. `**options` collects named ones.

## Lambdas and built-ins

```python
people = [{"name": "Ravi", "age": 40}, {"name": "Asha", "age": 30}]
youngest_first = sorted(people, key=lambda p: p["age"])
```

Learn `len`, `sum`, `min`, `max`, `sorted`, `any`, `all`, `zip` and `enumerate`.

## Key takeaways

- One job per function.
- No mutable default values.
- Use the built-ins.
