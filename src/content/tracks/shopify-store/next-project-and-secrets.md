---
title: "The Next.js project"
description: "Environment variables and one function for every request."
order: 4
section: "Module 2: Build the storefront"
minutes: 16
level: "Intermediate"
quiz:
  - question: "Which variable name exposes a value to the browser in Next.js?"
    options: ["One starting with NEXT_PUBLIC_","Any lower case name","One ending in _SECRET"]
    answer: 0
    explain: "Never prefix the private token."
  - question: "Why one shared request function?"
    options: ["Errors and headers are handled in one place","It makes images","It is required by GraphQL"]
    answer: 0
    explain: "Less repetition, fewer mistakes."
  - question: "What should be in .gitignore?"
    options: [".env.local","package.json","app/page.tsx"]
    answer: 0
    explain: "Secrets stay out of Git."
task: "Create the project and the request function, then show the shop name on the home page."
solution: |
  const data = await shopify('query { shop { name } }');
---

## Create the project

```bash
npx create-next-app@latest my-shop
```

At the first question choose **No, customize settings**. Keep TypeScript and the App Router, and answer **No** to **Cache Components**.

Cache Components is on by default in new projects. With it on, pages that fetch data need extra setup, and the code in this course does not include it. If your project already has it, delete `cacheComponents` and `partialPrefetching` from `next.config.ts`.

## Settings for your store

Create `.env.local`. For your own store:

```text
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_PRIVATE_TOKEN=paste-it-here
```

Or, to practise on the test store, only this line:

```text
SHOPIFY_API_URL=https://mock.shop/api
```

## One function for every request

`lib/shopify.ts`:

```ts
// Your store's address, or Shopify's public test store while you practise.
const endpoint =
  process.env.SHOPIFY_API_URL ??
  `https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2026-10/graphql.json`;

export async function shopify<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = process.env.SHOPIFY_PRIVATE_TOKEN;
  if (token) headers['Shopify-Storefront-Private-Token'] = token;

  const res = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify({ query, variables }) });
  // A wrong token answers with plain text, so check the status before reading JSON.
  if (!res.ok) throw new Error(`Shopify request failed: ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(`Shopify query failed: ${json.errors[0].message}`);
  return json.data;
}
```

`lib/money.ts`:

```ts
export type Money = { amount: string; currencyCode: string };

// Never add a currency sign by hand: the store decides the currency.
export const money = ({ amount, currencyCode }: Money) =>
  new Intl.NumberFormat('en', { style: 'currency', currency: currencyCode }).format(Number(amount));
```

Keep these on the server. A variable whose name starts with `NEXT_PUBLIC_` is sent to the browser, so never use that prefix for the token. Before you commit, check that `.gitignore` covers `.env.local`.

New to Next.js? Take the Next.js course first.

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| `Shopify request failed: 401` | The token is wrong, or it is the public token. Copy the private one again. |
| `Shopify query failed: …` | A field name is wrong. The message says which one. |
| The address contains `undefined` | `.env.local` is missing or was added while the server ran. Restart it. |

## Key takeaways

- Secrets in environment variables.
- Check errors: GraphQL can fail with status 200.
- Never call this from a client component.
