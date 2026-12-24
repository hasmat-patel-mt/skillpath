---
title: "Forms and the keyboard"
description: "Collect input without hiding it behind the keyboard."
order: 8
minutes: 12
level: "Intermediate"
quiz:
  - question: "What keeps inputs visible above the keyboard?"
    options: ["KeyboardAvoidingView","ActivityIndicator","ImageBackground"]
    answer: 0
    explain: "It moves or resizes content."
  - question: "Which prop shows an email keyboard?"
    options: ["keyboardType","secureTextEntry","autoFocus"]
    answer: 0
    explain: "Set it to email-address."
  - question: "Where should validation also happen?"
    options: ["On the server","Only on the phone","In the store listing"]
    answer: 0
    explain: "Requests can be sent without your app."
task: "Build a form for company and role with errors shown under each field."
solution: |
  Keep values in state, check on submit, set accessibility labels and disable the button while saving.
---

```tsx
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput } from 'react-native';

export default function AddForm() {
  const [company, setCompany] = useState('');
  const [error, setError] = useState('');

  function save() {
    if (!company.trim()) return setError('Enter the company name.');
    setError('');
    setCompany('');
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ padding: 16, gap: 8 }}>
      <Text>Company</Text>
      <TextInput accessibilityLabel="Company" value={company} onChangeText={setCompany} style={{ borderWidth: 1, padding: 12 }} />
      {error ? <Text accessibilityRole="alert">{error}</Text> : null}
      <Pressable accessibilityRole="button" onPress={save}>
        <Text>Save</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}
```

Useful props: `keyboardType`, `autoCapitalize`, `autoComplete`, `secureTextEntry` and `returnKeyType`.

## Key takeaways

- Keep inputs visible.
- Pick the right keyboard.
- Say how to fix an error.
