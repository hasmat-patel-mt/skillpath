---
title: "Navigation with Expo Router"
description: "Each file is a screen."
order: 7
minutes: 19
level: "Intermediate"
quiz:
  - question: "How is a screen created with Expo Router?"
    options: ["By adding a file in the app folder","By editing one large switch block","By registering it on a web server"]
    answer: 0
    explain: "The file's path becomes the route."
  - question: "How do you read the id from a dynamic route?"
    options: ["useLocalSearchParams","useWindowDimensions","useColorScheme"]
    answer: 0
    explain: "It returns the parameters of the route."
  - question: "What does router.replace do?"
    options: ["Swaps the screen without adding history","Adds a second copy of the screen","Restarts the whole application"]
    answer: 0
    explain: "Back will not return to the replaced screen."
task: "Make a list screen and a detail screen, with a Back button that works."
solution: |
  app/_layout.tsx, app/index.tsx, app/applications/[id].tsx
---

```text
app/
  _layout.tsx            the stack around the screens
  index.tsx              /
  applications/[id].tsx  /applications/7
```

```tsx
import { Stack } from 'expo-router';

export default function Layout() {
  return <Stack />;
}
```

```tsx
import { Link, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function Detail() {
  const { id } = useLocalSearchParams();
  return (
    <View>
      <Text>Application {id}</Text>
      <Link href="/">All applications</Link>
    </View>
  );
}
```

To move from code, use `router.push`, `router.back` or `router.replace`. Newer projects may keep routes in `src/app`. Tab layouts are covered in the [Expo Router guides](https://docs.expo.dev/router/introduction/).

## Worked example

Two screens: the list and one application.

`app/_layout.tsx`:

```tsx
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Applications' }} />
      <Stack.Screen name="applications/[id]" options={{ title: 'Application' }} />
    </Stack>
  );
}
```

`app/index.tsx`:

```tsx
import { router } from 'expo-router';
import { FilteredList } from '../components/filtered-list';
import { SAMPLE } from '../lib/sample';

export default function Home() {
  return <FilteredList items={SAMPLE} onOpen={(id) => router.push({ pathname: '/applications/[id]', params: { id } })} />;
}
```

`app/applications/[id].tsx`:

```tsx
import { Link, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import { SAMPLE } from '../../lib/sample';

export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = SAMPLE.find((a) => String(a.id) === id);

  return (
    <View style={{ padding: 16, gap: 8 }}>
      {item ? (
        <>
          <Text accessibilityRole="header" style={{ fontSize: 24, fontWeight: '700' }}>{item.company}</Text>
          <Text>Status: {item.status}</Text>
        </>
      ) : (
        <Text>That application does not exist.</Text>
      )}
      <Link href="/">All applications</Link>
    </View>
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| An ID compared as a number | Parameters arrive as text. |
| No screen for a missing item | Say it does not exist, and offer a way back. |
| Components placed inside `app` | Every file there becomes a route. |

## Key takeaways

- Files are routes.
- Layouts wrap screens.
- Handle an id that does not exist.
