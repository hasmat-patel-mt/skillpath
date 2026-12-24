---
title: "Classes and objects"
description: "Bundle data with behaviour."
order: 9
minutes: 13
level: "Intermediate"
quiz:
  - question: "What is self?"
    options: ["The object the method is called on","The name of the parent class","A reserved word for the module"]
    answer: 0
    explain: "It is the first parameter of methods."
  - question: "What does __str__ control?"
    options: ["How the object prints for people","How the object is deleted","How fast the object runs"]
    answer: 0
    explain: "It is one of the dunder methods."
  - question: "What does a dataclass save you writing?"
    options: ["The initialiser and comparison code","Every method the class will have","The tests for the whole project"]
    answer: 0
    explain: "Declare fields and it does the rest."
task: "Make a Shape class with an area method and two subclasses."
solution: |
  Override area() in Circle and Square and loop over a list of shapes.
---

```python
from dataclasses import dataclass

class Account:
    def __init__(self, owner: str, balance: float = 0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount

    def __str__(self) -> str:
        return f"{self.owner}: {self.balance:.2f}"

class Savings(Account):
    def add_interest(self, rate: float) -> None:
        self.deposit(self.balance * rate)

@dataclass
class Point:
    x: int
    y: int
```

Methods with double underscores, such as `__len__` and `__eq__`, let your objects work with built-in features.

Use a class when data and behaviour belong together. Plain functions are often enough.

## Key takeaways

- `self` is the instance.
- Dataclasses for records.
- Prefer composition to deep inheritance.
