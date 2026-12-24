---
title: "Theme anatomy: templates, template parts and assets"
description: "Understand every file in the Harbor theme and build a front page template and a reusable card."
order: 3
section: "Phase 0: WordPress under the hood"
minutes: 12
level: "Beginner"
---

<em>40 min &middot; Learn</em> <b>Theme files and hooks</b> style.css, functions.php, header, footer, template parts, assets.

<em>50 min &middot; Guided</em> <b>Front page and card</b> Build front-page.php and template-parts/card.php.

<em>40 min &middot; Alone</em> <b>A script and a menu</b> Enqueue a script and add menus.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> An enqueue answer with four problems.

<strong>You know this from HTML, CSS and JS</strong>

<p>In a static project you paste the same header and footer into every file, or a build tool includes them for you. <code>header.php</code> and <code>footer.php</code> are those includes, and a <strong>template part</strong> is a partial or component. The one real change is assets: you stop writing <code>&lt;link&gt;</code> and <code>&lt;script&gt;</code> tags and give WordPress a list of files, which it prints for you in the right order.</p>

<strong>You know this from Elementor</strong>

<p>In Elementor you save a section as a template and insert it on several pages, or (in Elementor Pro) you use a Global Widget so that one edit updates every copy. A <strong>template part</strong> is the code version of that idea: one PHP file, such as <code>template-parts/card.php</code>, loaded in many templates. Change the file once and every place that uses it changes. Like widget settings, you can pass options to it, through the <code>$args</code> parameter.</p>

<blockquote>

<p><strong>House style, from Lesson 3 on</strong> The starter theme follows your agency's conventions: a Bootstrap 5 navbar in <code>header.php</code> (download Bootstrap and Swiper into <code>assets/lib/</code> now, see <code>assets/lib/README.md</code>), <code>app.css</code> plus <code>responsive.css</code>, <code>app.js</code>, menus <code>header_menu</code> and <code>footer_menu</code>, and <code>functions.php</code> split into banners. Pages use the classic editor because fields build them; posts keep the block editor. The reasons, and what the agency theme gets wrong, are on the house style page: read its "Keep" table before this lesson.</p></blockquote>

## Learn

## 1 The files every theme has

<table>
<thead><tr><th>File</th><th>Role</th></tr></thead>
<tbody>
<tr><td><code>style.css</code></td><td>Its comment block at the top (the <strong>theme header</strong>) gives WordPress the theme name, version, minimum WordPress and PHP versions and text domain. Without it, WordPress does not recognise the theme. Harbor keeps its real styles in <code>assets/css/app.css</code>.</td></tr>
<tr><td><code>functions.php</code></td><td>Runs on every request, before any template. It registers features and connects your functions to WordPress through hooks.</td></tr>
<tr><td><code>index.php</code></td><td>The final fallback of the template hierarchy. Required.</td></tr>
<tr><td><code>header.php</code> / <code>footer.php</code></td><td>The top and bottom of every page. Loaded with <code>get_header()</code> and <code>get_footer()</code>. They contain <code>wp_head()</code> and <code>wp_footer()</code>, where WordPress and plugins print styles, scripts and the admin bar.</td></tr>
<tr><td><code>template-parts/*.php</code></td><td>Reusable pieces, loaded with <code>get_template_part()</code>.</td></tr>
</tbody>
</table>

<p>A <strong>hook</strong> is a named moment in WordPress where you can attach your own function. Harbor's <code>functions.php</code> uses two. <code>after_setup_theme</code> runs once the theme is loaded: there <code>harbor_setup()</code> turns on the title tag, featured images and the two menu locations. <code>wp_enqueue_scripts</code> runs when WordPress collects the front-end styles and scripts: there <code>harbor_assets()</code> adds <code>app.css</code>. Lesson 4 explains hooks in depth.</p>

<blockquote>

<p><strong>Watch out</strong> Never delete <code>wp_head()</code>, <code>wp_body_open()</code> or <code>wp_footer()</code> from the header and footer. Without them, enqueued styles, plugin scripts and the admin bar disappear, and ACF forms in Phase 4 stop working.</p></blockquote>

## 2 Template parts with $args

<p><code>get_template_part( $slug, $name, $args )</code> loads a file from the theme. <code>$slug</code> is the path without <code>.php</code>. <code>$name</code> is an optional variant (with <code>'card', 'trainer'</code> it tries <code>card-trainer.php</code> first, then <code>card.php</code>). <code>$args</code> (available since WordPress 5.5) is an array of values for the part; inside the part it is available as the variable <code>$args</code>. The function returns <code>false</code> when it cannot find the file.</p>

wp-content/themes/harbor/template-parts/card.php


````php
<?php
/**
 * Card for the current post. Use it inside a Loop.
 *
 * Accepts $args['show_excerpt'] (bool).
 *
 * @package Harbor
 */

$show_excerpt = ! empty( $args['show_excerpt'] );
?>
<article <?php post_class( 'card' ); ?>>
	<?php if ( has_post_thumbnail() ) : ?>
		<a class="card-media" href="<?php the_permalink(); ?>"><?php the_post_thumbnail( 'medium' ); ?></a>
	<?php endif; ?>
	<h3 class="card-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
	<?php if ( $show_excerpt ) : ?>
		<div class="card-excerpt"><?php the_excerpt(); ?></div>
	<?php endif; ?>
</article>
````


<p>Line by line: <code>! empty( $args['show_excerpt'] )</code> gives true only when the caller passed a truthy value, and does not warn when the key is missing. <code>post_class( 'card' )</code> prints a <code>class</code> attribute with <code>card</code> plus classes WordPress adds (post type, ID, categories). <code>the_permalink()</code> prints the URL already escaped with <code>esc_url()</code>. <code>the_post_thumbnail( 'medium' )</code> prints the featured image as a full <code>&lt;img&gt;</code> tag with <code>srcset</code>. The card does not know which post it shows: it uses "the current post" of whatever Loop calls it. That is what makes it reusable.</p>

<p>Why is <code>the_title()</code> not wrapped in <code>esc_html()</code>? <code>the_title()</code>, <code>the_excerpt()</code> and <code>the_content()</code> are core template tags. They print filtered content that may contain HTML on purpose, so themes print them directly. Inside an attribute, use <code>the_title_attribute()</code>. The "escape everything" rule is for values you fetch yourself with <code>get_</code> functions.</p>

wp-content/themes/harbor/index.php (inside the while loop)


````php
<?php
while ( have_posts() ) :
	the_post();
	get_template_part( 'template-parts/card', null, array( 'show_excerpt' => true ) );
endwhile;
````


<p><strong>What this prints.</strong> Three blog posts through <code>card.php</code> with excerpts, the third without a featured image, inside the wrap and the <code>cards</code> grid you add in Build it. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<div class="cards">
		<article class="card post-31 post type-post status-publish format-standard has-post-thumbnail hentry category-news">
			<a class="card-media" href="/new-rowing-machines/"><img width="300" height="200" src="rowing.jpg" class="attachment-medium size-medium wp-post-image" alt="" decoding="async" loading="lazy"></a>
			<h3 class="card-title"><a href="/new-rowing-machines/">New rowing machines</a></h3>
			<div class="card-excerpt"><p>Six new rowers arrived this week. Book an intro session at the front desk.</p>
</div>
		</article>
		<article class="card post-27 post type-post status-publish format-standard has-post-thumbnail hentry category-news">
			<a class="card-media" href="/summer-opening-hours/"><img width="300" height="200" src="harbour.jpg" class="attachment-medium size-medium wp-post-image" alt="" decoding="async" loading="lazy"></a>
			<h3 class="card-title"><a href="/summer-opening-hours/">Summer opening hours</a></h3>
			<div class="card-excerpt"><p>From June we open at 6:00 on weekdays, so you can train before work.</p>
</div>
		</article>
		<article class="card post-24 post type-post status-publish format-standard hentry category-news">
			<h3 class="card-title"><a href="/meet-our-new-yoga-teacher/">Meet our new yoga teacher</a></h3>
			<div class="card-excerpt"><p>Lena Fischer joins the team and takes over Morning Flow.</p>
</div>
		</article>
	</div>
</div>
````



````text
.wrap { padding-top: 24px; }

.cards {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
	gap: 24px;
	padding-bottom: 32px;
}

.card {
	position: relative;
	overflow: hidden;
	border: 1px solid #e3e8ee;
	border-radius: 12px;
	background: #fff;
}

/* A square photo that fills the top of the card */
.card-media { display: block; aspect-ratio: 1; background: var(--soft); }
.card-media img { display: block; width: 100%; height: 100%; object-fit: cover; }

.card-title { margin: 14px 16px 2px; font-size: 1.15rem; }
.card-title a { color: var(--ink); text-decoration: none; }
.card-title a:hover { text-decoration: underline; }

.card-excerpt { margin: 0 16px 16px; color: var(--muted); }
.card-excerpt p { margin: 0; }
````


## 3 Enqueueing assets with a version

<p>To <strong>enqueue</strong> a file means to add it to WordPress's list of styles or scripts. WordPress then prints the <code>&lt;link&gt;</code> or <code>&lt;script&gt;</code> tag in <code>wp_head()</code> or <code>wp_footer()</code>, once, in the right order, after its dependencies. Never paste <code>&lt;link&gt;</code> tags into <code>header.php</code>.</p>

wp-content/themes/harbor/functions.php


````php
function harbor_assets() {
	wp_enqueue_style(
		'harbor-app',                           // handle: a unique name
		get_theme_file_uri( 'assets/css/app.css' ), // URL of the file
		array(),                                 // dependencies (other handles)
		HARBOR_VERSION                           // version, added as ?ver=0.1.0
	);
}
add_action( 'wp_enqueue_scripts', 'harbor_assets' );
````


<p>The version is added to the URL as <code>?ver=0.1.0</code>. When you change the version, browsers and caches download the new file instead of using an old copy. Harbor defines <code>HARBOR_VERSION</code> at the top of <code>functions.php</code>; increase it each time you release CSS or JS changes. During local development you can use <code>filemtime( get_theme_file_path( 'assets/css/app.css' ) )</code> as the version: it changes every time you save the file. <code>get_theme_file_uri()</code> builds a URL, <code>get_theme_file_path()</code> builds a file path on the server; do not mix them up.</p>

<p><strong>Menus</strong> work the same way: <code>register_nav_menus()</code> in <code>harbor_setup()</code> declares two <em>locations</em> (<code>header_menu</code> and <code>footer_menu</code>). <code>wp_nav_menu()</code> in <code>header.php</code> and <code>footer.php</code> prints whichever menu you assign to each location in the admin. The theme defines where; the admin user defines what.</p>

## Build it on Harbor Fitness

<ol>
<li>Download <code>bootstrap.min.css</code> and <code>bootstrap.bundle.min.js</code> (Bootstrap 5.3, from the <code>dist/</code> folder of the release) and <code>swiper-bundle.min.css</code> and <code>swiper-bundle.min.js</code> into <code>assets/lib/</code>, as listed in <code>assets/lib/README.md</code>. The header is a Bootstrap navbar, so without these files the menu has no styles. Reload the site and check View Source for the <code>bootstrap</code> stylesheet.</li>
<li>Read every file of the starter theme once: <code>style.css</code>, <code>functions.php</code>, <code>header.php</code>, <code>footer.php</code>, <code>index.php</code>, <code>page.php</code>. For each one, write one sentence about what it does.</li>
<li>Create <code>template-parts/card.php</code> with the code from Learn 2.</li>
<li>Make sure <code>single.php</code> from Lesson 1 exists, so single posts no longer use <code>index.php</code>. Then, in <code>index.php</code>, replace the whole <code>&lt;article&gt;...&lt;/article&gt;</code> block inside the <code>while</code> loop with the <code>get_template_part()</code> call from Learn 2.</li>
<li>In <code>assets/css/app.css</code>, add a simple grid: <code>.card { padding: 16px; border: 1px solid #e3e8ee; }</code> and a rule for the card list, for example a wrapper class <code>.cards { display: grid; gap: 24px; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }</code>. Wrap the Loop in <code>index.php</code> in <code>&lt;div class="cards"&gt;</code>.</li>
<li>In the admin, go to <strong>Pages &rsaquo; Add New</strong> and create two pages: <strong>Home</strong> (with a short welcome text) and <strong>Blog</strong> (empty). Then go to <strong>Settings &rsaquo; Reading</strong>, choose <strong>A static page</strong>, set Homepage to Home and Posts page to Blog, and save.</li>
<li>Create <code>front-page.php</code> with the code below. The <code>while</code> block is the same one you read in <code>page.php</code>; it is called the Loop, and Lesson 4 explains it. Reload the front page: the footer snippet now says <code>front-page.php</code>.
wp-content/themes/harbor/front-page.php

````php
<?php get_header(); ?>
<div class="wrap">
	<?php
	while ( have_posts() ) :
		the_post();
		?>
		<h1><?php the_title(); ?></h1>
		<div class="entry-content"><?php the_content(); ?></div>
	<?php endwhile; ?>

	<?php // Lesson 4: the latest posts block goes here. ?>
</div>
<?php get_footer();
````

</li>
<li>Go to <strong>Posts &rsaquo; Add New</strong> and create three short posts, each with a featured image. Open the Blog page: it uses <code>index.php</code> and shows three cards with an image, a linked title and an excerpt.</li>
<li>Open <strong>Appearance &rsaquo; Menus</strong>, create a menu with Home and Blog, tick the location <strong>Header Menu</strong> and save. The menu appears in the header.</li>
</ol>

<p><strong>On your own:</strong> open <code>assets/js/app.js</code> (the starter theme ships it with one comment line) and add one line, <code>console.log( 'Harbor loaded' );</code>. The starter already enqueues this file in <code>harbor_assets()</code> with <code>wp_enqueue_script()</code> and the handle <code>harbor-app</code>. Change the last argument of that call from <code>true</code> to <code>array( 'strategy' =&gt; 'defer', 'in_footer' =&gt; true )</code>. Confirm in the browser's developer tools that the script loads with <code>?ver=</code> and the <code>defer</code> attribute, and that the console shows "Harbor loaded". Then create a footer menu and assign it to <strong>Footer Menu</strong>.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>In my classic theme, load assets/css/app.css and use a card template part for the posts on the blog page. The card should know whether to show the excerpt.</p>

AI answer


````php
// functions.php
wp_enqueue_style( 'main', get_template_directory_uri() . '/assets/css/app.css' );

// index.php
global $show_excerpt;
$show_excerpt = true;
while ( have_posts() ) :
	the_post();
	get_template_part( 'template-parts/card.php' );
endwhile;

// template-parts/card.php
global $show_excerpt;
// ... prints the card, and the excerpt if $show_excerpt is true
````


<details><summary>Show the problems (4)</summary>

<ol>
<li><strong>Enqueued outside a hook.</strong> <code>wp_enqueue_style()</code> runs the moment <code>functions.php</code> loads, before <code>wp_enqueue_scripts</code>. WordPress reports a "doing it wrong" notice for this, and the timing is unreliable. Wrap it in a function hooked to <code>wp_enqueue_scripts</code>.</li>
<li><strong>No version and a generic handle.</strong> Without a version, browsers can keep an old CSS file after you change it. The handle <code>main</code> can collide with a plugin's handle; use <code>harbor-app</code>.</li>
<li><strong><code>.php</code> in the slug.</strong> <code>get_template_part()</code> adds <code>.php</code> itself, so it looks for <code>card.php.php</code>, finds nothing, and fails silently (it returns <code>false</code>). The result is an empty blog page with no error.</li>
<li><strong>Global variable instead of <code>$args</code>.</strong> Passing data through <code>global</code> works, but any other code can change it, and it is easy to forget which template set it. Since WordPress 5.5, pass the value in the <code>$args</code> array.</li>
</ol>

<p><strong>Fixed version:</strong> </p>
corrected

````php
// functions.php
function harbor_assets() {
	wp_enqueue_style( 'harbor-app', get_theme_file_uri( 'assets/css/app.css' ), array(), HARBOR_VERSION );
}
add_action( 'wp_enqueue_scripts', 'harbor_assets' );

// index.php
while ( have_posts() ) :
	the_post();
	get_template_part( 'template-parts/card', null, array( 'show_excerpt' => true ) );
endwhile;

// template-parts/card.php
$show_excerpt = ! empty( $args['show_excerpt'] );
````

</details>

## Common mistakes

<ul>
<li><b>Using <code>get_template_directory_uri()</code> in a child theme setup.</b> It always points to the parent theme. <code>get_theme_file_uri()</code> checks the child theme first, then the parent, so it is the safer default.</li>
<li><b>Calling a template part outside a Loop.</b> <code>card.php</code> uses "the current post". Called outside a Loop, it shows the wrong post or nothing.</li>
<li><b>Assuming <code>front-page.php</code> follows the Reading settings.</b> If <code>front-page.php</code> exists, WordPress uses it for the front page whatever you choose in Settings &rsaquo; Reading. The setting only changes what the main query contains.</li>
<li><b>Forgetting to assign a menu.</b> Registering a location shows nothing until a menu is assigned to it in Appearance &rsaquo; Menus. Harbor uses <code>'fallback_cb' =&gt; false</code>, so the area stays empty instead of listing every page.</li>
</ul>

## Self-check

<details><summary>What does WordPress need in a folder to list it as a theme?</summary>
A <code>style.css</code> with a theme header comment (at least <code>Theme Name</code>) and an <code>index.php</code>. Everything else is optional.
</details>

<details><summary>How does <code>card.php</code> receive <code>show_excerpt</code>, and what happens if the caller does not pass it?</summary>
Through the third parameter of <code>get_template_part()</code>; inside the part it is <code>$args['show_excerpt']</code>. Because the part uses <code>! empty()</code>, a missing key simply means false, with no warning.
</details>

<details><summary>Why does the stylesheet URL end with <code>?ver=0.1.0</code>, and when do you change it?</summary>
It is the version passed to <code>wp_enqueue_style()</code>. Changing it changes the URL, which forces browsers and caches to download the new file. Change it every time you deploy CSS or JS changes.
</details>

<details><summary>What is the difference between a menu location and a menu?</summary>
A location is a place in the theme, registered in code with <code>register_nav_menus()</code> and printed with <code>wp_nav_menu()</code>. A menu is a list of links created in the admin and assigned to a location.
</details>

## Tasks

<ul>
<li>
<code>front-page.php</code> shows the Home page title and content, confirmed by the footer template snippet.
</li>
<li>
The Blog page lists posts as cards from <code>template-parts/card.php</code>, with excerpts passed through <code>$args</code>.
</li>
<li>
<code>assets/js/app.js</code> is enqueued with a version and the <code>defer</code> strategy.
</li>
<li>
Header and footer menus are assigned and visible.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can open any file of the Harbor theme and explain what it does, and you can add a new template part with an option passed through <code>$args</code> without notes.</p></blockquote>

I finished Lesson 3
