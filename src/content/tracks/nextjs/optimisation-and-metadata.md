---
title: "Images, fonts, scripts and metadata"
description: "Make pages fast and easy to find."
order: 15
minutes: 13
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

## Key takeaways

- Size your images.
- Unique titles and descriptions.
- Measure, then tune.
