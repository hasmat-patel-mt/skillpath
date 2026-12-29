---
title: "Block themes and the Site Editor"
description: "Understand how a block theme is built from HTML templates and parts, and how the Site Editor edits them."
order: 13
section: "Module 3: Gutenberg editor and block themes"
minutes: 8
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Block theme anatomy</b> Folders, hierarchy, where edits are saved.

<em>Hour 2 · Guided</em> <b>Explore the Site Editor</b> Edit a template, part, and navigation.

<em>Hour 3 · Build alone</em> <b>Create a theme</b> Child theme with style.css and theme.json.

<em>Hour 4 · Review</em> <b>Map</b> Draw the folder tree and the template hierarchy from memory.

## Senior HTML developer fast-track

<p>Lesson 13 shares <strong>Day 8</strong> of the 30-day plan with Lesson 14. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Template structure and partials.</p>

<strong>Spend your time on</strong> 

<p>Where customisations are stored (database vs theme files), the Site Editor, and the block-theme folder layout.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>layouts/ and partials/</td><td>templates/*.html and parts/*.html</td></tr><tr><td>Design tokens file</td><td>theme.json</td></tr><tr><td>Hand-edited HTML templates</td><td>Site Editor edits saved in the database, exportable to files</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Create a child block theme, change a template in the Site Editor, then export it and commit the change to the theme files.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+full+site+editing+tutorial">Full Site Editing tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+block+theme+from+scratch">Build a block theme from scratch</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+site+editor+templates+template+parts">Site Editor templates and template parts</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Classic theme versus block theme


````text
classic-theme/
├─ style.css
├─ functions.php
├─ index.php
├─ header.php
├─ footer.php
├─ single.php
├─ page.php
├─ 404.php
└─ template-parts/   PHP includes
````



````text
block-theme/
├─ style.css         header (and optional CSS)
├─ theme.json        ★ design settings
├─ functions.php     optional
├─ templates/
│  ├─ index.html     required
│  ├─ single.html
│  ├─ page.html
│  └─ 404.html
├─ parts/
│  ├─ header.html
│  └─ footer.html
├─ patterns/       PHP pattern files
├─ styles/         style variations (JSON)
└─ assets/           images, fonts
````


<p>The big difference: in a block theme the page structure is made of <strong>blocks stored in HTML files</strong> and edited visually, not PHP functions like <code>get_header()</code>. You can still use PHP (<code>functions.php</code>, patterns, dynamic blocks) for logic. A block theme is recognised by having <code>templates/index.html</code>.</p>

<blockquote>

<p><strong>Classic themes remain valid</strong> Many client sites still use classic themes with PHP templates (Module 2). Everything you learn here about blocks still helps there, and you can also mix: a classic theme may add <code>theme.json</code> to control editor settings.</p></blockquote>

## 2 Templates and template parts

<ul>
<li><strong>Templates</strong> (<code>templates/*.html</code>) describe a whole page type: single post, archive, search, 404.</li>
<li><strong>Template parts</strong> (<code>parts/*.html</code>) are reusable pieces, almost always <code>header</code> and <code>footer</code>, included by templates.</li>
</ul>

templates/page.html


````html
<!-- wp:template-part {"slug":"header","tagName":"header"} /-->

<!-- wp:group {"tagName":"main","layout":{"type":"constrained"}} -->
<main class="wp-block-group">
	<!-- wp:post-title {"level":1} /-->
	<!-- wp:post-content {"layout":{"type":"constrained"}} /-->
</main>
<!-- /wp:group -->

<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->
````


<p><code>post-title</code> and <code>post-content</code> are <strong>dynamic blocks</strong> that output the current page's data. They are why one template serves every page. Template parts can be assigned an <em>area</em> (header, footer, or general) in <code>theme.json</code> under <code>templateParts</code> so the editor lists them correctly.</p>

## 3 The template hierarchy in HTML files

<p>It is the same hierarchy you learned in Module 1, with <code>.html</code> files. WordPress takes the first file that exists:</p>


````text
Front page
├─ front-page.html
├─ home.html  / page.html
└─ index.html

Blog posts index
├─ home.html
└─ index.html

Single post
├─ single-post.html
├─ single.html
└─ index.html
````



````text
Page
├─ page-about.html  (slug)
├─ page.html
└─ index.html

Archive / category
├─ category-news.html
├─ category.html
├─ archive.html
└─ index.html

Search → search.html
Not found → 404.html
````


<p>For a <em>specific</em> page, editors can also choose a <strong>custom template</strong> you declare in <code>theme.json</code> (<code>customTemplates</code>). Example name: <code>page-landing</code> with title “Landing page”; the file is <code>templates/page-landing.html</code>.</p>

## 4 A tour of the Site Editor

<p>Open it from <strong>Appearance → Editor</strong> (the label has varied slightly between versions). The left navigation includes:</p>

<ul>
<li><strong>Navigation</strong>: manage menus (stored as <code>wp_navigation</code> posts).</li>
<li><strong>Styles</strong>: global colours, typography, layout, and per-block styles (Lesson 14).</li>
<li><strong>Pages</strong>: edit pages inside the real site frame.</li>
<li><strong>Templates</strong>: every template in the theme, plus the ability to add new ones (for example a category archive).</li>
<li><strong>Patterns</strong>: your patterns and template parts.</li>
</ul>

<p>Inside a template you edit like a page, but you are editing the structure that wraps all content. Click the template name in the top bar to switch templates or see which one applies. Use <strong>List View</strong> heavily: templates are deeply nested.</p>

<p>The <strong>Navigation block</strong> (<code>core/navigation</code>) builds menus out of Page Link, Custom Link, Submenu, and Page List blocks. It has an <em>Overlay menu</em> setting (Never / Mobile / Always) for the hamburger behaviour. The menu content is saved in a <code>wp_navigation</code> post and referenced by the block, so the same menu can be reused in several places.</p>

## 5 Where do your edits go? Database versus theme files

<p>This is the most important concept of the day.</p>


````text
Theme file  templates/single.html         the default, version-controlled
       │
       ▼  (editor saves changes)
Database    post type wp_template          your customised copy, overrides the file
           post type wp_template_part
           post type wp_global_styles    Styles panel changes
           post type wp_navigation       menus
````


<ul>
<li>When you edit and save a template in the Site Editor, WordPress stores a copy in the database. From then on, <strong>the database copy wins over the file</strong>; changing the HTML file in the theme appears to do nothing.</li>
<li>The editor shows a <strong>customised</strong> indicator and offers <strong>Reset/Clear customisations</strong> to remove the database copy and fall back to the file.</li>
<li>Database customisations are tied to the active theme and are not in Git. For client work you want the final design <em>in files</em>.</li>
</ul>

<p>To move design into files: copy the block markup from the Code editor into the HTML file and clear the customisation, or use the official <strong>Create Block Theme</strong> plugin (from WordPress.org), which can save the current Site Editor changes into a theme or export a copy. Check its current feature set before relying on a specific option.</p>

<blockquote>

<p><strong>Team workflow</strong> Decide early: either the client edits in the Site Editor (database is the source of truth, take backups), or developers own templates in files (clear customisations before deploying). Mixing both leads to “my change did not show up” confusion.</p></blockquote>

## 6 Creating a block theme (child theme of a default theme)

<p>The fastest valid start is a <strong>child theme</strong> of a default block theme. You write almost nothing, and the parent supplies templates and parts. In <code>wp-content/themes/</code> create <code>studio-block/</code>:</p>

wp-content/themes/studio-block/style.css


````text
/*
Theme Name: Studio Block
Description: A child theme of Twenty Twenty-Five.
Author: Your Name
Template: twentytwentyfive
Version: 0.1.0
Text Domain: studio-block
*/
````


wp-content/themes/studio-block/theme.json


````json
{
	"$schema": "https://schemas.wp.org/trunk/theme.json",
	"version": 3,
	"settings": {
		"color": {
			"palette": [
				{ "slug": "primary", "color": "#0b5fff", "name": "Primary" }
			]
		}
	}
}
````


<ul>
<li><code>Template:</code> names the <strong>parent theme's folder</strong>. It must exist in <code>themes/</code> (Twenty Twenty-Five ships with recent WordPress; use any installed default block theme if it differs).</li>
<li>A child theme's <code>theme.json</code> is <strong>merged</strong> over the parent's: only write what you change. The child's templates, parts, and patterns replace same-named files from the parent.</li>
<li>Activate it under Appearance → Themes. If the palette looks unchanged, check that you did not reset Styles in the Site Editor: user choices saved in the database override <code>theme.json</code>.</li>
<li>A stand-alone block theme is the same minus <code>Template:</code>, plus your own <code>templates/index.html</code>. You will build one on Lesson 15.</li>
</ul>

<blockquote>

<p><strong>Is style.css loaded?</strong> A block theme's <code>style.css</code> is mainly the header that identifies the theme. If you add real CSS there, open DevTools → Network and confirm it loads; if not, enqueue it with <code>wp_enqueue_style( 'studio-block', get_stylesheet_uri(), array(), wp_get_theme()->get( 'Version' ) )</code> on <code>wp_enqueue_scripts</code>. Prefer <code>theme.json</code> over CSS whenever it can express the style.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Install and activate a default block theme (for example Twenty Twenty-Five), open the Site Editor, and list its templates and template parts.
</li>
<li>
Edit the header part (change the menu and add a button), save, then use Reset/Clear customisations and watch it revert.
</li>
<li>
Build a Navigation menu with a submenu and set the overlay menu to Mobile. Test it in Mobile preview.
</li>
<li>
Add a new template (for example a category archive or a custom page template) in the Site Editor, then find where it is stored in the database (<code>post_type = 'wp_template'</code>).
</li>
<li>
Create the <code>studio-block</code> child theme with <code>style.css</code> and <code>theme.json</code>, activate it, and confirm the new Primary colour appears in the editor's palette.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Editing a template file and seeing no change.</b> A saved database customisation overrides the file. Clear customisations in the Site Editor.</li>
<li><b>Wrong <code>Template:</code> value.</b> It must be the parent theme's folder name, not its display name, otherwise WordPress reports a missing parent.</li>
<li><b>Putting visual design in functions.php or CSS first.</b> Reach for blocks and <code>theme.json</code> first; custom CSS is the last resort.</li>
</ul>

## Self-check

<details><summary>What is the minimum a block theme needs?</summary>
A <code>style.css</code> with the theme header and a <code>templates/index.html</code>. A <code>theme.json</code> is strongly recommended.
</details>

<details><summary>Where is a template stored after you save it in the Site Editor?</summary>
In the database as a <code>wp_template</code> post. It takes priority over the theme file until you clear the customisation.
</details>

<details><summary>How does a child theme's theme.json interact with its parent's?</summary>
It is merged on top: you only need to include the settings and styles you change.
</details>

Mark Lesson 13 complete
