---
title: "List the products"
description: "Query products and show them as cards."
order: 5
section: "Module 2: Build the storefront"
minutes: 18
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

## The page

Replace `app/page.tsx`:

```tsx
import Image from 'next/image';
import Link from 'next/link';
import { shopify } from '@/lib/shopify';
import { money, type Money } from '@/lib/money';

// Prices and stock change: rebuild this page at most once a minute.
export const revalidate = 60;

type Product = {
  id: string;
  title: string;
  handle: string;
  featuredImage: { url: string; altText: string | null } | null;
  priceRange: { minVariantPrice: Money };
};

const PRODUCTS = `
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
`;

export default async function Home() {
  const { products } = await shopify<{ products: { nodes: Product[] } }>(PRODUCTS, { first: 12 });

  if (!products.nodes.length) {
    return (
      <main>
        <p>No products yet.</p>
      </main>
    );
  }

  return (
    <main>
      <h1>Products</h1>
      <ul className="grid">
        {products.nodes.map((p) => (
          <li key={p.id}>
            <Link href={`/products/${p.handle}`}>
              {p.featuredImage && (
                <Image src={p.featuredImage.url} alt={p.featuredImage.altText ?? ''} width={400} height={400} />
              )}
              <span>{p.title}</span>
              <span className="price">From {money(p.priceRange.minVariantPrice)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

## Allow Shopify’s images

In `next.config.ts`, list the host that images come from:

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.shopify.com' }],
  },
};

export default nextConfig;
```

## A little styling

Add this to the end of `app/globals.css`. It styles all the pages in this course:

```css
body { margin: 0; font-family: system-ui, sans-serif; color: #17191f; background: #fff; }
main { max-width: 64rem; margin: 0 auto; padding: 1.5rem; }
h1 { font-size: 1.75rem; font-weight: 700; margin-bottom: 1rem; }
.grid { display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr)); }
.grid a { display: grid; gap: 0.25rem; }
.grid img, .product img { width: 100%; height: auto; border-radius: 0.5rem; background: #f3f4f6; }
.price { font-weight: 700; }
.product { display: grid; gap: 2rem; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); align-items: start; }
fieldset { max-height: 15rem; overflow-y: auto; margin: 1rem 0; padding: 0.75rem 1rem; border: 1px solid #d1d5db; border-radius: 0.5rem; }
main > p { margin-block: 1rem; }
label { display: flex; gap: 0.5rem; padding-block: 0.35rem; }
button, .button { display: inline-block; padding: 0.7rem 1.4rem; border: 0; border-radius: 0.5rem; background: #17191f; color: #fff; font-weight: 600; cursor: pointer; }
button:disabled { background: #9ca3af; cursor: not-allowed; }
.cart li { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: 0.75rem; border-bottom: 1px solid #e5e7eb; }
```

## What you should see

![A grid of clothing products from the test store, each with a picture, name and starting price](./images/product-list.png)

The picture shows the test store’s products with these styles.

If a request fails, Next.js shows its own error page. Add `app/error.tsx`, a client component, to show your own message.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| An error about the image host | Add `remotePatterns` as above, then restart the server. |
| Prices or products look old | The page is reused for 60 seconds, set by `revalidate`. |
| An error about data outside `<Suspense>` | Cache Components is still on. See the project lesson. |

## Key takeaways

- Ask for what the card shows.
- Format prices by currency.
- Plan the empty and error states.
