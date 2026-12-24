---
title: "Core components"
description: "Use View, Text, Image and Pressable."
order: 3
minutes: 13
level: "Beginner"
quiz:
  - question: "Where must all text be placed?"
    options: ["Inside a Text component","Inside any View directly","Inside an Image component"]
    answer: 0
    explain: "Bare text in a View is an error."
  - question: "Which component handles a tap?"
    options: ["Pressable","View","Image"]
    answer: 0
    explain: "It reports press states too."
  - question: "What should you use for safe screen edges?"
    options: ["react-native-safe-area-context","SafeAreaView from react-native","A fixed margin of one hundred"]
    answer: 0
    explain: "The built-in SafeAreaView is deprecated."
task: "Build a profile card with a picture, a name, a line of text and a button that counts taps."
solution: |
  Use View for layout, Image with a width and height, Text, and Pressable with accessibilityRole="button".
---

| Web | React Native |
|---|---|
| `div` | `View` |
| `p`, `span` | `Text` |
| `img` | `Image` |
| `button` | `Pressable` |
| `input` | `TextInput` |

```tsx
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <View style={{ padding: 24, gap: 12 }}>
      <Text accessibilityRole="header">Applications sent</Text>
      <Pressable accessibilityRole="button" onPress={() => setCount((c) => c + 1)}>
        <Text>Add one ({count})</Text>
      </Pressable>
    </View>
  );
}
```

## Also useful

`ActivityIndicator` for loading, `Switch` for on and off, `Modal` for overlays and `StatusBar`.

For notches and home bars, use `SafeAreaView` or the insets hook from `react-native-safe-area-context`. The one built into React Native is deprecated.

## Key takeaways

- Text goes in `Text`.
- Label controls for screen readers.
- Respect safe areas.
