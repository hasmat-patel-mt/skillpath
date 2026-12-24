---
title: "Streaming, tokens and cost"
description: "Show output as it arrives, and know what each request costs."
order: 4
minutes: 9
quiz:
  - question: "Why stream a long reply?"
    options: ["The user sees progress and timeouts are avoided", "Streaming halves the price of the output", "Streamed replies are more accurate"]
    answer: 0
    explain: "Streaming changes delivery, not price or quality."
  - question: "Which usually costs more for each token?"
    options: ["Output tokens", "Input tokens", "Both cost the same"]
    answer: 0
    explain: "For the models in this course, output is priced at five times input."
  - question: "What should you do before switching to a cheaper model?"
    options: ["Compare the quality on your own examples", "Halve max_tokens to match the price", "Remove the system prompt to save space"]
    answer: 0
    explain: "Cheap and wrong is not a saving. Measure first."
task: "A feature sends 3,000 input tokens and receives 500 output tokens, 10,000 times a day, on claude-sonnet-5-6. What does a day cost?"
solution: |
  Input:  3,000 x 10,000 = 30,000,000 tokens = 30 x $2  = $60
  Output:   500 x 10,000 =  5,000,000 tokens =  5 x $10 = $50
  Total: $110 a day, before any caching discount.
---

A token is a chunk of text, often part of a word. You pay for the tokens you send and the tokens you get back.

## Stream the reply

```ts
const stream = client.messages.stream({
  model: 'claude-opus-5-6',
  max_tokens: 64000,
  messages: [{ role: 'user', content: 'Explain HTTP caching.' }],
});

for await (const event of stream) {
  if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
    process.stdout.write(event.delta.text);
  }
}

const final = await stream.finalMessage(); // stop_reason and usage
```

The model may think before it writes, so show a progress indicator until the first text arrives.

## Prices

Per million tokens, as of December 2026. Check the pricing page before relying on them.

| Model | Input | Output | Typical use |
|---|---|---|---|
| `claude-opus-5-6` | $4 | $20 | The default for demanding work |
| `claude-sonnet-5-6` | $2 | $10 | Balance of speed and capability |
| `claude-haiku-5-5` | $0.10 | $0.50 | Simple, high-volume tasks (prompts up to 100K tokens) |

## Count before you send

```ts
const { input_tokens } = await client.messages.countTokens({
  model: 'claude-opus-5-6',
  messages: [{ role: 'user', content: document }],
});
```

## Effort

`output_config.effort` trades thoroughness against tokens and time:

```ts
output_config: { effort: 'low' } // low, medium, high, xhigh or max
```

Try a lower setting on simple routes, and keep it only if your examples still pass.

## Key takeaways

- Stream anything long.
- Log `usage` for every request.
- Choose model and effort by measuring, not guessing.
