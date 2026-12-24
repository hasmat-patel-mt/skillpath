---
title: "wp-content: themes, plugins, mu-plugins, uploads"
description: "Learn the one folder you will work in every day, and where each kind of code belongs."
order: 2
section: "Module 1: Core, folder structure, and the database"
minutes: 5
level: "Beginner"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Folder roles</b> Themes vs plugins vs mu-plugins.

<em>Hour 2 · Guided</em> <b>Inspect files</b> Open a default theme and a plugin.

<em>Hour 3 · Build alone</em> <b>Decision table</b> Classify 10 example features.

<em>Hour 4 · Review</em> <b>Notes</b> Draw wp-content from memory.

## Senior HTML developer fast-track

<p>Lesson 2 shares <strong>Day 1</strong> of the 30-day plan with Lesson 1. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Folder naming and project organisation. You already structure projects well.</p>

<strong>Spend your time on</strong> 

<p>The decision that separates juniors from seniors: does this code belong in a theme, a plugin, or a mu-plugin?</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>/assets and shared partials</td><td>theme folder + get_template_part() partials</td></tr><tr><td>Reusable npm package or shared library</td><td>A plugin (features that outlive the design)</td></tr><tr><td>A config that must never be removed</td><td>A mu-plugin (always loaded, no activation)</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Write a one-page decision guide, 'Where does this code live?', with 10 real features from your past projects.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+mu+plugins+explained">Plugin vs functions.php vs mu-plugin</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+child+theme+vs+parent+theme">Child themes explained</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+theme+vs+plugin+difference">WordPress themes vs plugins</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 The wp-content map


````text
wp-content/
├─ themes/        one folder per theme; one is active
├─ plugins/       one folder (or single file) per plugin
├─ mu-plugins/    must-use plugins: always active (may not exist yet)
├─ uploads/        media library files, organised by year/month
├─ languages/      translation files
├─ upgrade/        temporary files during updates
├─ cache/          created by caching plugins (not core)
└─ index.php       "Silence is golden" — blocks directory listing
````


## 2 Themes: what makes a folder a theme

<p>A theme controls how the site looks. WordPress recognises a theme by two things: a <code>style.css</code> file whose top comment contains a <em>Theme Name</em>, and a template file (<code>index.php</code> for classic themes, or <code>templates/index.html</code> for block themes).</p>

style.css


````text
/*
Theme Name: My First Theme
Author: Your Name
Version: 0.1.0
*/
````


<ul>
<li><strong>Only one theme is active</strong>, but you can keep others installed.</li>
<li>A <strong>child theme</strong> inherits a <strong>parent theme</strong> and overrides only what you change. It is the safe way to customise a third-party theme.</li>
<li>Open <code>themes/twentytwentyfive</code> (or the newest default theme) and compare its folder with the two theme trees on the overview page.</li>
</ul>

## 3 Plugins: features that survive a theme change

<p>A plugin adds functionality: contact forms, SEO tools, custom post types. A plugin is a PHP file with a header comment, either directly in <code>plugins/</code> or inside its own folder.</p>

plugins/hello-dev/hello-dev.php


````php
<?php
/**
 * Plugin Name: Hello Dev
 * Description: My first plugin.
 * Version:     0.1.0
 * Author:      Your Name
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Never run this file directly.
}
````


<p>Plugins must be <strong>activated</strong> in Plugins → Installed Plugins. WordPress loads active plugins in alphabetical order during startup, <em>before</em> the theme's <code>functions.php</code>.</p>

<blockquote>

<p><strong>Why ABSPATH?</strong> Visiting the file's URL directly would run it without WordPress. The <code>ABSPATH</code> check stops that. Put it at the top of every PHP file that only defines functions or classes.</p></blockquote>

## 4 mu-plugins: always-on custom code

<p>“Must-use” plugins live in <code>wp-content/mu-plugins/</code>. They load automatically, cannot be deactivated from the dashboard, and are not touched by plugin updates. This makes them ideal for <em>site-specific</em> code that must never be switched off (for example custom post types for a client).</p>

<ul>
<li>Create the folder yourself if it does not exist.</li>
<li>Only PHP files <strong>directly</strong> inside <code>mu-plugins/</code> load automatically. A file inside a subfolder needs a small loader file next to it.</li>
<li>They load before normal plugins, in alphabetical order.</li>
</ul>

## 5 uploads and the rest

<p>Every media upload goes to <code>uploads/YYYY/MM/</code>. WordPress also generates several resized copies (for example <code>photo-300x200.jpg</code>). Because uploads are <em>content</em>, not code, you never commit them to Git and you copy them separately when moving a site.</p>

## 6 Where should my code go?

<table>
<thead><tr><th>If the code is about…</th><th>Put it in…</th><th>Why</th></tr></thead>
<tbody>
<tr><td>How the site looks (templates, CSS, header, footer)</td><td>Theme</td><td>Design belongs to the theme.</td></tr>
<tr><td>Features that should survive a theme change (CPTs, forms, SEO)</td><td>Plugin</td><td>Content keeps working if the design changes.</td></tr>
<tr><td>Site-specific code that must always run</td><td>mu-plugin</td><td>Cannot be switched off by accident.</td></tr>
<tr><td>Small theme-only helpers (enqueue styles, menus)</td><td>functions.php</td><td>Part of the theme's setup.</td></tr>
<tr><td>Changes to someone else's theme</td><td>Child theme</td><td>Survives parent theme updates.</td></tr>
</tbody>
</table>

## Hands-on tasks

<ul>
<li>
Open the newest default theme folder and list every file and folder it contains.
</li>
<li>
Find the header comment (the plugin name) in two installed plugins.
</li>
<li>
Upload an image in the Media Library and locate its files in <code>uploads/</code>.
</li>
<li>
Create an empty <code>mu-plugins</code> folder inside <code>wp-content</code>.
</li>
<li>
Classify these into theme / plugin / mu-plugin: contact form, custom post type “Services”, footer layout, Google Analytics snippet, brand colours.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Putting features in the theme.</b> Switch the theme and your custom post types vanish.</li>
<li><b>Editing a third-party plugin or theme directly.</b> Updates overwrite it. Use hooks or a child theme.</li>
<li><b>Committing uploads/ to Git.</b> It bloats the repo with content, not code.</li>
</ul>

## Self-check

<details><summary>What two things make a folder a classic theme?</summary>
A <code>style.css</code> with a Theme Name header and an <code>index.php</code> template.
</details>

<details><summary>How is a mu-plugin different from a normal plugin?</summary>
It loads automatically, cannot be deactivated from the dashboard, and loads before normal plugins.
</details>

<details><summary>Why does a plugin file start with an ABSPATH check?</summary>
To stop the file running if someone requests its URL directly, outside WordPress.
</details>

Mark Lesson 2 complete
