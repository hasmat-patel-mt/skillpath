---
title: "Android, iOS and web"
description: "Handle differences without copying the whole app."
order: 11
minutes: 12
level: "Intermediate"
quiz:
  - question: "How do you check the platform in code?"
    options: ["Platform.OS","window.name","process.title"]
    answer: 0
    explain: "It returns ios, android or web."
  - question: "What does a file ending in .ios.tsx do?"
    options: ["Is used only on iOS","Runs on every platform","Is ignored by the build"]
    answer: 0
    explain: "Metro picks the matching file."
  - question: "Which needs testing on both platforms?"
    options: ["Back navigation and permissions","The spelling of your variables","The colour of your code editor"]
    answer: 0
    explain: "Behaviour differs between them."
task: "Give a button a platform specific style, then move a whole component into two platform files."
solution: |
  style={{ padding: Platform.select({ ios: 14, android: 12, default: 12 }) }}
---

```ts
import { Platform } from 'react-native';

export const touchPadding = Platform.select({ ios: 14, android: 12, default: 12 });
export const isWeb = Platform.OS === 'web';
```

For bigger differences, use files such as `Picker.ios.tsx` and `Picker.android.tsx` and import `./Picker`.

## Where they differ

- Android has a system back gesture or button.
- Permission prompts and notification rules.
- Shadows, fonts and date pickers.

**react-native-web** lets many components run in a browser, which Expo supports. Check each library, because some are native only.

## Worked example

A card shadow is written differently on each platform:

`lib/shadow.ts`:

```ts
import { Platform } from 'react-native';

export const cardShadow = Platform.select({
  ios: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
  android: { elevation: 3 },
  default: {},
});
```

Spread it into a style: `{ ...styles.card, ...cardShadow }`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Testing on one platform | Check both before release. |
| `Platform.OS` checks all over the code | Keep them in a few files. |
| Assuming the back button exists | Android has one; iOS uses a swipe and a header button. |

## Key takeaways

- Share by default.
- Split only where needed.
- Test on real devices of both kinds.
