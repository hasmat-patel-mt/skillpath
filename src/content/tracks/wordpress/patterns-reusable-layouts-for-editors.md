---
title: "Patterns: reusable layouts for editors"
description: "Learn what a pattern is, how to create synced and unsynced patterns in the editor, and how to ship patterns inside a theme."
order: 12
section: "Module 3: Gutenberg editor and block themes"
minutes: 7
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Pattern types</b> Read subtopics 1–6.

<em>Hour 2 · Guided</em> <b>Create in editor</b> Make one synced and one unsynced pattern.

<em>Hour 3 · Build alone</em> <b>PHP pattern</b> Write a pattern file in a theme's patterns/ folder.

<em>Hour 4 · Review</em> <b>Compare</b> Explain when to use each kind.

## Senior HTML developer fast-track

<p>Lesson 12 shares <strong>Day 7</strong> of the 30-day plan with Lesson 11. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Component thinking. You already build design systems.</p>

<strong>Spend your time on</strong> 

<p>Pattern file headers, categories, synced vs unsynced patterns, and translatable strings in patterns.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Component library</td><td>Block patterns (inserted as editable blocks)</td></tr><tr><td>Single shared component instance</td><td>Synced pattern (change once, updates everywhere)</td></tr><tr><td>Storybook categories</td><td>Pattern categories and keywords</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Ship six theme patterns as PHP files in patterns/ with proper headers, categories and translatable text.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+block+patterns+tutorial">Block patterns tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+register+block+pattern+theme+patterns+folder">Register patterns in a theme</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+synced+patterns+explained">Synced patterns</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 What a pattern is

<p>A <strong>pattern</strong> is a saved arrangement of blocks (a hero, a pricing table, a footer) that editors can insert in one click. Inserting a pattern copies its blocks into the page, and from then on they are ordinary blocks you can edit freely. The exception is a <strong>synced pattern</strong>, covered below.</p>

<p>Patterns come from four places, all visible in the inserter's <strong>Patterns</strong> tab:</p>

<ul>
<li><strong>WordPress core</strong> patterns shipped with WordPress.</li>
<li><strong>The active theme's</strong> patterns (files in <code>patterns/</code>).</li>
<li><strong>The Pattern Directory</strong> at wordpress.org/patterns: community patterns you can browse in the inserter via <em>Explore all patterns</em> (and copy from the website). They arrive as ordinary blocks, so review and restyle them.</li>
<li><strong>Your own</strong> patterns created in the editor (stored in the database).</li>
</ul>

<blockquote>

<p><strong>Pattern vs template part</strong> A pattern is something an editor <em>inserts</em>. A template part (header, footer) is something a template <em>includes</em> automatically. Lesson 13 covers parts.</p></blockquote>

## 2 Creating patterns in the editor

<p>Build the section you want, select its outer block (use List View to be sure), open the block's options menu (three dots), and choose <strong>Create pattern</strong>. The dialog asks for:</p>

<ul>
<li><strong>Name</strong>: shown in the inserter.</li>
<li><strong>Categories</strong>: where it appears in the inserter. You can create your own categories here.</li>
<li><strong>Synced</strong> toggle: the key decision.</li>
</ul>

<table>
<thead><tr><th></th><th>Unsynced pattern</th><th>Synced pattern</th></tr></thead>
<tbody>
<tr><td>On insert</td><td>Blocks are copied into the page.</td><td>A reference to the pattern is inserted (<code>&lt;!-- wp:block {"ref":123} /--&gt;</code>).</td></tr>
<tr><td>Edit one copy</td><td>Only that page changes.</td><td>Editing it changes <em>every</em> place it is used.</td></tr>
<tr><td>Good for</td><td>Starting points: hero, testimonial layouts.</td><td>Shared content: a legal notice, a promo banner, an identical CTA.</td></tr>
<tr><td>Stored as</td><td>Post type <code>wp_block</code> (flagged unsynced).</td><td>Post type <code>wp_block</code>; each use stores only the <code>ref</code> ID.</td></tr>
</tbody>
</table>

<p>Synced patterns used to be called <strong>reusable blocks</strong> (renamed in WordPress 6.3). Manage your patterns in the Site Editor under <strong>Patterns</strong>, where you can rename, duplicate, export as JSON, and delete them.</p>

<blockquote>

<p><strong>Overrides</strong> WordPress 6.5 added <em>pattern overrides</em>: a synced pattern can allow specific blocks (for example a heading or image) to differ per instance while the rest stays synced. It is built on Block Bindings and supports only a few core blocks, so treat it as an advanced topic and check the handbook for the current list.</p></blockquote>

## 3 Pattern categories

<p>Categories organise the inserter. WordPress ships a set of built-in categories (such as <code>featured</code>, <code>text</code>, <code>banner</code>, <code>call-to-action</code>, <code>gallery</code>, <code>header</code>, <code>footer</code>, <code>query</code>); a theme can register its own with PHP:</p>

functions.php


````php
add_action( 'init', 'studio_register_pattern_categories' );

function studio_register_pattern_categories() {
	register_block_pattern_category(
		'studio',
		array( 'label' => __( 'Studio', 'studio-block' ) )
	);
}
````


<p>The slug you register (<code>studio</code>) is what you then list in the pattern file's <code>Categories:</code> header.</p>

## 4 Patterns inside a theme: the patterns/ folder

<p>Since WordPress 6.0, any PHP file in your theme's <code>patterns/</code> folder is registered automatically. The file starts with a header comment of metadata, then contains block markup (plain HTML with block comments).</p>

patterns/hero-cta.php


````php
<?php
/**
 * Title: Hero with call to action
 * Slug: studio-block/hero-cta
 * Description: A full-width hero with a heading, short text and a button.
 * Categories: studio, banner
 * Keywords: hero, banner, intro
 * Viewport Width: 1400
 * Inserter: true
 */
?>
<!-- wp:group {"align":"full","backgroundColor":"primary","textColor":"base","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull has-base-color has-primary-background-color has-text-color has-background">
	<!-- wp:heading {"textAlign":"center","level":1} -->
	<h1 class="wp-block-heading has-text-align-center"><?php echo esc_html_x( 'We build calm, fast websites', 'Pattern heading', 'studio-block' ); ?></h1>
	<!-- /wp:heading -->

	<!-- wp:paragraph {"align":"center"} -->
	<p class="has-text-align-center"><?php echo esc_html_x( 'Design, development and care for small teams.', 'Pattern text', 'studio-block' ); ?></p>
	<!-- /wp:paragraph -->

	<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"}} -->
	<div class="wp-block-buttons">
		<!-- wp:button -->
		<div class="wp-block-button"><a class="wp-block-button__link wp-element-button"><?php echo esc_html_x( 'Get in touch', 'Pattern button', 'studio-block' ); ?></a></div>
		<!-- /wp:button -->
	</div>
	<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
````


<p>The header fields:</p>

<table>
<thead><tr><th>Field</th><th>Required?</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>Title</code></td><td>Yes</td><td>Name shown in the inserter.</td></tr>
<tr><td><code>Slug</code></td><td>Yes</td><td>Unique ID in the form <code>namespace/pattern-name</code>. Use your theme's slug as namespace.</td></tr>
<tr><td><code>Description</code></td><td>No</td><td>Shown on hover; also used for search.</td></tr>
<tr><td><code>Categories</code></td><td>No</td><td>Comma-separated category slugs (built-in or registered).</td></tr>
<tr><td><code>Keywords</code></td><td>No</td><td>Comma-separated search terms.</td></tr>
<tr><td><code>Viewport Width</code></td><td>No</td><td>Pixel width used to render the inserter preview (for example 1400 for full-width designs).</td></tr>
<tr><td><code>Block Types</code></td><td>No</td><td>Block names this pattern is suggested for, such as <code>core/post-content</code>.</td></tr>
<tr><td><code>Inserter</code></td><td>No</td><td><code>false</code> hides it from the inserter. Use this for patterns that exist only to be referenced from templates or parts.</td></tr>
</tbody>
</table>

<p>A hidden pattern is included in a template with a single line: <code>&lt;!-- wp:pattern {"slug":"studio-block/hero-cta"} /--&gt;</code>. This is a clean way to keep long markup out of the template files.</p>

## 5 Translatable text and safe output in patterns

<p>A pattern file is a PHP file that outputs HTML, so the same security rule applies as in templates: <strong>escape everything you print</strong>. Use the translation helpers that escape for you:</p>

patterns/ (snippets)


````php
<!-- Text node: echo an escaped, translated string -->
<?php esc_html_e( 'Read more', 'studio-block' ); ?>

<!-- Same, using the returning version -->
<?php echo esc_html__( 'Read more', 'studio-block' ); ?>

<!-- With context for translators -->
<?php echo esc_html_x( 'Post', 'noun', 'studio-block' ); ?>

<!-- Inside an HTML attribute -->
<img alt="<?php echo esc_attr__( 'Team photo', 'studio-block' ); ?>" src="<?php echo esc_url( get_theme_file_uri( 'assets/images/team.jpg' ) ); ?>" />
````


<ul>
<li>Always pass your <strong>text domain</strong> (the theme slug) as the last argument.</li>
<li>Use <code>get_theme_file_uri()</code> for images bundled with the theme, wrapped in <code>esc_url()</code>.</li>
<li>Put translatable strings in the markup only for visible text. Keep block attributes (like <code>"textAlign":"center"</code>) as normal text.</li>
</ul>

<blockquote>

<p><strong>Careful</strong> If the string contains HTML you want to keep (a link), use <code>wp_kses_post()</code> on the output rather than <code>esc_html()</code>. Never print unescaped strings, even your own.</p></blockquote>

## 6 Locking and protecting structure

<p>Patterns often fall apart when an editor accidentally drags a block out of a layout. WordPress lets you lock blocks:</p>

<ul>
<li>In the editor: block options menu → <strong>Lock</strong> → disable movement and/or prevent removal. Optionally apply to all inner blocks.</li>
<li>In markup, the lock is an attribute: <code>&lt;!-- wp:group {"lock":{"move":true,"remove":true}} --&gt;</code>.</li>
<li><strong>Content-only editing</strong>: setting <code>"templateLock":"contentOnly"</code> on a container lets editors change text and images but not the structure.</li>
</ul>

<blockquote>

<p><strong>Who can lock?</strong> By default only users with theme-editing capability (administrators) see the lock control. Locks are a guard rail for editors, not a security feature: anyone who can edit the code can change them.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Open the inserter's Patterns tab, explore core and directory patterns, and insert one. Edit it and note that the original is unchanged.
</li>
<li>
Build a testimonial section and save it as an unsynced pattern in a new category. Insert it on two pages and edit each copy differently.
</li>
<li>
Create a synced pattern called “Promo banner”, use it on two pages, then edit it once and confirm both pages change. Find it under Patterns in the Site Editor.
</li>
<li>
In your theme folder create <code>patterns/hero-cta.php</code> with a correct header and translatable, escaped strings. Confirm it appears in the inserter.
</li>
<li>
Register a custom pattern category in <code>functions.php</code> and assign your pattern to it. Lock the hero's inner blocks against moving.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Using a synced pattern for a starting layout.</b> One edit then changes every page. Use unsynced for “copy and customise”, synced only for truly shared content.</li>
<li><b>Pattern not showing up.</b> Usually a missing <code>Title</code> or <code>Slug</code> header, a PHP syntax error in the file, or a file saved outside <code>patterns/</code>. Check <code>debug.log</code>.</li>
<li><b>Printing strings without escaping.</b> Echoing a plain variable in a pattern is an XSS risk. Always use <code>esc_html__()</code>, <code>esc_attr__()</code>, <code>esc_url()</code>, or <code>wp_kses_post()</code>.</li>
</ul>

## Self-check

<details><summary>What is the difference between a synced and an unsynced pattern?</summary>
An unsynced pattern is copied into the page and then independent. A synced pattern is inserted as a reference, so editing it updates every use.
</details>

<details><summary>Which two header fields must a PHP pattern file have?</summary>
<code>Title</code> and <code>Slug</code>. The slug must be unique and is conventionally <code>theme-slug/pattern-name</code>.
</details>

<details><summary>How do you make a pattern available to templates but hidden from editors?</summary>
Set <code>Inserter: false</code> in the header and include it with <code>&lt;!-- wp:pattern {"slug":"..."} /--&gt;</code>.
</details>

Mark Lesson 12 complete
