---
title: "Hooks, enqueueing, and theme setup"
description: "Learn the one idea that makes WordPress extensible, then use it to load assets, register menus, and enable theme features."
order: 8
section: "Module 2: PHP, the loop, hooks, and a first theme"
minutes: 13
level: "Beginner"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Actions &amp; filters</b> Understand both, with priority and arguments.

<em>Hour 2 · Guided</em> <b>Enqueue &amp; setup</b> Write functions.php step by step.

<em>Hour 3 · Build alone</em> <b>Own hooks</b> One action, one filter, one custom hook.

<em>Hour 4 · Review</em> <b>Verify</b> Check styles and menus in Query Monitor.

## Senior HTML developer fast-track

<p>Lesson 8 shares <strong>Day 4</strong> of the 30-day plan with Lesson 7. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>The idea of events and callbacks.</p>

<strong>Spend your time on</strong> 

<p>Actions vs filters, priorities, argument counts, removing hooks, and enqueueing assets with dependencies and versions.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>addEventListener</td><td>add_action (do something at a moment)</td></tr><tr><td>Middleware or a transform pipeline</td><td>add_filter (change a value and return it)</td></tr><tr><td>&lt;link&gt; / &lt;script&gt; tags in the head</td><td>wp_enqueue_style / wp_enqueue_script with handles and dependencies</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Change the excerpt length and the 'read more' text with filters, then remove an action registered by a plugin you installed.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+actions+and+filters+explained">Actions vs filters</a></li><li><a href="https://www.youtube.com/results?search_query=wp_enqueue_script+tutorial+wordpress">Enqueue scripts and styles</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+add_filter+add_action+priority">add_action and add_filter deep dive</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Actions vs filters

<p>A <strong>hook</strong> is a named point in WordPress code where your function can be attached. There are two kinds:</p>

<table>
<thead><tr><th></th><th>Action</th><th>Filter</th></tr></thead>
<tbody>
<tr><td><strong>Idea</strong> </td><td>"Do something now."</td><td>"Change this value before it is used."</td></tr>
<tr><td><strong>You attach with</strong> </td><td><code>add_action()</code></td><td><code>add_filter()</code></td></tr>
<tr><td><strong>WordPress triggers with</strong> </td><td><code>do_action()</code></td><td><code>apply_filters()</code></td></tr>
<tr><td><strong>Return value</strong> </td><td>None needed (usually prints or saves)</td><td><strong>Must return</strong> the (changed) value</td></tr>
<tr><td><strong>Example</strong> </td><td><code>wp_footer</code>: print a script at the end of the page.</td><td><code>excerpt_length</code>: change 55 words to 20.</td></tr>
</tbody>
</table>

An action and a filter, side by side


````php
<?php
// ACTION: runs at a moment in time. Nothing is returned.
function mytheme_footer_note() {
	echo '<p class="footer-note">' . esc_html__( 'Built by hand.', 'mytheme' ) . '</p>';
}
add_action( 'wp_footer', 'mytheme_footer_note' );

// FILTER: receives a value, returns a value.
function mytheme_excerpt_length( $length ) {
	return 20;   // words
}
add_filter( 'excerpt_length', 'mytheme_excerpt_length' );
````


<blockquote>

<p><strong>The #1 filter bug</strong> A filter function that forgets to <code>return</code> sends <code>null</code> back, and the thing you filtered disappears (an empty title, a blank excerpt). Always return a value, even when you change nothing.</p></blockquote>

## 2 Priority, arguments, and removing hooks

<p>The full signature is <code>add_action( $hook, $callback, $priority = 10, $accepted_args = 1 )</code>; <code>add_filter()</code> is identical.</p>

<ul>
<li><strong>Priority</strong> decides order. Lower numbers run first; the default is 10. Functions with the same priority run in the order they were added.</li>
<li><strong>Accepted args</strong> is how many parameters your function receives. WordPress only passes more than one if you ask for them.</li>
</ul>

functions.php


````php
<?php
// 'the_title' passes two things: the title and the post ID.
function mytheme_prefix_private_titles( $title, $post_id ) {
	if ( 'private' === get_post_status( $post_id ) ) {
		return $title . ' (private)';
	}
	return $title;
}
add_filter( 'the_title', 'mytheme_prefix_private_titles', 10, 2 );

// Run late (priority 99) so we come after other callbacks.
add_action( 'wp_footer', 'mytheme_footer_note', 99 );

// Removing: name, hook, callback AND the same priority must match.
remove_action( 'wp_footer', 'mytheme_footer_note', 99 );
````


<p>You can also make your <em>own</em> hooks so other developers (or your future self) can extend your theme without editing it:</p>

header.php and functions.php


````php
<?php
// In header.php: a place others can attach to.
do_action( 'mytheme_before_header' );

// A filterable value.
$cta_text = apply_filters( 'mytheme_cta_text', __( 'Contact us', 'mytheme' ) );
echo esc_html( $cta_text );

// Elsewhere (a plugin or child theme) changes it without editing the theme:
add_filter( 'mytheme_cta_text', function ( $text ) {
	return __( 'Get a quote', 'mytheme' );
} );
````


## 3 functions.php vs a plugin

<p><code>functions.php</code> is loaded on every request when your theme is active. It is the right home for code that is <em>about the theme</em>: asset loading, menus, image sizes, and theme support. It is the wrong home for features that should survive a theme switch, such as custom post types, shortcodes that create content, or SEO and form logic. Those belong in a plugin or mu-plugin (Module 1, Lesson 2).</p>

<ul>
<li>Keep <code>functions.php</code> small. As it grows, split it into files in an <code>inc/</code> folder and load them with <code>require_once get_theme_file_path( 'inc/...' )</code>.</li>
<li>A child theme's <code>functions.php</code> loads <em>in addition to</em> the parent's, before it.</li>
<li>A syntax error in <code>functions.php</code> breaks the whole site, so keep <code>debug.log</code> open and save carefully.</li>
</ul>

## 4 Enqueueing styles and scripts

<p>Never paste <code>&lt;link&gt;</code> or <code>&lt;script&gt;</code> tags into <code>header.php</code>. Register assets with WordPress so it can order them, avoid duplicates, resolve dependencies, and let plugins and caching tools work with them. Do it inside a callback on the <code>wp_enqueue_scripts</code> action (the name is the same for styles and scripts).</p>

functions.php


````php
<?php
function mytheme_enqueue_assets() {
	$version = wp_get_theme()->get( 'Version' );

	// wp_enqueue_style( $handle, $src, $deps, $ver, $media )
	wp_enqueue_style(
		'mytheme-style',
		get_stylesheet_uri(),          // the theme's style.css
		array(),
		$version
	);

	wp_enqueue_style(
		'mytheme-main',
		get_theme_file_uri( 'assets/css/main.css' ),
		array( 'mytheme-style' ),      // loads after mytheme-style
		$version
	);

	// wp_enqueue_script( $handle, $src, $deps, $ver, $args )
	wp_enqueue_script(
		'mytheme-nav',
		get_theme_file_uri( 'assets/js/nav.js' ),
		array(),                       // add 'jquery' only if your script needs it
		$version,
		array(
			'in_footer' => true,       // load before </body>
			'strategy'  => 'defer',    // WordPress 6.3+
		)
	);
}
add_action( 'wp_enqueue_scripts', 'mytheme_enqueue_assets' );
````


<table>
<thead><tr><th>Parameter</th><th>What to remember</th></tr></thead>
<tbody>
<tr><td>Handle</td><td>A unique name. Other assets use it in their dependency list.</td></tr>
<tr><td>Source</td><td>Use <code>get_theme_file_uri()</code> for files in the theme; never type your domain.</td></tr>
<tr><td>Dependencies</td><td>Array of handles that must load first. WordPress bundles <code>jquery</code> but you only need it if your code uses it.</td></tr>
<tr><td>Version</td><td>Appended as <code>?ver=</code> so browsers fetch the new file after a change. Using the theme version (or <code>filemtime()</code> during development) busts caches.</td></tr>
<tr><td>In footer</td><td>Scripts default to the head. Passing <code>true</code> (or the args array above) loads in the footer.</td></tr>
</tbody>
</table>

<p>This only works because the theme's <code>header.php</code> calls <code>wp_head()</code> and <code>footer.php</code> calls <code>wp_footer()</code>: those are the places where enqueued assets are printed. Check the result in Query Monitor's <em>Scripts</em> and <em>Styles</em> panels.</p>

## 5 after\_setup\_theme and add\_theme\_support

<p>Theme features are opt-in. Declare them in a function hooked to <code>after_setup_theme</code>, which runs once the theme's <code>functions.php</code> has loaded and before <code>init</code>.</p>

functions.php


````php
<?php
function mytheme_setup() {
	// Let WordPress write the <title> tag. Do NOT hardcode <title> in header.php.
	add_theme_support( 'title-tag' );

	// Enable featured images.
	add_theme_support( 'post-thumbnails' );
	add_image_size( 'mytheme-card', 640, 400, true );   // optional custom crop

	// Output valid, modern HTML5 markup for these core features.
	add_theme_support(
		'html5',
		array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' )
	);

	// Menus (see the next subtopic).
	register_nav_menus(
		array(
			'primary' => esc_html__( 'Primary menu', 'mytheme' ),
			'footer'  => esc_html__( 'Footer menu', 'mytheme' ),
		)
	);
}
add_action( 'after_setup_theme', 'mytheme_setup' );
````


<blockquote>

<p><strong>Other common support flags</strong> <code>automatic-feed-links</code>, <code>custom-logo</code>, and <code>responsive-embeds</code> are also available. Add them when you need them; do not enable features you do not use.</p></blockquote>

## 6 Menus, wp\_head, and wp\_footer

<p><code>register_nav_menus()</code> only creates <em>locations</em>. The editor then assigns a menu to a location (Appearance → Menus in a classic theme), and the template prints it with <code>wp_nav_menu()</code>.</p>

header.php (menu part)


````php
<?php
wp_nav_menu(
	array(
		'theme_location' => 'primary',
		'container'      => 'nav',
		'container_class' => 'site-nav',
		'menu_class'     => 'menu',
		'fallback_cb'    => false,   // print nothing if no menu is assigned
	)
);
````


<ul>
<li><code>wp_head()</code> goes just before <code>&lt;/head&gt;</code>. It prints the title tag, enqueued styles, enqueued head scripts, and plugin output.</li>
<li><code>wp_footer()</code> goes just before <code>&lt;/body&gt;</code>. It prints footer scripts and the admin bar's scripts.</li>
<li>If a plugin's feature works on one theme and not yours, a missing <code>wp_head()</code> or <code>wp_footer()</code> is the first thing to check.</li>
</ul>

## Hands-on tasks

<ul>
<li>
In your scratch theme's <code>functions.php</code>, write <code>mytheme_setup()</code> with title-tag, post-thumbnails, html5, and two menu locations; hook it to <code>after_setup_theme</code>.
</li>
<li>
Enqueue <code>style.css</code> and a second CSS file with a dependency, plus one small JavaScript file in the footer. Confirm all three in Query Monitor.
</li>
<li>
Write a filter on <code>excerpt_length</code> and a filter on <code>the_title</code> that adds a small marker to private posts. Test that titles are never blank.
</li>
<li>
Create a menu in the admin, assign it to the <code>primary</code> location, and print it with <code>wp_nav_menu()</code>.
</li>
<li>
Add your own <code>do_action( 'mytheme_before_header' )</code> and attach a function to it from <code>functions.php</code>, then remove it with <code>remove_action()</code>.
</li>
</ul>

## Debug it

Find the cause before you open the answer.

**What you see:** After adding this, only titles that start with “Sale” show. Every other title is blank.

````php
add_filter( 'the_title', 'acme_sale_star' );
function acme_sale_star( $title ) {
	if ( str_starts_with( $title, 'Sale' ) ) {
		return $title . ' *';
	}
}
````

<details><summary>Show the fix</summary>

A filter replaces the value with whatever the callback returns. Returning nothing returns `null`.

````php
add_filter( 'the_title', 'acme_sale_star' );
function acme_sale_star( $title ) {
	if ( str_starts_with( $title, 'Sale' ) ) {
		return $title . ' *';
	}
	return $title; // a filter must always give a value back
}
````

</details>

## Common mistakes

<ul>
<li><b>Hardcoding link and script tags.</b> They bypass dependency handling and cannot be dequeued. Enqueue instead.</li>
<li><b>Filters that do not return.</b> The filtered content disappears. Return the value on every code path.</li>
<li><b>remove_action() with the wrong priority.</b> The callback and priority must match the original <code>add_action()</code> exactly, and removal must run after the original was added.</li>
</ul>

## Self-check

<details><summary>Explain action vs filter with an example.</summary>
An action lets you run code at a moment, for example printing a note on <code>wp_footer</code>. A filter lets you change a value passing through, for example returning 20 from <code>excerpt_length</code>. A filter must return its value; an action does not.
</details>

<details><summary>Why are scripts enqueued instead of printed in header.php?</summary>
Enqueueing lets WordPress order assets by dependency, avoid duplicates, add version strings, print them in the head or footer, and allow plugins or child themes to remove or replace them.
</details>

<details><summary>Which hook should add_theme_support() be called on, and why?</summary>
<code>after_setup_theme</code>: it runs after the theme is loaded and before <code>init</code>, which is when theme features are expected to be declared.
</details>

Mark Lesson 8 complete
