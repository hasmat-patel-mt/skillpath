---
title: "What React Native is"
description: "Build phone apps with React, and know the alternatives."
order: 1
minutes: 11
level: "Beginner"
quiz:
  - question: "What does React Native draw on screen?"
    options: ["Native platform elements","A web page in a browser","A picture of each screen"]
    answer: 0
    explain: "You write React and the phone's own parts appear."
  - question: "What is Expo?"
    options: ["Tools and libraries around React Native","A second programming language","A store for selling mobile apps"]
    answer: 0
    explain: "It handles much of the setup for you."
  - question: "Do HTML tags work in React Native?"
    options: ["No, you use components such as View","Yes, all of them work unchanged","Only div and span tags work"]
    answer: 0
    explain: "There is no DOM on a phone app."
task: "Name three apps you use. For each, say whether a website could have done the job."
solution: |
  Banking: needs secure storage and notifications, so an app helps.
  A restaurant menu: a website is enough.
---

**React Native** lets you write apps for Android and iOS with React. **Expo** adds tools, libraries and cloud builds, and is the usual way to start.

## Other choices

| Option | Language | Note |
|---|---|---|
| Native | Swift, Kotlin | Full control, two codebases |
| Flutter | Dart | Draws its own interface |
| Ionic | Web | A web view in an app shell |
| Website or installable web app | Web | No store needed |

## Before you start

You need JavaScript, some CSS and React basics: components, props and state. Take lessons 1 to 4 of the [React course](/courses/react/) first.

## Worked example

The course builds one app, a job application tracker. Before building it, ask whether it needs to be an app at all:

| The tracker needs | A website can | So |
|---|---|---|
| A list and a form | Yes | A website is enough |
| To work with no signal | With extra work | An app is easier |
| A reminder tomorrow | Partly, and it varies by phone | An app is better |
| To be in the app stores | No | You need an app |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Making an app for a brochure | Build a website. |
| Expecting web code to run unchanged | The ideas carry over; the elements and styles differ. |
| Planning for one platform only | Try both early. |

## Key takeaways

- React ideas, native screens.
- Expo removes much of the setup.
- A website is sometimes the better answer.
