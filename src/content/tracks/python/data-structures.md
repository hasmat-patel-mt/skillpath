---
title: "Data structures"
description: "Choose structures for the job you need done."
order: 12
minutes: 13
level: "Advanced"
quiz:
  - question: "Which structure is last in, first out?"
    options: ["Stack","Queue","Set"]
    answer: 0
    explain: "The newest item leaves first."
  - question: "Which should you use for a queue?"
    options: ["collections.deque","A list with pop(0)","A tuple"]
    answer: 0
    explain: "Removing from the front of a list is slow."
  - question: "What does a heap give you quickly?"
    options: ["The smallest item","The middle item","A random item"]
    answer: 0
    explain: "heapq keeps it at the front."
task: "Check whether brackets in a string are balanced, using a stack."
solution: |
  Push opening brackets; on a closing one, pop and compare; finally the stack must be empty.
---

```python
from collections import deque
import heapq

stack = []
stack.append(1)
stack.pop()

queue = deque(["a", "b"])
queue.append("c")
queue.popleft()          # 'a'

tasks = []
heapq.heappush(tasks, (2, "write"))
heapq.heappush(tasks, (1, "fix bug"))
heapq.heappop(tasks)     # (1, 'fix bug')
```

| Structure | Strength |
|---|---|
| list (array) | Fast access by position |
| linked list | Cheap insert when you hold the spot |
| dict and set (hash tables) | Fast lookup |
| tree | Ordered and nested data |

A **linked list** is made of nodes, each pointing to the next. You rarely write one, but interviews ask.

## Key takeaways

- Pick by the operation you repeat.
- `deque` for queues, `heapq` for priorities.
- Know how cost grows with size.
