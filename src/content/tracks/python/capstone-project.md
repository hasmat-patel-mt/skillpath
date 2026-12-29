---
title: "Capstone: an expense tracker API"
description: "Build, test and document a small service."
order: 18
minutes: 36
level: "Intermediate"
quiz:
  - question: "What should the first version do?"
    options: ["Add and list expenses correctly","Support every currency at once","Include a phone application"]
    answer: 0
    explain: "Start narrow and complete."
  - question: "How should money be handled?"
    options: ["Decimal or whole paise, not float","Float values with no rounding","Text strings added together"]
    answer: 0
    explain: "Floats cannot hold all decimals exactly."
  - question: "What shows care?"
    options: ["Tests, clear errors and a readme","A very long single file","Many unused dependencies"]
    answer: 0
    explain: "Others can trust and run it."
task: "Build the service and ask someone to run it using only your readme."
solution: |
  Endpoints: POST /expenses, GET /expenses, GET /summary, DELETE /expenses/{id}
---

## Must have

- FastAPI endpoints to add, list, summarise and delete.
- Validation with Pydantic.
- Data saved in SQLite, using parameters in every query.
- Money as `Decimal` or whole paise.
- Tests with pytest.
- A readme with setup steps.

## Stretch

Sign-in, CSV import, a scheduled report, a small front end or an AI feature that suggests categories.

## Worked example

A starting point for the storage, with SQLite from the standard library. Save as `storage.py`:

```python
import sqlite3


def connect(path="expenses.db"):
    db = sqlite3.connect(path)
    db.execute("""CREATE TABLE IF NOT EXISTS expense (
        id INTEGER PRIMARY KEY, what TEXT NOT NULL, category TEXT NOT NULL,
        paise INTEGER NOT NULL CHECK (paise > 0), spent_on TEXT NOT NULL)""")
    return db


def add(db, what, category, paise, spent_on):
    with db:  # commits, or rolls back if something fails
        cursor = db.execute(
            "INSERT INTO expense (what, category, paise, spent_on) VALUES (?, ?, ?, ?)",
            (what, category, paise, spent_on),
        )
    return cursor.lastrowid


def summary(db):
    return db.execute(
        "SELECT category, SUM(paise) FROM expense GROUP BY category ORDER BY category"
    ).fetchall()
```

## It is done when

1. A blank or negative expense is refused with a clear message
2. The summary matches a hand calculation
3. Data is still there after a restart
4. `uv run pytest` passes
5. A new person can run it from the readme

## Common mistakes

| Mistake | What to do instead |
|---|---|
| One SQLite connection shared by all requests | It belongs to one thread. Open a connection for each request and close it. |
| Building SQL with f-strings | Always pass values with `?`. |
| Adding stretch features first | Finish and test the must haves. |

## Key takeaways

- Finish a small thing.
- Test the sums.
- Write for the next person.
