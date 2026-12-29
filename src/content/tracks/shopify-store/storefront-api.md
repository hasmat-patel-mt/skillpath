---
title: "The Storefront API"
description: "Get a token and run your first query."
order: 3
section: "Module 1: Understand the parts"
minutes: 12
level: "Intermediate"
quiz:
  - question: "What language does the Storefront API use?"
    options: ["GraphQL","SQL","CSS"]
    answer: 0
    explain: "You ask for exactly the fields you need."
  - question: "Where must the private token live?"
    options: ["Only on your server","In the browser","In the page source"]
    answer: 0
    explain: "Anyone can read what reaches the browser."
  - question: "Why is a version number in the address?"
    options: ["The API changes on a schedule","It sets the price","It picks the theme"]
    answer: 0
    explain: "Update it on purpose."
task: "Get a token and fetch the shop name."
solution: |
  query { shop { name } }
---

In your store install the **Headless** channel, create a storefront, then under **Manage API access** open the Storefront API and copy the token.

The address has this shape, with the API version in it:

```text
https://YOUR-STORE.myshopify.com/api/2026-10/graphql.json
```

Server requests send the private token in `Shopify-Storefront-Private-Token`. Browser requests use the public token in `X-Shopify-Storefront-Access-Token`. For buyer traffic, Shopify also asks you to forward the visitor's IP in `Shopify-Storefront-Buyer-IP`.

Use the newest supported version from the [API reference](https://shopify.dev/docs/api/storefront).

## Key takeaways

- Private token on the server.
- One version, updated deliberately.
- Request only what you show.
