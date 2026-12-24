---
title: "Request lifecycle and the template hierarchy"
description: "Follow a URL from the browser to the finished HTML, and learn how WordPress picks a template."
order: 4
section: "Module 1: Core, folder structure, and the database"
minutes: 5
level: "Beginner"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Lifecycle</b> Study both diagrams.

<em>Hour 2 · Guided</em> <b>Query Monitor</b> See templates and hooks live.

<em>Hour 3 · Build alone</em> <b>Predict &amp; verify</b> Guess the template for 8 URLs, then check.

<em>Hour 4 · Review</em> <b>Redraw</b> Both diagrams from memory.

## Senior HTML developer fast-track

<p>Lesson 4 shares <strong>Day 2</strong> of the 30-day plan with Lesson 3. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>HTTP, URLs, query strings. You know the web; only the WordPress layer is new.</p>

<strong>Spend your time on</strong> 

<p>How a pretty URL becomes a query and then a template. The template hierarchy is the single most important idea in theme work.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>/about/index.html on disk</td><td>Rewrite rules send /about/ to index.php, then a template is chosen</td></tr><tr><td>Client-side router (SPA)</td><td>Template hierarchy: server-side routing by content type</td></tr><tr><td>Layout include (header/footer)</td><td>header.php, footer.php, template parts</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Draw a sequence diagram of one request and annotate it with the hooks that fire (plugins_loaded, init, template_redirect, wp_head, wp_footer).</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+template+hierarchy+explained">Template hierarchy explained</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+request+lifecycle+hooks+order">WordPress request lifecycle</a></li><li><a href="https://www.youtube.com/results?search_query=query+monitor+plugin+tutorial+wordpress">Query Monitor tutorial</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 From URL to HTML


````text
Browser requests /about/
└─ Web server  file not found → .htaccess rewrites to index.php
   └─ index.php
      └─ wp-blog-header.php
         ├─ wp-load.php        finds and reads wp-config.php
         ├─ wp-settings.php    loads mu-plugins → plugins → theme functions.php
         ├─ parse request       permalink /about/ → query vars (pagename=about)
         ├─ main query          WP_Query fetches the page from wp_posts
         └─ template-loader.php
            └─ template hierarchy picks a file
               └─ header.php → The Loop → footer.php → HTML
````


<p>Two ideas to remember: <strong>(1)</strong> pretty URLs are not real folders; the server hands them to <code>index.php</code> and WordPress interprets them. <strong>(2)</strong> WordPress runs the database query <em>before</em> it chooses the template, so the template already knows what content it shows.</p>

## 2 Load order matters

<ol>
<li><strong>mu-plugins</strong> (alphabetical)</li>
<li><strong>Active plugins</strong> (alphabetical) → hook <code>plugins_loaded</code></li>
<li><strong>Theme functions.php</strong> (child first, then parent) → hook <code>after_setup_theme</code></li>
<li>Hook <code>init</code>: register post types, taxonomies, and most setup code</li>
<li>Hook <code>template_redirect</code>, then the template is loaded</li>
<li>Inside the template: <code>wp_head</code> in the head, <code>wp_footer</code> before closing body</li>
</ol>

<blockquote>

<p><strong>Why it matters</strong> If your code depends on something that has not loaded yet, it silently fails. Knowing the order tells you which hook to attach to (you will use hooks in Module 2).</p></blockquote>

## 3 The template hierarchy

<p>For each type of URL, WordPress checks a list of template files from most specific to least specific and uses the <strong>first one that exists</strong>. <code>index.php</code> is always the last fallback.</p>


````text
A Page (/about/)
├─ custom template (chosen in editor)
├─ page-about.php  (slug)
├─ page-42.php     (ID)
├─ page.php
├─ singular.php
└─ index.php
````



````text
A Post (/my-first-post/)
├─ single-post.php
├─ single.php
├─ singular.php
└─ index.php

A CPT "service"
├─ single-service.php
├─ single.php
└─ index.php
````



````text
Category archive
├─ category-news.php
├─ category.php
├─ archive.php
└─ index.php
````



````text
Front page
├─ front-page.php   always wins
├─ home.php  / page.php
└─ index.php

Not found  → 404.php → index.php
Search     → search.php → index.php
````


<blockquote>

<p><strong>Block themes</strong> Block themes follow the same hierarchy but use HTML files in <code>templates/</code> (for example <code>templates/single.html</code>) instead of PHP files.</p></blockquote>

## 4 Front page vs blog page

<p>In Settings → Reading you choose “Your homepage displays” either <em>Latest posts</em> or <em>A static page</em>. <code>front-page.php</code> is used for the site's front page <strong>regardless</strong> of that setting. <code>home.php</code> is the template for the <em>blog posts index</em>, which is not always the front page. This is the most common beginner confusion.</p>

## 5 See it live with Query Monitor

<p>Install the free <strong>Query Monitor</strong> plugin. Its toolbar item shows the loaded <strong>template file</strong> and template parts, every database query with its caller, PHP errors, hooks fired, and enqueued scripts and styles. It is the single most useful debugging tool in WordPress.</p>

<blockquote>

<p><strong>Habit</strong> Whenever you do not know which file produced something, open Query Monitor → Template.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Install and activate Query Monitor.
</li>
<li>
For 8 URLs (home, a page, a post, a category, search, 404, an author, a date archive) write down the template you <em>predict</em>, then confirm with Query Monitor.
</li>
<li>
Change Settings → Permalinks to “Post name” and watch <code>.htaccess</code> change.
</li>
<li>
Switch Reading settings between latest posts and a static page. Note which template each URL uses.
</li>
<li>
Redraw the request lifecycle and the page hierarchy from memory.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Expecting page.php to render the homepage.</b> If <code>front-page.php</code> exists it wins.</li>
<li><b>Forgetting to re-save permalinks</b> after registering a new post type, which causes 404s on its URLs.</li>
<li><b>Creating a template file with a typo in the name.</b> WordPress silently skips it and falls back.</li>
</ul>

## Self-check

<details><summary>What file is the last fallback for every request?</summary>
<code>index.php</code>.
</details>

<details><summary>Does WordPress choose the template before or after querying the database?</summary>
After. The main query runs first; the template loader then picks a file based on what was found.
</details>

<details><summary>Which template is used for a single post of the custom post type “service”?</summary>
<code>single-service.php</code>, else <code>single.php</code>, else <code>singular.php</code>, else <code>index.php</code>.
</details>

Mark Lesson 4 complete
