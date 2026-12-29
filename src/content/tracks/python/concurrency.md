---
title: "Concurrency"
description: "Do several things at once, for the right reason."
order: 15
minutes: 16
level: "Advanced"
quiz:
  - question: "What suits many slow network calls?"
    options: ["asyncio","A single loop","A bigger list"]
    answer: 0
    explain: "Waiting time is shared."
  - question: "What suits heavy calculation on many cores?"
    options: ["multiprocessing","A comprehension","A decorator"]
    answer: 0
    explain: "Each process has its own interpreter."
  - question: "What does the GIL limit in the standard build?"
    options: ["Threads running Python code at once","The number of files you can open","The size of a single dictionary"]
    answer: 0
    explain: "An optional free-threaded build exists."
task: "Fetch three fake resources with a one second delay each, first one after another, then together."
solution: |
  results = await asyncio.gather(load(1), load(2), load(3))
---

```python
import asyncio

async def load(n):
    await asyncio.sleep(1)
    return n * 10

async def main():
    async with asyncio.TaskGroup() as group:
        tasks = [group.create_task(load(n)) for n in (1, 2, 3)]
    print([t.result() for t in tasks])  # about 1 second, not 3

asyncio.run(main())
```

| Tool | Good for |
|---|---|
| `asyncio` | Many waiting tasks |
| Threads | Waiting tasks with older libraries |
| Processes | Heavy calculation |

The **global interpreter lock** lets only one thread run Python code at a time in the standard build. Shared data between threads still needs care.

## Worked example

Three slow requests at once, with a limit so you do not flood a service:

```python
import asyncio


async def fetch_rate(currency, limit):
    async with limit:                  # at most two at a time
        await asyncio.sleep(1)         # stands for a slow request
        return currency + ": ok"


async def main():
    limit = asyncio.Semaphore(2)
    loop = asyncio.get_running_loop()
    start = loop.time()
    results = await asyncio.gather(*(fetch_rate(c, limit) for c in ["USD", "EUR", "GBP"]))
    print(results, f"{loop.time() - start:.0f} seconds")


asyncio.run(main())
```

It takes about two seconds: two together, then the third. Change the 2 to 3 and it takes about one.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| `time.sleep` inside `async` code | It stops everything. Use `await asyncio.sleep`. |
| Forgetting `await` | You get a coroutine that never ran, and a warning. |
| Threads to speed up heavy calculation | Use processes for that. |

## Key takeaways

- First ask whether the program waits or computes.
- Do not block inside `async` code.
- Start simple.
