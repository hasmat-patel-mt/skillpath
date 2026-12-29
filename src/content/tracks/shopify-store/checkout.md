---
title: "Send the shopper to checkout"
description: "Use Shopify's checkout address."
order: 8
section: "Module 2: Build the storefront"
minutes: 8
level: "Intermediate"
quiz:
  - question: "Which field gives the checkout address?"
    options: ["checkoutUrl","payNow","cartImage"]
    answer: 0
    explain: "Read it from the cart."
  - question: "When should you read it?"
    options: ["When the shopper chooses to check out","Once when you build the site","Never"]
    answer: 0
    explain: "Ask at the moment of checkout."
  - question: "Should your site collect card numbers?"
    options: ["No","Yes","Only small amounts"]
    answer: 0
    explain: "Shopify handles payment."
task: "Add a checkout button and complete a test order in the development store."
solution: |
  query { cart(id: $id) { checkoutUrl } } -> redirect
---

```ts
const { cart } = await shopify<{ cart: { checkoutUrl: string } }>(
  `query Checkout($id: ID!) { cart(id: $id) { checkoutUrl } }`,
  { id: cartId },
);
redirect(cart.checkoutUrl);
```

Turn on Shopify's test payment option in the development store before placing a test order.

## Key takeaways

- Never touch card data.
- Test the whole path.
- Check what the shopper sees after paying.
