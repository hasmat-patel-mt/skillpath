---
title: "Images, fonts, scripts and metadata"
description: "Make pages fast and easy to find."
order: 15
minutes: 18
level: "Intermediate"
quiz:
  - question: "Why give next/image a width and height?"
    options: ["To stop the page jumping","To change the file format","To make the image private"]
    answer: 0
    explain: "The space is reserved."
  - question: "What does next/font do?"
    options: ["Serves fonts from your own site","Draws new letters for you","Removes all custom fonts"]
    answer: 0
    explain: "It avoids extra requests and layout shift."
  - question: "Where do you set a page title?"
    options: ["The metadata export","A CSS variable","The route handler"]
    answer: 0
    explain: "It works in Server Components."
task: "Add an optimised image, a font and a unique title to one page. Measure before and after."
solution: |
  export const metadata: Metadata = { title: 'Jobs' };
---

```tsx
import type { Metadata } from 'next';
import { Figtree } from 'next/font/google';
import Image from 'next/image';

const font = Figtree({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Jobs',
  description: 'Track your job applications.',
};

export default function Page() {
  return (
    <div className={font.className}>
      <Image src="/office.jpg" alt="Our office" width={800} height={500} />
    </div>
  );
}
```

## More

- `generateMetadata` builds titles from data.
- `opengraph-image.tsx` makes the sharing picture.
- `next/script` controls when outside scripts load.
- `next/dynamic` and `React.lazy` load heavy parts later.

Check what third-party scripts cost, and remove the ones nobody uses.

## Worked example

Give each job page its own title. Add this to `app/jobs/[id]/page.tsx`, with `import type { Metadata } from 'next';`:

```tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = await getJob(await requireUser(), Number(id));
  return { title: job?.company ?? 'Not found' };
}
```

Put any picture at `public/desk.png`, then show it on the help page:

`app/help/page.tsx`:

```tsx
import type { Metadata } from 'next';
import Image from 'next/image';
import desk from '@/public/desk.png';

export const metadata: Metadata = { title: 'Help' };

export default function Help() {
  return (
    <>
      <h1>Help</h1>
      <p>Add a job, then change its status as you hear back.</p>
      <Image src={desk} alt="Three cards marked applied, interview and offer" sizes="(max-width: 36rem) 100vw, 36rem" />
    </>
  );
}
```

Make the picture used when the site is shared:

`app/opengraph-image.tsx`:

```tsx
import { ImageResponse } from 'next/og';

export const alt = 'Tracker: your job applications';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#17191f', color: '#fff', fontSize: 72 }}>
        Tracker
      </div>
    ),
    size,
  );
}
```

In `app/layout.tsx`, add this inside `metadata`, so that picture gets a full address:

```tsx
metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
```

## Common mistakes

| What you see | Why, and the fix |
|---|---|
| A warning about `metadataBase` | Add the line above and set `SITE_URL` on the host. |
| A picture from another site fails | List its host under `images.remotePatterns`. |

## Key takeaways

- Size your images.
- Unique titles and descriptions.
- Measure, then tune.
