---
title: "Type hints and validation"
description: "Catch mistakes early and check incoming data."
order: 14
minutes: 15
level: "Intermediate"
quiz:
  - question: "Does Python check type hints when the program runs?"
    options: ["No, a separate tool checks them","Yes, it stops on a wrong type","Only for functions with defaults"]
    answer: 0
    explain: "Use mypy or pyright."
  - question: "What does str or None describe in a hint?"
    options: ["A string or nothing","Two strings","A required number"]
    answer: 0
    explain: "Written with a vertical bar."
  - question: "What does Pydantic add?"
    options: ["Checks data while the program runs","Faster loops over large lists","A way to draw charts from data"]
    answer: 0
    explain: "It validates and converts input."
task: "Define a model for a sign-up with an email and an age of at least 18, then try bad input."
solution: |
  class SignUp(BaseModel):
      email: str
      age: int = Field(ge=18)
---

```python
def find(users: list[str], name: str) -> int | None:
    return users.index(name) if name in users else None
```

Check hints with `uvx mypy .` or with pyright, which many editors run for you.

## Data from outside

```bash
uv add pydantic
```

```python
from pydantic import BaseModel, Field, ValidationError

class Item(BaseModel):
    name: str = Field(min_length=1)
    price: float = Field(gt=0)

try:
    Item.model_validate({"name": "", "price": -1})
except ValidationError as error:
    print(error.error_count(), "problems")
```

## Worked example

Check an expense that arrives from outside. Run `uv add pydantic` first:

```python
from datetime import date
from decimal import Decimal

from pydantic import BaseModel, Field, ValidationError, field_validator


class ExpenseIn(BaseModel):
    what: str = Field(max_length=80)
    amount: Decimal = Field(gt=0, decimal_places=2)
    spent_on: date

    @field_validator("what")
    @classmethod
    def not_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("cannot be blank")
        return value.strip()


good = ExpenseIn.model_validate({"what": " bus ", "amount": "45.50", "spent_on": "2026-12-29"})
print(good.what, good.amount, good.spent_on)

try:
    ExpenseIn.model_validate({"what": "  ", "amount": "-1", "spent_on": "soon"})
except ValidationError as error:
    for problem in error.errors():
        print(problem["loc"][0], "-", problem["msg"])
```

The good one is cleaned and converted. The bad one reports each field that failed.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Believing hints check values while the program runs | They do not. Use a checker, and validate outside data. |
| Passing raw request data through the program | Validate once where it enters. |
| Using `float` for an amount in a model | Use `Decimal` or whole paise. |

## Key takeaways

- Hints document and help tools.
- Validate at the edges.
- Run the checker automatically.
