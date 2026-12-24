---
title: "Question bank: Process"
description: "Interview questions about Process, with answers."
order: 68
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>A client's site was hacked. What are your first steps? (Intermediate)</summary>

Put the site in maintenance mode, take a full backup for forensics, change all passwords and keys, identify the entry point from logs, update core, themes and plugins, remove unknown files and admin users, compare core files with wp core verify-checksums, restore from a clean backup if needed, then harden (least privilege, 2FA, file permissions, WAF) and write a short incident report.

</details>

<details>
<summary>How do you choose between a custom build and a page builder? (Basic)</summary>

Look at budget, timeline, editing needs and performance targets. Page builders speed up marketing sites and give clients visual control but add weight and lock-in. Custom blocks or themes give cleaner output and control but cost more up front. Often the answer is a block theme with a small set of custom blocks and patterns.

</details>

<details>
<summary>How do you review a pull request in a WordPress codebase? (Advanced)</summary>

Check security first (escaping, sanitizing, nonces, capabilities, prepared SQL), then correctness and edge cases, performance of queries and assets, coding standards and prefixing, backward compatibility, translations and accessibility, then tests and documentation. Ask for the reasoning behind unusual choices.

</details>
