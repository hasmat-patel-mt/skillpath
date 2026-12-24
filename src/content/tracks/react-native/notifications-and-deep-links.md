---
title: "Notifications and deep links"
description: "Bring users to the right screen."
order: 13
minutes: 11
level: "Advanced"
quiz:
  - question: "What do you need for push notifications?"
    options: ["A development build and credentials","Only the Expo Go app","A web browser tab left open"]
    answer: 0
    explain: "Set up the app with expo-notifications."
  - question: "What is a deep link?"
    options: ["A link that opens a screen in your app","A link hidden at the page bottom","A file stored far inside folders"]
    answer: 0
    explain: "With Expo Router, routes have addresses."
  - question: "When should you ask for notification permission?"
    options: ["When the user wants a reminder","Immediately at first launch","Every time the app opens"]
    answer: 0
    explain: "Explain the benefit first."
task: "Plan a reminder: what it says, when it is sent and which screen it opens."
solution: |
  Title: Follow up with Acme. Opens /applications/7. Sent once, 7 days after applying.
---

```bash
npx expo install expo-notifications expo-constants
```

Add `"expo-notifications"` to the plugins in your app config. Follow the [setup guide](https://docs.expo.dev/push-notifications/push-notifications-setup/): push needs a development build, and iOS credentials need a paid Apple Developer account.

## Flow

1. Ask permission.
2. Get the device's push token.
3. Save it on your server.
4. Your server sends the message.
5. A tap opens the right screen.

## Deep links

Set a `scheme` in the app config, and `tracker://applications/7` can open that screen. Treat values from a link as untrusted input.

## Key takeaways

- Ask at a useful moment.
- Keep messages few.
- Check anything that arrives from a link.
