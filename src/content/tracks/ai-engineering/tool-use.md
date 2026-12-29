---
title: "Tool use"
description: "Let the model ask your code for information or actions."
order: 6
minutes: 17
level: "Intermediate"
quiz:
  - question: "Who actually runs a tool you define?"
    options: ["Your own code", "The model itself", "The API server"]
    answer: 0
    explain: "The model only asks. Your code decides whether and how to run it."
  - question: "A tool call fails. What should you send back?"
    options: ["A tool result marked as an error", "Nothing, and end the conversation", "The same request without the tool"]
    answer: 0
    explain: "With the error in hand, the model can correct its input or tell the user."
  - question: "Which action most needs a person to approve it?"
    options: ["Sending an email to a customer", "Looking up the status of an order", "Searching the public help pages"]
    answer: 0
    explain: "Actions that are hard to undo deserve a confirmation step in your code."
task: "Add a second tool, cancel_order. Before running it, make your code ask the user to confirm, and return an error result if they say no."
solution: |
  if (call.name === 'cancel_order' && !(await confirm(call.input))) {
    results.push({
      type: 'tool_result',
      tool_use_id: call.id,
      content: 'The user declined.',
      is_error: true,
    });
    continue;
  }
---

A model cannot see your database. A tool is a function you describe to it. When it needs one, it replies with the name and arguments, your code runs it, and you send the result back.

## Describe the tool

```ts
const tools: Anthropic.Tool[] = [
  {
    name: 'get_order_status',
    description: 'Look up one order. Use it whenever the user asks where an order is.',
    strict: true,
    input_schema: {
      type: 'object',
      properties: { orderId: { type: 'string', description: 'Looks like A-1042' } },
      required: ['orderId'],
      additionalProperties: false,
    },
  },
];
```

The description is a prompt. Say when to use the tool, not just what it does.

## Run the loop

```ts
const messages: Anthropic.MessageParam[] = [{ role: 'user', content: 'Where is order A-1042?' }];

for (let turn = 0; turn < 10; turn++) {
  const response = await client.messages.create({ model: 'claude-opus-5-6', max_tokens: 16000, tools, messages });
  messages.push({ role: 'assistant', content: response.content });

  if (response.stop_reason === 'end_turn') break;
  if (response.stop_reason !== 'tool_use') throw new Error(`Stopped early: ${response.stop_reason}`);

  const results: Anthropic.ToolResultBlockParam[] = [];
  for (const call of response.content) {
    if (call.type !== 'tool_use') continue;
    const output = await lookUpOrder(call.input as { orderId: string });
    results.push({ type: 'tool_result', tool_use_id: call.id, content: output });
  }
  messages.push({ role: 'user', content: results }); // all results in one message
}
```

The turn limit stops a confused run from looping forever. The SDK also has a tool runner (in beta) that writes this loop for you.

## Treat arguments as untrusted

The arguments come from a model that may have read text from anyone. Check permissions in your code: can **this user** see **that order**? Never build a shell command or SQL string from them.

## Worked example

The same loop with a stand-in for the model, so you can test your code without paying for calls. Save as `loop.ts`:

```ts
interface Block {
  type: string;
  id?: string;
  name?: string;
  input?: { orderId?: string };
  text?: string;
  tool_use_id?: string;
  content?: string;
}
type Message = { role: 'user' | 'assistant'; content: string | Block[] };
type Model = (messages: Message[]) => Promise<{ stop_reason: string; content: Block[] }>;

const orders = new Map([
  ['A-1042', { owner: 'asha', status: 'shipped' }],
  ['A-2000', { owner: 'ravi', status: 'packing' }],
]);

function lookUpOrder(orderId: string, user: string): string {
  const order = orders.get(orderId);
  // one answer for "missing" and "not yours"
  return order?.owner === user ? order.status : 'No such order.';
}

// stands for the model: it asks for the tool once, then answers
const fakeModel = (orderId: string): Model => async (messages) => {
  const last = messages.at(-1)!.content;
  if (typeof last === 'string') {
    return { stop_reason: 'tool_use', content: [{ type: 'tool_use', id: 'call_1', name: 'get_order_status', input: { orderId } }] };
  }
  return { stop_reason: 'end_turn', content: [{ type: 'text', text: `Order ${orderId}: ${last[0]?.content}` }] };
};

async function run(model: Model, question: string, user: string) {
  const messages: Message[] = [{ role: 'user', content: question }];
  for (let turn = 0; turn < 10; turn++) {
    const response = await model(messages);
    messages.push({ role: 'assistant', content: response.content });
    if (response.stop_reason === 'end_turn') return response.content[0]?.text;
    if (response.stop_reason !== 'tool_use') throw new Error(`Stopped early: ${response.stop_reason}`);

    const results = response.content
      .filter((block) => block.type === 'tool_use')
      .map((call) => ({ type: 'tool_result', tool_use_id: call.id, content: lookUpOrder(call.input?.orderId ?? '', user) }));
    messages.push({ role: 'user', content: results });
  }
  throw new Error('Too many turns');
}

console.log(await run(fakeModel('A-1042'), 'Where is order A-1042?', 'asha'));
console.log(await run(fakeModel('A-2000'), 'Where is order A-2000?', 'asha'));
```

It prints:

```text
Order A-1042: shipped
Order A-2000: No such order.
```

The second request asks for someone else’s order. The permission check is in your code, so no wording in the chat can get past it.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| One message for each tool result | Send all results together. |
| Trusting the arguments | Check type and ownership. |
| A loop with no limit | Stop after a set number of turns. |

## Key takeaways

- The model requests; your code decides.
- Send every result back, errors included.
- Permissions are enforced in code, not in the prompt.
