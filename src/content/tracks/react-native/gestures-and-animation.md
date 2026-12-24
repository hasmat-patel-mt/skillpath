---
title: "Gestures and animation"
description: "Respond to touch smoothly."
order: 12
minutes: 11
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

## Key takeaways

- Animate on the UI thread.
- Keep motion short.
- Never hide an action behind a gesture.
