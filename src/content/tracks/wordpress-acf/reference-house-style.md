---
title: "Reference: House Style"
description: "Your developer's theme (SM92_main) shows a clear way of working: a classic PHP theme, Bootstrap 5 markup, every section driven by ACF fields with a Theme Settings page, and one variable block per section. This course now follows that way. This page lists what the theme does well, what in it is not standard (and would break or bite later), and the standard version of each part, so the style you learn is the one the team uses, without the mistakes."
order: 38
section: "Reference"
minutes: 22
level: "Intermediate"
---

## What was reviewed

<p><code>C:\wordpress\SM92_main\wp-content\themes\SM92_main</code>: <code>functions.php</code> (195 lines), <code>header.php</code>, <code>footer.php</code> (378), <code>front-page.php</code> (1013), <code>page.php</code>, <code>single.php</code>, <code>index.php</code>, <code>archive.php</code>, <code>search.php</code>, <code>404.php</code>, <code>page-template/full-width.php</code>, the three <code>template-parts/content-*.php</code> files, <code>assets/js/app.js</code>, the head of <code>assets/css/app.css</code>, <code>style.css</code> and <code>README.md</code>. The theme was read, not run: every finding below is from the code itself, and the ones marked "fatal" are certain from the code (a function is called that no file defines).</p>

<blockquote>

<p><strong>The short version</strong> The <em>way</em> is good and the course adopts it. The <em>debt</em> is of three kinds: files copied from a base theme that call functions this theme never defines (fatal errors on single posts, archives and search), setup that WordPress expects and the theme skips (title tag, thumbnails, text domain, body open), and one 1000-line front page where the same button markup is pasted six times. All three are normal in agency work and all three are fixable in a day.</p></blockquote>

## Keep: the conventions the course now follows

<table>
<thead><tr><th>Convention in SM92_main</th><th>Why it is good</th><th>In the course</th></tr></thead>
<tbody>
<tr><td>Classic PHP theme: pages are built from ACF fields, not from blocks</td><td>Editors fill fields, the design stays fixed; what the agency delivers</td><td>Phases 0 to 2 and the site templates guide build exactly this; Phase 3 (blocks) is marked optional</td></tr>
<tr><td>A global <strong>Theme Settings</strong> options page (<code>theme-general-settings</code>, capability <code>manage_options</code>, <code>redirect false</code>)</td><td>One place for logos, contact details, footer, call to action</td><td>Same name, slug and settings everywhere in the course</td></tr>
<tr><td>Menus <code>header_menu</code> and <code>footer_menu</code></td><td>Descriptive location names</td><td>Adopted in the starter theme and every template</td></tr>
<tr><td>One block of <code>$var = get_field()</code> at the top of each section, then markup</td><td>Readable: data first, HTML second; easy to review</td><td>The section skeleton below and every section in the guide</td></tr>
<tr><td>Every field printed inside <code>if ( $field ) :</code></td><td>No empty tags for empty fields</td><td>A rule in the review checklist</td></tr>
<tr><td><code>esc_html()</code>, <code>esc_url()</code>, <code>esc_attr()</code>, <code>wp_kses_post()</code> on output</td><td>Security by habit</td><td>Already the course rule; the two misses in the theme are listed below</td></tr>
<tr><td>Alternative PHP syntax in templates (<code>if : endif;</code>, <code>while : endwhile;</code>)</td><td>Readable when mixed with HTML</td><td>Used in all templates</td></tr>
<tr><td>Bootstrap 5 grid and utilities, Swiper for sliders, vendor files in <code>assets/lib/</code></td><td>Fast to build, known to the team, no custom grid to maintain</td><td>Starter theme enqueues them from <code>assets/lib/</code>; section markup uses Bootstrap classes</td></tr>
<tr><td><code>assets/css/app.css</code> + <code>responsive.css</code>, <code>assets/js/app.js</code>, <code>assets/images/</code></td><td>Simple, predictable asset layout</td><td>Same names in the starter theme</td></tr>
<tr><td><code>page-template/</code> folder for page templates, <code>template-parts/content-*.php</code></td><td>Templates grouped, parts reusable</td><td>Same folders</td></tr>
<tr><td>Comment banners in <code>functions.php</code> (<code>//*===== Options framework =====*//</code>)</td><td>Easy to scan</td><td>Kept, with the big features moved to <code>inc/</code> files under the same banners</td></tr>
<tr><td>Descriptive field names with the section in the name (<code>main_title_banner</code>, <code>cta_button_about_us_hp</code>)</td><td>You know where a field belongs</td><td>Same idea; the course puts the section first (<code>hero_heading</code>) so fields sort together. Pick one order per project</td></tr>
<tr><td>Link fields returned as arrays (<code>url</code>, <code>title</code>, <code>target</code>)</td><td>One field for a button</td><td>Same, printed through one shared part</td></tr>
<tr><td>Image fields printed with alt text; <code>&lt;picture&gt;</code> with a mobile source for backgrounds</td><td>Accessible, responsive</td><td>Kept for art-directed images; everything else uses <code>wp_get_attachment_image()</code> which adds srcset and lazy loading</td></tr>
<tr><td>A README with features, file tree, setup and developer notes</td><td>Hand-over quality</td><td>The course README and hand-over lesson follow its shape</td></tr>
</tbody>
</table>

## Fix: what is not standard, and the standard version

<p>Grouped by what happens if it stays. "Fatal" means the page stops with an error; "silent" means it works today and costs later.</p>


### Fatal or broken



<table>
<thead><tr><th>Where</th><th>Problem</th><th>Standard fix</th></tr></thead>
<tbody>
<tr><td><code>single.php:11</code>, <code>archive.php:19</code>, <code>search.php:24</code></td><td>Call <code>wpbt_post_meta()</code> and <code>wpbt_pagination()</code>, which no file defines (copied from a base theme). Every single post, archive and search page is a fatal error.</td><td>Define them, or use core: <code>the_posts_pagination()</code> and a small <code>harbor_post_meta()</code> in <code>inc/template-tags.php</code> (the course's Part 8 and 9 templates)</td></tr>
<tr><td><code>page.php:15</code>, <code>single.php:16</code>, <code>content.php:6</code></td><td>Image sizes <code>wpbt-featured</code> and <code>wpbt-thumbnail</code> are used but never registered, and <code>post-thumbnails</code> support is missing, so featured images never show.</td><td><code>add_theme_support( 'post-thumbnails' )</code> and <code>add_image_size()</code> for every size a template uses</td></tr>
<tr><td><code>app.js:52-67</code>, <code>app.js:45</code>, <code>app.js:71-83</code></td><td><code>marquee.appendChild</code>, <code>getElementById('clock').textContent</code> and the modal listeners run on every page; on any page without those elements the script throws and everything after it (sliders, gradient) stops.</td><td>One function per feature, each returning early when its element is missing (see app.js); or enqueue page-specific scripts only on that page</td></tr>
<tr><td><code>front-page.php:188</code></td><td>Image path <code>/images/about-us.png</code>; the folder is <code>/assets/images/</code>. Broken image.</td><td><code>get_template_directory_uri() . '/assets/images/about-us.png'</code>, and prefer a field or <code>wp_get_attachment_image()</code></td></tr>
<tr><td><code>front-page.php:489</code></td><td>Field name <code>_our_services_main_title_1</code> starts with an underscore. WordPress treats meta keys starting with <code>_</code> as hidden, and ACF uses <code>_name</code> for its own key reference, so this field collides with ACF's storage.</td><td>Never start a field name with <code>_</code>: <code>our_services_main_title_1</code></td></tr>
<tr><td><code>footer.php:377</code></td><td>A closing <code>&lt;/div&gt;</code> with no opening tag before <code>&lt;/body&gt;</code>.</td><td>Remove it; validate the page once with the W3C checker</td></tr>
<tr><td><code>page.php:3</code>, <code>single.php:3</code>, <code>index.php:3</code> with <code>header.php:69</code></td><td><code>header.php</code> opens <code>&lt;main&gt;</code> and these templates open a second <code>&lt;main id="main"&gt;</code> inside it: two main elements, invalid HTML, confusing for screen readers.</td><td>Open <code>&lt;main id="main"&gt;</code> once, in <code>header.php</code>, and close it in <code>footer.php</code></td></tr>
</tbody>
</table>



### Security and escaping



<table>
<thead><tr><th>Where</th><th>Problem</th><th>Standard fix</th></tr></thead>
<tbody>
<tr><td><code>header.php:11-12</code></td><td><code>echo $icon</code> prints the favicon field unescaped; if the image field returns an array it prints "Array".</td><td>Use the core Site Icon (<strong>Customize &rsaquo; Site Identity</strong>), which <code>wp_head()</code> prints; or <code>esc_url( $icon )</code> with the field set to return a URL</td></tr>
<tr><td><code>footer.php:201</code></td><td><code>mailto:</code> link escaped with <code>esc_attr()</code>.</td><td><code>esc_url( 'mailto:' . antispambot( $email ) )</code></td></tr>
<tr><td><code>footer.php:302-349</code>, <code>front-page.php:358</code></td><td><code>target="_blank"</code> without <code>rel="noopener noreferrer"</code>.</td><td>Add <code>rel</code> whenever <code>target</code> is <code>_blank</code>: the shared button part does it once</td></tr>
<tr><td><code>functions.php:83-91</code></td><td>SVG uploads enabled with no sanitising. An SVG can contain scripts; any user who can upload media can upload one.</td><td>Use the Safe SVG plugin (it sanitises on upload), or keep SVGs in the theme folder</td></tr>
<tr><td><code>functions.php:99-104</code></td><td><code>echo $item_id</code> in the menu badge field unescaped (an integer today, but still a habit).</td><td><code>echo esc_attr( $item_id )</code>; save handler is fine (<code>sanitize_text_field</code>)</td></tr>
<tr><td><code>footer.php:58</code>, <code>front-page.php:629</code></td><td><code>$footer_bg_mob['url']</code> and <code>$video_img['url']</code> read without checking the field, so an empty field gives a PHP warning and a broken <code>&lt;img&gt;</code>.</td><td>Check each field before reading a key; the mobile source only when both images exist</td></tr>
</tbody>
</table>



### Setup WordPress expects



<table>
<thead><tr><th>Where</th><th>Problem</th><th>Standard fix</th></tr></thead>
<tbody>
<tr><td><code>functions.php</code></td><td>No <code>add_theme_support( 'title-tag' )</code>; <code>header.php</code> uses <code>wp_title()</code>, which SEO plugins no longer feed.</td><td>Add the support and remove the <code>&lt;title&gt;</code> tag: <code>wp_head()</code> prints it</td></tr>
<tr><td><code>header.php:15</code></td><td>No <code>wp_body_open()</code> after <code>&lt;body&gt;</code>; analytics and consent plugins that hook there never print.</td><td><code>&lt;?php wp_body_open(); ?&gt;</code> right after <code>&lt;body&gt;</code></td></tr>
<tr><td><code>header.php:2,8,10</code></td><td><code>lang="en"</code> hard-coded; the charset meta is not first; two viewport metas, one with <code>user-scalable=no</code> (blocks pinch zoom: an accessibility failure).</td><td><code>&lt;html &lt;?php language_attributes(); ?&gt;&gt;</code>, charset first, one viewport without <code>user-scalable=no</code></td></tr>
<tr><td><code>header.php:40</code></td><td>The mobile toggle has no <code>aria-expanded</code> or <code>aria-controls</code>; the walker drops sub-menus (no <code>start_lvl</code>) although <code>depth</code> is 2.</td><td>Bootstrap's toggler attributes and a walker with <code>start_lvl()</code> (below)</td></tr>
<tr><td><code>style.css</code>, <code>functions.php:37</code>, <code>page.php</code> and others</td><td>Three text domains: <code>SM92-Main-Theme</code>, <code>sm92_main</code>, <code>wp-base-theme</code>; no <code>load_theme_textdomain()</code>. Translations can never load.</td><td>One text domain equal to the theme folder slug, declared in <code>style.css</code> and loaded in setup</td></tr>
<tr><td><code>functions.php:7,11</code>, <code>full-width.php:2-15</code></td><td><code>@package adustwun</code>, <code>_S_VERSION</code> and a Twenty Twelve header comment: leftovers from other themes.</td><td>Rename to the theme; a reviewer reads these first</td></tr>
<tr><td><code>functions.php:77</code></td><td><code>use_block_editor_for_post</code> returns false for every post type, so blog posts lose the block editor too.</td><td><code>use_block_editor_for_post_type</code> and return false only for <code>page</code> (below)</td></tr>
<tr><td>No <code>acf-json/</code>, no PHP field groups</td><td>Field groups live only in the database; they do not travel to staging or into Git, and the README's claim that they "register automatically" is true only for the options page.</td><td>Local JSON (Lesson 9): an <code>acf-json</code> folder in the theme, committed</td></tr>
</tbody>
</table>



### Performance and loading



<table>
<thead><tr><th>Where</th><th>Problem</th><th>Standard fix</th></tr></thead>
<tbody>
<tr><td><code>functions.php:52-71</code></td><td>AOS, GSAP (3 files), three.js, stats.js and a second jQuery (2.1.3) from three CDNs, all with the fake version <code>1.0.0</code>, on every page. stats.js is a debugging FPS meter. WordPress already bundles jQuery under the handle <code>jquery</code>.</td><td>Vendor files in <code>assets/lib/</code> with real versions; page-specific libraries only where used (<code>is_front_page()</code>); drop stats.js; if jQuery is needed, depend on core's <code>jquery</code></td></tr>
<tr><td><code>functions.php:53-56</code></td><td>Styles enqueued with no version: browsers keep the old CSS after a deploy.</td><td><code>filemtime()</code> or the theme version as the version argument</td></tr>
<tr><td><code>front-page.php:998-1011</code> and <code>app.js:34-48</code></td><td>The clock is implemented twice (inline script and app.js).</td><td>One implementation in <code>app.js</code></td></tr>
<tr><td><code>footer.php:141-147</code></td><td><code>add_filter()</code> inside the template, re-registered on every page load, and only after the header has rendered.</td><td>Hooks live in <code>functions.php</code> or <code>inc/</code></td></tr>
</tbody>
</table>



### Maintainability



<table>
<thead><tr><th>Where</th><th>Problem</th><th>Standard fix</th></tr></thead>
<tbody>
<tr><td><code>front-page.php</code></td><td>1013 lines; the CTA button markup is pasted six times; sections cannot be reused on other pages.</td><td>One file per section (<code>template-parts/sections/</code>), the button as a part (below), and the Sections field so the same sections work on any page</td></tr>
<tr><td><code>front-page.php:180-198</code></td><td><code>&lt;div&gt;</code> elements inside <code>&lt;h2&gt;</code>: invalid HTML.</td><td><code>&lt;span&gt;</code> inside headings</td></tr>
<tr><td><code>front-page.php:109,114</code></td><td>"MCR" and the weather coordinates hard-coded in the template and function.</td><td>Fields on Theme Settings (<code>weather_label</code>, <code>weather_latitude</code>, <code>weather_longitude</code>) read by <code>inc/weather.php</code></td></tr>
<tr><td><code>page-template/full-width.php:18-34</code></td><td>A commented-out flexible content loop that would <code>include()</code> a file named by <code>get_row_layout()</code> with no allowlist.</td><td>The course's loop with an allowlist of layout names: only known layouts render, through <code>get_template_part()</code></td></tr>
<tr><td><code>README.md</code></td><td>Describes features as "premium, high-performance" and says ACF fields register automatically; a reader cannot tell what is verified.</td><td>State facts and what was tested, as the course's status rule says</td></tr>
</tbody>
</table>

## functions.php, the standard version of the agency file

<p>Same banners and the same features (options page, menus, assets, classic editor for pages, upload types), with the setup WordPress expects and the long parts moved to <code>inc/</code>.</p>

wp-content/themes/harbor/functions.php



````php
<?php
/**
 * Harbor functions and definitions.
 *
 * Same layout as the agency theme (one banner per concern), with the setup
 * that theme was missing and feature code moved to inc/ files.
 *
 * @package Harbor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'HARBOR_VERSION', '1.0.0' );

//*========== Theme setup ==============*//

function harbor_setup() {
	load_theme_textdomain( 'harbor', get_template_directory() . '/languages' );
	add_theme_support( 'title-tag' );        // WordPress prints <title>; no wp_title() in header.php
	add_theme_support( 'post-thumbnails' );  // needed by the_post_thumbnail()
	add_theme_support( 'custom-logo' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );

	register_nav_menus(
		array(
			'header_menu' => __( 'Header Menu', 'harbor' ),
			'footer_menu' => __( 'Footer Menu', 'harbor' ),
		)
	);

	add_image_size( 'harbor-card', 800, 600, true ); // register every size a template uses
}
add_action( 'after_setup_theme', 'harbor_setup' );

//*========== Options framework ==============*//

function harbor_options_page() {
	if ( ! function_exists( 'acf_add_options_page' ) ) {
		return;
	}
	acf_add_options_page(
		array(
			'page_title' => 'Theme Settings',
			'menu_title' => 'Theme Settings',
			'menu_slug'  => 'theme-general-settings',
			'capability' => 'manage_options',
			'redirect'   => false,
		)
	);
}
add_action( 'acf/init', 'harbor_options_page' );

//*========== Scripts and styles ==============*//

function harbor_assets() {
	$dir = get_template_directory();
	$uri = get_template_directory_uri();

	// Vendor libraries from assets/lib (no CDN: no third-party request, no version drift).
	wp_enqueue_style( 'bootstrap', $uri . '/assets/lib/bootstrap.min.css', array(), '5.3.3' );
	wp_enqueue_style( 'swiper', $uri . '/assets/lib/swiper-bundle.min.css', array(), '11.1.4' );
	wp_enqueue_style( 'harbor-app', $uri . '/assets/css/app.css', array( 'bootstrap' ), filemtime( $dir . '/assets/css/app.css' ) );
	wp_enqueue_style( 'harbor-responsive', $uri . '/assets/css/responsive.css', array( 'harbor-app' ), filemtime( $dir . '/assets/css/responsive.css' ) );

	wp_enqueue_script( 'bootstrap', $uri . '/assets/lib/bootstrap.bundle.min.js', array(), '5.3.3', true );
	wp_enqueue_script( 'swiper', $uri . '/assets/lib/swiper-bundle.min.js', array(), '11.1.4', true );
	wp_enqueue_script( 'harbor-app', $uri . '/assets/js/app.js', array( 'bootstrap', 'swiper' ), filemtime( $dir . '/assets/js/app.js' ), true );

	// Front page only: the animation library is not loaded on every page.
	if ( is_front_page() ) {
		wp_enqueue_script( 'gsap', $uri . '/assets/lib/gsap.min.js', array(), '3.14.1', true );
	}
}
add_action( 'wp_enqueue_scripts', 'harbor_assets' );

//*========== Editor: fields build the pages, not blocks ==============*//

// Only pages are built from fields. Posts keep the block editor.
add_filter(
	'use_block_editor_for_post_type',
	function ( $use_block_editor, $post_type ) {
		return 'page' === $post_type ? false : $use_block_editor;
	},
	10,
	2
);

//*========== Uploads ==============*//

function harbor_upload_mimes( $mimes ) {
	$mimes['webp'] = 'image/webp';
	$mimes['ico']  = 'image/x-icon';
	// SVG is not here on purpose: an SVG can carry scripts. Use the Safe SVG plugin,
	// which sanitizes uploads, or upload SVGs yourself as part of the theme.
	return $mimes;
}
add_filter( 'upload_mimes', 'harbor_upload_mimes' );

//*========== Feature files ==============*//

// One file per concern instead of one long functions.php: same banners, easier to find.
foreach ( array( 'inc/post-types.php', 'inc/acf-setup.php', 'inc/template-tags.php', 'inc/nav-walker.php', 'inc/menu-badge.php', 'inc/weather.php' ) as $harbor_file ) {
	$harbor_path = get_theme_file_path( $harbor_file );
	if ( file_exists( $harbor_path ) ) {
		require_once $harbor_path;
	}
}
````



wp-content/themes/harbor/inc/nav-walker.php



````php
<?php
/**
 * Bootstrap navbar walker with the menu badge (moved from functions.php, unchanged logic,
 * plus the dropdown support that depth 2 needs).
 *
 * @package Harbor
 */

class Harbor_Nav_Walker extends Walker_Nav_Menu {

	public function start_lvl( &$output, $depth = 0, $args = null ) {
		$output .= '<ul class="dropdown-menu">';
	}

	public function end_lvl( &$output, $depth = 0, $args = null ) {
		$output .= '</ul>';
	}

	public function start_el( &$output, $item, $depth = 0, $args = null, $id = 0 ) {
		$classes = empty( $item->classes ) ? array() : (array) $item->classes;
		$classes[] = 0 === $depth ? 'nav-item' : '';
		$has_children = in_array( 'menu-item-has-children', $classes, true );
		if ( $has_children && 0 === $depth ) {
			$classes[] = 'dropdown';
		}

		$badge      = get_post_meta( $item->ID, 'menu-item-badge', true );
		$badge_html = $badge ? ' <span class="work-badge">' . esc_html( $badge ) . '</span>' : '';

		$link_class = 0 === $depth ? 'nav-link' : 'dropdown-item';
		$attributes = ' href="' . esc_url( ! empty( $item->url ) ? $item->url : '#' ) . '"';
		if ( $has_children && 0 === $depth ) {
			$link_class .= ' dropdown-toggle';
			$attributes .= ' role="button" data-bs-toggle="dropdown" aria-expanded="false"';
		}
		if ( in_array( 'current-menu-item', $classes, true ) ) {
			$attributes .= ' aria-current="page"';
		}

		$output .= '<li class="' . esc_attr( implode( ' ', array_filter( $classes ) ) ) . '">';
		$output .= '<a class="' . esc_attr( $link_class ) . '"' . $attributes . '>' . esc_html( $item->title ) . $badge_html . '</a>';
	}

	public function end_el( &$output, $item, $depth = 0, $args = null ) {
		$output .= '</li>';
	}
}
````



wp-content/themes/harbor/inc/template-tags.php (the footer arrow filter, moved out of footer.php)



````php
<?php
// inc/template-tags.php: hooks belong here, not inside footer.php (where they are re-added on every page load).
add_filter(
	'walker_nav_menu_start_el',
	function ( $item_output, $item, $depth, $args ) {
		if ( isset( $args->theme_location ) && 'footer_menu' === $args->theme_location ) {
			$arrow       = '<img src="' . esc_url( get_template_directory_uri() . '/assets/images/icon/arrow-right.svg' ) . '" class="img-fluid" alt="" width="16" height="16">';
			$item_output = str_replace( '</a>', $arrow . '</a>', $item_output );
		}
		return $item_output;
	},
	10,
	4
);
````



wp-content/themes/harbor/inc/acf-setup.php (fields in Git)



````php
<?php
// inc/acf-setup.php: field groups saved to and loaded from the theme, so they are in Git
// and arrive on staging with a deploy. The admin shows "Sync available" for new JSON.
add_filter( 'acf/settings/save_json', fn() => get_stylesheet_directory() . '/acf-json' );
add_filter( 'acf/settings/load_json', fn( $paths ) => array( get_stylesheet_directory() . '/acf-json' ) );
````



<p><code>acf-json</code> in the theme root needs no filter at all (ACF and SCF use it by default); the two filters are for when the folder lives elsewhere. Lesson 9 covers both.</p>

## header.php, the standard version

<p>The agency header with its Bootstrap navbar and glass style, fixed: document setup, one <code>&lt;main&gt;</code>, accessible toggle, logo through <code>wp_get_attachment_image()</code>, the button through the shared part.</p>

wp-content/themes/harbor/header.php



````php
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); // prints <title> (title-tag), styles, scripts, SEO plugin tags, the site icon ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); // analytics and other plugins hook here ?>
<a class="visually-hidden-focusable" href="#main"><?php esc_html_e( 'Skip to content', 'harbor' ); ?></a>

<?php $harbor_logo = get_field( 'header_logo', 'option' ); // image field, return format: ID ?>
<header class="fixed-top">
	<nav class="navbar navbar-expand-lg glass-navbar" aria-label="<?php esc_attr_e( 'Main', 'harbor' ); ?>">
		<div class="container-xxl">
			<a class="navbar-brand" href="<?php echo esc_url( home_url( '/' ) ); ?>">
				<?php
				if ( $harbor_logo ) {
					echo wp_get_attachment_image( $harbor_logo, 'full', false, array( 'class' => 'img-fluid logo_img', 'fetchpriority' => 'high', 'loading' => false ) );
				} else {
					echo '<img src="' . esc_url( get_template_directory_uri() . '/assets/images/branding.svg' ) . '" class="img-fluid logo_img" alt="' . esc_attr( get_bloginfo( 'name' ) ) . '">';
				}
				?>
			</a>

			<button class="navbar-toggler custom-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="<?php esc_attr_e( 'Toggle navigation', 'harbor' ); ?>">
				<span></span><span></span><span></span>
			</button>

			<div class="collapse navbar-collapse justify-content-center" id="mainNavbar">
				<?php
				wp_nav_menu(
					array(
						'theme_location' => 'header_menu',
						'container'      => false,
						'menu_class'     => 'navbar-nav align-items-lg-center mx-auto',
						'fallback_cb'    => false,
						'depth'          => 2,
						'walker'         => new Harbor_Nav_Walker(),
					)
				);
				get_template_part( 'template-parts/cta-button', null, array( 'link' => get_field( 'header_cta_button', 'option' ), 'class' => 'contact-btn' ) );
				?>
			</div>
		</div>
	</nav>
</header>

<main id="main">
````



<p><code>visually-hidden-focusable</code> is Bootstrap's class for a skip link: hidden until a keyboard user tabs to it.</p>

## A section in house style

<p>The agency pattern, kept exactly (comment banner, variables, Bootstrap grid, <code>if</code> guards, escaping) and completed: an early return when there is nothing to show, an accessible name, images through <code>wp_get_attachment_image()</code>, the button through the part. In the course this becomes a file in <code>template-parts/sections/</code> that receives <code>$args</code> (Part 4 of the site templates guide); on a one-off front page the inline form below is acceptable.</p>

front-page.php (one section)



````php
<?php
/*
|--------------------------------------------------------------------------
| About section (front page)
|--------------------------------------------------------------------------
| Fields: group_harbor_front_about. One block of variables, then the markup.
*/

$about_title       = get_field( 'main_title_about' );
$about_description = get_field( 'description_about' );
$about_cta         = get_field( 'cta_button_about' );   // link field, return format: array
$about_image       = get_field( 'image_about' );        // image field, return format: ID

if ( ! $about_title && ! $about_description ) {
	return; // nothing to show: no empty section
}
?>
<section class="about-section position-relative overflow-hidden" aria-label="<?php esc_attr_e( 'About us', 'harbor' ); ?>">
	<div class="container-xxl">
		<div class="row align-items-center">

			<!-- Left: title -->
			<div class="col-12 col-md-6 col-lg-5">
				<?php if ( $about_title ) : ?>
					<h2 class="heading-text-collapse text-36">
						<?php echo esc_html( $about_title ); ?>
					</h2>
				<?php endif; ?>
			</div>

			<!-- Right: text, button, image -->
			<div class="col-12 col-md-6 col-lg-7">
				<?php if ( $about_description ) : ?>
					<p class="mb-4"><?php echo esc_html( $about_description ); ?></p>
				<?php endif; ?>

				<?php get_template_part( 'template-parts/cta-button', null, array( 'link' => $about_cta ) ); ?>

				<?php if ( $about_image ) : ?>
					<?php echo wp_get_attachment_image( $about_image, 'large', false, array( 'class' => 'img-fluid d-block mt-4' ) ); ?>
				<?php endif; ?>
			</div>

		</div>
	</div>
</section>
````



## Repeated markup becomes a part

<p>The CTA button appears six times in <code>front-page.php</code> and once in <code>footer.php</code>, each copy slightly different (one has <code>rel</code>, the others do not). Written once:</p>

wp-content/themes/harbor/template-parts/cta-button.php



````php
<?php
/**
 * CTA button (the agency's cta-btn markup, written once).
 *
 * Args: link (ACF link array: url, title, target), class (default cta-btn), align (start, center, end).
 *
 * @package Harbor
 */

$args = wp_parse_args( $args, array( 'link' => null, 'class' => 'cta-btn', 'align' => 'start' ) );

if ( empty( $args['link']['url'] ) || empty( $args['link']['title'] ) ) {
	return;
}

$harbor_target = ! empty( $args['link']['target'] ) ? $args['link']['target'] : '_self';
$harbor_align  = in_array( $args['align'], array( 'start', 'center', 'end' ), true ) ? $args['align'] : 'start';
?>
<div class="cta-container d-flex justify-content-<?php echo esc_attr( $harbor_align ); ?>">
	<a href="<?php echo esc_url( $args['link']['url'] ); ?>"
	   class="<?php echo esc_attr( $args['class'] ); ?>"
	   target="<?php echo esc_attr( $harbor_target ); ?>"
	   <?php echo '_blank' === $harbor_target ? 'rel="noopener noreferrer"' : ''; ?>>
		<span class="position-relative z-2 d-flex align-items-center justify-content-center gap-4">
			<?php echo esc_html( $args['link']['title'] ); ?>
			<img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/icon/arrow-right.svg' ); ?>" class="img-fluid" alt="" width="20" height="20">
		</span>
		<span class="hover-shadow"></span>
	</a>
</div>
````



<p>Called with <code>get_template_part( 'template-parts/cta-button', null, array( 'link' =&gt; $cta, 'align' =&gt; 'center' ) )</code>. The arrow icon gets an empty <code>alt</code> and a size: it is decorative, and sized images do not shift the layout while loading.</p>

## app.js without page errors

<p>The agency's <code>app.js</code> is one <code>DOMContentLoaded</code> block. The first missing element on a page throws, and nothing after it runs. The same code, one function per feature:</p>

wp-content/themes/harbor/assets/js/app.js



````text
/* Harbor app.js: one function per feature, each checks that its elements exist. */
( function () {
	'use strict';

	function initBrandingSwiper() {
		if ( ! document.querySelector( '.swiper-branding' ) || typeof Swiper === 'undefined' ) {
			return;
		}
		new Swiper( '.swiper-branding', {
			slidesPerView: 6,
			spaceBetween: 70,
			loop: true,
			breakpoints: { 319: { slidesPerView: 2.1, spaceBetween: 50 }, 992: { slidesPerView: 4.5 }, 1600: { slidesPerView: 6 } }
		} );
	}

	function initClock() {
		const clock = document.getElementById( 'clock' );
		if ( ! clock ) {
			return; // not on this page
		}
		const tick = () => {
			clock.textContent = new Date().toLocaleTimeString( 'en-GB', { timeZone: 'Europe/London', hour12: false } );
		};
		tick();
		setInterval( tick, 1000 );
	}

	function initVideoModal() {
		const modal = document.getElementById( 'videoModal' );
		const frame = document.getElementById( 'videoFrame' );
		if ( ! modal || ! frame ) {
			return;
		}
		modal.addEventListener( 'shown.bs.modal', () => frame.setAttribute( 'src', frame.dataset.src ) );
		modal.addEventListener( 'hide.bs.modal', () => frame.setAttribute( 'src', '' ) );
	}

	document.addEventListener( 'DOMContentLoaded', () => {
		initBrandingSwiper();
		initClock();
		initVideoModal();
	} );
}() );
````



<p>Keep the hero gradient and marquee in their own functions with the same guard. A page that does not have them costs nothing.</p>

## How the course follows the house style

<table>
<thead><tr><th>Area</th><th>Agency theme</th><th>Course (standard version)</th></tr></thead>
<tbody>
<tr><td>Editor</td><td>Block editor off for everything</td><td>Off for pages (fields build them); posts keep it. Phase 3 (ACF blocks) is optional for teams that keep the block editor</td></tr>
<tr><td>Options page</td><td>Theme Settings, <code>theme-general-settings</code></td><td>Same name and slug, registered on <code>acf/init</code> with a <code>function_exists()</code> guard</td></tr>
<tr><td>Menus</td><td><code>header_menu</code>, <code>footer_menu</code></td><td>Same</td></tr>
<tr><td>Folders</td><td><code>page-template/</code>, <code>template-parts/</code>, <code>assets/{css,js,lib,images}</code></td><td>Same, plus <code>inc/</code> for PHP that is not a template, <code>template-parts/sections/</code> for sections, <code>acf-json/</code> for field groups</td></tr>
<tr><td>Styles and scripts</td><td><code>app.css</code>, <code>responsive.css</code>, <code>app.js</code>; libraries from CDNs</td><td>Same file names; libraries from <code>assets/lib/</code> with versions; page-specific scripts only on their page</td></tr>
<tr><td>Markup</td><td>Bootstrap 5 grid and utilities</td><td>Same. The site templates guide shows plain-CSS versions of header and footer to stay short; the Bootstrap versions are on this page</td></tr>
<tr><td>Sections</td><td>Inline in <code>front-page.php</code>, fields read in place; a flexible content loop planned in a comment</td><td>The same way, finished: a Flexible Content field built in ACF for all pages, one file per layout reading its sub fields, an allowlist in the loop, saved sections for reuse</td></tr>
<tr><td>Fields</td><td>Built in the admin, stored in the database, suffix naming</td><td>Built in the admin, saved to <code>acf-json/</code> and committed, prefix naming; one rule per project</td></tr>
<tr><td>Images</td><td>Array return, <code>&lt;img src="...['url']"&gt;</code></td><td>ID return, <code>wp_get_attachment_image()</code>; array only for <code>&lt;picture&gt;</code> art direction</td></tr>
<tr><td>Buttons</td><td>Markup pasted per use</td><td><code>template-parts/cta-button.php</code> and <code>harbor_the_link()</code></td></tr>
<tr><td>Escaping</td><td>Mostly complete</td><td>Complete, checked by the review checklist</td></tr>
<tr><td>Hand-over</td><td>README</td><td>README shape kept; status says what was tested</td></tr>
</tbody>
</table>

## Review checklist for this style

<p>Use it on your own code and on the agency theme. Ticks are saved in this browser.</p>

<ul>
<li>
Every function a template calls exists in the theme (search for it) or in WordPress core.
</li>
<li>
Every image size a template uses is registered, and <code>post-thumbnails</code> is on.
</li>
<li>
One text domain, equal to the folder slug, in <code>style.css</code>, <code>load_theme_textdomain()</code> and every string.
</li>
<li>
<code>title-tag</code> support, <code>language_attributes()</code>, charset first, one viewport, <code>wp_head()</code>, <code>wp_body_open()</code>, <code>wp_footer()</code>, one <code>&lt;main&gt;</code>.
</li>
<li>
No field name starts with an underscore; one naming order per project.
</li>
<li>
Every field is checked before a key is read (<code>$link['url']</code>), and every value is escaped where printed.
</li>
<li>
<code>target="_blank"</code> always comes with <code>rel="noopener noreferrer"</code>; <code>mailto:</code> and <code>tel:</code> through <code>esc_url()</code>.
</li>
<li>
Markup used more than twice is a template part.
</li>
<li>
Hooks live in <code>functions.php</code> or <code>inc/</code>, never inside a template.
</li>
<li>
Scripts and styles have real versions; libraries come from <code>assets/lib/</code>; page-specific scripts load only on their page; no debugging libraries in production.
</li>
<li>
Every JavaScript feature checks its elements exist before using them.
</li>
<li>
Field groups are in <code>acf-json/</code> (or PHP) and committed.
</li>
<li>
The block editor is switched off per post type, not globally, and only where fields build the page.
</li>
<li>
SVG uploads go through a sanitising plugin or stay in the theme.
</li>
<li>
No leftovers from other themes in comments, constants or template headers.
</li>
</ul>

<blockquote>

<p><strong>Suggested first job on SM92_main</strong> In this order, on a copy of the site: define or replace the <code>wpbt_*</code> calls (fatal), add <code>post-thumbnails</code> and the image sizes, add the <code>app.js</code> guards, fix the <code>_our_services</code> field name (rename it in ACF and re-save the page), then the header setup. Each step is one commit and one check on the pages it touches.</p></blockquote>
