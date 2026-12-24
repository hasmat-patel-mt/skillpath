---
title: "Web APIs with FastAPI"
description: "Serve data over HTTP with automatic checks."
order: 17
minutes: 15
level: "Intermediate"
quiz:
  - question: "What does a type hint on a path parameter do in FastAPI?"
    options: ["Converts and checks the value","Adds a comment to the logs","Encrypts the request body"]
    answer: 0
    explain: "A wrong type gets an error reply."
  - question: "Where is the interactive documentation?"
    options: ["At /docs","At /admin","At /help.txt"]
    answer: 0
    explain: "It is generated from your code."
  - question: "Which status fits a missing item?"
    options: ["404","200","301"]
    answer: 0
    explain: "Raise HTTPException."
task: "Add an endpoint that deletes an item and returns 404 if it is missing."
solution: |
  @app.delete("/items/{item_id}", status_code=204)
---

```bash
uv init api
cd api
uv add "fastapi[standard]"
```

```python
# main.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()

class Item(BaseModel):
    name: str = Field(min_length=1)

items: dict[int, Item] = {}

@app.post("/items", status_code=201)
def create(item: Item):
    item_id = len(items) + 1
    items[item_id] = item
    return {"id": item_id, **item.model_dump()}

@app.get("/items/{item_id}")
def read(item_id: int):
    if item_id not in items:
        raise HTTPException(status_code=404, detail="Item not found")
    return items[item_id]
```

```bash
uv run fastapi dev
```

Open `http://127.0.0.1:8000/docs`. Django and Flask are other common choices. This example keeps data in memory, so use a database for real work.

## Key takeaways

- Models check input for you.
- Honest status codes.
- Add sign-in before storing personal data.
