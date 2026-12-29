---
title: "Comprehensions, iterators and generators"
description: "Build and stream collections neatly."
order: 7
minutes: 15
level: "Intermediate"
quiz:
  - question: "What does a generator do?"
    options: ["Produces values one at a time","Builds the whole list at once","Sorts values as they arrive"]
    answer: 0
    explain: "It saves memory on large data."
  - question: "Which creates a list of squares?"
    options: ["[n * n for n in range(5)]","(n * n in range(5)) list","list square 0 to 4"]
    answer: 0
    explain: "That is a list comprehension."
  - question: "Can a generator be looped over twice?"
    options: ["No, it is used up","Yes, any number of times","Only inside a class"]
    answer: 0
    explain: "Create it again if needed."
task: "Read a large file line by line and yield only the lines containing ERROR."
solution: |
  def errors(path):
      with open(path, encoding="utf-8") as f:
          yield from (line for line in f if "ERROR" in line)
---

```python
squares = [n * n for n in range(5)]
evens = {n for n in range(10) if n % 2 == 0}
lengths = {word: len(word) for word in ["pen", "paper"]}

total = sum(n * n for n in range(1_000_000))  # no list is built

def countdown(start):
    while start > 0:
        yield start
        start -= 1

for n in countdown(3):
    print(n)
```

An **iterator** is anything you can ask for the next value. A function with `yield` is an easy way to make one.

Keep comprehensions short. A long one with several conditions reads better as a loop.

## Worked example

Read a large spreadsheet export one row at a time. Make `expenses.csv`:

```text
what,category,paise
bus,travel,4500
lunch,food,18000
train,travel,56000
```

```python
import csv


def read_rows(path):
    with open(path, encoding="utf-8", newline="") as file:
        for row in csv.DictReader(file):
            yield {**row, "paise": int(row["paise"])}


travel = sum(row["paise"] for row in read_rows("expenses.csv") if row["category"] == "travel")
print(travel)   # 60500
```

Only one row is held at a time, so the same code works for a million rows.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A second loop over a generator finds nothing | It can be used once. Call the function again. |
| Splitting CSV lines on commas yourself | Use the `csv` module, which handles quoted commas. |
| A comprehension with several conditions and loops | Write a plain loop. |

## Key takeaways

- Comprehensions for simple building.
- Generators for large or endless data.
- Readability first.
