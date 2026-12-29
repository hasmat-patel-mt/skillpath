---
title: "Lists"
description: "Show long lists that stay fast."
order: 6
minutes: 17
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

## Worked example

A list with status filters and an empty state:

`components/filtered-list.tsx`:

```tsx
import { useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { filterBy, STATUSES, type Application, type Status } from '../lib/applications';
import { ApplicationRow } from './application-row';

export function FilteredList({ items, onOpen }: { items: Application[]; onOpen: (id: number) => void }) {
  const [filter, setFilter] = useState<Status | 'all'>('all');

  return (
    <FlatList
      data={filterBy(items, filter)}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={{ padding: 16, gap: 8 }}
      renderItem={({ item }) => <ApplicationRow item={item} onPress={() => onOpen(item.id)} />}
      ListHeaderComponent={
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {(['all', ...STATUSES] as const).map((status) => (
            <Pressable
              key={status}
              accessibilityRole="button"
              accessibilityState={{ selected: status === filter }}
              onPress={() => setFilter(status)}
              style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 12 }}
            >
              <Text style={{ fontWeight: status === filter ? '700' : '400' }}>{status}</Text>
            </Pressable>
          ))}
        </View>
      }
      ListEmptyComponent={<Text>Nothing with this status yet.</Text>}
    />
  );
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| The position used as the key | Use a stable ID. |
| A `FlatList` inside a `ScrollView` | Use `ListHeaderComponent` for what sits above. |
| No empty state | Say what is missing and what to do. |

## Key takeaways

- Long data needs a list component.
- Stable keys.
- Design the empty state.
