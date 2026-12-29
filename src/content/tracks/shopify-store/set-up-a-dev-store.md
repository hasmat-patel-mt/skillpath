---
title: "Set up a development store"
description: "A free place to build and test."
order: 2
section: "Module 1: Understand the parts"
minutes: 12
level: "Beginner"
quiz:
  - question: "Can a development store take real payments?"
    options: ["No","Yes, always","Only on weekends"]
    answer: 0
    explain: "It is for building and testing."
  - question: "Where do you create one?"
    options: ["In the Shopify Dev Dashboard or with the Shopify CLI","In Figma","In your CSS"]
    answer: 0
    explain: "You need a Partner account or developer permissions."
  - question: "Can the store address be changed later?"
    options: ["No, choose the name carefully","Yes, any time","Only by email"]
    answer: 0
    explain: "The name sets the myshopify.com address."
task: "Create a development store with test data and add one product of your own with a photo."
solution: |
  Dev Dashboard -> Stores -> Create store -> Dev
  or: shopify store create dev --name "my-test-shop" --demo-data
---

You need a free Shopify **Partner** account, or a store where you have developer permissions.

In the [Dev Dashboard](https://dev.shopify.com/dashboard/) choose **Stores**, **Create store** and the **Dev** type. With the Shopify CLI:

```bash
shopify store create dev --name "my-test-shop" --demo-data
```

Development stores are password protected and cannot become live stores. See [Shopify's guide](https://shopify.dev/docs/apps/build/dev-dashboard/development-stores).

## No store yet? Practise on the test store

[mock.shop](https://mock.shop) is Shopify’s public demo store. It needs no account or token, and you can browse products and make carts. Put this in a file named `.env.local` in your project:

```text
SHOPIFY_API_URL=https://mock.shop/api
```

The code in this course uses that address when it is set, and your own store when it is not. You need your own development store for test orders.

## Key takeaways

- Practise on test data.
- A dev store is not the client's store.
- Plan how the real store will be set up.
