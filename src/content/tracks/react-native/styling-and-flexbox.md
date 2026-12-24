---
title: "Styling and Flexbox"
description: "Lay out screens with style objects."
order: 4
minutes: 12
level: "Beginner"
quiz:
  - question: "What is the default flexDirection?"
    options: ["column","row","grid"]
    answer: 0
    explain: "Phones are tall, so items stack."
  - question: "How are styles usually written?"
    options: ["JavaScript objects with StyleSheet","CSS files with class selectors","HTML style tags in the head"]
    answer: 0
    explain: "Property names are in camelCase."
  - question: "What does flex 1 usually do?"
    options: ["Fills the available space","Hides the element","Adds one pixel"]
    answer: 0
    explain: "It grows to take the remaining room."
task: "Build a screen with a header, a scrolling middle and a button fixed at the bottom."
solution: |
  A column: header, a ScrollView with flex 1, then the button.
---

```tsx
import { StyleSheet, Text, View } from 'react-native';

export default function Card() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Frontend developer</Text>
      <Text>Applied</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, backgroundColor: '#fff', gap: 4 },
  title: { fontSize: 18, fontWeight: '600', color: '#17191f' },
});
```

## Differences from CSS

- Numbers are density independent units, without `px`.
- No cascade: styles do not pass to children, except some text styles inside `Text`.
- Every `View` uses Flexbox.
- There are no hover styles on a phone.

Use `useWindowDimensions` to adapt to width, and test large system text.

## Key takeaways

- Column by default.
- No global cascade.
- Check small and large screens.
