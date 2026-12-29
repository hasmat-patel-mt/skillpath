---
title: "Publishing to the stores"
description: "Build, submit and update your app."
order: 18
minutes: 16
level: "Advanced"
quiz:
  - question: "What does EAS Build do?"
    options: ["Builds installable apps in the cloud","Writes the app's screens for you","Approves apps for the stores"]
    answer: 0
    explain: "It can build iOS apps without your own Mac."
  - question: "What must change for each new upload?"
    options: ["The build number or version code","The company's postal address","The name of every component"]
    answer: 0
    explain: "Stores refuse a repeated number."
  - question: "Who decides whether the app is accepted?"
    options: ["The store's review","Your build tool","The phone maker's settings"]
    answer: 0
    explain: "Read their rules before building."
task: "Prepare a release checklist: icon, name, screenshots, privacy policy, test account and version."
solution: |
  Test the release build on a real phone before submitting.
---

```bash
npm install --global eas-cli
eas login
eas build:configure
eas build --platform android --profile development
eas build --platform all
eas submit --platform android
```

You need a Google Play developer account and, for iOS, a paid Apple Developer account. Fees and free build limits change, so check the current pages.

## Updates

Changes to JavaScript can be delivered with EAS Update, within store rules. Native changes need a new build and review.

## Worked example

Three kinds of build, in `eas.json`:

`eas.json`:

```json
{
  "build": {
    "development": { "developmentClient": true, "distribution": "internal" },
    "preview": { "distribution": "internal" },
    "production": { "autoIncrement": true }
  }
}
```

```bash
eas build --profile preview --platform android   # to share with testers
eas build --profile production --platform all    # for the stores
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Sending the first release straight to everyone | Test a preview build first. |
| The same version number twice | `autoIncrement` raises it for you. |
| A secret in the app config | It ships inside the app. |

## Key takeaways

- Test the release build.
- Raise the version each time.
- Keep signing keys safe.
