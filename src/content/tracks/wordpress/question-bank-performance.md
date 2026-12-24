---
title: "Question bank: Performance"
description: "Interview questions about Performance, with answers."
order: 63
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>What are transients and the object cache, and when do you use each? (Intermediate)</summary>

Transients store temporary data with an expiry (set\_transient/get\_transient), in wp\_options by default or in an external object cache if one is installed. The object cache (wp\_cache\_get/set) holds data for the request, or across requests with Redis or Memcached. Use them to avoid repeating expensive queries or remote API calls; always plan invalidation and a fallback when the cache is empty.

</details>

<details>
<summary>How would you speed up a slow WordPress site? (Intermediate)</summary>

Measure first (Query Monitor, Lighthouse, server logs). Then: page caching and a CDN, object caching, optimized images (modern formats, correct sizes, lazy loading), fewer and deferred scripts, removing unused plugins, fixing slow queries and autoloaded options, a current PHP version, and a good host. Fix the biggest measured bottleneck, not a checklist.

</details>

<details>
<summary>What problems come from large autoloaded options or meta queries? (Advanced)</summary>

Autoloaded options are loaded on every request, so thousands of rows or large serialized blobs add memory and time. Meta queries (especially with LIKE or multiple joins) cannot use good indexes on wp\_postmeta and slow down on big tables. Mitigate by disabling autoload for big options, storing queryable values in taxonomies or custom tables with proper indexes, and caching results.

</details>
