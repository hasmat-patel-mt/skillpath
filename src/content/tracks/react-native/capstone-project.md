---
title: "Capstone: a tracker app"
description: "Build an app that works offline and feels native."
order: 19
minutes: 30
level: "Intermediate"
quiz:
  - question: "What shows that the app is well made?"
    options: ["It handles offline and errors","It has the most screens","It uses every Expo library"]
    answer: 0
    explain: "Real phones lose their network."
  - question: "Where should the sign-in token be kept?"
    options: ["SecureStore","AsyncStorage","A constant in code"]
    answer: 0
    explain: "It is protected by the system."
  - question: "How should you test before showing it?"
    options: ["On a real phone with another person","Only in your own editor","By reading the code once"]
    answer: 0
    explain: "Watching someone finds problems."
task: "Build the app, install it on a phone and record a one minute demo."
solution: |
  Order: list and add, save in SQLite, detail screen, styles with NativeWind, errors, tests, build.
---

## Must have

- Add, edit, delete and filter job applications.
- Data saved on the phone.
- A detail screen with navigation.
- Styles with NativeWind or StyleSheet, used consistently.
- Empty, loading and error states.
- Works with large text and a screen reader.
- Three tests.

## Stretch

Reminders by notification, sync with an API, sign-in and a release through EAS.

## Key takeaways

- Offline first.
- Finish a small app well.
- Show it running on a device.
