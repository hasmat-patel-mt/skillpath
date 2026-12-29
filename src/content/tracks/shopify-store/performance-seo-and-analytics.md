---
title: "Speed, search and measuring"
description: "Be found, load fast and know what happens."
order: 11
section: "Module 3: Launch"
minutes: 14
level: "Intermediate"
quiz:
  - question: "What should each product page have?"
    options: ["Its own title, description and real text","The same title as all others","No heading"]
    answer: 0
    explain: "Search needs to tell them apart."
  - question: "Do Shopify's theme analytics automatically cover your own front end?"
    options: ["Do not assume so, set up and test tracking","Yes, everything","Tracking is impossible"]
    answer: 0
    explain: "Browsing happens on your site."
  - question: "What comes before tracking people?"
    options: ["Consent where the law requires it","A larger banner image","Nothing"]
    answer: 0
    explain: "Privacy rules apply."
task: "Add titles, descriptions, a sitemap and one measured event: add to cart."
solution: |
  generateMetadata per product; sitemap.ts; event on add to cart after consent
---

Cache product data sensibly and refresh it when it changes. Add structured data that matches the page.

## A sitemap from your products

The product page already sets its title, description and structured data. Add `app/sitemap.ts` so search engines can find every product:

```ts
import type { MetadataRoute } from 'next';
import { shopify } from '@/lib/shopify';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await shopify<{ products: { nodes: { handle: string }[] } }>(
    'query { products(first: 250) { nodes { handle } } }',
  );
  const site = process.env.SITE_URL ?? 'http://localhost:3000';
  return [{ url: site }, ...products.nodes.map((p) => ({ url: `${site}/products/${p.handle}` }))];
}
```

Set `SITE_URL` to your real address on the host. A query returns at most 250 products, so a larger store needs to fetch them in pages. Next.js saves this file, so new products may not appear in it until the next deploy.

## Key takeaways

- Prices and stock must be current.
- Measure with consent.
- Test tracking before trusting it.
