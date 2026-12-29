---
title: "Debugging"
description: "Find causes by narrowing down, not by guessing."
order: 5
minutes: 13
quiz:
  - question: "What should you do before changing any code?"
    options: ["Reproduce the problem reliably", "Upgrade all the dependencies", "Restart the machine a few times"]
    answer: 0
    explain: "Without a reproduction you cannot tell whether you fixed it."
  - question: "A bug appeared somewhere in the last 100 commits. What finds it fastest?"
    options: ["Halving the range with git bisect", "Reading each commit from the oldest", "Reverting commits one after another"]
    answer: 0
    explain: "Halving needs about seven checks instead of up to a hundred."
  - question: "Your change makes the bug vanish but you do not know why. What now?"
    options: ["Keep looking until you can explain it", "Ship it quickly before it comes back", "Add a comment that says do not touch"]
    answer: 0
    explain: "An unexplained fix may only have moved the problem."
task: "A list page shows the same item twice after clicking Next. Write three possible causes and one check that would confirm each."
solution: |
  1. Unstable sort: ties change order between pages.
     Check: query page 1 and 2 directly, compare IDs.
  2. An item was added between requests, shifting the offset.
     Check: compare timestamps of new rows.
  3. The browser appends the same response twice.
     Check: count requests in the network tab.
---

## The method

1. **Reproduce** it, with the smallest input that still fails.
2. **Read** the whole error message and stack trace.
3. **Guess** one cause.
4. **Test** that guess: a log, a breakpoint, a tiny experiment.
5. **Narrow** and repeat.
6. **Fix** the cause, then add a test.

## Reading a stack trace

```text
TypeError: Cannot read properties of undefined (reading 'name')
    at formatUser (src/format.ts:12:21)
    at renderList (src/list.ts:40:9)
```

Line 12 of `format.ts` received nothing. The question is why `renderList` passed it.

## When stuck

- Check your assumptions: is this code even running?
- Compare with a case that works.
- Explain the problem aloud.
- Ask for help with what you expected, what happened and what you tried.

## Worked example

Run this and read what it says before looking at the code. `report.mjs`:

```js
const users = [{ name: 'Asha', address: { city: 'Pune' } }, { name: 'Ravi' }];

function cityOf(user) {
  return user.address.city.toUpperCase();
}

for (const user of users) console.log(user.name, cityOf(user));
```

```text
Asha PUNE
TypeError: Cannot read properties of undefined (reading 'city')
    at cityOf (report.mjs:4:23)
```

It tells you: the second user, line 4, and something before `.city` is missing. Ravi has no address. Decide what should happen then, for example `user.address?.city ?? "unknown"`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Changing many things at once | One guess, one change. |
| Hiding the error with `try` and nothing | Fix the cause. |
| Debugging in your head | Print or pause and look. |

## Key takeaways

- Reproduce first.
- One guess, one test.
- Fix causes, not symptoms.
