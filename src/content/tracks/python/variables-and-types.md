---
title: "Variables and data types"
description: "Store values and convert between types."
order: 2
minutes: 13
level: "Beginner"
quiz:
  - question: "What is the type of 7 / 2?"
    options: ["float","int","str"]
    answer: 0
    explain: "A single slash always gives a float."
  - question: "How do you turn the text 42 into a number?"
    options: ["int(\"42\")","str(42)","number(\"42\")"]
    answer: 0
    explain: "int parses whole numbers."
  - question: "What does None mean?"
    options: ["No value","Zero","An empty list"]
    answer: 0
    explain: "Check it with is None."
task: "Ask for a price and a quantity and print the total with two decimals."
solution: |
  price = float(input("Price: "))
  qty = int(input("Quantity: "))
  print(f"Total: {price * qty:.2f}")
---

```python
age = 30            # int
price = 49.5        # float
name = "Asha"       # str
active = True       # bool
middle = None       # no value

print(type(price))  # <class 'float'>
print(7 / 2)        # 3.5
print(7 // 2)       # 3
print(7 % 2)        # 1
```

## Casting

```python
count = int("42")
text = str(3.5)
flag = bool("")     # False: empty values are false
```

`int("four")` raises `ValueError`. You will handle errors in lesson 6.

## Worked example

Money is where types matter first. Typed input arrives as text, and decimals are not exact:

```python
text = "149.50"              # what input() gives you
amount = float(text)
print(amount * 2)             # 299.0

print(0.1 + 0.2)              # 0.30000000000000004
print(0.1 + 0.2 == 0.3)       # False

paise = round(amount * 100)   # count money in whole paise
print(paise)                  # 14950
print(f"₹{paise / 100:.2f}")  # ₹149.50
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Keeping money in `float` | Count whole paise in an `int`, or use `Decimal`. |
| `int("12.5")` raises `ValueError` | Convert with `float` or `Decimal` first. |
| Doing maths on what `input()` returned | It is text. Convert it. |

## Key takeaways

- A name can point to any type.
- Convert input before doing maths.
- Compare with None using `is`.
