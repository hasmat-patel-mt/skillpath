---
title: "Working with engineers and launching"
description: "Hand over designs that can be built well."
order: 15
minutes: 15
level: "Intermediate"
quiz:
  - question: "What belongs in a useful spec?"
    options: ["Behaviour, states and edge cases","Only a picture of the ideal screen","The designer's daily time record"]
    answer: 0
    explain: "Developers need to know what happens when things go wrong."
  - question: "When should technical limits be discussed?"
    options: ["While designing","After release","Never by designers"]
    answer: 0
    explain: "A limit found early is cheap."
  - question: "What is design QA?"
    options: ["Checking the built product against intent","Counting the layers in a design file","Asking users to write the style sheet"]
    answer: 0
    explain: "Do it before launch, in a real browser."
task: "Write a spec for a file upload: sizes, types, progress, failure, cancel and keyboard use."
solution: |
  Include: 10 MB limit, PDF and JPG, retry on failure, screen reader announcements.
---

A design is finished when the product works, not when the file is tidy.

## Know the constraints

The platform, what the API can return, slow networks, performance and time. Ask what is cheap and what is costly.

## Hand over

- Real states and edge cases, not only the happy path.
- Tokens and existing components by name.
- Notes on focus order and announcements.

Figma Dev Mode and Zeplin show measurements and values. They do not replace a conversation.

## Before launch

Test in a real browser and phone, fix the important differences, check analytics is in place, write help text and agree who watches for problems.

## Worked example

A handover note for the screen:

```text
Screen:     Documents
States:     nothing yet, sending, failed, received, all received
Limits:     10 MB; JPG, PNG or PDF
Focus:      after an upload, stays on that row
Announced:  "Proof of income received" (role="status")
Ask engineering:
  - Can a half finished upload continue?
  - How soon do we know a file was accepted?
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Handing over only the happy path | List every state and limit. |
| Sending colour codes | Name the tokens both sides use. |
| Never opening the built screen | Check it on a real phone before release. |

## Key takeaways

- Design with engineers, not for them.
- Describe behaviour.
- Check the built thing.
