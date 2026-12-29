---
title: "Decorators"
description: "Add behaviour around a function."
order: 10
minutes: 15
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

## Worked example

A decorator that tries again when a connection fails:

```python
import time
from functools import wraps


def retry(times=3, wait=0.5):
    def decorate(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except ConnectionError:
                    if attempt == times:
                        raise
                    time.sleep(wait * attempt)
        return wrapper
    return decorate


calls = 0


@retry(times=3, wait=0.1)
def fetch_rate():
    global calls
    calls += 1
    if calls < 3:
        raise ConnectionError("busy")
    return 83.2


print(fetch_rate(), "after", calls, "calls")   # 83.2 after 3 calls
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| The function’s name and help text disappear | Add `@wraps(func)`. |
| The decorated function returns `None` | Return what the original returns. |
| `@retry` without brackets | This one takes settings, so write `@retry()`. |

## Key takeaways

- Functions can take and return functions.
- Keep wrappers small.
- Use the ones in the standard library.
