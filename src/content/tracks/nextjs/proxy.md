---
title: "Proxy, formerly middleware"
description: "Run a little code before a request is handled."
order: 12
minutes: 10
level: "Advanced"
quiz:
  - question: "What was proxy.ts called before Next.js 16?"
    options: ["middleware.ts","server.ts","gateway.ts"]
    answer: 0
    explain: "Only the name changed for most uses."
  - question: "What should proxy not be your only protection for?"
    options: ["Access to private data","The page background colour","The list of font files"]
    answer: 0
    explain: "Check permission where the data is read too."
  - question: "What does the matcher do?"
    options: ["Limits which paths run the proxy","Picks the matching database row","Compares two layout files"]
    answer: 0
    explain: "Keep it off files that do not need it."
task: "Redirect visitors without a session cookie away from /dashboard."
solution: |
  export const config = { matcher: '/dashboard/:path*' };
---

`proxy.ts` sits in the project root, or in `src`, and runs before matching requests.

```ts
import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  if (!request.cookies.has('session')) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: '/dashboard/:path*' };
```

## Good uses

Redirects, rewrites, setting headers, choosing a language and a quick first check of a cookie.

A cookie existing does not prove it is valid. Verify the session in the page, action or handler that touches data. Keep the proxy fast.

## Key takeaways

- One proxy file, narrow matcher.
- Quick checks only.
- Real security lives with the data.
