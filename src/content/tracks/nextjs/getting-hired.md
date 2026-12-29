---
title: "Getting hired: from HTML developer to Next.js developer"
description: "Explain your choices with a real app."
order: 20
minutes: 15
level: "Intermediate"
quiz:
  - question: "What is a strong interview answer about rendering?"
    options: ["Choose per page and say why","Always render in the browser","Use whatever is the default"]
    answer: 0
    explain: "Reasons show understanding."
  - question: "What should you know about old projects?"
    options: ["The Pages Router still exists","Old code never needs reading","Every app uses the newest way"]
    answer: 0
    explain: "Many jobs maintain existing apps."
  - question: "Why mention your HTML background?"
    options: ["Semantics and accessibility count","It replaces knowing React well","Next needs no JavaScript at all"]
    answer: 0
    explain: "It is a real strength."
task: "Explain aloud what happens when someone opens a page of your app."
solution: |
  proxy, then server components, cached parts, streamed parts, then client scripts attach.
---

## Questions to practise

- Server or client component, and why?
- How does caching work here, and how does data refresh?
- How do you protect a Server Action?
- What is streaming for?
- What changed in recent versions? `proxy`, asynchronous `params` and `'use cache'`.
- How would you find why a page is slow?

## Show

A live app, its repository and a short note on one hard problem.

## Keep current

Next.js changes often. Check the [official docs](https://nextjs.org/docs) before trusting an older tutorial or an AI answer.

## Answer with your own code

| Question | Point to |
|---|---|
| Server or client component? | `reveal.tsx` beside the page that uses it |
| What is cached? | `lib/stats.ts` and `updateTag` |
| How is an action protected? | `requireUser()` and `parseJob()` in `actions.ts` |
| What is streaming for? | `summary.tsx` |
| What surprised you? | Something that only showed in a production build |

## Key takeaways

- Show a working app.
- Explain trade-offs.
- Check versions.
