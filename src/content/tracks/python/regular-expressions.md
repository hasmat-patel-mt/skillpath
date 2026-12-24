---
title: "Regular expressions"
description: "Find and check patterns in text."
order: 11
minutes: 11
level: "Intermediate"
quiz:
  - question: "What does \\d+ match?"
    options: ["One or more digits","The letter d only","Any single space"]
    answer: 0
    explain: "\\d is a digit, + means one or more."
  - question: "Why write patterns as r\"...\"?"
    options: ["Backslashes are kept as written","The search ignores upper case","The pattern runs much faster"]
    answer: 0
    explain: "These are raw strings."
  - question: "Should you parse HTML with regular expressions?"
    options: ["No, use an HTML parser","Yes, it is the best way","Only for very large pages"]
    answer: 0
    explain: "Nested markup breaks patterns."
task: "Extract all order numbers like ORD-1234 from a message."
solution: |
  re.findall(r"ORD-\d{4}", text)
---

```python
import re

text = "Orders ORD-1001 and ORD-1002 shipped on 2027-01-05."

print(re.findall(r"ORD-\d+", text))   # ['ORD-1001', 'ORD-1002']

match = re.search(r"(\d{4})-(\d{2})-(\d{2})", text)
if match:
    year, month, day = match.groups()

print(re.sub(r"\s+", " ", "too    many   spaces"))
```

| Symbol | Means |
|---|---|
| `.` | Any character except a new line |
| `\d` `\w` `\s` | Digit, word character, space |
| `*` `+` `?` | Zero or more, one or more, optional |
| `^` `$` | Start and end |
| `()` | Group |

Plain string methods such as `split` and `startswith` are often clearer.

## Key takeaways

- Test patterns on odd input.
- Name or comment complex ones.
- Use the simplest tool.
