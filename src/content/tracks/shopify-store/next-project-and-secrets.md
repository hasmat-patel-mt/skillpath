---
title: "The Next.js project"
description: "Environment variables and one function for every request."
order: 4
section: "Module 2: Build the storefront"
minutes: 11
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

```bash
npx create-next-app@latest my-shop
```

`.env.local`:

```text
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_PRIVATE_TOKEN=paste-it-here
```

`lib/shopify.ts`:

```ts
export async function shopify<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(`https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2026-10/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Shopify-Storefront-Private-Token': process.env.SHOPIFY_PRIVATE_TOKEN!,
    },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error('Shopify request failed');
  return json.data;
}
```

Keep this file on the server only. New to Next.js? Take the Next.js course first.

## Key takeaways

- Secrets in environment variables.
- Check errors: GraphQL can fail with status 200.
- Never call this from a client component.
