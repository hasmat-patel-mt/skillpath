---
title: "Lists"
description: "Show long lists that stay fast."
order: 6
minutes: 12
level: "Beginner"
quiz:
  - question: "Why use FlatList for long lists?"
    options: ["It renders only what is near the screen","It sorts the items by their name","It saves the items on the phone"]
    answer: 0
    explain: "A ScrollView renders everything at once."
  - question: "What should keyExtractor return?"
    options: ["A stable unique string","The current position","A random number"]
    answer: 0
    explain: "Keys let React match items."
  - question: "What does RefreshControl add?"
    options: ["Pull to refresh","A search box","A delete button"]
    answer: 0
    explain: "It shows the usual phone gesture."
task: "Show applications in a FlatList with an empty message and pull to refresh."
solution: |
  <FlatList data={items} keyExtractor={(a) => a.id} ListEmptyComponent={...} refreshing={busy} onRefresh={reload} />
---

```tsx
import { useState } from 'react';
import { FlatList, Text, View } from 'react-native';

const initial = [{ id: '1', company: 'Acme' }, { id: '2', company: 'Globex' }];

export default function Applications() {
  const [items] = useState(initial);
  const [refreshing, setRefreshing] = useState(false);

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={{ padding: 16 }}>
          <Text>{item.company}</Text>
        </View>
      )}
      ListEmptyComponent={<Text>No applications yet.</Text>}
      refreshing={refreshing}
      onRefresh={() => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 800);
      }}
    />
  );
}
```

Use `SectionList` for grouped data. If rows depend on other state, pass it as `extraData`. Do not put a `FlatList` inside a vertical `ScrollView`.

## Key takeaways

- Long data needs a list component.
- Stable keys.
- Design the empty state.
