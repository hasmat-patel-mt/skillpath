---
title: Forms and Actions
description: Handle form submissions on the server with validated, type-safe Astro Actions.
module: interactivity
order: 5
minutes: 10
level: Intermediate
quiz:
  - question: Where do you define actions?
    options:
      - src/actions/index.ts
      - src/pages/actions.astro
      - astro.config.mjs
      - public/actions.js
    answer: 0
  - question: What does accept set to 'form' do?
    options:
      - Draws the form's fields and button for you
      - Lets the action receive HTML form data
      - Stores the submitted data in the browser
      - Turns validation off
    answer: 1
  - question: Why does a page that handles a form POST need on-demand rendering?
    options:
      - Forms need React
      - A prerendered page was built before the POST
      - CSS for the form is only generated on the server
      - It doesn't, because static files can read a POST body
    answer: 1
---

**Actions** are server functions you can call from a form or from a script. Astro checks the input for you and gives the caller typed results, so you don't write an endpoint and a `fetch` call by hand.

Actions run on the server, so a site that uses them needs an adapter (see the deployment lesson).

## Define an action

Export an object called `server` from `src/actions/index.ts`:

```ts
import { defineAction } from 'astro:actions';
import { z } from 'astro/zod';

export const server = {
  subscribe: defineAction({
    accept: 'form',
    input: z.object({
      email: z.email(),
    }),
    handler: async ({ email }) => {
      // Save the address here.
      return { email };
    },
  }),
};
```

`input` is a Zod schema. If the data doesn't match, the handler never runs.

## Use it from a form

This works without any browser JavaScript:

```astro
---
import { actions, isInputError } from 'astro:actions';
export const prerender = false;

const result = Astro.getActionResult(actions.subscribe);
const fields = isInputError(result?.error) ? result.error.fields : {};
---

<form method="POST" action={actions.subscribe}>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required />
  {fields.email && <p>Enter a valid email address.</p>}
  <button>Subscribe</button>
</form>

{result?.data && <p>Thanks, {result.data.email}.</p>}
```

`name="email"` on the input must match the key in the schema.

## Call it from a script

For actions that take JSON (leave out `accept`), call them like functions:

```ts
import { actions } from 'astro:actions';

const { data, error } = await actions.like({ postId: '42' });
if (error) console.log(error.message);
```

## Reject a request

Throw an `ActionError` with a code, and the caller receives it as `error`:

```ts
import { ActionError } from 'astro:actions';

throw new ActionError({
  code: 'UNAUTHORIZED',
  message: 'Please sign in first.',
});
```

An action is a public address. Always check who is calling before changing data.

Reference: [Actions](https://docs.astro.build/en/guides/actions/) in the Astro docs.

## Key takeaways

- Actions live in `src/actions/index.ts` under `server`.
- A Zod `input` schema validates before your code runs.
- HTML forms need `accept: 'form'` and an on-demand page.
- Check permissions inside the action.
