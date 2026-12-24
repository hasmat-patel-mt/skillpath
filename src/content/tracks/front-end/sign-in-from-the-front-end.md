---
title: "Sign-in from the front end"
description: "Know the common methods and what the browser should hold."
order: 10
minutes: 11
level: "Intermediate"
quiz:
  - question: "What is OAuth used for in a sign-in button?"
    options: ["Letting another service confirm who you are", "Saving your password inside the web page", "Encrypting the style sheets of the site"]
    answer: 0
    explain: "Your app never sees the other service's password."
  - question: "Why avoid keeping tokens in localStorage?"
    options: ["Any script on the page can read them", "It is cleared every time you scroll", "It can only hold numbers and dates"]
    answer: 0
    explain: "An HttpOnly cookie is out of reach of scripts."
  - question: "What does hiding an admin button achieve?"
    options: ["Tidier screens, but no protection", "Full protection of the admin data", "Encryption of the admin requests"]
    answer: 0
    explain: "Only the server can enforce permissions."
task: "Sign in to any site, open the storage panel of your browser tools and look at its cookies. Note which have HttpOnly, Secure and SameSite."
solution: |
  A good session cookie: HttpOnly, Secure, SameSite=Lax or Strict,
  with a limited lifetime.
---

The front end collects credentials and shows the result. The server decides who you are.

## Common methods

| Method | How it works |
|---|---|
| Session cookie | The server stores the session and the browser holds its ID |
| Token (JWT) | A signed token the server can check without storing it |
| OAuth / OpenID Connect | Another service confirms the identity |
| SSO | One company sign-in for many apps |
| Passkeys | A key on your device replaces the password |

For a browser app using OAuth, use the **authorization code flow with PKCE**.

## In your code

```js
const response = await fetch('/api/me', { credentials: 'include' });
if (response.status === 401) location.assign('/sign-in');
```

## Prefer not to build it yourself

Use your framework's library or a trusted identity service. If you want to see how it works underneath, read [checkpoint 7 of the Full stack course](/courses/full-stack/sign-in-passwords-and-tokens/).

## Key takeaways

- The server enforces, the page displays.
- Cookies with HttpOnly, Secure and SameSite.
- Use proven libraries.
