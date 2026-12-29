---
title: "Functions"
description: "Name a piece of work and reuse it."
order: 5
minutes: 15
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

## Worked example

Give each job a function and let it return a value:

```python
def total(expenses, category=None):
    """Paise spent, in one category or in all of them."""
    return sum(e["paise"] for e in expenses if category is None or e["category"] == category)


def rupees(paise):
    return f"₹{paise / 100:.2f}"


expenses = [{"category": "travel", "paise": 4500}, {"category": "food", "paise": 18000}]
print(rupees(total(expenses)))             # ₹225.00
print(rupees(total(expenses, "travel")))   # ₹45.00
```

Why a default list is a trap:

```python
def add(item, items=[]):   # one list, made once
    items.append(item)
    return items


print(add("a"))   # ['a']
print(add("b"))   # ['a', 'b']
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A list or dict as a default value | Use `None` and create it inside. |
| A function that prints instead of returning | Return the value and let the caller print it. |
| Getting `None` back | A path through the function has no `return`. |

## Key takeaways

- One job per function.
- No mutable default values.
- Use the built-ins.
