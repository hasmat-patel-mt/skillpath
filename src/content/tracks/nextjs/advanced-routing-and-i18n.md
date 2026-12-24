---
title: "Advanced routing and languages"
description: "Group routes, show modals and support locales."
order: 13
minutes: 12
level: "Advanced"
quiz:
  - question: "What does a folder name in round brackets do?"
    options: ["Groups routes without changing addresses","Makes the route private to admins","Turns the page into an image"]
    answer: 0
    explain: "Useful for separate layouts."
  - question: "What are parallel routes for?"
    options: ["Showing several sections in one layout","Running two builds at the same time","Sending a request two times over"]
    answer: 0
    explain: "Slots are folders starting with @."
  - question: "How do apps usually support languages?"
    options: ["A locale segment such as /hi","A second code base for each","Translating in the database only"]
    answer: 0
    explain: "The locale becomes a route parameter."
task: "Create two route groups with different layouts, then add an /[lang] segment."
solution: |
  app/(marketing)/layout.tsx and app/(app)/layout.tsx
---

| Feature | Folder | Use |
|---|---|---|
| Route group | `(shop)` | Organise, or give a set its own layout |
| Parallel route | `@stats` | Render several slots in one layout |
| Intercepting route | `(.)photo` | Open a detail as a modal from a list |

A modal made with intercepting routes keeps a real address: opened directly, it shows as a full page.

## Languages

Put pages under `app/[lang]/`, load the matching text and set `<html lang>`. Use the proxy to send a visitor to their language, and let them change it. Format dates and numbers with `Intl`.

Libraries such as `next-intl` handle plurals and messages.

## Key takeaways

- Learn these when a screen needs them.
- Every screen keeps an address.
- Plan languages early.
