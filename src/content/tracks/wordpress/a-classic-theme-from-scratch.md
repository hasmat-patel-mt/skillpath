---
title: "A classic theme from scratch"
description: "Create every file of a minimal theme, by hand, and activate it."
order: 9
section: "Module 2: PHP, the loop, hooks, and a first theme"
minutes: 6
level: "Beginner"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Anatomy</b> Study the folder tree and each file's job.

<em>Hour 2 · Guided</em> <b>Core files</b> Create style.css, index, header, footer, functions.

<em>Hour 3 · Build alone</em> <b>Templates</b> Add front-page, page, single, archive, 404, search.

<em>Hour 4 · Review</em> <b>Debug</b> Activate, fix notices, compare with the tree.

## Senior HTML developer fast-track

<p>Lesson 9 is the whole of <strong>Day 5</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>The markup of your header, footer and layout. Reuse your own HTML.</p>

<strong>Spend your time on</strong> 

<p>What WordPress needs around your HTML: wp_head, wp_footer, body_class, theme supports, menus and template parts.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Static header include</td><td>header.php plus get_header()</td></tr><tr><td>Hand-written &lt;nav&gt;&lt;ul&gt;</td><td>wp_nav_menu() with a registered location</td></tr><tr><td>&lt;title&gt; per page</td><td>add_theme_support( 'title-tag' )</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Build the theme without copying a starter theme, then run the Theme Check plugin and fix what it reports.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=build+wordpress+theme+from+scratch">Build a WordPress theme from scratch</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+get_template_part+tutorial">Template parts explained</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+theme+development+for+beginners">WordPress theme development basics</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 The finished folder tree

<p>Here is the target. You will create it file by file today. Use the lowercase, hyphenated folder name <code>my-first-theme</code> (or your own).</p>


````text
wp-content/themes/my-first-theme/
├─ style.css             required: theme header + base CSS
├─ index.php             required: final fallback template
├─ functions.php         setup, menus, enqueue
├─ header.php            <head>, wp_head(), top of page
├─ footer.php            bottom of page, wp_footer()
├─ front-page.php        the site's front page
├─ page.php              static pages
├─ single.php            one blog post
├─ archive.php           categories, tags, dates, authors
├─ search.php            search results
├─ searchform.php        custom search form markup
├─ 404.php               not found
├─ screenshot.png        optional: 1200x900 preview in Appearance → Themes
├─ template-parts/
│  ├─ content.php        post card
│  ├─ content-none.php   nothing-found message
│  └─ content-page.php   page content
└─ assets/
   ├─ css/main.css
   ├─ js/nav.js
   └─ images/
````


## 2 style.css: the theme header

<p>WordPress finds your theme by the comment at the top of <code>style.css</code>. Only <em>Theme Name</em> is required, but fill in more.</p>

style.css


````text
/*
Theme Name:   My First Theme
Description:  A minimal classic theme built from scratch.
Author:       Your Name
Version:      0.1.0
Requires at least: 6.0
Requires PHP: 7.4
License:      GNU General Public License v2 or later
License URI:  https://www.gnu.org/licenses/gpl-2.0.html
Text Domain:  my-first-theme
*/

/* Base styles go below the header comment. */
body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.6; }
````


<p>The folder name, not the Theme Name, is the theme's directory slug. The <em>Text Domain</em> should match the folder name and is used in translation functions such as <code>esc_html__( 'Text', 'my-first-theme' )</code>. Examples in this module use <code>my-first-theme</code> consistently.</p>

## 3 header.php, footer.php, index.php

<p>These three are the skeleton of every page. <code>get_header()</code> includes <code>header.php</code>; <code>get_footer()</code> includes <code>footer.php</code>.</p>

header.php


````php
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="site-header">
	<a class="site-title" href="<?php echo esc_url( home_url( '/' ) ); ?>">
		<?php bloginfo( 'name' ); ?>
	</a>
	<?php
	wp_nav_menu(
		array(
			'theme_location' => 'primary',
			'container'      => 'nav',
			'fallback_cb'    => false,
		)
	);
	?>
</header>
<main id="content">
````


footer.php


````php
</main>
<footer class="site-footer">
	<p>&copy; <?php echo esc_html( wp_date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?></p>
</footer>
<?php wp_footer(); ?>
</body>
</html>
````


index.php


````php
<?php get_header(); ?>

<?php if ( have_posts() ) : ?>
	<?php while ( have_posts() ) : the_post(); ?>
		<?php get_template_part( 'template-parts/content', get_post_type() ); ?>
	<?php endwhile; ?>
	<?php the_posts_pagination(); ?>
<?php else : ?>
	<?php get_template_part( 'template-parts/content', 'none' ); ?>
<?php endif; ?>

<?php get_footer(); ?>
````


<ul>
<li><code>body_class()</code> adds classes such as <code>home</code>, <code>single</code>, <code>page-template</code>, and <code>logged-in</code>. Use them to style by context.</li>
<li><code>wp_body_open()</code> lets plugins insert code right after the opening body tag. Include it.</li>
<li><code>bloginfo()</code> prints already-escaped values for its common fields (for example <code>name</code> and <code>charset</code>). If you use <code>get_bloginfo()</code> and echo it yourself, escape it.</li>
</ul>

## 4 functions.php and the template parts

<p>Combine what you learned on Lesson 8 into your <code>functions.php</code>, with the theme's text domain:</p>

functions.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function my_first_theme_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );

	register_nav_menus(
		array(
			'primary' => esc_html__( 'Primary menu', 'my-first-theme' ),
			'footer'  => esc_html__( 'Footer menu', 'my-first-theme' ),
		)
	);
}
add_action( 'after_setup_theme', 'my_first_theme_setup' );

function my_first_theme_assets() {
	$version = wp_get_theme()->get( 'Version' );
	wp_enqueue_style( 'my-first-theme-style', get_stylesheet_uri(), array(), $version );
	wp_enqueue_style( 'my-first-theme-main', get_theme_file_uri( 'assets/css/main.css' ), array( 'my-first-theme-style' ), $version );
}
add_action( 'wp_enqueue_scripts', 'my_first_theme_assets' );
````


template-parts/content.php


````php
<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
	<?php if ( has_post_thumbnail() ) : ?>
		<a href="<?php the_permalink(); ?>"><?php the_post_thumbnail( 'medium' ); ?></a>
	<?php endif; ?>
	<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
	<p class="meta"><?php echo esc_html( get_the_date() ); ?></p>
	<?php the_excerpt(); ?>
</article>
````


template-parts/content-none.php


````php
<section class="no-results">
	<h1><?php esc_html_e( 'Nothing found', 'my-first-theme' ); ?></h1>
	<p><?php esc_html_e( 'Try a different search.', 'my-first-theme' ); ?></p>
	<?php get_search_form(); ?>
</section>
````


## 5 The specific templates

<p>Each of these overrides <code>index.php</code> for a more specific URL type (the hierarchy you studied in Module 1, Lesson 4). Each file is short because the markup lives in <code>template-parts/</code>.</p>

single.php


````php
<?php get_header(); ?>
<?php while ( have_posts() ) : the_post(); ?>
	<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
		<h1><?php the_title(); ?></h1>
		<p class="meta"><?php echo esc_html( get_the_date() ); ?></p>
		<?php the_post_thumbnail( 'large' ); ?>
		<div class="entry-content"><?php the_content(); ?></div>
	</article>
	<?php the_post_navigation(); ?>
	<?php
	if ( comments_open() || get_comments_number() ) {
		comments_template();
	}
	?>
<?php endwhile; ?>
<?php get_footer(); ?>
````


page.php


````php
<?php get_header(); ?>
<?php while ( have_posts() ) : the_post(); ?>
	<?php get_template_part( 'template-parts/content', 'page' ); ?>
<?php endwhile; ?>
<?php get_footer(); ?>
````


archive.php


````php
<?php get_header(); ?>
<header class="archive-header">
	<?php the_archive_title( '<h1>', '</h1>' ); ?>
	<?php the_archive_description( '<div class="archive-description">', '</div>' ); ?>
</header>
<?php if ( have_posts() ) : ?>
	<?php while ( have_posts() ) : the_post(); ?>
		<?php get_template_part( 'template-parts/content', get_post_type() ); ?>
	<?php endwhile; ?>
	<?php the_posts_pagination(); ?>
<?php else : ?>
	<?php get_template_part( 'template-parts/content', 'none' ); ?>
<?php endif; ?>
<?php get_footer(); ?>
````


search.php


````php
<?php get_header(); ?>
<h1>
	<?php
	/* translators: %s: search term */
	printf( esc_html__( 'Search results for: %s', 'my-first-theme' ), '<span>' . esc_html( get_search_query() ) . '</span>' );
	?>
</h1>
<?php if ( have_posts() ) : ?>
	<?php while ( have_posts() ) : the_post(); ?>
		<?php get_template_part( 'template-parts/content', 'search' ); ?>
	<?php endwhile; ?>
	<?php the_posts_pagination(); ?>
<?php else : ?>
	<?php get_template_part( 'template-parts/content', 'none' ); ?>
<?php endif; ?>
<?php get_footer(); ?>
````


<p>Because <code>search.php</code> loads <code>content-search.php</code>, which does not exist yet, WordPress falls back to <code>content.php</code>. You can add the specific file later.</p>

searchform.php


````php
<form role="search" method="get" class="search-form" action="<?php echo esc_url( home_url( '/' ) ); ?>">
	<label>
		<span class="screen-reader-text"><?php esc_html_e( 'Search for:', 'my-first-theme' ); ?></span>
		<input type="search" name="s" value="<?php echo esc_attr( get_search_query() ); ?>">
	</label>
	<button type="submit"><?php esc_html_e( 'Search', 'my-first-theme' ); ?></button>
</form>
````


404.php


````php
<?php get_header(); ?>
<section class="error-404">
	<h1><?php esc_html_e( 'Page not found', 'my-first-theme' ); ?></h1>
	<p><?php esc_html_e( 'That address does not exist. Try searching:', 'my-first-theme' ); ?></p>
	<?php get_search_form(); ?>
</section>
<?php get_footer(); ?>
````


<p>And <code>front-page.php</code> is where your custom <code>WP_Query</code> from Lesson 7 lives. Start with a simple heading plus the latest-posts query; Lesson 10 turns it into the real home page.</p>

template-parts/content-page.php


````php
<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
	<h1><?php the_title(); ?></h1>
	<div class="entry-content"><?php the_content(); ?></div>
</article>
````


## 6 Activate, test, and debug

<ol>
<li>Put the folder in <code>wp-content/themes/</code>, then open <strong>Appearance → Themes</strong>. Your theme appears (with a blank thumbnail if there is no <code>screenshot.png</code>). Click <strong>Activate</strong>.</li>
<li>Create a few pages and posts, assign a menu to <em>Primary menu</em>, and set <strong>Settings → Reading</strong> to a static front page if you want to test <code>front-page.php</code>.</li>
<li>Visit each URL type: front page, a page, a post, a category, a search (<code>/?s=test</code>), and a missing URL.</li>
<li>For each, open Query Monitor to confirm the <strong>template file</strong>, and read <code>debug.log</code> for notices.</li>
</ol>

<table>
<thead><tr><th>Symptom</th><th>Likely cause</th></tr></thead>
<tbody>
<tr><td>Theme is not listed</td><td>Missing <code>Theme Name:</code> in <code>style.css</code>, or the folder is nested one level too deep.</td></tr>
<tr><td>"Broken theme" message</td><td><code>index.php</code> or <code>style.css</code> is missing.</td></tr>
<tr><td>Page has no styling</td><td>Missing <code>wp_head()</code>, or the enqueue function is not hooked.</td></tr>
<tr><td>Admin bar missing or scripts not working</td><td>Missing <code>wp_footer()</code>.</td></tr>
<tr><td>Post pages show the wrong template</td><td>Typo in file name (for example <code>singel.php</code>).</td></tr>
<tr><td>Blank white screen</td><td>PHP fatal error: open <code>debug.log</code>.</td></tr>
</tbody>
</table>

## Hands-on tasks

<ul>
<li>
Create the <code>my-first-theme</code> folder with <code>style.css</code> and <code>index.php</code> only, and activate it. Confirm the posts list appears.
</li>
<li>
Split the page into <code>header.php</code>, <code>footer.php</code>, and <code>functions.php</code> (setup and enqueue). Type every file; do not paste a starter.
</li>
<li>
Add <code>front-page.php</code>, <code>page.php</code>, <code>single.php</code>, <code>archive.php</code>, <code>search.php</code>, <code>searchform.php</code>, and <code>404.php</code>.
</li>
<li>
Move repeating markup into <code>template-parts/</code> (<code>content</code>, <code>content-none</code>, <code>content-page</code>).
</li>
<li>
Visit all six URL types, confirm each template in Query Monitor, and fix every notice in <code>debug.log</code>.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Forgetting wp_head() and wp_footer().</b> Styles, scripts, the title tag, the admin bar, and many plugins silently stop working.</li>
<li><b>Inconsistent text domain or function prefix.</b> Using three different names in one theme makes translation and debugging harder. Pick one slug and stick with it.</li>
<li><b>Putting content logic in header.php.</b> The header should print the page frame only; keep Loop code in templates and template parts.</li>
</ul>

## Self-check

<details><summary>Which two files must a classic theme contain?</summary>
<code>style.css</code> (with a Theme Name header) and <code>index.php</code>.
</details>

<details><summary>What would happen if footer.php did not call wp_footer()?</summary>
Scripts enqueued for the footer, the admin toolbar, and plugin output that depends on that hook would not appear.
</details>

<details><summary>Which template is used for a search for "hello" if search.php does not exist?</summary>
Nothing more specific exists, so WordPress falls back to <code>index.php</code>.
</details>

Mark Lesson 9 complete
