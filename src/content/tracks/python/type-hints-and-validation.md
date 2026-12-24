---
title: "Type hints and validation"
description: "Catch mistakes early and check incoming data."
order: 14
minutes: 12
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

## Key takeaways

- Hints document and help tools.
- Validate at the edges.
- Run the checker automatically.
