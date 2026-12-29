---
title: "Web security basics"
description: "Avoid the mistakes that let attackers in through the page."
order: 9
minutes: 17
level: "Intermediate"
quiz:
  - question: "What is cross-site scripting?"
    options: ["Someone else's code running in your page", "A style sheet loaded from another site", "A link that opens in a new browser tab"]
    answer: 0
    explain: "It usually happens when input is inserted as markup."
  - question: "What does CORS control?"
    options: ["Which other sites may read your responses", "Which users are allowed to sign in", "How quickly the server has to reply"]
    answer: 0
    explain: "It is enforced by browsers and does not replace sign-in."
  - question: "Is a secret safe in front-end code?"
    options: ["No, anyone can read it", "Yes, if the file is minified", "Yes, if the site uses HTTPS"]
    answer: 0
    explain: "Everything sent to the browser can be inspected."
task: "Find every place in a project of yours that uses innerHTML. Decide whether the value can come from a user, and change it if it can."
solution: |
  element.textContent = value;            // for plain text
  // If you really must accept HTML, clean it with a maintained
  // sanitiser library before inserting it.
---

The browser trusts your page. Attackers try to borrow that trust.

## Cross-site scripting

```js
// Unsafe: input such as <img src=x onerror="..."> would run
list.innerHTML += `<li>${name}</li>`;

// Safe
const li = document.createElement('li');
li.textContent = name;
list.append(li);
```

## Headers that help

```text
Content-Security-Policy: default-src 'self'; img-src 'self' data:
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
```

A **Content Security Policy** limits where scripts and other files may come from, which blunts many attacks.

## Also know

- **CORS:** the server lists which origins may read its replies. Do not use `*` with private data.
- **CSRF:** another site makes your browser send a request. `SameSite` cookies and tokens defend against it.
- **Dependencies:** run `npm audit` and keep packages current.

The [OWASP Top Ten](https://owasp.org/www-project-top-ten/) is the list to read next.

## Worked example

Watch typed text run as code, then stop it. Save as `xss.html` and open it:

```html
<!doctype html>
<title>safe</title>
<ul><li id="safe"></li><li id="unsafe"></li></ul>
<script>
  const typed = '<img src="x" onerror="document.title = \'the typed text ran as code\'">';
  document.querySelector('#safe').textContent = typed;  // shown as text
  document.querySelector('#unsafe').innerHTML = typed;  // never do this
</script>
```

The tab title changes: the `innerHTML` line ran what was “typed”. The `textContent` line only shows it. Now send this header with the page and reload:

```text
Content-Security-Policy: default-src 'self'; img-src 'self' data:
```

The title stays `safe`, because inline code is no longer allowed. The policy also blocks the page’s own inline script, so real sites keep scripts in files.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Building HTML from user text | Use `textContent` and `createElement`. |
| A key in front-end code | Anyone can read it. Keep it on the server. |
| Relying on a policy alone | It is a second line of defence, not the first. |

## Key takeaways

- Never insert untrusted input as markup.
- No secrets in the browser.
- The server checks every request.
