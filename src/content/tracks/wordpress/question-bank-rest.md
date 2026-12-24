---
title: "Question bank: REST"
description: "Interview questions about REST, with answers."
order: 66
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>How do you add a custom REST endpoint securely? (Intermediate)</summary>

Use register\_rest\_route on rest\_api\_init with a namespace and version, define methods, a callback, validate\_callback/sanitize\_callback or args schema for each parameter, and a real permission\_callback (never leave it out; \_\_return\_true only for truly public reads). Return WP\_REST\_Response or WP\_Error with status codes.

</details>

<details>
<summary>When would you go headless, and what do you give up? (Advanced)</summary>

Go headless when you need a custom front-end stack, multiple channels, or a team that works in JavaScript. You give up theme-based previews, most plugin front-end output, built-in caching and SEO conveniences, and you take on a second deployment and its security surface. For most brochure and content sites a normal or block theme is cheaper and safer.

</details>
