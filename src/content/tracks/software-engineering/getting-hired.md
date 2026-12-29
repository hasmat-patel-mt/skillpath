---
title: "Getting hired: from HTML developer to software engineer"
description: "Turn your experience and your capstone into interviews, and prepare for them."
order: 13
minutes: 17
level: "Intermediate"
quiz:
  - question: "How should a résumé line about past work read?"
    options: ["What you owned, for whom and what changed", "Every technology that you have ever opened", "The duties copied from the job advert"]
    answer: 0
    explain: "A result you can talk about says more than a list of tools."
  - question: "You are stuck during a live coding task. What do you do?"
    options: ["Say what you know and what you are checking", "Stay silent until the answer comes to you", "Change code quickly and hope it passes"]
    answer: 0
    explain: "Interviewers assess how you think, and can help if they can follow it."
  - question: "You have not used a tool the advert asks for. What is the best answer?"
    options: ["Say so, and relate it to something you have used", "Claim some experience and learn it later", "Say the tool is not really needed for the job"]
    answer: 0
    explain: "An honest answer with a comparison shows how you learn."
task: "Without an assistant and in under 20 minutes, write debounce(fn, ms): calls made close together run fn once, after the last one, with its arguments."
solution: |
  function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    return (...args: A) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), ms);
    };
  }
  // Say aloud: each call cancels the waiting one, so only the last survives.
  // Use it for a search box, so you do not send a request per key press.
---

## Say what you bring

Your years count. Write them in the language of the job you want:

| Instead of | Write |
|---|---|
| Built HTML pages from designs | Owned the front end of a site or product, and what it did for its users |
| Fixed browser issues | Debugged production problems, with one example |
| Worked with clients | Turned unclear requests into agreed, shipped work |
| Made pages accessible | Met an accessibility standard, and how you checked |
| Helped new joiners | Reviewed work and mentored developers |

Only claim what you can talk about for five minutes.

## Aim at the right roles

Your seniority in HTML work does not carry over to the title by itself. Good first targets are front-end engineer, full-stack engineer and product engineer, where interface depth is a real advantage. A move inside your current company is often the easiest first step.

## The usual rounds

| Round | What it tests | Prepare by |
|---|---|---|
| Screening call | Why this move, and whether you can explain it | A one-minute story |
| Coding | Functions, lists, objects, async | Daily short exercises from an empty file |
| Front end | HTML, CSS, accessibility, React | Building a form and a list, live |
| Design | A small system end to end | Sketching your capstone and its weak points |
| Past work | Judgement and teamwork | Four true stories |

## Questions to practise aloud

- **What happens when you open a web address?** The name is looked up, a secure connection is made, a request is sent, the server answers, and the browser builds the page and loads what it needs.
- **What is the difference between `==` and `===`?** `===` compares type and value; `==` converts types first.
- **Where do you check permissions?** On the server, for every request.
- **A page is slow. What do you do?** Measure first, find the largest cost, change one thing, measure again.
- **Tell me about a mistake.** What happened, what you did, and what you changed so it would not recur.

## Know your basics

Be comfortable with lists and maps, searching and sorting, and why a loop inside a loop slows down as data grows. Some employers ask harder puzzle questions; their advert or recruiter will usually tell you, and you can prepare for those separately.

## Answer with your own work

| Question | Show |
|---|---|
| How do you know it works? | The privacy test |
| How would you find a bug? | The steps you took on a real one |
| Where are permissions checked? | The query with the owner in it |
| How do you release safely? | The pipeline and `smoke.mjs` |

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Listing technologies | Tell one story well. |
| Pretending to know | Say how you would find out. |
| No questions for them | Ask how they release and review. |

## Key takeaways

- Translate your experience, honestly.
- Practise out loud and without help.
- Apply when the capstone is done, not when you feel you know everything.
