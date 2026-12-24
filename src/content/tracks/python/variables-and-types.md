---
title: "Variables and data types"
description: "Store values and convert between types."
order: 2
minutes: 10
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

## Key takeaways

- A name can point to any type.
- Convert input before doing maths.
- Compare with None using `is`.
