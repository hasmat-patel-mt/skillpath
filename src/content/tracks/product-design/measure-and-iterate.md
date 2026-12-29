---
title: "Measuring and improving"
description: "Learn what happened after release."
order: 17
minutes: 16
level: "Intermediate"
quiz:
  - question: "What does an A/B test compare?"
    options: ["Two versions shown to different groups","Two designers working on one screen","Two tools used to draw a layout"]
    answer: 0
    explain: "Random groups make the comparison fair."
  - question: "What does the T in HEART stand for?"
    options: ["Task success","Total screens","Team speed"]
    answer: 0
    explain: "The others are happiness, engagement, adoption and retention."
  - question: "What is a feature flag for?"
    options: ["Turning a feature on for some people","Marking a file as approved by legal","Choosing the colour of a warning"]
    answer: 0
    explain: "It allows gradual release and quick undo."
task: "For a feature, choose one HEART measure of each kind that matters and say how you would collect it."
solution: |
  Task success: share of bookings finished. Retention: booked again within 30 days.
---

Release is the start of learning.

## Measure

**HEART** is a way to choose measures: happiness, engagement, adoption, retention and task success. You rarely need all five.

Use analytics for what people do, and research for why.

## Experiment

- Write the hypothesis first.
- Change one thing.
- Run long enough, with enough people.
- Stop only as planned, not when the result looks nice.

With little traffic, A/B tests mislead. Watch people use it.

## Release with care

**Feature flags** release to a few users first and let you switch off quickly. Collect the least personal data you can and respect consent choices.

## Worked example

| HEART | Measure for this case |
|---|---|
| Task success | Uploads that work first time |
| Adoption | Applicants who use the checklist |
| Happiness | SUS score in testing |

The hypothesis, written before release:

> If applicants can see what is missing, completion will rise from 45% to 55% within a month.

Can an A/B test even show that? Save as `sample-size.mjs` and run `node sample-size.mjs`:

```js
// People needed in each group to tell two completion rates apart
// (95% confidence, 80% chance of seeing a real difference).
function peopleNeeded(now, hoped) {
  const mean = (now + hoped) / 2;
  const spread = 1.96 * Math.sqrt(2 * mean * (1 - mean)) + 0.8416 * Math.sqrt(now * (1 - now) + hoped * (1 - hoped));
  return Math.ceil((spread / (hoped - now)) ** 2);
}

for (const hoped of [65, 55, 50, 47]) {
  console.log(`45% -> ${hoped}%:`, peopleNeeded(0.45, hoped / 100), 'people in each group');
}
```

You should see:

```text
45% -> 65%: 96 people in each group
45% -> 55%: 392 people in each group
45% -> 50%: 1565 people in each group
45% -> 47%: 9748 people in each group
```

The smaller the change you hope to see, the more people you need. With little traffic, watch people use it.

## Common mistakes

| Mistake | What to do instead |
|---|---|
| Stopping as soon as it looks good | Decide the number of people before you start. |
| Changing several things at once | You cannot tell which one worked. |
| An A/B test with a few dozen visitors | Use usability testing instead. |

## Key takeaways

- Compare with your starting value.
- Numbers say what, people say why.
- Keep improving.
