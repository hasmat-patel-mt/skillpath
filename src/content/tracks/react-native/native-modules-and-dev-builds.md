---
title: "Native code and development builds"
description: "Go beyond what JavaScript can do."
order: 17
minutes: 10
level: "Advanced"
quiz:
  - question: "When do you need a development build?"
    options: ["A library has its own native code","You change the text of a label","You add a new JavaScript file"]
    answer: 0
    explain: "Expo Go only contains a fixed set."
  - question: "What is the Expo Modules API for?"
    options: ["Writing native modules","Styling web pages","Sending emails"]
    answer: 0
    explain: "You write Swift and Kotlin with a JavaScript interface."
  - question: "What should you check before adding a library?"
    options: ["Upkeep and platform support","The length of its readme","The colour of its logo"]
    answer: 0
    explain: "Abandoned native code breaks on upgrades."
task: "Add a library that needs native code, build it and write down what changed."
solution: |
  npx expo install expo-dev-client
  npx expo run:android
---

Most apps need no native code of their own. When a library includes it, create a development build.

```bash
npx expo install expo-dev-client
npx expo run:android   # or: eas build --profile development
```

**Config plugins** change native settings from your app config, so you need not edit the Android and iOS folders by hand. To write your own native feature, use the Expo Modules API with Kotlin and Swift.

## Key takeaways

- Prefer existing, maintained libraries.
- Rebuild after adding native code.
- Keep native settings in config.
