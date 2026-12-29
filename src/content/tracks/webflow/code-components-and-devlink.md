---
title: "Your own code components"
description: "Bring React components from your repository."
order: 10
section: "Module 3: Webflow AI"
minutes: 16
level: "Intermediate"
quiz:
  - question: "What are code components written in?"
    options: ["React","PHP","SQL"]
    answer: 0
    explain: "Designers then use them on the canvas."
  - question: "Which command sends them to Webflow?"
    options: ["webflow devlink import","webflow paint","npm delete"]
    answer: 0
    explain: "It reads your webflow.json settings."
  - question: "Where does the API token belong?"
    options: ["In an environment file kept out of Git","In the component","On the public page"]
    answer: 0
    explain: "It gives access to the workspace."
task: "Read the quick start and write the steps for sharing one button component."
solution: |
  install CLI packages -> webflow.json -> token in .env -> devlink import
---

```bash
npm i --save-dev @webflow/webflow-cli @webflow/data-types @webflow/react
npx webflow devlink import
```

You also need a `webflow.json` naming your library and components, and a Workspace API token, which a workspace admin creates. Follow the current [documentation](https://developers.webflow.com/code-components/introduction) for how to declare a component.

## Worked example

Start with a normal React component with simple props. `PriceCalculator.tsx`:

```tsx
import { useState } from 'react';

export interface PriceCalculatorProps {
  label?: string;
  base?: number;
  perRoom?: number;
}

export function PriceCalculator({ label = 'Number of rooms', base = 40, perRoom = 25 }: PriceCalculatorProps) {
  const [value, setValue] = useState('');
  const rooms = Number(value);
  const ok = Number.isInteger(rooms) && rooms >= 1 && rooms <= 20;

  return (
    <div>
      <label>
        {label} <input type="number" min={1} max={20} value={value} onChange={(e) => setValue(e.target.value)} />
      </label>
      <p role="status">
        {value === '' ? '' : ok ? `About $${base + rooms * perRoom} a visit` : 'Enter a number from 1 to 20.'}
      </p>
    </div>
  );
}
```

Test it on its own first. Then declare it for Webflow as the documentation shows, with a prop for each value an editor may change.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Depending on your app’s global state | Pass values as props. |
| A token saved in Git | Keep it in an environment variable. |
| Too many props | Offer what an editor will change. |

## Key takeaways

- Code where the canvas is not enough.
- Protect the token.
- Document the properties for editors.
