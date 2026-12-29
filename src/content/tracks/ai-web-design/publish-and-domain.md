---
title: "Publish and connect a domain"
description: "From your computer to a live address."
order: 14
section: "Module 4: Launch and hand over"
minutes: 13
level: "Intermediate"
quiz:
  - question: "What should never be in your repository?"
    options: ["Passwords and secret keys","CSS files","Page text"]
    answer: 0
    explain: "Use environment settings on the host."
  - question: "What should you do before launch?"
    options: ["Check links, forms and the preview on a phone","Delete Git","Turn off HTTPS"]
    answer: 0
    explain: "Test the live preview, not only your computer."
  - question: "Who should own the domain?"
    options: ["Normally the client","Always you","Nobody"]
    answer: 0
    explain: "It avoids trouble later."
task: "Publish your site to a preview address, test it, then list the domain steps."
solution: |
  Push to Git, import the repository in the host
  Test the preview: links, form, phone
  Add domain, set the DNS records the host shows, check HTTPS
---

1. Run `npm run build` and fix errors
2. Push the project to a Git host
3. Import it into a host such as **Vercel** or **Netlify**
4. Test the preview address
5. Add the domain and set the DNS records the host shows

Check each host's free plan terms, especially for commercial sites.

## Worked example

Before you push:

```bash
npm run build
npm run preview
```

After the host has built it, on the preview address:

| Check | How |
|---|---|
| Every page opens | Click through, and try a wrong address |
| The form arrives | Send one real test |
| Phone width | Use your own phone |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Changing DNS before testing | Test the preview address first. |
| A secret key in front-end code | Keep it on a server. |
| Forgetting old addresses | Redirect them. |

## Key takeaways

- Preview before you go live.
- Keep a way to roll back.
- Write down who owns which account.
