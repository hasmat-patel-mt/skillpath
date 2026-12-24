---
title: "Navigation with Expo Router"
description: "Each file is a screen."
order: 7
minutes: 13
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

## Key takeaways

- Files are routes.
- Layouts wrap screens.
- Handle an id that does not exist.
