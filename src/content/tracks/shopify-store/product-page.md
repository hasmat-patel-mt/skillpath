---
title: "The product page"
description: "Variants, stock and a clear buy button."
order: 6
section: "Module 2: Build the storefront"
minutes: 12
level: "Intermediate"
quiz:
  - question: "What is added to the cart?"
    options: ["A product variant","The product title","An image"]
    answer: 0
    explain: "Size and colour live on the variant."
  - question: "A variant is sold out. What should the button do?"
    options: ["Say so and be disabled","Add it anyway","Vanish without a word"]
    answer: 0
    explain: "Tell the shopper."
  - question: "What should the page address use?"
    options: ["The product handle","The cart secret","A token"]
    answer: 0
    explain: "Readable and stable."
task: "Build the page with a variant picker using labelled radio buttons."
solution: |
  <fieldset><legend>Size</legend> ... radios for each variant
  button disabled when availableForSale is false
---

Create `app/products/[handle]/page.tsx` and query one product with its variants: `id`, `title`, `availableForSale` and `price`.

Show the real price and stock of the chosen variant. Return a not found page for an unknown handle.

## Key takeaways

- The variant is what people buy.
- Honest stock messages.
- Radios and labels work for everyone.
