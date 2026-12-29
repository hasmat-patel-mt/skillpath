---
title: "Capstone: a small headless store"
description: "Browse, add to cart and check out."
order: 13
section: "Module 3: Launch"
minutes: 14
level: "Intermediate"
quiz:
  - question: "What proves the store works?"
    options: ["A test order from product to confirmation","A nice screenshot","The build passing"]
    answer: 0
    explain: "Walk the whole path."
  - question: "What should the README never contain?"
    options: ["Tokens or passwords","Setup steps","What you built"]
    answer: 0
    explain: "Use placeholders."
  - question: "Which states need showing?"
    options: ["Loading, empty, sold out and error","Only success","None"]
    answer: 0
    explain: "Shops meet all of them."
task: "Publish a store with a product list, product page, cart and checkout on a development store."
solution: |
  Checklist: keyboard, phone, sold out, empty cart, failed request
---

Use five to ten products. A development store is password protected, so share screenshots or a short video for your portfolio.

## Your files

```text
app/page.tsx                     product list
app/products/[handle]/page.tsx   product page
app/actions.ts                   add and remove
app/cart/page.tsx                cart and checkout link
app/sitemap.ts                   addresses for search
lib/shopify.ts                   requests to Shopify
lib/money.ts                     price formatting
```

## It is done when

1. The list shows products with prices
2. A wrong product address shows “not found”
3. Adding the same item twice shows quantity 2
4. Removing the last item shows an empty cart
5. A sold out option cannot be chosen
6. The checkout link opens
7. It all works with a keyboard and on a phone

## Key takeaways

- Finish the path to checkout.
- Label it as a practice store.
- Explain your choices.
