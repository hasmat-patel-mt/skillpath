---
title: "The cart"
description: "Create a cart, add lines and remember it."
order: 7
section: "Module 2: Build the storefront"
minutes: 13
level: "Intermediate"
quiz:
  - question: "Which mutation starts a cart?"
    options: ["cartCreate","cartPaint","productDelete"]
    answer: 0
    explain: "You can pass the first lines."
  - question: "How should you treat the cart ID?"
    options: ["As a secret","As public text","As a CSS class"]
    answer: 0
    explain: "It contains a key to that cart."
  - question: "What must you read after a mutation?"
    options: ["userErrors and warnings","Only the time","Nothing"]
    answer: 0
    explain: "A request can succeed and still not do what you asked."
task: "Add to cart with a server action, store the cart ID in a cookie and show the count."
solution: |
  no cookie -> cartCreate and set cookie
  cookie -> cartLinesAdd
  cookie cart expired -> create a new one
---

```ts
const CART_ADD = `
  mutation Add($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { id totalQuantity }
      userErrors { field message }
    }
  }
`;

await shopify(CART_ADD, { cartId, lines: [{ merchandiseId: variantId, quantity: 1 }] });
```

`cartCreate` starts a cart and `cartLinesUpdate` changes quantities. Keep the ID in an HTTP only cookie.

## Key takeaways

- One cart per shopper.
- Handle errors and expired carts.
- Show clear feedback after adding.
