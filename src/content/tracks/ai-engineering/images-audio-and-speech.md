---
title: "Images, documents and speech"
description: "Work with input that is not typed text."
order: 11
minutes: 13
level: "Intermediate"
quiz:
  - question: "How do you handle a recorded phone call with the Claude API?"
    options: ["Transcribe it first, then send the text", "Attach the audio file as an image block", "Put the file name in the system prompt"]
    answer: 0
    explain: "Use a speech-to-text service for the audio, then work with the transcript."
  - question: "A scanned invoice gives a wrong total. What is a sensible safeguard?"
    options: ["Check that the line items add up to it", "Send the same picture a second time", "Ask the model whether it felt certain"]
    answer: 0
    explain: "Check extracted values with ordinary code wherever a rule exists."
  - question: "Why treat text inside an uploaded image with caution?"
    options: ["It can carry instructions meant to mislead", "It is always lower quality than typed text", "It cannot be stored once it has been read"]
    answer: 0
    explain: "Uploaded files are untrusted input, just like a web page."
task: "Take a photo of a receipt, send it to the model and ask for the shop, date and total as structured output. Try a blurred photo too and see what happens."
solution: |
  const Receipt = z.object({
    shop: z.string().nullable(),
    date: z.string().nullable(),
    total: z.number().nullable(),
  });
  // null lets the model say it cannot read a value,
  // so your code can ask the user for a better photo.
---

Models that accept more than text are called multimodal. The Claude API reads text, images and PDF documents.

## Send an image

```ts
import Anthropic from '@anthropic-ai/sdk';
import { readFileSync } from 'node:fs';

const client = new Anthropic();
const data = readFileSync('receipt.jpg').toString('base64');

const response = await client.messages.create({
  model: 'claude-opus-5-6',
  max_tokens: 16000,
  messages: [{
    role: 'user',
    content: [
      { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data } },
      { type: 'text', text: 'What is the total on this receipt? Say so if you cannot read it.' },
    ],
  }],
});
```

## Send a PDF

Use a `document` block in place of the image block, and put it before your question.

```ts
const pdf = readFileSync('contract.pdf').toString('base64');
const block: Anthropic.DocumentBlockParam = {
  type: 'document',
  source: { type: 'base64', media_type: 'application/pdf', data: pdf },
};
```

## Speech

For audio, build a chain:

1. **Speech to text** turns the recording into a transcript.
2. **The model** summarises, classifies or answers.
3. **Text to speech** reads the reply aloud, if you need it.

Transcripts contain mistakes, especially with names and numbers, so confirm anything that matters with the user.

## Making pictures

Creating images, video or voices needs a model built for that. Check the licence for what it produces, tell people when content is generated, and do not copy a real person's face or voice without permission.

## Cost and privacy

Images and long documents use many tokens. Shrink large pictures and send only the pages you need. Photos and recordings often hold personal data, so decide how long you keep them.

## Worked example

Check an upload before you send it. Save as `check-image.ts`:

```ts
const limit = 5 * 1024 * 1024; // your own limit

// look at the first bytes, not at the file name
function imageType(data: Buffer): 'image/jpeg' | 'image/png' | null {
  if (data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'image/jpeg';
  if (data.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return 'image/png';
  return null;
}

function imageBlock(data: Buffer) {
  const media_type = imageType(data);
  if (!media_type) return 'Send a JPEG or PNG.';
  if (data.length > limit) return 'That picture is too large.';
  return { type: 'image', source: { type: 'base64', media_type, data: data.toString('base64') } };
}

const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const huge = Buffer.alloc(limit + 1);
huge.set([0xff, 0xd8, 0xff]);

for (const data of [png, Buffer.from('a text file named photo.jpg'), huge]) {
  const block = imageBlock(data);
  console.log(typeof block === 'string' ? block : `ok: ${block.source.media_type}`);
}
```

It prints:

```text
ok: image/png
Send a JPEG or PNG.
That picture is too large.
```

The second one is a text file, whatever its name says. This accepts two kinds; add the others you need.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Trusting the file extension | Look at the first bytes. |
| Sending a huge photo | Shrink it first. |
| Acting on a number heard in audio | Ask the person to confirm it. |

## Key takeaways

- Check extracted values with code.
- Audio goes through a transcript.
- Uploaded files are untrusted input.
