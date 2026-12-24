---
title: "Mini-project: static HTML/CSS page to WordPress theme"
description: "Convert a real page into a theme with a header, hero, posts section, footer, menus, and featured images, with zero PHP notices."
order: 10
section: "Module 2: PHP, the loop, hooks, and a first theme"
minutes: 7
level: "Beginner"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Plan the split</b> Mark header, hero, posts, footer in the HTML.

<em>Hour 2 · Guided</em> <b>Build steps 1–5</b> Theme shell, enqueue, header, footer.

<em>Hour 3 · Build alone</em> <b>Steps 6–8</b> Hero, posts query, single and archive.

<em>Hour 4 · Review</em> <b>Clean up</b> Query Monitor, debug.log, acceptance list.

## Senior HTML developer fast-track

<p>Lesson 10 is the whole of <strong>Day 6</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Slicing the design and CSS. This is your home turf, so be fast.</p>

<strong>Spend your time on</strong> 

<p>Replacing every hard-coded value with WordPress data: menus, featured images with srcset, escaped content, and clean enqueueing.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>&lt;img src='hero.jpg'&gt;</td><td>wp_get_attachment_image() with generated srcset and sizes</td></tr><tr><td>Hard-coded text</td><td>the_title(), the_content() and later ACF fields</td></tr><tr><td>Minified CSS file in the page</td><td>wp_enqueue_style with a version for cache busting</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Convert a past static project and match its Lighthouse performance and accessibility scores within a few points.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=convert+html+to+wordpress+theme+step+by+step">Convert HTML to a WordPress theme</a></li><li><a href="https://www.youtube.com/results?search_query=html+css+template+to+wordpress+theme+tutorial">HTML to WordPress theme walkthrough</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+responsive+images+srcset">WordPress responsive images</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll build

## 1 The brief and your starting point

<p>Use any simple one-page design you have, or build a quick static page called <code>static/index.html</code> plus <code>static/style.css</code> with these four regions: a <strong>header</strong> with logo and navigation, a <strong>hero</strong> with a heading, text, and a button, a <strong>posts section</strong> with three cards (image, title, date, excerpt), and a <strong>footer</strong> with copyright. Do not download a starter theme; you are converting plain HTML.</p>


````text
Static page region          Becomes
<head> + <header>       →  header.php
hero section              →  front-page.php  (or template-parts/hero.php)
three post cards          →  WP_Query + template-parts/content-card.php
<footer>                 →  footer.php
style.css                 →  assets/css/main.css (enqueued, not linked)
nav links                 →  wp_nav_menu()
images                    →  featured images or assets/images/
````


## 2 Build steps

<ol>
<li><strong>Create the shell.</strong> New theme folder <code>wp-content/themes/studio-theme/</code>. Add <code>style.css</code> with a theme header (Text Domain <code>studio-theme</code>) and a minimal <code>index.php</code>. Activate it.</li>
<li><strong>Move the CSS.</strong> Copy the static CSS to <code>assets/css/main.css</code>. Do <em>not</em> leave a <code>&lt;link&gt;</code> tag anywhere. Keep the header comment in <code>style.css</code> only.</li>
<li><strong>Write functions.php.</strong> <code>studio_setup()</code> on <code>after_setup_theme</code> (title-tag, post-thumbnails, html5, one <code>primary</code> and one <code>footer</code> menu location, an <code>add_image_size()</code> card size). <code>studio_assets()</code> on <code>wp_enqueue_scripts</code> enqueuing <code>style.css</code> and <code>main.css</code> with the theme version.</li>
<li><strong>Split header and footer.</strong> Cut everything above the hero into <code>header.php</code> and below the posts into <code>footer.php</code>. Replace <code>&lt;title&gt;</code> and any stylesheet links with <code>wp_head()</code>, add <code>language_attributes()</code>, <code>body_class()</code>, <code>wp_body_open()</code> and <code>wp_footer()</code>.</li>
<li><strong>Replace hardcoded values.</strong> Logo link becomes <code>esc_url( home_url( '/' ) )</code>, site name <code>bloginfo( 'name' )</code>, year <code>wp_date( 'Y' )</code>, nav list becomes <code>wp_nav_menu()</code> for the <code>primary</code> location. Static image paths become <code>esc_url( get_theme_file_uri( 'assets/images/...' ) )</code>.</li>
<li><strong>Build front-page.php.</strong> The hero stays as markup (text can be fixed for now, with escaped translatable strings). The posts section runs a custom <code>WP_Query</code> for 3 posts, loads <code>template-parts/content-card.php</code> in the loop, and calls <code>wp_reset_postdata()</code>.</li>
<li><strong>Add the remaining templates.</strong> Copy the Lesson 9 versions of <code>page.php</code>, <code>single.php</code>, <code>archive.php</code>, <code>search.php</code>, <code>searchform.php</code>, and <code>404.php</code>; adjust the class names to match your CSS.</li>
<li><strong>Content and menus.</strong> Create a page "Home" and a page "Blog"; in Settings → Reading choose a static front page and a posts page. Create a menu with Home, Blog, and one more page, assign it to <em>Primary menu</em>. Add at least 5 posts with featured images.</li>
<li><strong>Debug.</strong> Open every URL type with Query Monitor and <code>debug.log</code> open. Fix each warning, notice, and deprecation.</li>
</ol>

front-page.php (posts section)


````php
<?php get_header(); ?>

<section class="hero">
	<h1><?php echo esc_html( get_bloginfo( 'name' ) ); ?></h1>
	<p><?php echo esc_html( get_bloginfo( 'description' ) ); ?></p>
	<a class="button" href="<?php echo esc_url( home_url( '/blog/' ) ); ?>">
		<?php esc_html_e( 'Read the blog', 'studio-theme' ); ?>
	</a>
</section>

<section class="latest">
	<h2><?php esc_html_e( 'Latest posts', 'studio-theme' ); ?></h2>
	<?php
	$latest = new WP_Query(
		array(
			'post_type'           => 'post',
			'posts_per_page'      => 3,
			'ignore_sticky_posts' => true,
		)
	);
	?>
	<?php if ( $latest->have_posts() ) : ?>
		<div class="cards">
			<?php while ( $latest->have_posts() ) : $latest->the_post(); ?>
				<?php get_template_part( 'template-parts/content', 'card' ); ?>
			<?php endwhile; ?>
		</div>
		<?php wp_reset_postdata(); ?>
	<?php else : ?>
		<p><?php esc_html_e( 'No posts yet.', 'studio-theme' ); ?></p>
	<?php endif; ?>
</section>

<?php get_footer(); ?>
````


<blockquote>

<p><strong>The "Blog" link</strong> The example links to <code>/blog/</code> because that is the slug of the page you assign as the posts page. A more robust version uses <code>get_permalink( get_option( 'page_for_posts' ) )</code>, which you can try as a stretch task.</p></blockquote>

template-parts/content-card.php


````php
<article id="post-<?php the_ID(); ?>" <?php post_class( 'card' ); ?>>
	<?php if ( has_post_thumbnail() ) : ?>
		<a class="card__image" href="<?php the_permalink(); ?>">
			<?php the_post_thumbnail( 'medium_large' ); ?>
		</a>
	<?php endif; ?>
	<h3 class="card__title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
	<time class="card__date" datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
	<?php the_excerpt(); ?>
</article>
````


## 3 Fixing notices with Query Monitor and debug.log

<p>Work in a loop: load a page, read the log, fix the first message, reload. Common finds in a first conversion:</p>

<table>
<thead><tr><th>Message</th><th>Typical fix</th></tr></thead>
<tbody>
<tr><td>Undefined variable / array key</td><td>Initialise the variable first, or check with <code>isset()</code> / <code>??</code>.</td></tr>
<tr><td>Call to undefined function</td><td>Typo in the name, or the function lives in a file you did not <code>require_once</code>.</td></tr>
<tr><td>Headers already sent</td><td>Output (or a blank line before <code>&lt;?php</code>) before a redirect or header call. Remove stray whitespace.</td></tr>
<tr><td>Style or script 404 in the Network tab</td><td>Wrong path in <code>get_theme_file_uri()</code>; check folder and file names, including case.</td></tr>
<tr><td>Image not showing on a card</td><td>No featured image set, or missing <code>post-thumbnails</code> support; regenerate sizes if you added a new image size after uploading.</td></tr>
</tbody>
</table>

<p>Query Monitor's <em>PHP Errors</em> panel groups the same messages by file and line with a call stack, which often makes the cause obvious faster than the raw log.</p>

## 4 Acceptance criteria

<ul>
<li>The theme was built without a starter theme or framework, and activates with no errors.</li>
<li>No hardcoded <code>&lt;link rel="stylesheet"&gt;</code> or <code>&lt;script&gt;</code> tags exist in any template; all assets are enqueued from <code>functions.php</code>.</li>
<li><code>header.php</code> calls <code>wp_head()</code>, <code>body_class()</code> and <code>wp_body_open()</code>; <code>footer.php</code> calls <code>wp_footer()</code>; there is no hardcoded <code>&lt;title&gt;</code>.</li>
<li>The primary menu is editable in the admin and renders in the header.</li>
<li>The front page shows the hero and the 3 latest posts with featured images, dates, and excerpts.</li>
<li>Single posts, pages, archives, search results, and the 404 page all render with the same header and footer.</li>
<li>Every dynamic value printed by your own PHP is escaped with the right <code>esc_*</code> function.</li>
<li><code>wp-content/debug.log</code> stays empty after visiting all page types, and Query Monitor shows no PHP errors.</li>
<li>The page looks like the original static design at desktop and phone widths.</li>
</ul>

## 5 Stretch goals (optional)

<ul>
<li>Add a footer menu with <code>wp_nav_menu()</code> for the <code>footer</code> location.</li>
<li>Make the hero heading and button text editable by reading them from a page's content or from <code>get_the_content()</code>.</li>
<li>Add a <code>mytheme_card_excerpt</code>-style filter of your own with <code>apply_filters()</code> and change it from a child theme or plugin.</li>
<li>Add a small <code>assets/js/nav.js</code> mobile menu toggle, enqueued in the footer with the <code>defer</code> strategy.</li>
<li>Add a <code>screenshot.png</code> (the standard size is 1200 by 900 pixels) so the theme has a preview in Appearance → Themes.</li>
<li>Create the missing <code>content-search.php</code> part and a custom 404 layout.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Build or choose the static page and sketch the file mapping (header, hero, posts, footer, CSS).
</li>
<li>
Create the theme shell, <code>functions.php</code> with setup and enqueue, and confirm the CSS loads via Query Monitor, with no <code>&lt;link&gt;</code> tag in the templates.
</li>
<li>
Split into <code>header.php</code> / <code>footer.php</code> and create the menu, featured images, and the front-page posts query.
</li>
<li>
Add page, single, archive, search, and 404 templates and test each URL type.
</li>
<li>
Fix every PHP notice and warning until <code>debug.log</code> is empty, then tick off every acceptance criterion.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Leaving the static links in place.</b> Relative paths like <code>images/logo.png</code> break on inner URLs. Use <code>get_theme_file_uri()</code> or media uploads.</li>
<li><b>Static front page not configured.</b> Without Settings → Reading set correctly, the posts page and front page do not use the templates you expect.</li>
<li><b>Ignoring notices because "it works".</b> Notices today become fatal errors after a PHP upgrade, and they hide real bugs in the log.</li>
</ul>

## Self-check

<details><summary>Why does the converted page need wp_head() when the CSS file already exists?</summary>
The enqueue system prints the stylesheet link through <code>wp_head()</code>. Without that call, an enqueued style never reaches the page.
</details>

<details><summary>Where in the theme should the posts section's repeated card markup live?</summary>
In <code>template-parts/content-card.php</code> (or similar), loaded with <code>get_template_part()</code>, so the front page, archive, and search results can share it.
</details>

<details><summary>How do you know a PHP notice is fixed?</summary>
Reload the page type that triggered it and confirm no new line appears in <code>debug.log</code> and Query Monitor's PHP Errors panel is empty.
</details>

Mark Lesson 10 complete
