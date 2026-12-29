---
title: "A chat screen in React"
description: "Build the interface with useChat."
order: 10
minutes: 14
level: "Intermediate"
quiz:
  - question: "Which package provides useChat for React?"
    options: ["@ai-sdk/react","react-dom","@ai-sdk/anthropic"]
    answer: 0
    explain: "The provider package stays on the server."
  - question: "Does the API key belong in this component?"
    options: ["No","Yes","Only in development"]
    answer: 0
    explain: "The component calls your route; the route holds the key."
  - question: "What should the Send button do while a reply streams?"
    options: ["Be disabled or become Stop","Disappear forever","Send again"]
    answer: 0
    explain: "Use the status value."
task: "Add an error message with a retry button."
solution: |
  Read error and regenerate from useChat, and show
  <button onClick={() => regenerate()}>Try again</button>
---

```bash
npm install ai @ai-sdk/react
```

```tsx
import { useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';

export default function Chat() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); sendMessage({ text: input }); setInput(''); }}>
      <ul aria-live="polite">
        {messages.map((m) => (
          <li key={m.id}>
            {m.role}: {m.parts.map((part, i) => (part.type === 'text' ? <span key={i}>{part.text}</span> : null))}
          </li>
        ))}
      </ul>
      <label>Message <input value={input} onChange={(e) => setInput(e.target.value)} /></label>
      <button disabled={status !== 'ready' || !input}>Send</button>
    </form>
  );
}
```

The next lesson writes the `/api/chat` route. New to React? Take the React course first.

## Worked example

A message is a list of parts, not one string. This collects the text. Save as `parts.ts`:

```ts
type Part = { type: string; text?: string };

export const textOf = (parts: Part[]) => parts.map((part) => (part.type === 'text' ? part.text : '')).join('');

console.log(textOf([{ type: 'step-start' }, { type: 'text', text: 'It is ' }, { type: 'text', text: 'warm.' }]));
console.log(JSON.stringify(textOf([{ type: 'step-start' }])));
```

It prints:

```text
It is warm.
""
```

The second message has no text yet. Show “Thinking…” in that case instead of an empty bubble.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Expecting `message.content` | Read `parts`. |
| Nothing on screen while waiting | Use `status`. |
| A screen reader hears nothing | Keep `aria-live`. |

## Key takeaways

- The browser talks to your server, never to the provider.
- Show loading and errors.
- Keep the chat usable with a keyboard and a screen reader.
