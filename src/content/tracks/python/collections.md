---
title: "Lists, tuples, sets and dictionaries"
description: "Pick the right container."
order: 4
minutes: 13
level: "Beginner"
quiz:
  - question: "Which keeps only unique items?"
    options: ["set","list","tuple"]
    answer: 0
    explain: "Duplicates are removed."
  - question: "Which cannot be changed after creation?"
    options: ["tuple","list","dict"]
    answer: 0
    explain: "Use it for fixed records."
  - question: "How do you read a missing key without an error?"
    options: ["stock.get(\"ink\")","stock[\"ink\"]","stock.ink"]
    answer: 0
    explain: "get returns None or a default."
task: "Count how often each word appears in a sentence."
solution: |
  counts = {}
  for word in text.lower().split():
      counts[word] = counts.get(word, 0) + 1
---

| Type | Looks like | Use for |
|---|---|---|
| list | `[1, 2, 3]` | Ordered items you change |
| tuple | `(10, 20)` | A fixed group |
| set | `{"a", "b"}` | Unique items, fast membership |
| dict | `{"pen": 4}` | Values by key |

```python
tags = ["css", "html"]
tags.append("js")
first, *rest = tags

point = (10, 20)
x, y = point

seen = {"a", "b", "a"}      # {"a", "b"}

stock = {"pen": 4}
stock["ink"] = 2
for item, amount in stock.items():
    print(item, amount)
```

Assigning a list to a second name does not copy it. Use `tags.copy()`.

## Key takeaways

- Choose by how you will look things up.
- `in` is fast for sets and dicts.
- Copy when you need a separate list.
