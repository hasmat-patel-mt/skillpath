---
title: "Storing data"
description: "Choose the right place for each kind of data."
order: 10
minutes: 17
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

## Worked example

All database code in one file, with a version number so later changes can update old installs:

`lib/db.ts`:

```ts
import * as SQLite from 'expo-sqlite';
import type { Application, Status } from './applications';

let opening: Promise<SQLite.SQLiteDatabase> | undefined;

// Opens once, and creates or updates the tables the first time.
function database() {
  opening ??= (async () => {
    const db = await SQLite.openDatabaseAsync('tracker.db');
    const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
    if ((row?.user_version ?? 0) < 1) {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS applications (
          id INTEGER PRIMARY KEY,
          company TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'applied'
        );
        PRAGMA user_version = 1;
      `);
    }
    return db;
  })();
  return opening;
}

export async function list() {
  return (await database()).getAllAsync<Application>('SELECT id, company, status FROM applications ORDER BY id DESC');
}

export async function add(company: string) {
  await (await database()).runAsync('INSERT INTO applications (company) VALUES (?)', company);
}

export async function setStatus(id: number, status: Status) {
  await (await database()).runAsync('UPDATE applications SET status = ? WHERE id = ?', status, id);
}

export async function remove(id: number) {
  await (await database()).runAsync('DELETE FROM applications WHERE id = ?', id);
}
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Values joined into the SQL text | Pass them with `?`. |
| Changing a table with no version step | Old installs keep the old shape. Add a step and raise the number. |
| Tokens in the database or plain storage | Use SecureStore. |

## Key takeaways

- Secrets in SecureStore.
- Records in SQLite.
- Plan for app updates that change tables.
