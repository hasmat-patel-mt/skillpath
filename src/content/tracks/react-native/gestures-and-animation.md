---
title: "Gestures and animation"
description: "Respond to touch smoothly."
order: 12
minutes: 14
level: "Advanced"
quiz:
  - question: "Which library runs smooth animations off the JavaScript thread?"
    options: ["Reanimated","Lodash","Express"]
    answer: 0
    explain: "It animates on the UI thread."
  - question: "What handles swipes and pinches well?"
    options: ["react-native-gesture-handler","A timer checking the screen","The console log output"]
    answer: 0
    explain: "It uses the native gesture system."
  - question: "What must every swipe action also offer?"
    options: ["A button or other alternative","A louder sound effect","A longer loading screen"]
    answer: 0
    explain: "Not everyone can swipe."
task: "Fade a card in when it appears, and respect the reduce motion setting."
solution: |
  Use useSharedValue and withTiming; skip the animation when useReducedMotion is true.
---

```bash
npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler
```

```tsx
import { useEffect } from 'react';
import { Text } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

export default function FadeIn() {
  const opacity = useSharedValue(0);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 250 });
  }, [opacity]);

  return (
    <Animated.View style={style}>
      <Text>Saved</Text>
    </Animated.View>
  );
}
```

Touch targets should be at least about 44 by 44 units. Offer a visible action for anything done by swiping.

## Worked example

A “Saved” message that fades in, and simply appears for people who ask for less motion:

`components/saved-badge.tsx`:

```tsx
import { useEffect } from 'react';
import { Text } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

export function SavedBadge() {
  const still = useReducedMotion(); // the person asked for less motion
  const opacity = useSharedValue(still ? 1 : 0);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 200 });
  }, [opacity]);

  return (
    <Animated.View style={style} accessibilityLiveRegion="polite">
      <Text>Saved</Text>
    </Animated.View>
  );
}
```

`accessibilityLiveRegion` makes Android read it out. On iOS use `AccessibilityInfo.announceForAccessibility`.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Animating with `useState` on every frame | Use shared values. |
| Ignoring reduced motion | Check `useReducedMotion`. |
| Swipe as the only way to delete | Add a visible button. |

## Key takeaways

- Animate on the UI thread.
- Keep motion short.
- Never hide an action behind a gesture.
