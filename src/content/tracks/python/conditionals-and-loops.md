---
title: "Conditionals and loops"
description: "Make decisions and repeat work."
order: 3
minutes: 11
level: "Beginner"
quiz:
  - question: "What does range(3) produce?"
    options: ["0, 1, 2","1, 2, 3","0, 1, 2, 3"]
    answer: 0
    explain: "The end is not included."
  - question: "Which keyword adds a second condition?"
    options: ["elif","elseif","else if"]
    answer: 0
    explain: "Python shortens it."
  - question: "What does break do?"
    options: ["Leaves the loop","Skips one turn","Ends the program"]
    answer: 0
    explain: "continue skips to the next turn."
task: "Print the numbers 1 to 30, replacing multiples of 3 with Fizz, of 5 with Buzz and of both with FizzBuzz."
solution: |
  for n in range(1, 31):
      print("Fizz" * (n % 3 == 0) + "Buzz" * (n % 5 == 0) or n)
---

```python
score = 72

if score >= 80:
    level = "high"
elif score >= 50:
    level = "middle"
else:
    level = "low"

for index, name in enumerate(["Asha", "Ravi"], start=1):
    print(index, name)

tries = 0
while tries < 3:
    tries += 1
```

## match

For several shapes of value:

```python
command = "add"

match command:
    case "add" | "new":
        print("Adding")
    case "quit":
        print("Bye")
    case _:
        print("Unknown command")
```

## Key takeaways

- Indent each block.
- Loop over items, not indexes.
- Make sure a `while` can end.
