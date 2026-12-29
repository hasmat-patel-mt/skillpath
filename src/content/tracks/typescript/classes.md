---
title: "Classes"
description: "Group data with the functions that use it."
order: 9
minutes: 14
level: "Intermediate"
quiz:
  - question: "What does private prevent in TypeScript?"
    options: ["Access from outside the class","Access by the class itself","Creating any object from it"]
    answer: 0
    explain: "Use a # field if you also need it at run time."
  - question: "Can you create an object from an abstract class?"
    options: ["No, only from a subclass","Yes, like any class","Only inside a test"]
    answer: 0
    explain: "It is a base to build on."
  - question: "What is polymorphism?"
    options: ["One call, different behaviour per class","Many files that share a single name","A variable that never changes value"]
    answer: 0
    explain: "Each subclass answers in its own way."
task: "Make a Shape base class with an abstract area method and two subclasses. Print the area of a list of shapes."
solution: |
  const shapes: Shape[] = [new Circle(2), new Square(3)];
---

```ts
abstract class Notice {
  protected sent = 0;
  constructor(readonly to: string) {}
  abstract format(): string;
  send() {
    this.sent++;
    return this.format();
  }
}

class Email extends Notice {
  override format() {
    return `Email to ${this.to}`;
  }
}

class Sms extends Notice {
  override format() {
    return `SMS to ${this.to}`;
  }
}

const queue: Notice[] = [new Email('a@example.com'), new Sms('100')];
const output = queue.map((n) => n.send());
```

`public` is the default, `protected` allows subclasses and `private` only the class. `readonly to` in the constructor declares and assigns the field in one step, which needs a compile step: Node cannot run it by only removing types.

## Composition often wins

Deep inheritance is hard to change. Functions and objects that use other objects are often simpler.

## Worked example

Three mistakes with one abstract class:

```ts
abstract class Reminder {
  constructor(protected company: string) {}
  abstract text(): string;
}

class Email extends Reminder {
  override txt() {
    return `Write to ${this.company}`;
  }
}

new Reminder('Acme');
```

The compiler says:

```text
classes.ts(6,7): error TS2515: Non-abstract class 'Email' does not implement inherited abstract member text from class 'Reminder'.
classes.ts(7,12): error TS4117: This member cannot have an 'override' modifier because it is not declared in the base class 'Reminder'. Did you mean 'text'?
classes.ts(12,1): error TS2511: Cannot create an instance of an abstract class.
```

Rename `txt` to `text`, and create an `Email`, not a `Reminder`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Leaving out `override` | Turn on `noImplicitOverride`. |
| A class for plain data | An interface is enough. |
| Deep chains of subclasses | Compose functions or objects. |

## Key takeaways

- Keep state private.
- Use `override` to catch mistakes.
- Prefer shallow hierarchies.
