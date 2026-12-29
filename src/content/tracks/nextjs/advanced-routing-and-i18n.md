---
title: "Advanced routing and languages"
description: "Group routes, show modals and support locales."
order: 13
minutes: 26
level: "Advanced"
quiz:
  - question: "What does a folder name in round brackets do?"
    options: ["Groups routes without changing addresses","Makes the route private to admins","Turns the page into an image"]
    answer: 0
    explain: "Useful for separate layouts."
  - question: "What are parallel routes for?"
    options: ["Showing several sections in one layout","Running two builds at the same time","Sending a request two times over"]
    answer: 0
    explain: "Slots are folders starting with @."
  - question: "How do apps usually support languages?"
    options: ["A locale segment such as /hi","A second code base for each","Translating in the database only"]
    answer: 0
    explain: "The locale becomes a route parameter."
task: "Create two route groups with different layouts, then add an /[lang] segment."
solution: |
  app/(marketing)/layout.tsx and app/(app)/layout.tsx
---

| Feature | Folder | Use |
|---|---|---|
| Route group | `(shop)` | Organise, or give a set its own layout |
| Parallel route | `@stats` | Render several slots in one layout |
| Intercepting route | `(.)photo` | Open a detail as a modal from a list |

A modal made with intercepting routes keeps a real address: opened directly, it shows as a full page.

## Languages

Put pages under `app/[lang]/`, load the matching text and set `<html lang>`. Use the proxy to send a visitor to their language, and let them change it. Format dates and numbers with `Intl`.

Libraries such as `next-intl` handle plurals and messages.

## Worked example

Clicking a job opens it in a modal over the list. Opening its address directly still shows the full page. `@modal` is the second slot, and `(.)[id]` catches the click.

`app/jobs/layout.tsx`:

```tsx
import type { ReactNode } from 'react';

export default function JobsLayout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
```

`app/jobs/@modal/default.tsx`:

```tsx
export default function Default() {
  return null;
}
```

Put the same three lines in `app/jobs/@modal/page.tsx`, so the slot is empty on the list.

`app/jobs/modal.tsx`:

```tsx
'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export function Modal({ children }: { children: ReactNode }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  // A real <dialog> handles focus and the Escape key for you.
  return (
    <dialog ref={dialog} onClose={() => router.back()}>
      {children}
      <form method="dialog">
        <button>Close</button>
      </form>
    </dialog>
  );
}
```

`app/jobs/@modal/(.)[id]/page.tsx`:

```tsx
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getJob } from '@/lib/jobs';
import { requireUser } from '@/lib/session';
import { Modal } from '../../modal';

type Props = { params: Promise<{ id: string }> };

export default function JobModal({ params }: Props) {
  return (
    <Modal>
      <Suspense fallback={<p role="status">Loading job...</p>}>
        <Preview params={params} />
      </Suspense>
    </Modal>
  );
}

async function Preview({ params }: Props) {
  const { id } = await params;
  const job = await getJob(await requireUser(), Number(id));
  if (!job) notFound();

  return (
    <>
      <h2>{job.company}</h2>
      <p>{job.role}: {job.status}</p>
      <p><a href={`/jobs/${job.id}`}>Open the full page</a></p>
    </>
  );
}
```

![The job list dimmed behind a dialog showing Globex, the role and status, a link to the full page and a Close button](./images/job-modal.png)

## Worked example: two languages

Try this in a second new app, so the tracker stays as it is. Delete its `app/layout.tsx` and `app/page.tsx`. Here `(legal)` is a route group: it shares a layout and is not in the address.

`lib/dictionaries.ts`:

```ts
export const dictionaries = {
  en: { title: 'Job tracker', updated: 'Last updated', privacy: 'Privacy', note: 'We keep only what you type.' },
  hi: { title: 'नौकरी ट्रैकर', updated: 'आखिरी अपडेट', privacy: 'गोपनीयता', note: 'हम केवल वही रखते हैं जो आप लिखते हैं।' },
} as const;

export type Lang = keyof typeof dictionaries;

export const isLang = (value: string): value is Lang => Object.hasOwn(dictionaries, value);
```

`app/[lang]/layout.tsx`:

```tsx
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { dictionaries, isLang } from '@/lib/dictionaries';

export function generateStaticParams() {
  return Object.keys(dictionaries).map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
```

`app/[lang]/page.tsx`:

```tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { dictionaries, isLang } from '@/lib/dictionaries';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dictionaries[lang];
  const updated = new Intl.DateTimeFormat(lang, { dateStyle: 'long' }).format(new Date('2026-12-29'));

  return (
    <main>
      <h1>{t.title}</h1>
      <p>{t.updated}: {updated}</p>
      <p><Link href={`/${lang}/privacy`}>{t.privacy}</Link></p>
      <p><Link href={lang === 'en' ? '/hi' : '/en'}>{lang === 'en' ? 'हिन्दी' : 'English'}</Link></p>
    </main>
  );
}
```

`app/[lang]/(legal)/layout.tsx`:

```tsx
import type { ReactNode } from 'react';

// A route group: this layout wraps the legal pages, and "(legal)" is not in the address.
export default function LegalLayout({ children }: { children: ReactNode }) {
  return <article style={{ maxWidth: '40rem' }}>{children}</article>;
}
```

`app/[lang]/(legal)/privacy/page.tsx`:

```tsx
import { notFound } from 'next/navigation';
import { dictionaries, isLang } from '@/lib/dictionaries';

export default async function Privacy({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <>
      <h1>{dictionaries[lang].privacy}</h1>
      <p>{dictionaries[lang].note}</p>
    </>
  );
}
```

`proxy.ts`:

```ts
import { NextResponse, type NextRequest } from 'next/server';
import { isLang } from '@/lib/dictionaries';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLang(pathname.split('/')[1])) return NextResponse.next();

  const lang = request.headers.get('accept-language')?.startsWith('hi') ? 'hi' : 'en';
  return NextResponse.redirect(new URL(`/${lang}${pathname === '/' ? '' : pathname}`, request.url));
}

// Every page, but not Next.js files or anything with a file extension.
export const config = { matcher: '/((?!_next|.*\\..*).*)' };
```

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| The build stops: “Parallel route slots cannot render the same URLs” | Every `@slot` needs a `default.tsx`. |
| The modal never opens, only the full page | `(.)` means the same level as the list. Check where the folder is. |

## Key takeaways

- Learn these when a screen needs them.
- Every screen keeps an address.
- Plan languages early.
