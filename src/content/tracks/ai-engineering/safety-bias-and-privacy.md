---
title: "Safety: bias, privacy and moderation"
description: "Protect the people your feature affects, not only your servers."
order: 15
minutes: 14
level: "Intermediate"
quiz:
  - question: "How can you test for bias in a screening feature?"
    options: ["Change only the name and compare the results", "Ask the model whether it treats people fairly", "Run one example and read the reply carefully"]
    answer: 0
    explain: "Changing one detail at a time shows whether it affects the outcome."
  - question: "What is the best way to protect data you do not need?"
    options: ["Do not send it to the model at all", "Ask the model to forget it afterwards", "Hide it in a long system prompt instead"]
    answer: 0
    explain: "Data you never send cannot be logged or leaked."
  - question: "What should happen when a moderation check is unsure?"
    options: ["A person reviews the case", "The content is deleted at once", "The check is switched off"]
    answer: 0
    explain: "Automatic decisions about people need a way to be reviewed."
task: "Write ten pairs of inputs that differ only in a name, gender or age. Run them through your feature and record any difference."
solution: |
  pair                              same result?
  CV with name A / name B           yes
  complaint from a 25 / 70 year old no: tone became more basic
  Fix: tell the model not to change tone with age, then rerun all pairs.
---

Prompt injection is only one risk. A feature can also treat people unfairly, expose private data or produce harmful content.

## Bias

A model learns from human writing, including its prejudices. Test with pairs that differ in one detail, such as a name or an age, and compare. Keep a person in charge of decisions about hiring, credit, health and similar matters, and check the law where your users live.

## Privacy

Send the least you can.

```ts
const redact = (text: string) =>
  text
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]')
    .replace(/\+?\d[\d\s-]{8,}\d/g, '[phone]');
```

Patterns like these miss things, such as names and addresses, so they are a help and not a guarantee. Know how long your provider keeps data, keep secrets out of logs, and tell users when a model reads what they write.

## Moderation

Check what users send and what you show back. A model can do the first pass if you give it your own rules.

```ts
const Verdict = z.object({
  action: z.enum(['allow', 'review', 'block']),
  reason: z.string(),
});

const response = await client.messages.parse({
  model: 'claude-opus-5-6',
  max_tokens: 16000,
  system: 'Moderate comments on a course site. Block threats and hate. Send anything unclear to review.',
  messages: [{ role: 'user', content: `<comment>${comment}</comment>` }],
  output_config: { format: zodOutputFormat(Verdict) },
});
```

The setup is the same as in the structured output lesson. If the request is declined or fails, send the comment to review. Do not let it through by default.

## Before you launch

- Say clearly that answers can be wrong.
- Give users a way to report a problem.
- Write down who reads those reports, and how fast.
- Try to break your own feature, and add what you find to the evals.

## Worked example

Try the `redact` function on real-looking text. Save as `redact.ts`:

```ts
const redact = (text: string) =>
  text
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]')
    .replace(/\+?\d[\d\s-]{8,}\d/g, '[phone]');

console.log(redact('Asha Patel, asha@example.com, +91 98765 43210, joined 2026-12-29'));
```

It prints:

```text
Asha Patel, [email], [phone], joined [phone]
```

Two things to notice. The name stays. And the joining date was taken for a phone number. A pattern can miss what you meant and catch what you did not, so test it on your own kind of data.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Believing redaction is complete | Send less in the first place. |
| Testing bias with one example | Compare pairs that differ in one detail. |
| Allowing content when moderation fails | Send it to a person. |

## Key takeaways

- Test fairness with paired examples.
- Data you do not send cannot leak.
- Unsure cases go to a person.
