---
title: "What full stack means"
description: "See the parts of a web app and plan the one you will build."
order: 1
minutes: 9
level: "Beginner"
quiz:
  - question: "Which part should decide whether a user may see some data?"
    options: ["The server", "The browser", "The style sheet"]
    answer: 0
    explain: "Anything in the browser can be changed by the person using it."
  - question: "What is the job of a database?"
    options: ["Keep data safely and find it again", "Draw the buttons and the forms", "Send the style sheets to visitors"]
    answer: 0
    explain: "It stores data that must survive restarts."
  - question: "What is the best way to learn the whole stack?"
    options: ["Grow one app through each stage", "Finish every tool before building", "Copy one complete app and keep it"]
    answer: 0
    explain: "Each new part solves a problem your app already has."
task: "Draw your app on paper: the screens, the data each one needs and what a signed-out visitor may see."
solution: |
  Screens: list, add, detail, sign in
  Data: company, role, status, date, notes, owner
  Signed out: only the sign in and sign up screens
---

A full-stack developer can take a feature from the screen to the database and get it running for real users.

## The parts

| Part | Job | You will use |
|---|---|---|
| Front end | What people see and do | HTML, CSS, JavaScript, React, Tailwind |
| Back end | Rules, sign-in and data access | Node.js and a REST API |
| Data | Keep and find information | PostgreSQL and Redis |
| Operations | Run it and keep it running | Linux, AWS, GitHub Actions, monitoring |

## One app, all the way

You will build a **job application tracker**. It starts as a web page and ends as a service on the internet where each person sees only their own applications.

Each stage is a checkpoint. Do not move on until it works.

## How this course fits the others

It shows how the pieces join. Where another course already teaches a piece well, you will find a link to it. If JavaScript is new to you, start with [the JavaScript course](/courses/from-html/).

## Key takeaways

- The browser shows, the server decides.
- Build one app and keep improving it.
- Finish each checkpoint before the next.
