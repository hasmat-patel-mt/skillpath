---
title: "Recursion, search and sorting"
description: "Solve problems step by step and judge the cost."
order: 13
minutes: 14
level: "Advanced"
quiz:
  - question: "What must every recursive function have?"
    options: ["A stopping case","A global counter","Two return types"]
    answer: 0
    explain: "Without it the calls never end."
  - question: "What does binary search require?"
    options: ["Sorted data","Unique letters","A linked list"]
    answer: 0
    explain: "It halves the range each step."
  - question: "Which should you use to sort in real code?"
    options: ["sorted()","Your own bubble sort","A random shuffle"]
    answer: 0
    explain: "The built-in is fast and tested."
task: "Write a binary search that returns the position or -1."
solution: |
  Keep low and high, look at the middle, move one of them, stop when low passes high.
---

```python
def total(tree):
    return tree["value"] + sum(total(child) for child in tree.get("children", []))

def binary_search(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        middle = (low + high) // 2
        if items[middle] == target:
            return middle
        if items[middle] < target:
            low = middle + 1
        else:
            high = middle - 1
    return -1
```

## Cost

| Growth | Example |
|---|---|
| Constant | Dict lookup |
| Logarithmic | Binary search |
| Linear | One loop |
| n log n | Good sorting |
| Quadratic | A loop inside a loop |

A **binary search tree** keeps smaller values on one side and larger on the other, which makes search quick while it stays balanced.

## Key takeaways

- Stop the recursion.
- Think how cost grows.
- Use built-ins, and understand what they do.
