---
title: "Publish and hand over"
description: "Go live and leave the client able to edit."
order: 12
section: "Module 4: Launch"
minutes: 13
level: "Intermediate"
quiz:
  - question: "Where can you review before using the real domain?"
    options: ["The staging address Webflow provides","Only on paper","The client's email"]
    answer: 0
    explain: "Test there first."
  - question: "What does a custom domain usually need?"
    options: ["A paid site plan and DNS settings","Nothing","A new theme"]
    answer: 0
    explain: "Check the current plans."
  - question: "What should the client receive?"
    options: ["Access, editing guide and who pays which plan","Only a link","Your password"]
    answer: 0
    explain: "No surprises later."
task: "Publish to staging, test, then write a handover note."
solution: |
  Forms tested, redirects set, owner accounts, plan costs, editing steps
---

Test forms, links and phones on the staging address. Add the domain, set redirects for old pages and show the client how to edit.

## Worked example

Find broken links on the staging site. Open a page, then paste this in the console:

```js
(async () => {
  const links = [...document.querySelectorAll('a[href]')]
    .map((a) => a.href.split('#')[0])
    .filter((url) => url.startsWith(location.origin));
  const unique = [...new Set(links)];

  for (const url of unique) {
    const response = await fetch(url, { method: 'HEAD' });
    if (!response.ok) console.log(response.status, url);
  }
  console.log(`checked ${unique.length} pages on this site`);
})();
```

On a test page with one missing address it printed the 404 and then how many pages it checked. It checks only the links on the open page, so run it on each main page.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Old addresses with no redirect | Add them before launch. |
| An untested form | Send a real message. |
| Handover with no editing guide | Show them, and write it down. |

## Key takeaways

- Client owns the accounts.
- Old links should still work.
- Write down running costs.
