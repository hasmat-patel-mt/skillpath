---
title: "Mini-project: a complete block theme"
description: "Build a stand-alone block theme with a homepage, blog index, single post and 404 template, shared header and footer parts, two patterns, and design tokens in theme.json."
order: 15
section: "Module 3: Gutenberg editor and block themes"
minutes: 9
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Read the plan</b> Understand the file map and acceptance criteria.

<em>Hour 2 · Guided</em> <b>Foundation</b> Steps 1–4: theme files, theme.json, parts.

<em>Hour 3 · Build alone</em> <b>Templates</b> Steps 5–7: patterns and the four templates, from your own notes first.

<em>Hour 4 · Review</em> <b>Test &amp; polish</b> Steps 8–9: acceptance checklist, mobile, brand-colour test.

## Senior HTML developer fast-track

<p>Lesson 15 is the whole of <strong>Day 9</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Visual build of the pages. Get the layout right quickly.</p>

<strong>Spend your time on</strong> 

<p>Doing it the WordPress way: template parts, patterns and tokens only, no one-off inline styles.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Page templates per layout</td><td>templates/ for home, index, single, 404</td></tr><tr><td>Global stylesheet</td><td>theme.json plus a small style.css</td></tr><tr><td>QA checklist</td><td>Site Editor + Query Monitor + Lighthouse</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Reach 100 on Lighthouse accessibility for all four templates and 90+ on performance.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=build+wordpress+block+theme+project+tutorial">Block theme project</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+block+theme+homepage+template">Block theme homepage template</a></li><li><a href="https://www.youtube.com/results?search_query=lighthouse+accessibility+score+fix">Lighthouse accessibility fixes</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll build

## 1 The target and the file map

<p>A small agency site called “Studio”. Create a new folder <code>wp-content/themes/studio-site/</code> (stand-alone: no <code>Template:</code> line, so it does not depend on another theme). You may copy ideas from the Lesson 13 child theme, but do not copy its <code>Template:</code> header.</p>


````text
studio-site/
├─ style.css
├─ theme.json
├─ functions.php
├─ parts/
│  ├─ header.html
│  └─ footer.html
├─ patterns/
│  ├─ hero.php
│  └─ cta.php
└─ templates/
   ├─ index.html
   ├─ front-page.html     homepage
   ├─ home.html           blog index
   ├─ single.html         single post
   ├─ page.html
   └─ 404.html
````


<p>Before building, set <strong>Settings → Reading</strong> to “Your homepage displays: A static page”, choose a Home page and a Blog page (create two empty pages first). This makes <code>front-page.html</code> and <code>home.html</code> separate screens, exactly the confusion from Module 1, Lesson 4.</p>

## 2 Step 1: style.css and functions.php

style.css


````text
/*
Theme Name: Studio Site
Description: A small block theme built in Module 3.
Author: Your Name
Version: 0.1.0
Requires at least: 6.6
Text Domain: studio-site
*/
````


functions.php


````php
<?php
/**
 * Studio Site theme setup.
 *
 * @package studio-site
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', 'studio_site_register_pattern_category' );

/**
 * Registers a pattern category used by the theme's patterns.
 */
function studio_site_register_pattern_category() {
	register_block_pattern_category(
		'studio-site',
		array( 'label' => __( 'Studio Site', 'studio-site' ) )
	);
}
````


<p>The theme needs no stylesheet enqueue yet because all the design lives in <code>theme.json</code>. If you later add CSS to <code>style.css</code>, enqueue it (see Lesson 13).</p>

## 3 Step 2: theme.json design tokens

theme.json


````json
{
	"$schema": "https://schemas.wp.org/trunk/theme.json",
	"version": 3,
	"settings": {
		"appearanceTools": true,
		"layout": { "contentSize": "720px", "wideSize": "1200px" },
		"color": {
			"defaultPalette": false,
			"palette": [
				{ "slug": "base",     "color": "#ffffff", "name": "Base" },
				{ "slug": "surface",  "color": "#f3f5f9", "name": "Surface" },
				{ "slug": "contrast", "color": "#111827", "name": "Contrast" },
				{ "slug": "primary",  "color": "#0b5fff", "name": "Primary" },
				{ "slug": "accent",   "color": "#f59e0b", "name": "Accent" }
			]
		},
		"typography": {
			"fluid": true,
			"fontFamilies": [
				{
					"slug": "system",
					"name": "System",
					"fontFamily": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
				}
			],
			"fontSizes": [
				{ "slug": "small",   "name": "Small",       "size": "0.875rem" },
				{ "slug": "medium",  "name": "Medium",      "size": "1.125rem" },
				{ "slug": "large",   "name": "Large",       "size": "2rem",   "fluid": { "min": "1.5rem", "max": "2rem" } },
				{ "slug": "x-large", "name": "Extra large", "size": "3.25rem", "fluid": { "min": "2.25rem", "max": "3.25rem" } }
			]
		},
		"spacing": {
			"units": [ "px", "rem", "%", "vw" ],
			"spacingSizes": [
				{ "slug": "30", "name": "S",  "size": "1rem" },
				{ "slug": "40", "name": "M",  "size": "1.5rem" },
				{ "slug": "50", "name": "L",  "size": "3rem" },
				{ "slug": "60", "name": "XL", "size": "5rem" }
			]
		},
		"custom": {
			"lineHeight": { "body": 1.6, "heading": 1.2 },
			"radius": { "card": "12px" }
		}
	},
	"styles": {
		"color": {
			"background": "var:preset|color|base",
			"text": "var:preset|color|contrast"
		},
		"typography": {
			"fontFamily": "var:preset|font-family|system",
			"fontSize": "var:preset|font-size|medium",
			"lineHeight": "var(--wp--custom--line-height--body)"
		},
		"spacing": {
			"blockGap": "var:preset|spacing|40",
			"padding": { "left": "var:preset|spacing|40", "right": "var:preset|spacing|40" }
		},
		"elements": {
			"link": { "color": { "text": "var:preset|color|primary" } },
			"heading": {
				"typography": { "fontWeight": "700", "lineHeight": "var(--wp--custom--line-height--heading)" }
			},
			"h1": { "typography": { "fontSize": "var:preset|font-size|x-large" } },
			"h2": { "typography": { "fontSize": "var:preset|font-size|large" } },
			"button": {
				"color": { "background": "var:preset|color|primary", "text": "var:preset|color|base" },
				"border": { "radius": "var(--wp--custom--radius--card)" }
			}
		},
		"blocks": {
			"core/image": { "border": { "radius": "var(--wp--custom--radius--card)" } }
		}
	},
	"templateParts": [
		{ "name": "header", "title": "Header", "area": "header" },
		{ "name": "footer", "title": "Footer", "area": "footer" }
	]
}
````


<p><code>appearanceTools</code> is a shortcut that switches on a bundle of design controls (border, link colour, padding, margin, block gap, and others) so you can fine-tune blocks while testing. Check in the editor that your palette, sizes and spacing appear, then continue.</p>

## 4 Step 3: header and footer template parts

parts/header.html


````html
<!-- wp:group {"align":"full","style":{"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull" style="padding-top:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30)">
	<!-- wp:group {"align":"wide","layout":{"type":"flex","flexWrap":"wrap","justifyContent":"space-between"}} -->
	<div class="wp-block-group alignwide">
		<!-- wp:site-title {"level":0,"isLink":true} /-->
		<!-- wp:navigation {"overlayMenu":"mobile","layout":{"type":"flex","setCascadingProperties":true,"justifyContent":"right"}} /-->
	</div>
	<!-- /wp:group -->
</div>
<!-- /wp:group -->
````


parts/footer.html


````html
<!-- wp:group {"align":"full","backgroundColor":"surface","style":{"spacing":{"padding":{"top":"var:preset|spacing|50","bottom":"var:preset|spacing|50"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull has-surface-background-color has-background" style="padding-top:var(--wp--preset--spacing--50);padding-bottom:var(--wp--preset--spacing--50)">
	<!-- wp:group {"align":"wide","layout":{"type":"flex","flexWrap":"wrap","justifyContent":"space-between"}} -->
	<div class="wp-block-group alignwide">
		<!-- wp:site-title {"level":0,"isLink":true} /-->
		<!-- wp:paragraph {"fontSize":"small"} -->
		<p class="has-small-font-size">Built with a block theme.</p>
		<!-- /wp:paragraph -->
	</div>
	<!-- /wp:group -->
</div>
<!-- /wp:group -->
````


<p>The navigation block with no <code>ref</code> shows your site's pages automatically until you create a menu. In the Site Editor open the header and build a real menu (Home, Blog, About). Do not worry if the editor rewrites the block markup you typed when you save; that is normal.</p>

<blockquote>

<p><strong>Shortcut</strong> If hand-typed block markup misbehaves, build the section visually in the Site Editor, open the Code editor, copy the markup, and paste it into your file. Then clear the customisation so the file is the source of truth.</p></blockquote>

## 5 Step 4: two patterns

patterns/hero.php


````php
<?php
/**
 * Title: Studio hero
 * Slug: studio-site/hero
 * Description: Full-width hero with heading, text and two buttons.
 * Categories: studio-site, banner
 * Keywords: hero, banner
 * Viewport Width: 1400
 */
?>
<!-- wp:group {"align":"full","backgroundColor":"primary","textColor":"base","style":{"spacing":{"padding":{"top":"var:preset|spacing|60","bottom":"var:preset|spacing|60"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull has-base-color has-primary-background-color has-text-color has-background" style="padding-top:var(--wp--preset--spacing--60);padding-bottom:var(--wp--preset--spacing--60)">
	<!-- wp:heading {"level":1} -->
	<h1 class="wp-block-heading"><?php echo esc_html_x( 'We build calm, fast websites', 'Hero heading', 'studio-site' ); ?></h1>
	<!-- /wp:heading -->

	<!-- wp:paragraph -->
	<p><?php echo esc_html_x( 'Design, development and care for small teams.', 'Hero text', 'studio-site' ); ?></p>
	<!-- /wp:paragraph -->

	<!-- wp:buttons -->
	<div class="wp-block-buttons">
		<!-- wp:button {"backgroundColor":"accent","textColor":"contrast"} -->
		<div class="wp-block-button"><a class="wp-block-button__link has-contrast-color has-accent-background-color has-text-color has-background wp-element-button"><?php echo esc_html_x( 'Start a project', 'Hero button', 'studio-site' ); ?></a></div>
		<!-- /wp:button -->
		<!-- wp:button {"className":"is-style-outline"} -->
		<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button"><?php echo esc_html_x( 'See our work', 'Hero button', 'studio-site' ); ?></a></div>
		<!-- /wp:button -->
	</div>
	<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
````


patterns/cta.php


````php
<?php
/**
 * Title: Studio call to action
 * Slug: studio-site/cta
 * Description: A short call-to-action strip on a light background.
 * Categories: studio-site, call-to-action
 * Keywords: cta, contact
 */
?>
<!-- wp:group {"align":"full","backgroundColor":"surface","style":{"spacing":{"padding":{"top":"var:preset|spacing|50","bottom":"var:preset|spacing|50"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull has-surface-background-color has-background" style="padding-top:var(--wp--preset--spacing--50);padding-bottom:var(--wp--preset--spacing--50)">
	<!-- wp:heading {"textAlign":"center"} -->
	<h2 class="wp-block-heading has-text-align-center"><?php echo esc_html_x( 'Ready to talk?', 'CTA heading', 'studio-site' ); ?></h2>
	<!-- /wp:heading -->

	<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"}} -->
	<div class="wp-block-buttons">
		<!-- wp:button -->
		<div class="wp-block-button"><a class="wp-block-button__link wp-element-button"><?php echo esc_html_x( 'Contact us', 'CTA button', 'studio-site' ); ?></a></div>
		<!-- /wp:button -->
	</div>
	<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
````


<p>Note the hero uses only palette slugs and spacing presets, never hex codes. Insert both patterns on a test page to confirm they appear under the <em>Studio Site</em> category.</p>

## 6 Step 5: homepage and blog index

templates/front-page.html


````html
<!-- wp:template-part {"slug":"header","tagName":"header"} /-->

<!-- wp:group {"tagName":"main","layout":{"type":"default"}} -->
<main class="wp-block-group">
	<!-- wp:pattern {"slug":"studio-site/hero"} /-->

	<!-- wp:group {"align":"wide","style":{"spacing":{"padding":{"top":"var:preset|spacing|50","bottom":"var:preset|spacing|50"}}},"layout":{"type":"constrained"}} -->
	<div class="wp-block-group alignwide" style="padding-top:var(--wp--preset--spacing--50);padding-bottom:var(--wp--preset--spacing--50)">
		<!-- wp:heading -->
		<h2 class="wp-block-heading">Latest news</h2>
		<!-- /wp:heading -->

		<!-- wp:query {"queryId":1,"query":{"perPage":3,"pages":0,"offset":0,"postType":"post","order":"desc","orderBy":"date","inherit":false}} -->
		<div class="wp-block-query">
			<!-- wp:post-template {"layout":{"type":"grid","columnCount":3}} -->
				<!-- wp:post-featured-image {"isLink":true} /-->
				<!-- wp:post-title {"level":3,"isLink":true} /-->
				<!-- wp:post-excerpt {"excerptLength":20} /-->
			<!-- /wp:post-template -->
		</div>
		<!-- /wp:query -->
	</div>
	<!-- /wp:group -->

	<!-- wp:pattern {"slug":"studio-site/cta"} /-->
</main>
<!-- /wp:group -->

<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->
````


templates/home.html (blog index)


````html
<!-- wp:template-part {"slug":"header","tagName":"header"} /-->

<!-- wp:group {"tagName":"main","layout":{"type":"constrained"}} -->
<main class="wp-block-group">
	<!-- wp:heading {"level":1} -->
	<h1 class="wp-block-heading">Blog</h1>
	<!-- /wp:heading -->

	<!-- wp:query {"queryId":2,"query":{"perPage":6,"pages":0,"offset":0,"postType":"post","order":"desc","orderBy":"date","inherit":true}} -->
	<div class="wp-block-query">
		<!-- wp:post-template -->
			<!-- wp:post-featured-image {"isLink":true} /-->
			<!-- wp:post-title {"isLink":true} /-->
			<!-- wp:post-date /-->
			<!-- wp:post-excerpt /-->
		<!-- /wp:post-template -->

		<!-- wp:query-pagination -->
			<!-- wp:query-pagination-previous /-->
			<!-- wp:query-pagination-numbers /-->
			<!-- wp:query-pagination-next /-->
		<!-- /wp:query-pagination -->

		<!-- wp:query-no-results -->
			<!-- wp:paragraph -->
			<p>No posts yet.</p>
			<!-- /wp:paragraph -->
		<!-- /wp:query-no-results -->
	</div>
	<!-- /wp:query -->
</main>
<!-- /wp:group -->

<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->
````


<p><code>inherit: true</code> in the blog index means “use the main query”, so pagination and the Reading setting for posts per page work. The homepage loop uses <code>inherit: false</code> because it is a hand-picked “3 latest posts” list, not the page's own query.</p>

## 7 Step 6: single post, page, 404 and the fallback

templates/single.html


````html
<!-- wp:template-part {"slug":"header","tagName":"header"} /-->

<!-- wp:group {"tagName":"main","layout":{"type":"constrained"}} -->
<main class="wp-block-group">
	<!-- wp:post-title {"level":1} /-->
	<!-- wp:group {"layout":{"type":"flex","flexWrap":"wrap"}} -->
	<div class="wp-block-group">
		<!-- wp:post-date /-->
		<!-- wp:post-terms {"term":"category"} /-->
	</div>
	<!-- /wp:group -->
	<!-- wp:post-featured-image /-->
	<!-- wp:post-content {"layout":{"type":"constrained"}} /-->
	<!-- wp:group {"layout":{"type":"flex","flexWrap":"wrap","justifyContent":"space-between"}} -->
	<div class="wp-block-group">
		<!-- wp:post-navigation-link {"type":"previous"} /-->
		<!-- wp:post-navigation-link {"type":"next"} /-->
	</div>
	<!-- /wp:group -->
	<!-- wp:comments -->
	<div class="wp-block-comments">
		<!-- wp:comments-title /-->
		<!-- wp:comment-template -->
			<!-- wp:comment-author-name /-->
			<!-- wp:comment-content /-->
		<!-- /wp:comment-template -->
		<!-- wp:post-comments-form /-->
	</div>
	<!-- /wp:comments -->
</main>
<!-- /wp:group -->

<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->
````


templates/404.html


````html
<!-- wp:template-part {"slug":"header","tagName":"header"} /-->

<!-- wp:group {"tagName":"main","layout":{"type":"constrained"}} -->
<main class="wp-block-group">
	<!-- wp:heading {"level":1} -->
	<h1 class="wp-block-heading">Page not found</h1>
	<!-- /wp:heading -->

	<!-- wp:paragraph -->
	<p>The page you are looking for does not exist or has moved. Try a search, or go back home.</p>
	<!-- /wp:paragraph -->

	<!-- wp:search {"label":"Search","buttonText":"Search"} /-->

	<!-- wp:buttons -->
	<div class="wp-block-buttons">
		<!-- wp:button -->
		<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="/">Back to the homepage</a></div>
		<!-- /wp:button -->
	</div>
	<!-- /wp:buttons -->
</main>
<!-- /wp:group -->

<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->
````


<p>Create <code>templates/page.html</code> from the same pattern as <code>single.html</code>, but with only the title, featured image, and content. For <code>templates/index.html</code> copy <code>home.html</code>; it is the mandatory fallback for any URL without a more specific template (for example search results).</p>

<blockquote>

<p><strong>If a block misbehaves</strong> Dynamic blocks such as Comments and Post Navigation Link have evolved across 6.x versions. If the editor reports invalid content, delete that block in the Site Editor, re-insert it from the inserter, and copy the working markup back into your file.</p></blockquote>

## 8 Step 7: acceptance criteria

<p>You are finished when every item is true:</p>

<ul>
<li>The theme activates with no PHP errors in <code>debug.log</code> and appears under Appearance → Themes.</li>
<li>The front page shows the hero pattern, three latest posts in a grid, and the CTA pattern.</li>
<li>The Blog page lists posts with pagination; a category archive falls back to <code>index.html</code> and works.</li>
<li>A single post shows title, date, category, content, previous/next links, and comments.</li>
<li>Visiting a made-up URL shows the 404 template, with a working search box.</li>
<li>Header and footer come from <strong>one</strong> part each and are used by every template.</li>
<li>Changing <code>primary</code> in <code>theme.json</code> (one edit) changes the hero background, links, and buttons.</li>
<li>No hex colour or pixel font size appears in templates, parts, or patterns; only slugs and presets.</li>
<li>The mobile preview has no horizontal scroll, the menu collapses, and the grid stacks.</li>
<li>All patterns text uses <code>esc_html_x()</code> (or another escape function) with the <code>studio-site</code> text domain.</li>
</ul>

## 9 Stretch goals

<ul>
<li>Add a second style variation (<code>styles/midnight.json</code>) and switch to it.</li>
<li>Create a custom page template “Landing page” without header and footer, registered with <code>customTemplates</code>.</li>
<li>Add a <code>templates/search.html</code> and an <code>archive.html</code> with a heading that uses the archive title block.</li>
<li>Self-host one font with <code>fontFace</code> and apply it to headings only.</li>
<li>Lock the hero pattern's inner blocks from moving, and add a hidden pattern for the footer columns (<code>Inserter: false</code>).</li>
<li>Put the theme in Git (without <code>wp-content/uploads</code>) and commit after each step.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Create the stand-alone <code>studio-site</code> theme with <code>style.css</code>, <code>functions.php</code> and <code>theme.json</code>; it activates and the palette and sizes appear in the editor.
</li>
<li>
Build the header and footer parts, then reuse each in every template.
</li>
<li>
Write the hero and CTA patterns with escaped, translatable text, and insert them on a page.
</li>
<li>
Build the homepage, blog index, single post, page, and 404 templates and test each URL.
</li>
<li>
Run the acceptance checklist, including the one-edit brand-colour test, and fix every failure.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Building in the Site Editor and forgetting the files.</b> Your work sits in the database, not the theme. Copy markup to the files and clear customisations.</li>
<li><b>Blog index and front page confusion.</b> If Reading is set to “Latest posts”, the front page uses <code>front-page.html</code> if present, and <code>home.html</code> is never separate. Set a static page and a posts page.</li>
<li><b>Inheriting the query on the homepage list.</b> A “3 latest posts” loop with <code>inherit: true</code> on a static front page shows the wrong posts or none. Set it to false.</li>
</ul>

## Self-check

<details><summary>Why does the homepage Query Loop use inherit false while the blog index uses true?</summary>
The homepage loop is a custom list of three latest posts, independent of the URL. The blog index is the main posts query itself, so it should inherit the main query to get pagination and settings.
</details>

<details><summary>How did you change the brand colour in one place?</summary>
By editing the <code>primary</code> palette entry in <code>theme.json</code>. Every block references the slug, so all uses update (provided no Site Editor customisation overrides it).
</details>

<details><summary>Why are header and footer template parts rather than copied blocks?</summary>
Each is stored once and included by every template, so a change is made in a single file.
</details>

Mark Lesson 15 complete
