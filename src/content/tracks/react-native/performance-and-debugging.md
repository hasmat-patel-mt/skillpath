---
title: "Performance and debugging"
description: "Find what makes an app slow or broken."
order: 16
minutes: 16
level: "Advanced"
quiz:
  - question: "How long is one frame at 60 frames a second?"
    options: ["About 16 milliseconds","About one full second","About 500 milliseconds"]
    answer: 0
    explain: "Work longer than that causes stutter."
  - question: "Which build should you measure?"
    options: ["A release build","A development build","The web preview"]
    answer: 0
    explain: "Development mode is much slower."
  - question: "What commonly slows long lists?"
    options: ["Heavy rows and large images","Too many comments in code","A short application name"]
    answer: 0
    explain: "Keep rows light and images small."
task: "Find your slowest screen, measure it, change one thing and measure again."
solution: |
  Try: smaller images, memoised rows, less work during scrolling.
---

## Debug

Open the developer menu for DevTools. Read the red error screen carefully, and check warnings. Source maps point errors back to your code.

## Common causes of slowness

- Heavy work during rendering.
- Large images.
- Long lists without virtualisation.
- Too many re-renders.
- Logging left in production.

## Lists

Give items stable keys, keep rows simple and try `initialNumToRender` and `windowSize` only after measuring.

React Native uses the Hermes engine and its newer architecture by default. Older advice about RAM bundles is out of date.

## Worked example

Rows that redraw only when their own data changes:

`components/fast-list.tsx`:

```tsx
import { router } from 'expo-router';
import { memo, useCallback } from 'react';
import { FlatList } from 'react-native';
import type { Application } from '../lib/applications';
import { ApplicationRow } from './application-row';

// redraws only when its own item changes
const Row = memo(function Row({ item, onOpen }: { item: Application; onOpen: (id: number) => void }) {
  return <ApplicationRow item={item} onPress={() => onOpen(item.id)} />;
});

export function FastList({ items }: { items: Application[] }) {
  // the same function on every render, or memo cannot help
  const open = useCallback((id: number) => router.push({ pathname: '/applications/[id]', params: { id } }), []);

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <Row item={item} onOpen={open} />}
    />
  );
}
```

Measure first: on a short list this makes no difference you can see.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Judging speed in development | Measure a release build. |
| `memo` with a new function on every render | Wrap the function in `useCallback`. |
| Huge pictures in small rows | Resize them before showing them. |

## Key takeaways

- Measure release builds.
- Fix the biggest cost first.
- Test on a modest phone.
