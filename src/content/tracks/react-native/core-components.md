---
title: "Core components"
description: "Use View, Text, Image and Pressable."
order: 3
minutes: 18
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

## Worked example

The data first, in `lib/applications.ts`. It has no phone code in it, so it is easy to test:

`lib/applications.ts`:

```ts
export const STATUSES = ['applied', 'interview', 'offer'] as const;
export type Status = (typeof STATUSES)[number];
export type Application = { id: number; company: string; status: Status };

export function validateCompany(text: string, existing: Application[]) {
  const company = text.trim();
  if (company.length < 2) return 'Enter the company name.';
  const known = existing.some((a) => a.company.toLowerCase() === company.toLowerCase());
  return known ? 'You already added that company.' : '';
}

export function filterBy(items: Application[], status: Status | 'all') {
  return status === 'all' ? items : items.filter((a) => a.status === status);
}
```

`lib/sample.ts`:

```ts
import type { Application } from './applications';

export const SAMPLE: Application[] = [
  { id: 1, company: 'Acme', status: 'applied' },
  { id: 2, company: 'Globex', status: 'interview' },
];
```

Then one row of the list:

`components/application-row.tsx`:

```tsx
import { Pressable, StyleSheet, Text } from 'react-native';
import type { Application } from '../lib/applications';

export function ApplicationRow({ item, onPress }: { item: Application; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${item.company}, ${item.status}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text style={styles.company}>{item.company}</Text>
      <Text style={styles.status}>{item.status}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: 16, borderRadius: 12, backgroundColor: '#fff' },
  pressed: { opacity: 0.7 },
  company: { flexShrink: 1, fontSize: 17, fontWeight: '600', color: '#17191f' },
  status: { color: '#2358da', textTransform: 'capitalize' },
});
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Text directly inside a `View` | Wrap it in `Text`. |
| A button only a sighted person understands | Give it `accessibilityRole` and a clear label. |
| A small touch target | Make it at least 44 units high. |

## Key takeaways

- Text goes in `Text`.
- Label controls for screen readers.
- Respect safe areas.
