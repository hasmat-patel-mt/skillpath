---
title: "Tailwind with NativeWind"
description: "Write Tailwind classes in React Native."
order: 5
minutes: 17
level: "Intermediate"
quiz:
  - question: "Which library brings Tailwind classes to React Native?"
    options: ["NativeWind","Sass","Bootstrap"]
    answer: 0
    explain: "It turns class names into native styles."
  - question: "Which Tailwind version does stable NativeWind 4 use?"
    options: ["Version 3","Version 1","Version 5"]
    answer: 0
    explain: "Web Tailwind has moved to 4, so setups differ."
  - question: "Which file tells Tailwind where to look for classes?"
    options: ["tailwind.config.js","app.json","index.html"]
    answer: 0
    explain: "Files missing from content get no styles."
task: "Restyle the card from the last lesson with className, then add a dark mode style."
solution: |
  <View className="gap-1 rounded-xl bg-white p-4 dark:bg-slate-800">
  <Text className="text-lg font-semibold text-slate-900 dark:text-white">
---

**NativeWind** lets you style with Tailwind class names. This lesson uses the stable 4.2.7 release, which uses **Tailwind CSS 3**. NativeWind 5, for Tailwind 4, is still a release candidate. Check the [installation page](https://www.nativewind.dev/docs/getting-started/installation) for your Expo version.

## Install

```bash
npx expo install nativewind@4.2.7 react-native-reanimated react-native-worklets react-native-safe-area-context
npm install --save-dev tailwindcss@^3.4.17 babel-preset-expo
npx tailwindcss init
```

## Configure

```js
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './app/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: { extend: {} },
  plugins: [],
};
```

```css
/* global.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```js
// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }], 'nativewind/babel'],
  };
};
```

```js
// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);
module.exports = withNativeWind(config, { input: './global.css' });
```

Import `global.css` once in your root file, and add `/// <reference types="nativewind/types" />` to `nativewind-env.d.ts` for TypeScript. Restart with `npx expo start --clear`.

## Use it

```tsx
import { Text, View } from 'react-native';

export default function Card() {
  return (
    <View className="gap-1 rounded-xl bg-white p-4">
      <Text className="text-lg font-semibold text-slate-900">Frontend developer</Text>
      <Text className="text-blue-600">Applied</Text>
    </View>
  );
}
```

Text styles go on `Text`, not on the parent `View`. Not every web utility works on a phone.

## Worked example

The same row with class names. Compare it with `application-row.tsx` from lesson 3:

```tsx
import { Pressable, Text } from 'react-native';
import type { Application } from '../lib/applications';

export function ApplicationRow({ item, onPress }: { item: Application; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="min-h-14 flex-row items-center justify-between gap-3 rounded-xl bg-white p-4 active:opacity-70"
    >
      <Text className="shrink text-lg font-semibold text-slate-900">{item.company}</Text>
      <Text className="capitalize text-blue-600">{item.status}</Text>
    </Pressable>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Classes do nothing | Check `content` in the config, then `npx expo start --clear`. |
| Text colour set on the `View` | Put text classes on `Text`. |
| Following a Tailwind 4 guide | NativeWind 4 uses Tailwind 3. |

## Key takeaways

- NativeWind 4 pairs with Tailwind 3.
- List every folder in `content`.
- Clear the cache after config changes.
