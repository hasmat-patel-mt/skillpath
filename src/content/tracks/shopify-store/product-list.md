---
title: "List the products"
description: "Query products and show them as cards."
order: 5
section: "Module 2: Build the storefront"
minutes: 11
level: "Intermediate"
quiz:
  - question: "What does first: 12 mean?"
    options: ["Return up to 12 items","Wait 12 seconds","Sort by 12"]
    answer: 0
    explain: "Use page information to load more."
  - question: "Which field links to a product page well?"
    options: ["handle","A random number","The image size"]
    answer: 0
    explain: "A readable part of the address."
  - question: "What should a product image have?"
    options: ["Alt text and a set size","Nothing","Only a border"]
    answer: 0
    explain: "Access and no layout jumps."
task: "Show twelve products with image, name and price, and a message when there are none."
solution: |
  if (!products.length) return <p>No products yet.</p>;
---

```tsx
const { products } = await shopify<{ products: { nodes: Product[] } }>(`
  query Products($first: Int!) {
    products(first: $first) {
      nodes {
        id
        title
        handle
        featuredImage { url altText }
        priceRange { minVariantPrice { amount currencyCode } }
      }
    }
  }
`, { first: 12 });
```

Format money with `Intl.NumberFormat` using the currency code, never by adding a symbol yourself. To show Shopify images with `next/image`, allow its image host in the Next.js config.

## Key takeaways

- Ask for what the card shows.
- Format prices by currency.
- Plan the empty and error states.
