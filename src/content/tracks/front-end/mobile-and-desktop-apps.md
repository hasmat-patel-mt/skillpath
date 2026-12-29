---
title: "Mobile and desktop apps"
description: "Know your options when a website is not enough."
order: 16
minutes: 13
level: "Intermediate"
quiz:
  - question: "What should you consider before building a native app?"
    options: ["Whether a good website already does the job", "Whether the app can have a longer name", "Whether users like the colour of the icon"]
    answer: 0
    explain: "A website needs no store approval and works everywhere."
  - question: "What does React Native produce?"
    options: ["Apps that use native screen elements", "Ordinary web pages for a browser", "Server programs for Linux only"]
    answer: 0
    explain: "You write React, and it draws with the platform's own parts."
  - question: "What are Electron and Tauri for?"
    options: ["Desktop apps made with web skills", "Testing forms in several browsers", "Compressing images before upload"]
    answer: 0
    explain: "They wrap a web interface in a desktop application."
task: "For an app idea of your own, list what it needs from the device. Then choose website, installable web app or native, and say why."
solution: |
  Offline reading, no camera -> an installable web app is enough.
  Background location and store presence -> a native or React Native app.
---

Your web skills can reach phones and computers.

| Option | Skills | Choose it when |
|---|---|---|
| Responsive website | HTML, CSS, JavaScript | It only needs to be reachable |
| Installable web app | The same, plus service workers | Offline use and a home screen icon help |
| React Native | React | You need app stores and device features |
| Flutter | Dart | You want one custom look everywhere |
| Ionic | Web skills | A web interface packaged as a phone app |
| Electron or Tauri | Web skills | A desktop tool with file access |

## Extra work to expect

Store accounts and reviews, updates that users must install, testing on real devices and different security rules.

## Worked example

| The booking site needs | Choose | Why |
|---|---|---|
| To be found and used once | A website | Nothing to install |
| A home screen icon and an offline page | Installable web app | The files from the offline lesson |
| Push reminders and the stores | React Native | See the React Native course |
| A desk screen that prints badges | Tauri or Electron | Needs the printer and files |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| An app for something used once a year | A good website is kinder. |
| Forgetting updates | Each platform needs releases. |
| Testing only on your phone | Try an older, smaller one. |

## Key takeaways

- Start with the web.
- Go native for a clear reason.
- Each platform adds upkeep.
