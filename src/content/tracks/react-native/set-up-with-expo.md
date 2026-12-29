---
title: "Setting up with Expo"
description: "Create a project and see it on a phone."
order: 2
minutes: 14
level: "Beginner"
quiz:
  - question: "Which command creates a new project?"
    options: ["npx create-expo-app@latest","npm install react-native-web","expo publish my-new-project"]
    answer: 0
    explain: "It creates a project with sensible defaults."
  - question: "What is Expo Go good for?"
    options: ["Learning and quick experiments","Releasing apps to the stores","Editing code without a laptop"]
    answer: 0
    explain: "Production projects use a development build."
  - question: "How do you start the development server?"
    options: ["npx expo start","npm run compile","node server start"]
    answer: 0
    explain: "It shows a QR code and shortcuts."
task: "Create a project, open it on your phone or an emulator, change a line of text and watch it update."
solution: |
  npx create-expo-app@latest tracker
  cd tracker
  npx expo start
---

You need Node.js (the LTS version) and either a phone or an emulator.

```bash
npx create-expo-app@latest tracker
cd tracker
npx expo start
```

Press `a` for an Android emulator, or scan the code with the Expo Go app.

## Two ways to run

| | Expo Go | Development build |
|---|---|---|
| Setup | Install one app | Build your own app once |
| Custom native code | No | Yes |
| Meant for | Learning | Real projects |

## Fast Refresh

Save a file and the screen updates, usually keeping your state. Press `m` in the terminal or shake the phone for the developer menu.

iOS builds need Apple's tools on a Mac, or a cloud build (lesson 18).

## Worked example

Make your first change. Open the first screen, `app/index.tsx` (newer templates keep it under `src/app`), and replace it:

```tsx
import { Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>My applications</Text>
    </View>
  );
}
```

Save it and the phone updates. The examples in this course follow Expo SDK 58. If your project has a `src` folder, put `components` and `lib` inside it.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| The phone cannot connect | Put phone and computer on the same network, or run `npx expo start --tunnel`. |
| Expo Go says the project needs another version | Update Expo Go, or upgrade the project. |
| A change does not show | Press `r` to reload, or start with `--clear`. |

## Key takeaways

- Start with Expo Go to learn.
- Move to a development build for real work.
- Test on a real phone early.
