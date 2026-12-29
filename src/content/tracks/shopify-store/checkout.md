---
title: "Send the shopper to checkout"
description: "Use Shopify's checkout address."
order: 8
section: "Module 2: Build the storefront"
minutes: 14
level: "Intermediate"
quiz:
  - question: "Which field gives the checkout address?"
    options: ["checkoutUrl","payNow","cartImage"]
    answer: 0
    explain: "Read it from the cart."
  - question: "When should you read it?"
    options: ["When the shopper is on the cart page, about to pay","Once when you build the site","Never"]
    answer: 0
    explain: "Ask at the moment of checkout."
  - question: "Should your site collect card numbers?"
    options: ["No","Yes","Only small amounts"]
    answer: 0
    explain: "Shopify handles payment."
task: "Add a checkout button and complete a test order in the development store."
solution: |
  query { cart(id: $id) { checkoutUrl } } -> link to it
---

The cart page lists what is in the cart and links to Shopify’s checkout. Create `app/cart/page.tsx`:

```tsx
import Link from 'next/link';
import { cookies } from 'next/headers';
import { shopify } from '@/lib/shopify';
import { money, type Money } from '@/lib/money';
import { removeLine } from '@/app/actions';

type Cart = {
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money };
  lines: { nodes: { id: string; quantity: number; merchandise: { title: string; product: { title: string } } }[] };
};

const CART = `
  query Cart($id: ID!) {
    cart(id: $id) {
      checkoutUrl
      totalQuantity
      cost { subtotalAmount { amount currencyCode } }
      lines(first: 100) {
        nodes {
          id
          quantity
          merchandise { ... on ProductVariant { title product { title } } }
        }
      }
    }
  }
`;

export default async function CartPage() {
  const cartId = (await cookies()).get('cartId')?.value;
  const cart = cartId ? (await shopify<{ cart: Cart | null }>(CART, { id: cartId })).cart : null;

  if (!cart?.lines.nodes.length) {
    return (
      <main>
        <h1>Your cart is empty</h1>
        <Link href="/">See the products</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>Your cart ({cart.totalQuantity})</h1>
      <ul className="cart">
        {cart.lines.nodes.map((line) => (
          <li key={line.id}>
            <span>
              {line.merchandise.product.title}, {line.merchandise.title} × {line.quantity}
            </span>
            <form action={removeLine}>
              <input type="hidden" name="lineId" value={line.id} />
              <button type="submit">Remove</button>
            </form>
          </li>
        ))}
      </ul>
      <p className="price">Subtotal {money(cart.cost.subtotalAmount)}</p>
      <a className="button" href={cart.checkoutUrl}>
        Go to checkout
      </a>
    </main>
  );
}
```

![A cart page with one T-shirt, a Remove button, the subtotal and a Go to checkout button](./images/cart-page.png)

The page reads the cart cookie, so Next.js builds it fresh for each visitor. `checkoutUrl` comes from the same query, at the moment the shopper is ready to pay. Shopify takes the payment, so card details never reach your site.

In your own development store, turn on Shopify’s test payment option, then place a test order and check the confirmation page.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| The cart is empty after adding | The cookie was not set. Check the browser’s cookie list for `cartId`. |
| Checkout asks for a password | Development stores are password protected. Enter the store password. |

## Key takeaways

- Never touch card data.
- Test the whole path.
- Check what the shopper sees after paying.
