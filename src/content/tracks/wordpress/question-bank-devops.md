---
title: "Question bank: DevOps"
description: "Interview questions about DevOps, with answers."
order: 67
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>How do you move a WordPress site to a new domain? (Intermediate)</summary>

Export the database, import it on the new server, update wp-config.php, and run wp search-replace 'old' 'new' (with --dry-run first) so serialized data stays valid. Then flush permalinks and caches, check hard-coded URLs, mixed content and redirects, and verify uploads and email.

</details>

<details>
<summary>What do you put in version control for a WordPress project? (Intermediate)</summary>

Custom themes, custom plugins, mu-plugins, composer.json and lock file, build config and docs. Ignore core, uploads, vendor plugins managed by Composer, wp-config.php with secrets and environment-specific files. Keep secrets in environment variables.

</details>

<details>
<summary>Describe a safe deployment process. (Advanced)</summary>

Pull request with automated PHPCS and tests, review, merge to main, build assets, deploy to staging, smoke test, deploy to production using atomic release or rsync, run migrations and cache flush, monitor errors, and keep a one-step rollback and a recent verified backup.

</details>
