---
title: "Launch and hand over"
description: "From test store to the client's real shop."
order: 12
section: "Module 3: Launch"
minutes: 13
level: "Intermediate"
quiz:
  - question: "Who should own the live store and domain?"
    options: ["The client","The developer","A random account"]
    answer: 0
    explain: "Keep access with the owner."
  - question: "What must be replaced at launch?"
    options: ["Test store address and tokens with live ones","The fonts","Git"]
    answer: 0
    explain: "Set them on the host."
  - question: "Who decides legal pages and tax settings?"
    options: ["The client with qualified advice","The designer alone","Nobody"]
    answer: 0
    explain: "Do not guess legal matters."
task: "Write a launch checklist and a handover note."
solution: |
  Live tokens set, payments tested, domain connected, policies linked,
  client can add a product, support and update plan agreed
---

Set up the real store, connect payments, set environment variables on the host, connect the domain and place a real small order, then refund it with the client's agreement.

## Settings on the live host

| Setting | Live value |
|---|---|
| `SHOPIFY_STORE_DOMAIN` | The client’s `.myshopify.com` address |
| `SHOPIFY_PRIVATE_TOKEN` | A token from the client’s store |
| `SHOPIFY_API_URL` | Remove it, or the site will sell test products |
| `SITE_URL` | The public address, for the sitemap |

## Key takeaways

- A checklist beats memory.
- Agree who updates the API version.
- Show the client the admin.
