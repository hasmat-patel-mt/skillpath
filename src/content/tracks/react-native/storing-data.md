---
title: "Storing data"
description: "Choose the right place for each kind of data."
order: 10
minutes: 13
level: "Intermediate"
quiz:
  - question: "Where should a sign-in token go?"
    options: ["SecureStore","A plain text file","AsyncStorage"]
    answer: 0
    explain: "It uses the phone's protected storage."
  - question: "Which suits many related records?"
    options: ["SQLite","SecureStore","A component's state"]
    answer: 0
    explain: "It is a small database on the phone."
  - question: "Why use question marks in SQL calls?"
    options: ["They keep input from changing the query","They make the result sorted by date","They delete the table after reading"]
    answer: 0
    explain: "Parameters prevent injection."
task: "Save the applications list so it survives closing the app."
solution: |
  Use expo-sqlite for the list, SecureStore only for the token.
---

| Data | Store |
|---|---|
| Small preferences | `@react-native-async-storage/async-storage` |
| Secrets and tokens | `expo-secure-store` |
| Lists and records | `expo-sqlite` |
| Files | `expo-file-system` |

```bash
npx expo install expo-secure-store expo-sqlite
```

```ts
import * as SecureStore from 'expo-secure-store';
import * as SQLite from 'expo-sqlite';

export const saveToken = (token: string) => SecureStore.setItemAsync('token', token);

export async function addApplication(company: string) {
  const db = await SQLite.openDatabaseAsync('tracker.db');
  await db.execAsync('CREATE TABLE IF NOT EXISTS applications (id INTEGER PRIMARY KEY, company TEXT)');
  await db.runAsync('INSERT INTO applications (company) VALUES (?)', company);
  return db.getAllAsync('SELECT id, company FROM applications');
}
```

`execAsync` does not escape values, so pass user input through `runAsync` and similar.

## Key takeaways

- Secrets in SecureStore.
- Records in SQLite.
- Plan for app updates that change tables.
