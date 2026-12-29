---
title: "What a headless store is"
description: "Your own front end, Shopify behind it."
order: 1
section: "Module 1: Understand the parts"
minutes: 10
level: "Beginner"
quiz:
  - question: "In a headless store, what does Shopify handle?"
    options: ["Products, stock, checkout and orders","Only the fonts","Your page layout"]
    answer: 0
    explain: "You build the pages that shoppers browse."
  - question: "When is a normal Shopify theme the better choice?"
    options: ["When the shop needs no special front end","Never","Only for large companies"]
    answer: 0
    explain: "Themes are quicker and cheaper to keep."
  - question: "Who hosts the checkout in this course?"
    options: ["Shopify","Your Next.js server","The shopper"]
    answer: 0
    explain: "You send the shopper to the checkout address."
task: "Describe a shop where headless makes sense and one where a theme is enough."
solution: |
  Headless: a brand with rich stories and a custom product builder
  Theme: a small shop with twenty products
---

A **headless** store splits the job: Shopify keeps the products and takes payment, and your site, built here with **Next.js**, shows them.

## Trade off

You get full control of design and speed. You also own more code, and some Shopify apps expect a theme.

## What happens when someone shops

| Step | Who does it |
|---|---|
| The visitor opens your product page | Your Next.js site |
| Your server asks for the product | Storefront API |
| The visitor adds it to the cart | Your server asks Shopify to change the cart |
| The visitor pays | Shopify’s checkout |
| The order appears for the owner | Shopify admin |

Notice that the browser never talks to Shopify with your private token, and card details never touch your code.

## Key takeaways

- Choose headless for a reason.
- Checkout stays with Shopify.
- Tell clients about the upkeep.
