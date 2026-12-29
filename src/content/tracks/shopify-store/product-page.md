---
title: "The product page"
description: "Variants, stock and a clear buy button."
order: 6
section: "Module 2: Build the storefront"
minutes: 18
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

`app/products/[handle]/page.tsx` shows one product. The folder name `[handle]` takes the last part of the address.

```tsx
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { shopify } from '@/lib/shopify';
import { money, type Money } from '@/lib/money';
import { addToCart } from '@/app/actions';

export const revalidate = 60;

// Build none in advance: each page is saved after its first visit.
export async function generateStaticParams() {
  return [];
}

type Product = {
  title: string;
  description: string;
  featuredImage: { url: string; altText: string | null } | null;
  variants: { nodes: { id: string; title: string; availableForSale: boolean; price: Money }[] };
};

const PRODUCT = `
  query Product($handle: String!) {
    product(handle: $handle) {
      title
      description
      featuredImage { url altText }
      variants(first: 20) {
        nodes { id title availableForSale price { amount currencyCode } }
      }
    }
  }
`;

type Props = { params: Promise<{ handle: string }> };

async function getProduct(params: Props['params']) {
  const { handle } = await params;
  const { product } = await shopify<{ product: Product | null }>(PRODUCT, { handle });
  if (!product) notFound();
  return product;
}

// The page title and description that search results show.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params);
  return { title: product.title, description: product.description.slice(0, 155) };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params);
  const firstAvailable = product.variants.nodes.find((v) => v.availableForSale);
  const price = (firstAvailable ?? product.variants.nodes[0]).price;

  // The same facts again, in the form search engines read.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.featuredImage?.url,
    offers: {
      '@type': 'Offer',
      price: price.amount,
      priceCurrency: price.currencyCode,
      availability: firstAvailable ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <main className="product">
      {product.featuredImage && (
        <Image src={product.featuredImage.url} alt={product.featuredImage.altText ?? ''} width={600} height={600} />
      )}
      <div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <form action={addToCart}>
          <fieldset>
            <legend>Choose one</legend>
            {product.variants.nodes.map((v) => (
              <label key={v.id}>
                <input type="radio" name="variantId" value={v.id} disabled={!v.availableForSale} defaultChecked={v.id === firstAvailable?.id} required />
                {v.title}: {money(v.price)} {!v.availableForSale && '(sold out)'}
              </label>
            ))}
          </fieldset>
          <button type="submit" disabled={!firstAvailable}>
            {firstAvailable ? 'Add to cart' : 'Sold out'}
          </button>
        </form>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </main>
  );
}
```

It imports `addToCart`, which you write in the next lesson.

![A product page with a green T-shirt, its description, a list of sizes and colours with prices, and an Add to cart button](./images/product-page.png)

## Worth noticing

- `params` is a promise, so it is awaited.
- `generateStaticParams` with `revalidate` saves each page for up to a minute. Without it, the page is built on every visit.
- `notFound()` shows the 404 page for a wrong address.
- Sold out options are disabled and say so.
- The radio buttons are in a `fieldset` with a `legend`, so screen readers announce the group.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| Every product shows “not found” | The link must use the product’s `handle`, not its `id`. |
| Adding to the cart does nothing | The radios need `name="variantId"` inside the form. |
| A red error about `params` | Await it: `const { handle } = await params;`. |

## Key takeaways

- The variant is what people buy.
- Honest stock messages.
- Radios and labels work for everyone.
