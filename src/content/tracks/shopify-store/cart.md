---
title: "The cart"
description: "Create a cart, add lines and remember it."
order: 7
section: "Module 2: Build the storefront"
minutes: 20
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

Changes to the cart run on the server, in functions a form can call. Create `app/actions.ts`:

```ts
'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { shopify } from '@/lib/shopify';

const CART_CREATE = `
  mutation Create($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart { id }
      userErrors { message }
      warnings { message }
    }
  }
`;

const CART_ADD = `
  mutation Add($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { id }
      userErrors { message }
      warnings { message }
    }
  }
`;

const CART_REMOVE = `
  mutation Remove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { id }
      userErrors { message }
      warnings { message }
    }
  }
`;

type Message = { message: string };
type Result = { cart: { id: string } | null; userErrors: Message[]; warnings: Message[] };

// Shopify can answer without an error and still refuse part of a request.
function check({ userErrors, warnings }: Result) {
  if (userErrors.length) throw new Error(userErrors[0].message);
  // For example: not enough stock. In a real store, show these to the shopper.
  for (const warning of warnings) console.warn(warning.message);
}

export async function addToCart(formData: FormData) {
  // Anyone can post to a server function, so check what arrived.
  const variantId = formData.get('variantId');
  if (typeof variantId !== 'string' || !variantId.startsWith('gid://shopify/ProductVariant/')) {
    throw new Error('Choose a product option.');
  }
  const lines = [{ merchandiseId: variantId, quantity: 1 }];

  const jar = await cookies();
  let cartId = jar.get('cartId')?.value;

  if (cartId) {
    const { cartLinesAdd } = await shopify<{ cartLinesAdd: Result }>(CART_ADD, { cartId, lines });
    // An old cart can expire. Start a new one instead of failing.
    if (!cartLinesAdd.cart) cartId = undefined;
    else check(cartLinesAdd);
  }

  if (!cartId) {
    const { cartCreate } = await shopify<{ cartCreate: Result }>(CART_CREATE, { lines });
    check(cartCreate);
    if (!cartCreate.cart) throw new Error('Could not start a cart.');
    jar.set('cartId', cartCreate.cart.id, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 14,
    });
  }

  revalidatePath('/cart');
  redirect('/cart');
}

export async function removeLine(formData: FormData) {
  const lineId = formData.get('lineId');
  const cartId = (await cookies()).get('cartId')?.value;
  if (!cartId || typeof lineId !== 'string') return;

  await shopify(CART_REMOVE, { cartId, lineIds: [lineId] });
  revalidatePath('/cart');
}
```

## What it does

1. Checks the value from the form, because anyone can send a request to a server function
2. Adds to the cart named in the cookie, or starts a new one
3. Starts again if the old cart has expired
4. Reads `userErrors` and `warnings`, because a request can succeed and still not do what you asked
5. Remembers the cart in a cookie that page scripts cannot read. The cart ID holds a secret key, so treat it as a secret
6. Shows the cart page

`cartLinesUpdate` changes a quantity, if you want plus and minus buttons.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| An error when setting the cookie | Cookies can be set in a server function or route handler, not while a page renders. |
| A new cart on every click | The cookie name differs between reading and writing. |
| The item is not added, with no error | Read `userErrors` and `warnings`: Shopify explains there. |

## Key takeaways

- One cart per shopper.
- Handle errors and expired carts.
- Show clear feedback after adding.
