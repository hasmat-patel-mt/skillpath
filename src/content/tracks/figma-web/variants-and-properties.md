---
title: "Variants and component properties"
description: "One component, many states and options."
order: 10
section: "Module 3: A small design system"
minutes: 15
level: "Intermediate"
quiz:
  - question: "What are variants for?"
    options: ["Versions such as size and state in one set","Separate files","Page backgrounds"]
    answer: 0
    explain: "Each combination must be unique."
  - question: "Which property controls whether an icon shows?"
    options: ["Boolean","Grid","Export"]
    answer: 0
    explain: "A true or false switch."
  - question: "What is a slot property for?"
    options: ["A flexible area where content can be added in an instance","A password","A font file"]
    answer: 0
    explain: "Similar to a slot in a web component or Astro."
task: "Make a button set with style and state variants, a text property and a boolean for an icon."
solution: |
  Variants: style = primary | secondary; state = default | hover | disabled
  Text property: label
  Boolean property: show icon
---

Select related components and choose **Combine as variants**. Naming them like `Button/Primary/Default` first helps Figma create the properties.

| Property type | Like in code |
|---|---|
| Variant | `size="large"` |
| Boolean | `hasIcon` |
| Text | the `label` |
| Instance swap | which icon component |
| Slot | `<slot />` or children |

## Worked example

A button component written as the CSS a developer would build from it:

```css
/* Figma: Button with properties Kind (Primary, Secondary), Size (Medium, Large), Disabled */
.btn { padding: 0.6rem 1rem; border: 2px solid var(--color-action); border-radius: 8px; font-weight: 600; }
.btn[data-kind='primary'] { background: var(--color-action); color: #fff; }
.btn[data-kind='secondary'] { background: transparent; color: var(--color-action); }
.btn[data-size='large'] { padding: 0.9rem 1.5rem; font-size: 1.125rem; }
.btn:disabled { opacity: 0.5; }
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| A variant for each label | Use a text property. |
| No focus or disabled state | Add them. |
| Every possible combination | Make the ones you use. |

## Key takeaways

- Model the component as you would its props.
- Include focus and disabled states.
- Do not create combinations nobody needs.
