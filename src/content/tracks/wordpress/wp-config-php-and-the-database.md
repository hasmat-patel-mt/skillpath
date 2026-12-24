---
title: "wp-config.php and the database"
description: "Turn on debugging, then learn where WordPress actually stores your content."
order: 3
section: "Module 1: Core, folder structure, and the database"
minutes: 5
level: "Beginner"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Config &amp; tables</b> Constants and table purposes.

<em>Hour 2 · Guided</em> <b>Debug on</b> Enable logging, trigger an error.

<em>Hour 3 · Build alone</em> <b>Query the DB</b> Find a page, its meta, and site URL.

<em>Hour 4 · Review</em> <b>Notes</b> Draw the posts ↔ postmeta relation.

## Senior HTML developer fast-track

<p>Lesson 3 shares <strong>Day 2</strong> of the 30-day plan with Lesson 4. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Using the console and DevTools to debug. You are far ahead here.</p>

<strong>Spend your time on</strong> 

<p>Thinking relationally: posts and postmeta as rows, serialized data, and why every WordPress developer must read the database.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>JSON data file / CMS entry</td><td>A row in wp_posts plus key/value rows in wp_postmeta</td></tr><tr><td>localStorage settings</td><td>wp_options (site-wide settings)</td></tr><tr><td>data-* attributes on an element</td><td>Post meta attached to a post ID</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Write three read-only SQL queries: latest pages, all meta for one page, and every post that has a given meta key.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+database+structure+explained">WordPress database structure</a></li><li><a href="https://www.youtube.com/results?search_query=wp_postmeta+table+explained">wp_postmeta and wp_options</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+wp_debug+debug+log+tutorial">Debug mode and debug.log</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 What wp-config.php contains

wp-config.php (simplified)


````php
<?php
define( 'DB_NAME',     'local' );      // database name
define( 'DB_USER',     'root' );       // database user
define( 'DB_PASSWORD', 'root' );       // database password
define( 'DB_HOST',     'localhost' );  // database server
define( 'DB_CHARSET',  'utf8' );

// Unique keys and salts: secure login cookies. Never share them.
define( 'AUTH_KEY', '...' );  // ...and seven more

$table_prefix = 'wp_';  // prefix for every table name

define( 'WP_DEBUG', false );

/* That's all, stop editing! Happy publishing. */
require_once ABSPATH . 'wp-settings.php';
````


<p>Everything you add must go <strong>above</strong> the “That's all, stop editing!” line. The last line loads WordPress itself.</p>

<blockquote>

<p><strong>Security</strong> wp-config.php holds your database password. Never commit it to a public repository and never paste it into a forum.</p></blockquote>

## 2 Turn debugging on (do this on every dev site)

<p>With debugging off, PHP errors show a blank white page. Turn it on so mistakes explain themselves, but log to a file instead of showing errors to visitors.</p>

wp-config.php


````text
define( 'WP_DEBUG', true );          // turn on debug mode
define( 'WP_DEBUG_LOG', true );      // write errors to wp-content/debug.log
define( 'WP_DEBUG_DISPLAY', false ); // do not print errors on the page
define( 'SCRIPT_DEBUG', true );      // use unminified core JS/CSS
````


<p>Errors now appear in <code>wp-content/debug.log</code>. Keep that file open in a VS Code tab while you work.</p>

<blockquote>

<p><strong>Production</strong> On a live site set <code>WP_DEBUG</code> to <code>false</code>. Never display errors publicly: they leak file paths and sometimes secrets.</p></blockquote>

## 3 The default database tables

<p>A fresh install creates 12 tables, each prefixed with <code>wp_</code> (or your custom prefix). You only need to know the first six well right now.</p>

<table>
<thead><tr><th>Table</th><th>Stores</th></tr></thead>
<tbody>
<tr><td><code>wp_posts</code></td><td>Posts, pages, media, menu items, revisions, and every custom post type.</td></tr>
<tr><td><code>wp_postmeta</code></td><td>Extra key/value data for a post. <strong>ACF and Elementor save here.</strong> </td></tr>
<tr><td><code>wp_options</code></td><td>Site settings: URL, title, active theme, plugin settings.</td></tr>
<tr><td><code>wp_users</code> / <code>wp_usermeta</code></td><td>Accounts and their extra data (roles live in usermeta).</td></tr>
<tr><td><code>wp_terms</code>, <code>wp_term_taxonomy</code>, <code>wp_term_relationships</code></td><td>Categories, tags, and custom taxonomies, and which posts they attach to.</td></tr>
<tr><td><code>wp_termmeta</code></td><td>Extra data for terms.</td></tr>
<tr><td><code>wp_comments</code> / <code>wp_commentmeta</code></td><td>Comments and their extra data.</td></tr>
<tr><td><code>wp_links</code></td><td>Legacy blogroll. Rarely used.</td></tr>
</tbody>
</table>

## 4 How posts and meta connect

<p>One row in <code>wp_posts</code> can have many rows in <code>wp_postmeta</code>. They are linked by the post's ID.</p>


````text
wp_posts  ID=42, post_title="About us", post_type="page", post_status="publish"
   └─ wp_postmeta  post_id=42
        ├─ meta_key="_wp_page_template"   meta_value="default"
        ├─ meta_key="hero_title"          meta_value="We build websites"   ← an ACF field
        └─ meta_key="_elementor_data"     meta_value="[ ...JSON... ]"      ← Elementor layout
````


<p>Meta keys starting with an underscore (<code>_</code>) are “hidden” from the default custom-fields box. This is why you will see two rows per ACF field: the value and a hidden reference to the field definition.</p>

<p><code>post_type</code> tells you what a row is (<code>post</code>, <code>page</code>, <code>attachment</code>, <code>revision</code>, <code>nav_menu_item</code>, your own CPTs). <code>post_status</code> is <code>publish</code>, <code>draft</code>, <code>trash</code>, and so on.</p>

## 5 Browse the database safely

<p>In Local open your site, go to the <strong>Database</strong> tab, and click <strong>Adminer</strong>. Choose <em>SQL command</em> and run these <strong>read-only</strong> queries:</p>

SQL


````text
-- 10 newest rows in wp_posts
SELECT ID, post_title, post_type, post_status
FROM wp_posts ORDER BY ID DESC LIMIT 10;

-- all meta for one post (replace 42 with a real ID)
SELECT meta_key, meta_value FROM wp_postmeta WHERE post_id = 42;

-- core site settings
SELECT option_name, option_value FROM wp_options
WHERE option_name IN ('siteurl', 'home', 'blogname', 'template', 'stylesheet');
````


<blockquote>

<p><strong>Careful</strong> Use <code>SELECT</code> only for now. A mistyped <code>UPDATE</code> or <code>DELETE</code> can destroy content. Back up before you ever write directly to the database, and prefer WordPress functions and WP-CLI.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Add the four debug constants to <code>wp-config.php</code> above the “stop editing” line.
</li>
<li>
Cause a harmless error (for example call <code>undefined_function()</code> in a test plugin) and find it in <code>wp-content/debug.log</code>, then remove it.
</li>
<li>
Open Adminer and list all tables. Match each to the table above.
</li>
<li>
Create a page called “About”, then find its row in <code>wp_posts</code> and its meta rows in <code>wp_postmeta</code>.
</li>
<li>
Find <code>siteurl</code> and <code>home</code> in <code>wp_options</code>.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Adding code below the “stop editing” line.</b> It runs after WordPress loads, so constants are ignored.</li>
<li><b>Displaying errors on a live site.</b> Log them to a file instead.</li>
<li><b>Editing the database by hand “just to fix one thing”.</b> Serialized data breaks easily. Use the admin, a plugin, or WP-CLI.</li>
</ul>

## Self-check

<details><summary>Where do ACF field values end up in the database?</summary>
In <code>wp_postmeta</code>, linked to the post by <code>post_id</code>. (Options-page fields go in <code>wp_options</code>.)
</details>

<details><summary>What does WP_DEBUG_LOG do?</summary>
Writes errors and notices to <code>wp-content/debug.log</code> instead of (or as well as) printing them.
</details>

<details><summary>Which table tells you the active theme?</summary>
<code>wp_options</code>, in the <code>template</code> and <code>stylesheet</code> rows.
</details>

Mark Lesson 3 complete
