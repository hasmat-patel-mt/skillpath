---
title: "Short video and social image sets"
description: "Turn one direction into a consistent set."
order: 11.2
section: "Module 3: Build it"
minutes: 15
level: "Intermediate"
quiz:
  - question: "What keeps a set of posts consistent?"
    options: ["One written direction, reused with the same character or objects","A new style each day","Random filters"]
    answer: 0
    explain: "Write it once."
  - question: "May you make a video of a real person saying something they did not?"
    options: ["No","Yes","Only for ads"]
    answer: 0
    explain: "Get real consent and never fake statements."
  - question: "Should invented customer videos be presented as genuine?"
    options: ["No, that deceives people","Yes","Only short ones"]
    answer: 0
    explain: "Label actors and AI content as platforms and law require."
task: "Make three matching posts and one clip of a few seconds from your best product image."
solution: |
  Direction: morning light, cream, close up
  Clip: start image -> slow push in, no invented claims
---

Magnific's **Video Generator** works from text or from a start image, and can use a start and end image. A **Custom Character** keeps an invented person looking the same.

Plan the shots first, keep clips short and add captions. Check each platform's rules on labelling AI content.

## Worked example

Plan the shots before you generate:

| Seconds | Shot | Caption |
|---|---|---|
| 0–3 | Hands pouring wax | Hand poured in small batches. |
| 3–6 | Lit candle on a table | Each candle burns for about 40 hours. |

Add the captions to the page. Save as `video.html`, with your own clip beside it as `candle.mp4`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<video controls width="640" height="360" style="max-width: 100%; height: auto">
  <source src="candle.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English" default>
</video>
```

And `captions.vtt`:

```text
WEBVTT

00:00.000 --> 00:03.000
Hand poured in small batches.

00:03.000 --> 00:06.000
Each candle burns for about 40 hours.
```

## Common mistakes

| Mistake | What to do instead |
|---|---|
| No captions | Many people watch without sound. |
| Autoplay with sound | Let the person press play. |
| Claims in the video nobody checked | Check them like page text. |

## Key takeaways

- One direction, many sizes.
- Captions for those without sound.
- Never fake testimonials or endorsements.
