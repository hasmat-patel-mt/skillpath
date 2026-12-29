---
title: "Security and sign-in"
description: "Protect tokens, traffic and the user's data."
order: 14
minutes: 14
level: "Advanced"
quiz:
  - question: "Can a secret stay hidden inside an app bundle?"
    options: ["No, it can be extracted","Yes, if it is compiled","Yes, on iPhones only"]
    answer: 0
    explain: "Keep secrets on your server."
  - question: "Who decides whether a user may see a record?"
    options: ["The server","The app screen","The phone's settings"]
    answer: 0
    explain: "The app can be modified."
  - question: "What should traffic use?"
    options: ["HTTPS","Plain HTTP","Text messages"]
    answer: 0
    explain: "It protects data on the network."
task: "List every piece of personal data your app stores, where it is, and when it is deleted."
solution: |
  token: SecureStore, removed on sign out. notes: SQLite, removed with the account.
---

An app runs on a device you do not control.

- Store tokens in **SecureStore**, and remove them on sign out.
- Use HTTPS for every request.
- Keep API keys with real power on your server.
- For sign-in with another service, use the system browser flow with PKCE, for example through `expo-auth-session`.
- Ask only for permissions you need.
- Do not log personal data.

Stores require a privacy policy and truthful data declarations, and apps with accounts must let users delete them.

## Worked example

Keep the sign-in token in the phone’s secure store, and drop it when the server says it has ended:

`lib/session.ts`:

```ts
import * as SecureStore from 'expo-secure-store';

export const saveToken = (token: string) => SecureStore.setItemAsync('token', token);
export const signOut = () => SecureStore.deleteItemAsync('token');

export async function authorisedFetch(url: string, options: RequestInit = {}) {
  const token = await SecureStore.getItemAsync('token');
  const response = await fetch(url, { ...options, headers: { ...options.headers, Authorization: `Bearer ${token}` } });
  if (response.status === 401) await signOut(); // the token has expired or been cancelled
  return response;
}
```

SecureStore is for phones. It is not available when the app runs on the web.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Tokens in AsyncStorage | Use SecureStore. |
| Hiding a button instead of checking on the server | The server must enforce access. |
| No way to delete an account | The stores require one. |

## Key takeaways

- The bundle is public.
- The server enforces access.
- Collect less.
