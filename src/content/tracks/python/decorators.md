---
title: "Decorators"
description: "Add behaviour around a function."
order: 10
minutes: 11
level: "Advanced"
quiz:
  - question: "What is a decorator?"
    options: ["A function that wraps another function","A comment that describes a function","A tool that formats your source file"]
    answer: 0
    explain: "The @ line applies it."
  - question: "Why use functools.wraps?"
    options: ["It keeps the original name and help text","It makes the function run in parallel","It prevents any errors being raised"]
    answer: 0
    explain: "Debugging is easier."
  - question: "Which is a common use?"
    options: ["Logging, caching and checking access","Declaring a new variable","Installing a package"]
    answer: 0
    explain: "Cross-cutting work fits well."
task: "Write a decorator that retries a function three times."
solution: |
  Loop three times, return on success, re-raise the last error.
---

```python
from functools import cache, wraps
from time import perf_counter

def timed(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = perf_counter()
        try:
            return func(*args, **kwargs)
        finally:
            print(func.__name__, f"{perf_counter() - start:.3f}s")
    return wrapper

@timed
def slow_sum(n):
    return sum(range(n))

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```

`@timed` above a function means `slow_sum = timed(slow_sum)`. Frameworks use decorators to connect a function to a web address or a test.

## Key takeaways

- Functions can take and return functions.
- Keep wrappers small.
- Use the ones in the standard library.
