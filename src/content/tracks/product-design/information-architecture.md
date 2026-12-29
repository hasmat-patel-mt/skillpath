---
title: "Information architecture and flows"
description: "Organise content so people find things."
order: 8
minutes: 14
level: "Beginner"
quiz:
  - question: "What is a site map?"
    options: ["How pages are organised and linked","The route a user takes to the office","A picture of where clicks happen"]
    answer: 0
    explain: "It shows structure."
  - question: "What is card sorting used for?"
    options: ["Learning how people group content","Choosing colours for each section","Testing how fast a page loads"]
    answer: 0
    explain: "Let users' groupings guide your navigation."
  - question: "What should a user flow include?"
    options: ["Decisions and error paths","Only the successful route","Only the final screen"]
    answer: 0
    explain: "Real people take wrong turns."
task: "Draw the flow for resetting a password, including the wrong email and expired link cases."
solution: |
  Enter email -> same message whether or not it exists -> email link
  Link expired? offer to send again -> set password -> signed in
---

People cannot use what they cannot find.

## Structure

- Group content the way **users** think, not the way your company is organised.
- Name things with their words.
- Keep navigation short and predictable.
- Offer search when there is a lot.

A **site map** shows the structure. **Card sorting** helps you discover it, and a **tree test** checks whether people can find items in it.

## Flows

A **user flow** shows the path through screens. A **task flow** shows one task in detail.

```text
Open booking -> choose date -> rooms free?
   no  -> suggest other dates
   yes -> choose room -> confirm -> done
```

Include empty, error and cancelled paths. That is where most design work hides.

## Worked example

Where the checklist lives:

```text
Home
  Find a home
  My application
    About you
    Documents        <- the checklist
    Review and send
  Help
```

The task, including what goes wrong:

```text
Open Documents -> anything missing?
  no  -> Review and send
  yes -> Add photo -> did the upload work?
           yes -> tick it -> anything missing?
           no  -> say why, keep the photo, offer to retry

Leave at any point -> saved, with a link to come back
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Organising by office departments | Use the groups and words tenants use. |
| Drawing only the happy path | Add failure, leaving and returning. |
| Hiding the main task three levels down | Put it where people already are. |

## Key takeaways

- Organise by the user's words.
- Draw the unhappy paths.
- Test findability before visuals.
