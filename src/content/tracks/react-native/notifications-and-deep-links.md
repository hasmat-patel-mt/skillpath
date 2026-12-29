---
title: "Notifications and deep links"
description: "Bring users to the right screen."
order: 13
minutes: 16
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

## Worked example

A follow-up reminder on the same phone, which needs no server:

`lib/reminders.ts`:

```ts
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// show the reminder even while the app is open
Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldPlaySound: false, shouldSetBadge: false, shouldShowBanner: true, shouldShowList: true }),
});

export async function remindIn(seconds: number, id: number, company: string) {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', { name: 'Reminders', importance: Notifications.AndroidImportance.DEFAULT });
  }

  let { status } = await Notifications.getPermissionsAsync();
  if (status !== 'granted') ({ status } = await Notifications.requestPermissionsAsync());
  if (status !== 'granted') return false;

  await Notifications.scheduleNotificationAsync({
    content: { title: 'Follow up', body: `Write to ${company}`, data: { url: `/applications/${id}` } },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds },
  });
  return true;
}
```

Call `remindIn(60, item.id, item.company)` from a button. Read `data.url` when the notification is tapped, and check it before you go there.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Asking permission when the app opens | Ask when the person taps “Remind me”. |
| Nothing on Android | Create a channel first. |
| Trusting a link | Accept only the addresses you expect. |

## Key takeaways

- Ask at a useful moment.
- Keep messages few.
- Check anything that arrives from a link.
