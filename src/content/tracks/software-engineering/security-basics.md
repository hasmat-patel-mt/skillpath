---
title: "Security basics"
description: "The habits that prevent the common, serious mistakes."
order: 10
minutes: 14
level: "Intermediate"
quiz:
  - question: "Where must permission checks happen?"
    options: ["On the server, for every request", "In the browser, before the click", "In the page, by hiding the button"]
    answer: 0
    explain: "Anyone can call your API directly, without your page."
  - question: "How should passwords be stored?"
    options: ["As a slow, salted hash", "Encrypted with a key in the code", "As plain text in a private table"]
    answer: 0
    explain: "Better still, use a trusted sign-in service or library."
  - question: "Text from a user is shown on a page. What protects other visitors?"
    options: ["Escaping it when it is displayed", "Asking users to be well behaved", "Limiting it to a short length"]
    answer: 0
    explain: "Without escaping, the text can run as a script in their browser."
task: "An endpoint GET /invoices/:id returns any invoice to any signed-in user. Describe the flaw and write the fix in one query."
solution: |
  Flaw: it checks who you are, not whether the invoice is yours.

  SELECT * FROM invoices WHERE id = $1 AND account_id = $2;
  -- $2 comes from the session, never from the request.
  -- No row: answer 404.
---

Assume every input is hostile until checked.

## The list to remember

| Risk | Defence |
|---|---|
| Injection | Parameterised queries, no shell strings |
| Scripts in pages | Escape output; let the framework do it |
| Broken access control | Check ownership on the server every time |
| Stolen passwords | Trusted sign-in library, two-step sign-in |
| Leaked secrets | Environment or secret store, never Git |
| Old dependencies | Update regularly and read advisories |

## Least privilege

Give each part only the access it needs. A service that only reads should not be able to delete.

## Fail safely

Show users a plain message. Keep the detail in your logs, and keep passwords and tokens out of them.

## Worked example

The check behind “broken access control”. Wrong and right:

```ts
// wrong: any signed-in person can read any request
db.prepare('SELECT * FROM requests WHERE id = ?').get(id);

// right: the owner is part of the question
db.prepare('SELECT * FROM requests WHERE id = ? AND user_id = ?').get(id, userId);
```

Answer 404, not 403, so the reply does not reveal that the request exists. The privacy test in the testing lesson is how you keep it that way.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Hiding the button instead of checking | Check on the server. |
| Secrets in the repository | Use the environment. |
| Detailed errors shown to users | Log detail, show a plain message. |

## Key takeaways

- Check permissions on the server.
- Use proven libraries for sign-in and cryptography.
- Secrets never go in the repository.
