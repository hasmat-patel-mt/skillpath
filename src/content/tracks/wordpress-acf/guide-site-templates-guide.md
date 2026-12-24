---
title: "Guide: Site Templates Guide"
description: "One page that builds every template a client site needs, on Harbor Fitness: a custom header and footer fed by Theme Settings, sections built with ACF PRO Flexible Content the way your agency does, global sections such as cta-block-section.php, the landing page from flexible content, inner pages with a shared hero and breadcrumbs, the blog listing with archives, and the blog details page. Each part has the code, a line-by-line explanation, build steps and checks."
order: 33
section: "Guides"
minutes: 73
level: "Intermediate"
---

## How to use this guide

<p>Do the parts in order: Part 1 adds the helpers every other part uses. Type the code yourself, then compare. The code follows the WordPress and ACF documentation but has not been run on a WordPress site as part of writing this guide, so test each part on your local Harbor site before moving on.</p>

<blockquote>

<p><strong>House style</strong> The templates follow the agency conventions (Theme Settings page, <code>header_menu</code> and <code>footer_menu</code>, <code>page-template/</code>, <code>app.css</code>). The header and footer below are written with plain CSS so the PHP stays readable; the Bootstrap 5 navbar version your agency uses, with the same PHP, is on the house style page. Section markup uses Bootstrap classes where it helps.</p></blockquote>

<blockquote>

<p><strong>The rest of a client project</strong> Case studies (a post type with listing and details), the contact page with Contact Form 7 or Gravity Forms, and the whole project page by page are in the production project guide, which continues this one.</p></blockquote>

<blockquote>

<p><strong>Where this fits</strong> Phase 2 built the options page and the landing sections; this guide turns them into complete site templates and adds the pages and blog. It does not replace a lesson: you can do it after Lesson 15 or as part of the capstone (Lesson 26).</p></blockquote>

## The template map

<p>Which file WordPress uses for each kind of page, and which ones this guide builds.</p>

<strong>You know this from Elementor</strong>

<p>In Elementor Pro's Theme Builder you create a Header, a Footer, a Single Post template and an Archive template, then set <em>display conditions</em> ("Entire site", "All posts"). In a theme, the <strong>file name is the display condition</strong>: WordPress picks the file by the template hierarchy (Lesson 1). With free Elementor you used an add-on such as Essential Addons for the header and footer; here the theme owns them.</p>

<table>
<thead><tr><th>Part of the site</th><th>File</th><th>WordPress uses it for</th><th>Fields (engine)</th></tr></thead>
<tbody>
<tr><td>Header</td><td><code>header.php</code></td><td>Every page, through <code>get_header()</code></td><td>Theme Settings: announcement, header button (PRO or SCF)</td></tr>
<tr><td>Footer</td><td><code>footer.php</code></td><td>Every page, through <code>get_footer()</code></td><td>Theme Settings: about, contact, social links (PRO or SCF)</td></tr>
<tr><td>Sections (Flexible Content)</td><td><code>template-parts/sections/{layout}.php</code></td><td>Every page, saved sections, shortcodes</td><td><code>page_sections</code> Flexible Content built in ACF, one file per layout (PRO or SCF)</td></tr>
<tr><td>Global sections</td><td><code>template-parts/global/cta-block-section.php</code></td><td>Any page, from <code>footer.php</code>, a layout, a block or a shortcode</td><td><code>global_cta</code> in Theme Settings; <code>cta_mode</code> per page (PRO or SCF)</td></tr>
<tr><td>Landing page</td><td><code>front-page.php</code>, <code>page-template/landing.php</code></td><td>The home page; any page given the "Landing page" template</td><td><code>page_sections</code> flexible content (PRO or SCF)</td></tr>
<tr><td>Inner pages</td><td><code>page.php</code></td><td>About, Pricing, Contact and every other page</td><td><code>page_hero_subtitle</code>, <code>page_hero_image</code> (any engine)</td></tr>
<tr><td>Blog listing</td><td><code>home.php</code>, <code>archive.php</code></td><td>The Posts page; category, tag, author and date archives</td><td>Subtitle of the Posts page (any engine)</td></tr>
<tr><td>Blog details</td><td><code>single.php</code></td><td>A single blog post</td><td><code>post_subtitle</code>, <code>post_related</code> (any engine)</td></tr>
<tr><td>Case studies</td><td><code>archive-case_study.php</code>, <code>single-case_study.php</code></td><td>The work listing and each case study</td><td>Case study group: results repeater, gallery (PRO or SCF); production project guide</td></tr>
<tr><td>Contact</td><td><code>page.php</code> + the Form section</td><td>The contact page</td><td>Form shortcode field; Contact Form 7 or Gravity Forms; production project guide</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Two traps in the hierarchy</strong> <code>home.php</code> is the <strong>blog listing</strong>, not the home page: the home page is <code>front-page.php</code>. And <code>front-page.php</code> wins over any page template you pick for the home page, which is why it must render the landing sections itself.</p></blockquote>



### Files this guide adds to Harbor





````text
harbor/
  header.php  footer.php              Parts 2 and 3 (replace the starter versions)
  front-page.php  page-template/landing.php  Part 6
  page.php                            Part 7 (replaces the starter version)
  home.php  archive.php  single.php   Parts 8 and 9
  archive-case_study.php  single-case_study.php  template-parts/sections/form.php   production project guide
  inc/template-tags.php               helpers: options, links, breadcrumbs, reading time
  template-parts/sections/{layout}.php   Part 4: hero, text_image, class_grid, testimonials, cta, faq, global_cta, saved_section
  template-parts/page-sections.php    Part 4: calls the flexible content loop
  template-parts/global/cta-block-section.php   Part 5: the global call to action
  acf-json/                           the field groups ACF saves when you build them in the admin
  template-parts/page-hero.php        title area for pages, blog and archives
  template-parts/post-list.php  card-post.php  category-filter.php  related-posts.php
  assets/js/navigation.js             mobile menu
````





### Before you start



<ul>
<li>Phases 0 and 1 done (theme, post types, safe output). For the header, footer and landing page, Phase 2 done (options page and flexible content), so ACF PRO or SCF is active.</li>
<li>Every field in this guide is built in the <strong>ACF admin</strong> (ACF &rsaquo; Field Groups) and saved by ACF to <code>acf-json/</code> in the theme (Lesson 9): that is the agency workflow, and the JSON files are what you commit and carry to the next project. Start with the table below.</li>
</ul>

<table>
<thead><tr><th>Field group</th><th>New fields</th><th>Location</th></tr></thead>
<tbody>
<tr><td><code>group_harbor_settings</code> (exists)</td><td><code>site_header_button</code> Link (return Link Array); <code>site_footer_about</code> Text Area</td><td>Options page <code>theme-general-settings</code></td></tr>
<tr><td><code>group_harbor_page_hero</code> (new)</td><td><code>page_hero_subtitle</code> Text; <code>page_hero_image</code> Image (return Image ID)</td><td>Post type is Page <strong>and</strong> Page Template is not Landing page</td></tr>
<tr><td><code>group_harbor_post</code> (new)</td><td><code>post_subtitle</code> Text; <code>post_related</code> Relationship to Posts (return Post ID, maximum 3)</td><td>Post type is Post</td></tr>
</tbody>
</table>



### Shared setup: functions.php and helpers



wp-content/themes/harbor/functions.php (additions)



````text
// In harbor_setup(), next to the other add_theme_support() calls:
add_theme_support(
	'custom-logo',
	array(
		'height'      => 60,
		'width'       => 200,
		'flex-height' => true,
		'flex-width'  => true,
	)
);

// In harbor_assets(), after the stylesheet:
wp_enqueue_script(
	'harbor-navigation',
	get_theme_file_uri( 'assets/js/navigation.js' ),
	array(),
	HARBOR_VERSION,
	array(
		'in_footer' => true,
		'strategy'  => 'defer',
	)
);

// In the $harbor_includes list:
'inc/template-tags.php', // Site templates guide
````



wp-content/themes/harbor/inc/template-tags.php



````php
<?php
/**
 * Small helpers used by the site templates.
 *
 * @package Harbor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Read a Theme Settings value. Returns null when no engine (or no options page) is active.
 *
 * @param string $name Field name on the options page.
 * @return mixed
 */
function harbor_option( $name ) {
	if ( ! function_exists( 'get_field' ) ) {
		return null;
	}
	return get_field( $name, 'option' );
}

/**
 * Print an ACF link field (array with url, title, target) as an escaped link.
 *
 * @param array|null $link  Link field value.
 * @param string     $class CSS classes for the link.
 */
function harbor_the_link( $link, $class = '' ) {
	if ( empty( $link['url'] ) ) {
		return;
	}
	$title  = ! empty( $link['title'] ) ? $link['title'] : $link['url'];
	$target = ! empty( $link['target'] ) ? $link['target'] : '_self';

	printf(
		'<a class="%1$s" href="%2$s" target="%3$s"%4$s>%5$s</a>',
		esc_attr( $class ),
		esc_url( $link['url'] ),
		esc_attr( $target ),
		'_blank' === $target ? ' rel="noopener noreferrer"' : '',
		esc_html( $title )
	);
}

/**
 * Estimated reading time, for example "4 min read".
 *
 * @param int $post_id Post ID, defaults to the current post.
 * @return string
 */
function harbor_reading_time( $post_id = 0 ) {
	$post_id = $post_id ? $post_id : get_the_ID();
	$words   = str_word_count( wp_strip_all_tags( get_post_field( 'post_content', $post_id ) ) );
	$minutes = max( 1, (int) ceil( $words / 200 ) );

	/* translators: %d: number of minutes. */
	return sprintf( _n( '%d min read', '%d min read', $minutes, 'harbor' ), $minutes );
}

/**
 * Remove "Category:", "Tag:" and similar prefixes from archive titles.
 */
add_filter( 'get_the_archive_title_prefix', '__return_empty_string' );
````



<p><code>harbor_option()</code> means templates never call <code>get_field()</code> directly for settings, so the site still loads if the engine is switched off. <code>harbor_the_link()</code> prints every ACF link field the same safe way: escaped URL, escaped text, and <code>rel="noopener noreferrer"</code> when it opens a new tab.</p>

<ul>
<li>
Add the three field changes in the admin and confirm the JSON files changed in <code>acf-json/</code>.
</li>
<li>
Add the custom logo support, the navigation script and <code>inc/template-tags.php</code> to the theme.
</li>
<li>
In <strong>Settings &rsaquo; Reading</strong>, choose a static Home page and a Blog page as the Posts page.
</li>
</ul>

## Custom header

<p>Logo, menu with dropdowns, mobile toggle, a call-to-action button and an announcement bar, all editable.</p>

<em>Logo</em> <b>Customizer</b> <strong>Appearance &rsaquo; Customize &rsaquo; Site Identity</strong> (core <code>custom-logo</code>)

<em>Menu</em> <b>Menus screen</b> <strong>Appearance &rsaquo; Menus</strong>, location Header menu

<em>Button and bar</em> <b>Theme Settings</b> <code>site_header_button</code>, <code>site_announcement</code>

<em>Behaviour</em> <b>Theme code</b> Mobile toggle, dropdowns, current page

<blockquote>

<p><strong>Why the logo is not an ACF field</strong> WordPress core already has a logo setting with size handling, alt text and a link home. Use core features when they exist; add fields only for what core does not have.</p></blockquote>

wp-content/themes/harbor/header.php



````php
<?php
/**
 * Site header: announcement bar, logo, primary menu, call-to-action button.
 *
 * @package Harbor
 */

$harbor_announcement = harbor_option( 'site_announcement' );
$harbor_header_cta   = harbor_option( 'site_header_button' );
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#main"><?php esc_html_e( 'Skip to content', 'harbor' ); ?></a>

<?php if ( ! empty( $harbor_announcement['enabled'] ) && ! empty( $harbor_announcement['text'] ) ) : ?>
	<div class="announcement">
		<div class="wrap">
			<?php echo esc_html( $harbor_announcement['text'] ); ?>
			<?php harbor_the_link( $harbor_announcement['link'] ?? null, 'announcement__link' ); ?>
		</div>
	</div>
<?php endif; ?>

<header class="site-header">
	<div class="wrap site-header__inner">
		<div class="site-brand">
			<?php if ( has_custom_logo() ) : ?>
				<?php the_custom_logo(); ?>
			<?php else : ?>
				<a class="site-logo" href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home"><?php bloginfo( 'name' ); ?></a>
			<?php endif; ?>
		</div>

		<button class="menu-toggle" type="button" aria-controls="primary-nav" aria-expanded="false">
			<span class="screen-reader-text"><?php esc_html_e( 'Menu', 'harbor' ); ?></span>
			<span aria-hidden="true">&#9776;</span>
		</button>

		<nav class="primary-nav" id="primary-nav" aria-label="<?php esc_attr_e( 'Primary', 'harbor' ); ?>">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'header_menu',
					'container'      => false,
					'fallback_cb'    => false,
				)
			);
			?>
		</nav>

		<?php harbor_the_link( $harbor_header_cta, 'button header-cta' ); ?>
	</div>
</header>

<main id="main" class="site-main">
````





### Line by line



<ul>
<li><code>wp_head()</code>, <code>body_class()</code> and <code>wp_body_open()</code> are required: plugins (SEO, analytics, Elementor) inject code through them.</li>
<li>The skip link lets keyboard users jump past the menu to <code>#main</code>, which <code>&lt;main id="main"&gt;</code> provides.</li>
<li><code>$harbor_announcement['link'] ?? null</code>: the <code>??</code> operator gives <code>null</code> when the key is missing, so no PHP warning.</li>
<li><code>'fallback_cb' =&gt; false</code>: without it, WordPress prints a list of all pages when no menu is assigned, which looks broken on a client site.</li>
<li>The toggle is a real <code>&lt;button&gt;</code> with <code>aria-controls</code> and <code>aria-expanded</code>, so screen readers announce "Menu, collapsed".</li>
</ul>

wp-content/themes/harbor/assets/js/navigation.js



````text
/* Mobile menu: toggles the primary navigation and keeps aria-expanded in sync. */
( function () {
	const button = document.querySelector( '.menu-toggle' );
	const nav = document.getElementById( 'primary-nav' );
	if ( ! button || ! nav ) {
		return;
	}

	function setOpen( open ) {
		button.setAttribute( 'aria-expanded', String( open ) );
		nav.classList.toggle( 'is-open', open );
	}

	button.addEventListener( 'click', function () {
		setOpen( button.getAttribute( 'aria-expanded' ) !== 'true' );
	} );

	document.addEventListener( 'keydown', function ( event ) {
		if ( event.key === 'Escape' && nav.classList.contains( 'is-open' ) ) {
			setOpen( false );
			button.focus();
		}
	} );
} )();
````



wp-content/themes/harbor/assets/css/app.css (add)



````text
/* Header */
.screen-reader-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.announcement { padding: 8px 0; background: var(--brand); color: #fff; font-size: .9rem; text-align: center; }
.announcement__link { margin-left: 8px; color: #fff; font-weight: 700; }
.site-header__inner { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; min-height: 68px; }
.site-brand { margin-right: auto; }
.custom-logo { display: block; width: auto; max-height: 48px; }
.primary-nav ul { display: flex; gap: 20px; margin: 0; padding: 0; list-style: none; }
.primary-nav li { position: relative; }
.primary-nav .current-menu-item > a, .primary-nav .current-menu-ancestor > a { font-weight: 700; }
.primary-nav .sub-menu { display: none; position: absolute; top: 100%; left: 0; z-index: 10; min-width: 200px; padding: 8px; flex-direction: column; gap: 4px; background: #fff; box-shadow: 0 8px 24px rgba(0, 0, 0, .12); }
.primary-nav li:hover > .sub-menu, .primary-nav li:focus-within > .sub-menu { display: flex; }
.button { display: inline-block; padding: 10px 18px; border-radius: 8px; background: var(--brand); color: #fff; font-weight: 700; text-decoration: none; }
.menu-toggle { display: none; padding: 6px 12px; border: 1px solid #ccd5df; border-radius: 8px; background: #fff; font-size: 1.2rem; }

@media (max-width: 800px) {
	.menu-toggle { display: inline-block; }
	.primary-nav { display: none; flex-basis: 100%; order: 3; }
	.primary-nav.is-open { display: block; }
	.primary-nav ul { flex-direction: column; gap: 8px; padding: 8px 0 16px; }
	.primary-nav .sub-menu { position: static; display: flex; padding: 4px 0 0 16px; box-shadow: none; }
	.header-cta { display: none; }
}
````





### Build it



<ol>
<li>Replace the starter <code>header.php</code> with the version above and create <code>navigation.js</code>.</li>
<li>Upload a logo in <strong>Appearance &rsaquo; Customize &rsaquo; Site Identity</strong>.</li>
<li>In <strong>Appearance &rsaquo; Menus</strong>, create "Main menu" with Home, Classes, Trainers, Events, Blog and an About page with two child pages; assign it to <strong>Header menu</strong>.</li>
<li>In <strong>Theme Settings</strong>, fill the header button ("Book a free class") and switch the announcement on.</li>
<li>Check at 375 px: the menu is hidden, the button opens it, <kbd>Esc</kbd> closes it and focus returns to the button.</li>
<li>Check with the keyboard only: Tab reaches the skip link first, then the logo, the menu items and the dropdown items.</li>
</ol>

<p><strong>On your own:</strong> make the header sticky with <code>position: sticky</code>, and add a <code>site-header--scrolled</code> class with a small shadow after the page scrolls 40 px.</p>


### Check the AI



<p>A learner asked for a header. It shows a logo, a menu and a button, but it would fail a code review. Find the problems first.</p>

<p>Make a header.php for my WordPress theme with a logo from ACF options, the menu, a button from ACF and a burger menu for mobile.</p>

AI answer



````php
<header>
	<img src="<?php echo get_field( 'logo', 'option' ); ?>">
	<?php wp_nav_menu(); ?>
	<a href="<?php echo get_field( 'header_button', 'option' )['url']; ?>" class="btn">
		<?php echo get_field( 'header_button', 'option' )['title']; ?>
	</a>
	<div class="burger" onclick="document.querySelector('nav').classList.toggle('open')">&#9776;</div>
</header>
````



<details><summary>Show the problems (6)</summary>

<ol>
<li><strong>No document head:</strong> no <code>&lt;!doctype&gt;</code>, <code>wp_head()</code>, <code>body_class()</code> or <code>wp_body_open()</code>. Plugins and styles break.</li>
<li><strong>Invented field names</strong> (<code>logo</code>, <code>header_button</code>): Harbor uses core's custom logo and <code>site_header_button</code>.</li>
<li><strong>Image assumed to be a URL</strong>, printed unescaped and without alt text.</li>
<li><strong><code>['url']</code> on a possibly empty field</strong> gives a PHP warning and an empty link; nothing is escaped; <code>get_field()</code> is called twice.</li>
<li><strong><code>wp_nav_menu()</code> with no theme location</strong> shows whichever menu exists, or a list of all pages.</li>
<li><strong>The burger is a <code>div</code> with an inline <code>onclick</code></strong>: not reachable by keyboard, no <code>aria-expanded</code>, and inline scripts are blocked by strict security policies.</li>
</ol>

<p><strong>Fixed version</strong> (the relevant part of the header above):</p>
corrected


````php
<?php if ( has_custom_logo() ) : ?>
	<?php the_custom_logo(); ?>
<?php else : ?>
	<a class="site-logo" href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home"><?php bloginfo( 'name' ); ?></a>
<?php endif; ?>

<button class="menu-toggle" type="button" aria-controls="primary-nav" aria-expanded="false">...</button>
<nav class="primary-nav" id="primary-nav" aria-label="<?php esc_attr_e( 'Primary', 'harbor' ); ?>">
	<?php wp_nav_menu( array( 'theme_location' => 'header_menu', 'container' => false, 'fallback_cb' => false ) ); ?>
</nav>

<?php harbor_the_link( harbor_option( 'site_header_button' ), 'button header-cta' ); ?>
````


</details>

<ul>
<li>
Header shows the logo, the Header menu with a dropdown, and the Theme Settings button.
</li>
<li>
Announcement bar appears only when it is switched on and has text.
</li>
<li>
Mobile menu works with mouse and keyboard; <kbd>Esc</kbd> closes it.
</li>
<li>
With the engine deactivated, the header still renders (logo or site name and menu).
</li>
</ul>

## Custom footer

<p>Four columns from Theme Settings and a menu, safe contact links, and a footer that still works when a value is empty.</p>

<strong>You know this from Elementor</strong>

<p>An Elementor footer template has hard-coded text in widgets, so changing the phone number means editing the template. Here the footer reads <strong>Theme Settings</strong> (Lesson 12): staff change the phone once and it updates everywhere, including the header and contact page.</p>

wp-content/themes/harbor/footer.php



````php
<?php
/**
 * Site footer: about text, footer menu, contact details and social links from Theme Settings.
 *
 * @package Harbor
 */

$harbor_about   = harbor_option( 'site_footer_about' );
$harbor_phone   = harbor_option( 'site_phone' );
$harbor_email   = harbor_option( 'site_email' );
$harbor_address = harbor_option( 'site_address' );
$harbor_social  = harbor_option( 'site_social' );
$harbor_credit  = harbor_option( 'site_footer_text' );
?>
</main>

<footer class="site-footer">
	<div class="wrap footer-grid">
		<div class="footer-col">
			<p class="footer-brand"><?php bloginfo( 'name' ); ?></p>
			<?php if ( $harbor_about ) : ?>
				<p><?php echo esc_html( $harbor_about ); ?></p>
			<?php endif; ?>
		</div>

		<nav class="footer-col" aria-label="<?php esc_attr_e( 'Footer', 'harbor' ); ?>">
			<h2 class="footer-title"><?php esc_html_e( 'Explore', 'harbor' ); ?></h2>
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'footer_menu',
					'container'      => false,
					'depth'          => 1,
					'fallback_cb'    => false,
				)
			);
			?>
		</nav>

		<div class="footer-col">
			<h2 class="footer-title"><?php esc_html_e( 'Visit us', 'harbor' ); ?></h2>
			<?php if ( $harbor_address ) : ?>
				<address><?php echo nl2br( esc_html( $harbor_address ) ); ?></address>
			<?php endif; ?>
			<?php if ( $harbor_phone ) : ?>
				<p><a href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $harbor_phone ) ); ?>"><?php echo esc_html( $harbor_phone ); ?></a></p>
			<?php endif; ?>
			<?php if ( $harbor_email && is_email( $harbor_email ) ) : ?>
				<p><a href="<?php echo esc_url( 'mailto:' . antispambot( $harbor_email ) ); ?>"><?php echo esc_html( antispambot( $harbor_email ) ); ?></a></p>
			<?php endif; ?>
		</div>

		<?php if ( $harbor_social ) : ?>
			<div class="footer-col">
				<h2 class="footer-title"><?php esc_html_e( 'Follow us', 'harbor' ); ?></h2>
				<ul class="social-links">
					<?php foreach ( $harbor_social as $harbor_item ) : ?>
						<?php if ( ! empty( $harbor_item['social_url'] ) ) : ?>
							<li><a href="<?php echo esc_url( $harbor_item['social_url'] ); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html( ucfirst( $harbor_item['social_network'] ) ); ?></a></li>
						<?php endif; ?>
					<?php endforeach; ?>
				</ul>
			</div>
		<?php endif; ?>
	</div>

	<div class="wrap footer-bottom">
		<p>&copy; <?php echo esc_html( wp_date( 'Y' ) ); ?> <?php echo esc_html( $harbor_credit ? $harbor_credit : get_bloginfo( 'name' ) ); ?></p>
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
````





### Line by line



<ul>
<li><code>&lt;/main&gt;</code> closes the element opened at the end of <code>header.php</code>. Header and footer are two halves of one page.</li>
<li><code>nl2br( esc_html( $address ) )</code>: escape first, then turn new lines into <code>&lt;br&gt;</code>. The other order would let HTML through.</li>
<li>The <code>tel:</code> link strips spaces and dashes from the number; the visible text keeps the editor's format.</li>
<li><code>antispambot()</code> encodes the email address as HTML entities so simple scrapers do not read it; <code>is_email()</code> skips invalid values.</li>
<li><code>ucfirst( $harbor_item['social_network'] )</code> turns the select value <code>instagram</code> into "Instagram". If you prefer the labels from the field settings, set the select's return format to "Both" and use <code>['label']</code>.</li>
<li>Every column is wrapped in <code>if</code>: an empty setting removes its column instead of leaving an empty heading.</li>
</ul>

wp-content/themes/harbor/assets/css/app.css (add)



````text
/* Footer */
.site-footer { padding: 48px 0 0; background: #0f1d2b; color: #d5dde6; }
.site-footer a { color: #fff; }
.footer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 32px; }
.footer-title { margin: 0 0 12px; font-size: 1rem; color: #fff; }
.footer-brand { margin: 0 0 8px; font-weight: 800; color: #fff; }
.site-footer ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.site-footer address { font-style: normal; }
.footer-bottom { margin-top: 40px; padding: 16px 0; border-top: 1px solid rgba(255, 255, 255, .15); font-size: .9rem; }
````





### Build it



<ol>
<li>Replace the starter <code>footer.php</code>.</li>
<li>Create a "Footer menu" (Privacy policy, Terms, Careers, Contact) and assign it to the <strong>Footer</strong> location.</li>
<li>Fill all Theme Settings: about text, phone with spaces (<code>+44 20 7946 0000</code>), email, a two-line address, three social links.</li>
<li>View the page source: the email appears as entities, the phone link has no spaces.</li>
<li>Empty the social repeater and the about text: their columns disappear and the layout reflows.</li>
</ol>

<p><strong>On your own:</strong> add opening hours to Theme Settings as a repeater (<code>hours_day</code>, <code>hours_time</code>) and show them as a fifth column.</p>

<ul>
<li>
Footer shows about text, footer menu, address, phone and email links and social links from Theme Settings.
</li>
<li>
Changing the phone in Theme Settings changes it in the footer without touching code.
</li>
<li>
Empty settings remove their column; no empty headings remain.
</li>
<li>
The footer passes a keyboard check: every link is reachable and visibly focused.
</li>
</ul>

## Sections with Flexible Content, the ACF PRO way

<p>Build the field group in the ACF admin, save it as Local JSON, and read it in templates with have_rows() and get_sub_field(): the workflow your agency uses, on every page.</p>

<strong>You know this from Elementor</strong>

<p>In Elementor, editors drag sections onto a canvas. With ACF PRO <strong>Flexible Content</strong>, editors click <em>Add section</em>, pick a layout (Hero, FAQ, Call to action) and fill its fields; the design lives in your template files. Your agency's <code>full-width.php</code> had exactly this loop sketched in a comment: this part finishes it the standard way.</p>

<blockquote>

<p><strong>The workflow, in one line</strong> <strong>ACF admin</strong> (build the field group) &rarr; <strong>acf-json</strong> (ACF saves it to the theme, you commit it) &rarr; <strong>one loop</strong> in <code>template-parts/page-sections.php</code> &rarr; <strong>one file per layout</strong> in <code>template-parts/sections/</code> that reads its sub fields in the agency style. No fields in PHP, no registry: the admin is the source of truth, and the JSON files carry it to staging and the next project.</p></blockquote>



### Files





````text
harbor/
  inc/template-tags.php                   harbor_render_sections(), harbor_section_atts(), the shortcode
  template-parts/page-sections.php        calls the loop for the current page
  template-parts/sections/                one file per layout, named exactly like the layout
    hero.php  text_image.php  class_grid.php  latest_posts.php  testimonials.php  cta.php  faq.php
    form.php (production project guide)  global_cta.php  saved_section.php
  acf-json/group_*.json                   the field groups, saved by ACF when you edit them
````





### Step 1: build the field group in ACF



<p><strong>ACF &rsaquo; Field Groups &rsaquo; Add New</strong>, title <strong>Page sections</strong>. One field, <strong>Sections</strong> (name <code>page_sections</code>, type <strong>Flexible Content</strong>, button label "Add section"), with these layouts. Field names are the course's fixed names from <code>PROJECT-SPEC.md</code>.</p>

<table>
<thead><tr><th>Layout (name, label)</th><th>Sub fields: name, type, settings</th></tr></thead>
<tbody>
<tr><td><code>hero</code> Hero</td><td><code>hero_heading</code> Text, required &middot; <code>hero_text</code> Text Area, New lines: No formatting &middot; <code>hero_image</code> Image, Return: Image ID &middot; <code>hero_button</code> Link, Return: Link Array</td></tr>
<tr><td><code>text_image</code> Text and image</td><td><code>ti_heading</code> Text &middot; <code>ti_text</code> WYSIWYG, Toolbar: Basic, Media upload: No &middot; <code>ti_image</code> Image, Image ID &middot; <code>ti_image_side</code> Select: <code>left : Left</code>, <code>right : Right</code></td></tr>
<tr><td><code>class_grid</code> Class grid</td><td><code>cg_heading</code> Text, required &middot; <code>cg_type</code> Taxonomy: class_type, Appearance: Select, Allow null: Yes, Return: Term ID &middot; <code>cg_count</code> Number, default 3, min 1, max 12</td></tr>
<tr><td><code>latest_posts</code> Latest posts</td><td><code>lp_heading</code> Text, required &middot; <code>lp_post_type</code> Select: <code>post : Blog posts</code>, <code>case_study : Case studies</code>, default post &middot; <code>lp_mode</code> Select: <code>recent : The 3 most recent</code>, <code>selected : 3 I choose</code>, default recent &middot; <code>lp_posts</code> Relationship: post types Post and Case study, Return: Post ID, Maximum 3, <strong>Conditional logic</strong>: show if <code>lp_mode</code> is equal to selected &middot; <code>lp_link</code> Link ("See all", optional)</td></tr>
<tr><td><code>testimonials</code> Testimonials</td><td><code>tm_heading</code> Text, required &middot; <code>tm_items</code> Relationship: post type Testimonial, Return: Post ID, Maximum 6</td></tr>
<tr><td><code>cta</code> Call to action</td><td><code>cta_heading</code> Text, required &middot; <code>cta_text</code> Text Area, No formatting &middot; <code>cta_button</code> Link, required, Link Array</td></tr>
<tr><td><code>faq</code> FAQ</td><td><code>faq_heading</code> Text, required &middot; <code>faq_items</code> Repeater, Layout: Block, button "Add question", sub fields <code>faq_question</code> Text and <code>faq_answer</code> Text Area</td></tr>
<tr><td><code>form</code> Form</td><td><code>form_heading</code> Text &middot; <code>form_text</code> Text Area &middot; <code>form_shortcode</code> Text (the Contact Form 7 or Gravity Forms shortcode); template in the production project guide</td></tr>
<tr><td><code>global_cta</code> Global call to action</td><td>One Message field: "Shows the call to action from Theme Settings" (Part 5)</td></tr>
<tr><td><code>saved_section</code> Saved section</td><td><code>saved_section_id</code> Post Object: post type Saved section, Return: Post ID, required (below)</td></tr>
</tbody>
</table>

<p><strong>Section settings, once, with a Clone field.</strong> Create a second group <strong>Section settings</strong> (no location, it is only cloned) with <code>section_anchor</code> Text (instructions: "lets a menu link like /#pricing scroll here") and <code>section_style</code> Select (<code>light : Light</code>, <code>dark : Dark</code>, <code>brand : Brand colour</code>, Allow null). In every layout add a <strong>Clone</strong> sub field of that group, Display: <strong>Seamless</strong>, so each layout gets both settings without rebuilding them. Clone is an ACF PRO feature (SCF has it too).</p>

<p><strong>Location:</strong> Post Type is equal to Page. That single rule is what makes every section available on every page, the home page included. <strong>Settings:</strong> Position: Normal, Style: Standard. Save: ACF writes <code>acf-json/group_xxx.json</code> into the theme; commit it (Lesson 9). To add other post types later, add an <em>or</em> rule group in the admin, no code.</p>



### Step 2: the loop



wp-content/themes/harbor/inc/template-tags.php (add)



````php
<?php
/**
 * Flexible content loop for page_sections. In inc/template-tags.php.
 *
 * The allowlist is the only code to touch when you add a layout in ACF:
 * add its name here and create template-parts/sections/{layout}.php.
 *
 * @param int  $post_id     Post to read from. Default: the current post.
 * @param bool $first_is_h1 Give the first section the page's h1.
 */
function harbor_render_sections( $post_id = 0, $first_is_h1 = false ) {
	static $depth = 0; // a saved section inside a page is depth 2; nothing deeper renders

	if ( ! function_exists( 'have_rows' ) || $depth > 1 ) {
		return;
	}

	$layouts = array( 'hero', 'text_image', 'class_grid', 'latest_posts', 'testimonials', 'cta', 'faq', 'form', 'global_cta', 'saved_section' );
	$post_id = $post_id ? $post_id : get_the_ID();

	if ( ! have_rows( 'page_sections', $post_id ) ) {
		return;
	}

	++$depth;
	while ( have_rows( 'page_sections', $post_id ) ) {
		the_row();
		$layout = get_row_layout();

		if ( ! in_array( $layout, $layouts, true ) ) {
			continue; // a layout with no template file is skipped, never a fatal include
		}

		// The first section of a page holds its only h1; everything else is h2.
		$heading_tag = ( $first_is_h1 && 1 === get_row_index() && 1 === $depth ) ? 'h1' : 'h2';

		get_template_part( 'template-parts/sections/' . $layout, null, array( 'heading_tag' => $heading_tag ) );
	}
	--$depth;
}

/**
 * id and class attributes for a section, from the two "Section settings" sub fields
 * that every layout clones: section_anchor (text) and section_style (select).
 *
 * @param string $base          Section classes, for example 'hero'.
 * @param string $default_style light, dark or brand when the editor leaves the select empty.
 */
function harbor_section_atts( $base, $default_style = 'light' ) {
	$anchor = get_sub_field( 'section_anchor' );
	$style  = get_sub_field( 'section_style' );
	$style  = in_array( $style, array( 'light', 'dark', 'brand' ), true ) ? $style : $default_style;

	if ( $anchor ) {
		echo ' id="' . esc_attr( sanitize_title( $anchor ) ) . '"';
	}
	echo ' class="' . esc_attr( 'section ' . $base . ' section--' . $style ) . '"';
}
````



wp-content/themes/harbor/template-parts/page-sections.php



````php
<?php
/**
 * Renders the "Sections" flexible content field (page_sections) of a page.
 * Used by front-page.php, page-template/landing.php and page.php.
 *
 * Args: post_id (default: the current post), first_is_h1 (bool).
 *
 * @package Harbor
 */

$args = wp_parse_args( $args, array( 'post_id' => 0, 'first_is_h1' => false ) );

if ( function_exists( 'harbor_render_sections' ) ) {
	harbor_render_sections( $args['post_id'], $args['first_is_h1'] );
}
````



where it is called



````php
<?php
// front-page.php and page-template/landing.php: the page body is the sections, first one is the h1.
get_template_part( 'template-parts/page-sections', null, array( 'first_is_h1' => true ) );

// page.php: after the content; the page hero already holds the h1.
get_template_part( 'template-parts/page-sections' );
````





### Line by line



<ul>
<li><code>have_rows( 'page_sections', $post_id )</code>: the second argument reads another post's rows, which is how saved sections work. Inside the loop, <code>get_sub_field()</code> works in the included template part too, because ACF keeps the loop state while the part runs.</li>
<li>The <code>$layouts</code> array is the <strong>allowlist</strong>. A layout added in the admin before its file exists is skipped. The agency's commented loop would <code>include()</code> a file named by <code>get_row_layout()</code> directly: one typo in a layout name and the page dies.</li>
<li><code>get_row_index()</code> starts at 1: only the first row on a page gets the <code>h1</code>, and only when the template asks for it (landing pages). On inner pages the page hero holds the <code>h1</code>.</li>
<li><code>static $depth</code> stops a saved section that contains itself from rendering forever.</li>
<li><code>harbor_section_atts()</code> reads the two cloned settings and prints <code>id</code> and <code>class</code>; the style is checked against an allowlist before it becomes a class name.</li>
</ul>



### Step 3: one file per layout, in the agency style



<p>Each file starts with a comment banner, then one block of <code>$var = get_sub_field()</code>, an early return when the required data is missing, then Bootstrap markup with every field inside <code>if</code> and escaped. The button goes through <code>template-parts/cta-button.php</code> (the agency's <code>cta-btn</code>, written once in the starter theme).</p>

wp-content/themes/harbor/template-parts/sections/hero.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: Hero  (layout "hero" of page_sections)
|--------------------------------------------------------------------------
*/

$heading_tag  = ! empty( $args['heading_tag'] ) ? $args['heading_tag'] : 'h2';

$hero_heading = get_sub_field( 'hero_heading' );
$hero_text    = get_sub_field( 'hero_text' );
$hero_image   = get_sub_field( 'hero_image' );   // Image, return format: ID
$hero_button  = get_sub_field( 'hero_button' );  // Link, return format: array

if ( ! $hero_heading ) {
	return; // required in ACF, but a template never trusts that
}
?>
<section<?php harbor_section_atts( $hero_image ? 'hero hero--image' : 'hero', 'dark' ); ?>>

	<?php if ( $hero_image ) : ?>
		<?php
		// The first hero is the largest image above the fold: load it first, never lazily.
		echo wp_get_attachment_image(
			$hero_image,
			'full',
			false,
			array(
				'class'         => 'hero__image',
				'alt'           => '',
				'fetchpriority' => 'h1' === $heading_tag ? 'high' : 'auto',
				'loading'       => 'h1' === $heading_tag ? false : 'lazy',
			)
		);
		?>
	<?php endif; ?>

	<div class="container-xxl hero__inner position-relative">
		<div class="row">
			<div class="col-12 col-lg-8">

				<<?php echo tag_escape( $heading_tag ); ?> class="hero__title">
					<?php echo esc_html( $hero_heading ); ?>
				</<?php echo tag_escape( $heading_tag ); ?>>

				<?php if ( $hero_text ) : ?>
					<p class="hero__text"><?php echo esc_html( $hero_text ); ?></p>
				<?php endif; ?>

				<?php get_template_part( 'template-parts/cta-button', null, array( 'link' => $hero_button ) ); ?>

			</div>
		</div>
	</div>

</section>
````



wp-content/themes/harbor/template-parts/sections/text_image.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: Text and image  (layout "text_image")
|--------------------------------------------------------------------------
*/

$heading_tag = ! empty( $args['heading_tag'] ) ? $args['heading_tag'] : 'h2';

$ti_heading    = get_sub_field( 'ti_heading' );
$ti_text       = get_sub_field( 'ti_text' );        // WYSIWYG: HTML
$ti_image      = get_sub_field( 'ti_image' );       // Image, return format: ID
$ti_image_side = get_sub_field( 'ti_image_side' );  // Select: left | right

if ( ! $ti_heading && ! $ti_text ) {
	return;
}

$image_first = ( 'right' !== $ti_image_side );
?>
<section<?php harbor_section_atts( 'text-image' ); ?>>
	<div class="container-xxl">
		<div class="row align-items-center g-5">

			<?php if ( $ti_image ) : ?>
				<div class="col-12 col-lg-6 <?php echo $image_first ? 'order-lg-1' : 'order-lg-2'; ?>">
					<?php echo wp_get_attachment_image( $ti_image, 'large', false, array( 'class' => 'img-fluid rounded-3 d-block' ) ); ?>
				</div>
			<?php endif; ?>

			<div class="col-12 <?php echo $ti_image ? 'col-lg-6' : ''; ?> <?php echo $image_first ? 'order-lg-2' : 'order-lg-1'; ?>">
				<?php if ( $ti_heading ) : ?>
					<<?php echo tag_escape( $heading_tag ); ?> class="text-36 mb-3"><?php echo esc_html( $ti_heading ); ?></<?php echo tag_escape( $heading_tag ); ?>>
				<?php endif; ?>

				<?php if ( $ti_text ) : ?>
					<div class="text-image__text"><?php echo wp_kses_post( $ti_text ); ?></div>
				<?php endif; ?>
			</div>

		</div>
	</div>
</section>
````



wp-content/themes/harbor/template-parts/sections/class_grid.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: Class grid  (layout "class_grid")
|--------------------------------------------------------------------------
*/

$heading_tag = ! empty( $args['heading_tag'] ) ? $args['heading_tag'] : 'h2';

$cg_heading = get_sub_field( 'cg_heading' );
$cg_type    = get_sub_field( 'cg_type' );   // Taxonomy, return format: Term ID (may be empty)
$cg_count   = get_sub_field( 'cg_count' );  // Number

if ( ! $cg_heading ) {
	return;
}

$query_args = array(
	'post_type'           => 'fitness_class',
	'posts_per_page'      => min( 12, max( 1, absint( $cg_count ) ) ),
	'no_found_rows'       => true,
	'ignore_sticky_posts' => true,
);
if ( $cg_type ) {
	$query_args['tax_query'] = array(
		array(
			'taxonomy' => 'class_type',
			'field'    => 'term_id',
			'terms'    => absint( $cg_type ),
		),
	);
}

$classes = new WP_Query( $query_args );

if ( ! $classes->have_posts() ) {
	return; // no classes yet: no heading alone on the page
}
?>
<section<?php harbor_section_atts( 'class-grid' ); ?>>
	<div class="container-xxl">

		<div class="d-flex flex-wrap align-items-baseline justify-content-between gap-3 mb-4">
			<<?php echo tag_escape( $heading_tag ); ?> class="text-36 mb-0"><?php echo esc_html( $cg_heading ); ?></<?php echo tag_escape( $heading_tag ); ?>>
			<a href="<?php echo esc_url( get_post_type_archive_link( 'fitness_class' ) ); ?>"><?php esc_html_e( 'All classes', 'harbor' ); ?></a>
		</div>

		<div class="row g-4">
			<?php
			while ( $classes->have_posts() ) :
				$classes->the_post();
				?>
				<div class="col-12 col-md-6 col-lg-4">
					<?php get_template_part( 'template-parts/card', 'fitness_class', array( 'heading' => 'h3' ) ); // Lesson 10's card ?>
				</div>
				<?php
			endwhile;
			wp_reset_postdata(); // back to the page: the sections after this one read the right post
			?>
		</div>

	</div>
</section>
````



wp-content/themes/harbor/template-parts/sections/latest_posts.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: Latest posts  (layout "latest_posts")
|--------------------------------------------------------------------------
| Shows 3 items: the most recent by default, or 3 the editor picked.
*/

$heading_tag = ! empty( $args['heading_tag'] ) ? $args['heading_tag'] : 'h2';

$lp_heading   = get_sub_field( 'lp_heading' );
$lp_post_type = get_sub_field( 'lp_post_type' );  // Select: post | case_study
$lp_mode      = get_sub_field( 'lp_mode' );       // Select: recent | selected
$lp_posts     = get_sub_field( 'lp_posts' );      // Relationship, return format: Post ID (only when selected)
$lp_link      = get_sub_field( 'lp_link' );       // Link: "See all" (optional)

if ( ! $lp_heading ) {
	return;
}

$post_type = in_array( $lp_post_type, array( 'post', 'case_study' ), true ) ? $lp_post_type : 'post';

$query_args = array(
	'post_type'           => $post_type,
	'posts_per_page'      => 3,
	'post_status'         => 'publish',
	'no_found_rows'       => true,
	'ignore_sticky_posts' => true,
);

if ( 'selected' === $lp_mode && is_array( $lp_posts ) && $lp_posts ) {
	// The editor's choice, in the editor's order. Unpublished picks are dropped by post_status.
	$query_args['post__in'] = array_map( 'absint', $lp_posts );
	$query_args['orderby']  = 'post__in';
}
// Otherwise: the default query order, newest first.

$items = new WP_Query( $query_args );

if ( ! $items->have_posts() ) {
	return;
}
?>
<section<?php harbor_section_atts( 'latest-posts' ); ?>>
	<div class="container-xxl">

		<div class="d-flex flex-wrap align-items-baseline justify-content-between gap-3 mb-4">
			<<?php echo tag_escape( $heading_tag ); ?> class="text-36 mb-0"><?php echo esc_html( $lp_heading ); ?></<?php echo tag_escape( $heading_tag ); ?>>
			<?php get_template_part( 'template-parts/cta-button', null, array( 'link' => $lp_link, 'class' => 'default-link' ) ); ?>
		</div>

		<div class="row g-4">
			<?php
			while ( $items->have_posts() ) :
				$items->the_post();
				?>
				<div class="col-12 col-md-6 col-lg-4">
					<?php get_template_part( 'template-parts/card', $post_type, array( 'heading' => 'h3' ) ); // card-post.php or card-case_study.php ?>
				</div>
				<?php
			endwhile;
			wp_reset_postdata();
			?>
		</div>

	</div>
</section>
````



<p><strong>Recent by default, picked when the editor wants.</strong> With <code>lp_mode</code> on "The 3 most recent", the query is the default one (newest first). On "3 I choose", <code>post__in</code> limits it to the picks and <code>'orderby' =&gt; 'post__in'</code> keeps the editor's order; <code>post_status =&gt; publish</code> drops a pick that was unpublished later, so the section never shows a draft. The card is chosen by post type (<code>card-post.php</code> from Part 8, <code>card-case_study.php</code> from the production project guide), so the same section shows blog posts on one page and case studies on another.</p>

wp-content/themes/harbor/template-parts/sections/testimonials.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: Testimonials  (layout "testimonials")
|--------------------------------------------------------------------------
*/

$heading_tag = ! empty( $args['heading_tag'] ) ? $args['heading_tag'] : 'h2';

$tm_heading = get_sub_field( 'tm_heading' );
$tm_items   = get_sub_field( 'tm_items' );  // Relationship, return format: Post ID

if ( ! $tm_heading || ! is_array( $tm_items ) ) {
	return; // an empty relationship returns false, not an empty array
}
?>
<section<?php harbor_section_atts( 'testimonials' ); ?>>
	<div class="container-xxl">

		<<?php echo tag_escape( $heading_tag ); ?> class="text-36 mb-4"><?php echo esc_html( $tm_heading ); ?></<?php echo tag_escape( $heading_tag ); ?>>

		<div class="row g-4">
			<?php
			foreach ( $tm_items as $testimonial_id ) :
				if ( 'publish' !== get_post_status( $testimonial_id ) ) {
					continue; // drafts and trashed testimonials stay off the site
				}
				$quote  = get_field( 'testimonial_quote', $testimonial_id );
				$name   = get_field( 'testimonial_name', $testimonial_id );
				$rating = min( 5, absint( get_field( 'testimonial_rating', $testimonial_id ) ) );

				if ( ! $quote ) {
					continue;
				}
				?>
				<div class="col-12 col-md-6 col-lg-4">
					<figure class="testimonial h-100 p-4 rounded-3">
						<?php if ( $rating ) : ?>
							<p class="testimonial__rating mb-2" role="img" aria-label="<?php echo esc_attr( sprintf( /* translators: %d: rating from 1 to 5 */ __( 'Rated %d out of 5', 'harbor' ), $rating ) ); ?>"><?php echo esc_html( str_repeat( '★', $rating ) ); ?></p>
						<?php endif; ?>
						<blockquote class="mb-3"><p class="mb-0"><?php echo esc_html( $quote ); ?></p></blockquote>
						<?php if ( $name ) : ?>
							<figcaption class="fw-bold"><?php echo esc_html( $name ); ?></figcaption>
						<?php endif; ?>
					</figure>
				</div>
			<?php endforeach; ?>
		</div>

	</div>
</section>
````



wp-content/themes/harbor/template-parts/sections/cta.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: Call to action  (layout "cta")
|--------------------------------------------------------------------------
*/

$heading_tag = ! empty( $args['heading_tag'] ) ? $args['heading_tag'] : 'h2';

$cta_heading = get_sub_field( 'cta_heading' );
$cta_text    = get_sub_field( 'cta_text' );
$cta_button  = get_sub_field( 'cta_button' );  // Link, return format: array

if ( ! $cta_heading || empty( $cta_button['url'] ) ) {
	return; // a call to action without a working button is not shown
}
?>
<section<?php harbor_section_atts( 'cta', 'brand' ); ?>>
	<div class="container-xxl text-center">

		<<?php echo tag_escape( $heading_tag ); ?> class="text-36 mb-2"><?php echo esc_html( $cta_heading ); ?></<?php echo tag_escape( $heading_tag ); ?>>

		<?php if ( $cta_text ) : ?>
			<p class="mb-4 mx-auto" style="max-width: 60ch"><?php echo esc_html( $cta_text ); ?></p>
		<?php endif; ?>

		<?php get_template_part( 'template-parts/cta-button', null, array( 'link' => $cta_button, 'align' => 'center' ) ); ?>

	</div>
</section>
````



wp-content/themes/harbor/template-parts/sections/faq.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: FAQ  (layout "faq")  - details/summary accordion, no JavaScript
|--------------------------------------------------------------------------
*/

$heading_tag = ! empty( $args['heading_tag'] ) ? $args['heading_tag'] : 'h2';

$faq_heading = get_sub_field( 'faq_heading' );

if ( ! $faq_heading || ! have_rows( 'faq_items' ) ) {
	return; // have_rows() on the repeater sub field: false when it has no rows
}
?>
<section<?php harbor_section_atts( 'faq' ); ?>>
	<div class="container-xxl">
		<div class="row justify-content-center">
			<div class="col-12 col-lg-8">

				<<?php echo tag_escape( $heading_tag ); ?> class="text-36 mb-4"><?php echo esc_html( $faq_heading ); ?></<?php echo tag_escape( $heading_tag ); ?>>

				<?php
				while ( have_rows( 'faq_items' ) ) :
					the_row();
					$question = get_sub_field( 'faq_question' );
					$answer   = get_sub_field( 'faq_answer' );
					if ( ! $question || ! $answer ) {
						continue;
					}
					?>
					<details class="faq__item border-bottom py-3">
						<summary class="fw-bold"><?php echo esc_html( $question ); ?></summary>
						<div class="pt-2">
							<?php echo wpautop( esc_html( $answer ) ); // escaped first, then only <p> and <br> are added ?>
						</div>
					</details>
				<?php endwhile; ?>

			</div>
		</div>
	</div>
</section>
````



<blockquote>

<p><strong>Two ACF return values that bite</strong> An empty Relationship or Repeater returns <code>false</code>, not an empty array: <code>foreach ( false as ... )</code> is a PHP warning. Check <code>is_array()</code> for relationships and use <code>have_rows()</code> for repeaters, as the files above do. And <code>get_sub_field()</code> only works inside <code>have_rows()</code>: outside a loop it returns nothing, silently.</p></blockquote>



### Step 4: every page, and the same section on many pages



<table>
<thead><tr><th>Need</th><th>How, with ACF PRO</th></tr></thead>
<tbody>
<tr><td>Sections on every page</td><td>The group's location is all pages; <code>page.php</code> calls <code>page-sections.php</code> after the content, <code>front-page.php</code> and landing pages as the body</td></tr>
<tr><td>Sections on classes and trainers</td><td>Add an <em>or</em> location rule in the admin; call <code>page-sections.php</code> in those templates</td></tr>
<tr><td>The same <em>fields</em> in many layouts</td><td><strong>Clone</strong> field (the Section settings group above)</td></tr>
<tr><td>The same <em>content</em> on many pages</td><td><strong>Saved sections</strong>: a post type built in <strong>ACF &rsaquo; Post Types &rsaquo; Add New</strong> (key <code>harbor_section</code>, Public: No, Show in admin: Yes), added to the Page sections location with an <em>or</em> rule. Build the section once there; place it with the <code>saved_section</code> layout or the shortcode</td></tr>
<tr><td>Same content site-wide, automatically</td><td>Theme Settings and the global section (Part 5)</td></tr>
<tr><td>Fields to the next project</td><td>Copy the <code>acf-json</code> files (or <strong>ACF &rsaquo; Tools &rsaquo; Export</strong>) with the section files; "Sync available" imports them</td></tr>
</tbody>
</table>

wp-content/themes/harbor/template-parts/sections/saved_section.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: Saved section  (layout "saved_section")
|--------------------------------------------------------------------------
| Renders the sections of a post from the "Saved sections" post type.
*/

$saved_id = get_sub_field( 'saved_section_id' );  // Post Object, return format: Post ID

if ( ! $saved_id || 'harbor_section' !== get_post_type( $saved_id ) || 'publish' !== get_post_status( $saved_id ) ) {
	return;
}

harbor_render_sections( $saved_id );
````



wp-content/themes/harbor/inc/template-tags.php (add): shortcode and admin column



````php
<?php
// inc/template-tags.php: [harbor_section id="123"] places a saved section in any content
// (classic editor, an Elementor Shortcode widget). The admin list shows each id.
add_shortcode(
	'harbor_section',
	function ( $atts ) {
		$atts = shortcode_atts( array( 'id' => 0 ), $atts, 'harbor_section' );
		$id   = absint( $atts['id'] );
		if ( ! $id || 'harbor_section' !== get_post_type( $id ) || 'publish' !== get_post_status( $id ) ) {
			return '';
		}
		ob_start();
		harbor_render_sections( $id );
		return ob_get_clean();
	}
);

add_filter(
	'manage_harbor_section_posts_columns',
	function ( $columns ) {
		$columns['harbor_shortcode'] = __( 'Shortcode', 'harbor' );
		return $columns;
	}
);
add_action(
	'manage_harbor_section_posts_custom_column',
	function ( $column, $post_id ) {
		if ( 'harbor_shortcode' === $column ) {
			echo '<code>' . esc_html( '[harbor_section id="' . absint( $post_id ) . '"]' ) . '</code>';
		}
	},
	10,
	2
);
````





### Adding section 21



<ol>
<li>In ACF, add a layout to <strong>Page sections</strong> (for example <code>stats</code>, Numbers: <code>stats_heading</code> Text, <code>stats_items</code> Repeater of <code>stats_number</code> and <code>stats_label</code>, max 4) and the Section settings clone. Save: the JSON updates.</li>
<li>Create <code>template-parts/sections/stats.php</code> from the pattern above.</li>
<li>Add <code>'stats'</code> to the <code>$layouts</code> allowlist. It is now in "Add section" on every page.</li>
</ol>



### Build it



<ol>
<li>Build <strong>Section settings</strong> and <strong>Page sections</strong> in ACF exactly as in the tables; confirm two JSON files appeared in <code>acf-json/</code>.</li>
<li>Add <code>harbor_render_sections()</code>, <code>harbor_section_atts()</code> and the shortcode to <code>inc/template-tags.php</code>; create <code>page-sections.php</code> and the eight section files.</li>
<li>Move the content of your Phase 2 landing page into the new group (same layout and field names: open the page, check each section, re-pick the buttons, update), then delete the Phase 2 group.</li>
<li>Open the About page: the Sections box is there. Add a FAQ: it renders under the content with an <code>h2</code>.</li>
<li>Add a <strong>Latest posts</strong> section to the home page in recent mode: the three newest posts. Switch to "3 I choose", pick three older posts in a chosen order: the section follows the picks. Unpublish one of them: two remain.</li>
<li>Create the <strong>Saved section</strong> post type in <strong>ACF &rsaquo; Post Types</strong>, add it to the location rules, build "Membership offer" (a cta layout), and place it on two pages with the Saved section layout and once with the shortcode. Change its heading: all three update.</li>
<li>Add a layout in ACF <em>without</em> creating its file: the page still renders (the row is skipped). Then add it properly as section 21.</li>
</ol>

<p><strong>On your own:</strong> in ACF, set <strong>Minimum layouts</strong> 1 on the Page sections field for the Landing page template only (duplicate the group with a Page Template location rule), and compare with keeping one group. Write down which you would ship.</p>



### Check the AI



<p>Write the loop for my ACF flexible content field page_sections and the FAQ layout template with an anchor id and background colour fields.</p>

AI answer



````php
<?php
// page.php
while ( have_rows( 'page_sections' ) ) {
	include get_template_directory() . '/sections/' . get_row_layout() . '.php';
}

// sections/faq.php
?>
<section id="<?php the_sub_field( 'section_anchor' ); ?>" style="background: <?php the_sub_field( 'bg_color' ); ?>">
	<h2><?php the_sub_field( 'faq_heading' ); ?></h2>
	<?php foreach ( get_sub_field( 'faq_items' ) as $item ) : ?>
		<h3><?php echo $item['faq_question']; ?></h3>
		<p><?php echo $item['faq_answer']; ?></p>
	<?php endforeach; ?>
</section>
````



<details><summary>Show the problems (6)</summary>

<ol>
<li><strong>No <code>the_row()</code></strong> inside <code>while ( have_rows() )</code>: the loop never advances, so it runs forever (ACF stops it, but nothing renders correctly).</li>
<li><strong><code>include</code> of a path built from <code>get_row_layout()</code></strong> with no allowlist: a layout without a file is a fatal error; <code>get_template_part()</code> with an allowlist is the standard.</li>
<li><strong><code>the_sub_field()</code> inside attributes</strong>: an anchor like <code>my id" onmouseover="...</code> breaks out of the attribute. Attributes need <code>esc_attr()</code>, ids <code>sanitize_title()</code>.</li>
<li><strong>A free colour field printed into <code>style</code></strong>: editors can inject CSS and the design drifts. A select with fixed choices, checked against an allowlist.</li>
<li><strong><code>foreach ( get_sub_field( 'faq_items' ) ... )</code></strong>: an empty repeater returns <code>false</code>, a PHP warning; and the question and answer are printed unescaped.</li>
<li><strong>No early return and no page header</strong>: an empty FAQ prints an empty section; the h2 is hard-coded even when the section is first on a landing page.</li>
</ol>

<p>The corrected versions are <code>harbor_render_sections()</code> and <code>faq.php</code> above.</p>
</details>

<ul>
<li>
The Page sections group is built in ACF, saved in <code>acf-json/</code>, and every page shows the Sections box.
</li>
<li>
Eight layout files exist in <code>template-parts/sections/</code>, each reading its sub fields in the agency style with an early return and escaping.
</li>
<li>
A layout without a file is skipped; the first section on a landing page is the <code>h1</code>, sections on inner pages are <code>h2</code>.
</li>
<li>
A saved section is placed on two pages and with a shortcode; one edit updates all three.
</li>
<li>
Section 21 is added with one ACF layout, one file and one allowlist entry.
</li>
</ul>

## Global sections: cta-block-section.php

<p>A section edited once in Theme Settings and shown on every page, that each page can replace or switch off, built with ACF PRO fields in the admin.</p>

<strong>You know this from Elementor</strong>

<p>This is Elementor's <strong>Global Widget</strong>: edit it once, it changes everywhere. Here the content lives on the <strong>Theme Settings</strong> page your agency already uses, the per-page choice is a small ACF box, and the markup is one template file.</p>



### What makes a section "global"



<table>
<thead><tr><th>Rule</th><th>How</th></tr></thead>
<tbody>
<tr><td>Content edited in <strong>one place</strong> </td><td>A Group field <code>global_cta</code> on Theme Settings</td></tr>
<tr><td>Each page can <strong>use, replace or hide</strong> it</td><td>A side box on pages and posts: <code>cta_mode</code> and <code>cta_custom</code></td></tr>
<tr><td>Code can <strong>override</strong> anything</td><td><code>$args</code> win over the fields</td></tr>
<tr><td>It <strong>never prints half a section</strong> </td><td>No heading or no button URL: nothing is printed</td></tr>
<tr><td>It <strong>travels</strong> to the next project</td><td>Two <code>acf-json</code> files and two template files</td></tr>
</tbody>
</table>



### Files





````text
harbor/
  acf-json/group_harbor_settings.json       Theme Settings, now with the global_cta group
  acf-json/group_harbor_page_cta.json       the per-page "Call to action" box
  template-parts/global/cta-block-section.php   the section
  template-parts/sections/global_cta.php    places it inside a page's sections
  footer.php                                one call: on every page automatically
````





### Step 1: the fields, in ACF



<table>
<thead><tr><th>Field group</th><th>Fields</th><th>Location and settings</th></tr></thead>
<tbody>
<tr><td><strong>Theme Settings</strong> (the existing group from Lesson 12)</td><td>Add a <strong>Group</strong> <code>global_cta</code>, label "Global call to action", Layout: Block, with sub fields <code>heading</code> Text &middot; <code>text</code> Text Area, No formatting &middot; <code>button</code> Link, Link Array &middot; <code>style</code> Select (<code>brand : Brand colour</code>, <code>dark : Dark</code>, <code>light : Light</code>, default brand) &middot; <code>image</code> Image, Image ID</td><td>Options Page is equal to Theme Settings (already set)</td></tr>
<tr><td><strong>Page call to action</strong> (new)</td><td><code>cta_mode</code> Select, label "Show": <code>global : The global call to action</code>, <code>custom : A custom one for this page</code>, <code>hide : Nothing</code>, default global &middot; <code>cta_custom</code> Group with <code>heading</code> Text, <code>text</code> Text Area, <code>button</code> Link; <strong>Conditional logic</strong>: show if <code>cta_mode</code> is equal to custom</td><td>Post Type is equal to Page, <em>or</em> Post Type is equal to Post. Position: <strong>Side</strong> </td></tr>
</tbody>
</table>

<p>Save both: ACF writes the JSON files. The Group field returns an array of its sub field values (<code>$cta['heading']</code>), or <code>false</code> when every sub field is empty: the template checks for that.</p>



### Step 2: the template, in the agency style



wp-content/themes/harbor/template-parts/global/cta-block-section.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Global section: call to action  (template-parts/global/cta-block-section.php)
|--------------------------------------------------------------------------
| Content comes from Theme Settings (global_cta), unless the page chose a custom
| one or "Nothing" in its "Call to action" box. Args: force (ignore "Nothing"),
| plus any of heading, text, button, style, image_id to override from code.
|
| Usage: get_template_part( 'template-parts/global/cta-block-section' );
*/

$args = wp_parse_args( $args, array( 'force' => false ) );

if ( ! function_exists( 'get_field' ) ) {
	return;
}

// Page settings exist only on single pages and posts (on an archive the queried object is a term).
$page_id  = is_singular() ? get_queried_object_id() : 0;
$cta_mode = $page_id ? get_field( 'cta_mode', $page_id ) : '';
$cta_mode = $cta_mode ? $cta_mode : 'global';

if ( 'hide' === $cta_mode && ! $args['force'] ) {
	return;
}

$cta = ( 'custom' === $cta_mode ) ? get_field( 'cta_custom', $page_id ) : get_field( 'global_cta', 'option' );
$cta = is_array( $cta ) ? $cta : array(); // an empty Group returns false

$cta_heading = ! empty( $args['heading'] ) ? $args['heading'] : ( $cta['heading'] ?? '' );
$cta_text    = ! empty( $args['text'] ) ? $args['text'] : ( $cta['text'] ?? '' );
$cta_button  = ! empty( $args['button'] ) ? $args['button'] : ( $cta['button'] ?? null );
$cta_style   = ! empty( $args['style'] ) ? $args['style'] : ( $cta['style'] ?? 'brand' );
$cta_image   = ! empty( $args['image_id'] ) ? $args['image_id'] : ( $cta['image'] ?? 0 );
$cta_style   = in_array( $cta_style, array( 'light', 'dark', 'brand' ), true ) ? $cta_style : 'brand';

if ( ! $cta_heading || empty( $cta_button['url'] ) ) {
	return; // nothing to say, or nowhere to go: no section
}

$title_id = wp_unique_id( 'cta-title-' );
?>
<section class="section cta-block section--<?php echo esc_attr( $cta_style ); ?>" aria-labelledby="<?php echo esc_attr( $title_id ); ?>">
	<div class="container-xxl">
		<div class="row align-items-center g-4">

			<?php if ( $cta_image ) : ?>
				<div class="col-12 col-lg-5">
					<?php echo wp_get_attachment_image( $cta_image, 'medium_large', false, array( 'class' => 'img-fluid rounded-3 d-block' ) ); ?>
				</div>
			<?php endif; ?>

			<div class="col-12 <?php echo $cta_image ? 'col-lg-7' : 'text-center'; ?>">
				<h2 class="text-36 mb-2" id="<?php echo esc_attr( $title_id ); ?>"><?php echo esc_html( $cta_heading ); ?></h2>

				<?php if ( $cta_text ) : ?>
					<p class="mb-4"><?php echo esc_html( $cta_text ); ?></p>
				<?php endif; ?>

				<?php get_template_part( 'template-parts/cta-button', null, array( 'link' => $cta_button, 'align' => $cta_image ? 'start' : 'center' ) ); ?>
			</div>

		</div>
	</div>
</section>
````





### Line by line



<ul>
<li><code>is_singular() ? get_queried_object_id() : 0</code>: on a category archive the queried object is a term; reading <code>cta_mode</code> with a term ID would pick up a random post's choice.</li>
<li><code>get_field( 'global_cta', 'option' )</code>: the Group from Theme Settings; <code>get_field( 'cta_custom', $page_id )</code>: the page's own.</li>
<li><code>$args</code> override the fields key by key, so the 404 page can set a heading from code and still use the global button.</li>
<li><code>force</code> means "placed on purpose": the page's "Nothing" controls the automatic one in the footer, not a section the editor added or a shortcode.</li>
<li><code>wp_unique_id()</code> gives each instance its own heading id, so two calls to action on one page keep valid <code>aria-labelledby</code> links.</li>
</ul>



### Step 3: where it shows



wp-content/themes/harbor/footer.php (top of the file)



````php
<?php
// footer.php, at the very top (before </main>): the call to action on every page except the
// home page, landing pages (they place it as a section) and the 404 page.
$harbor_show_cta = ! is_front_page() && ! is_page_template( 'page-template/landing.php' ) && ! is_404();

if ( apply_filters( 'harbor_show_global_cta', $harbor_show_cta ) ) {
	get_template_part( 'template-parts/global/cta-block-section' );
}
?>
</main>
````



wp-content/themes/harbor/template-parts/sections/global_cta.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: Global call to action  (layout "global_cta")
|--------------------------------------------------------------------------
| Placed on purpose by the editor, so the page's "Nothing" choice is ignored.
*/

get_template_part( 'template-parts/global/cta-block-section', null, array( 'force' => true ) );
````



wp-content/themes/harbor/inc/template-tags.php (add)



````php
<?php
// inc/template-tags.php: [harbor_global_cta] for the classic editor or an Elementor Shortcode widget.
add_shortcode(
	'harbor_global_cta',
	function () {
		ob_start();
		get_template_part( 'template-parts/global/cta-block-section', null, array( 'force' => true ) );
		return ob_get_clean();
	}
);
````



other uses



````php
<?php
// 404.php: fully set from code, no fields read for the content.
get_template_part(
	'template-parts/global/cta-block-section',
	null,
	array(
		'force'   => true,
		'heading' => __( 'Lost? Start with a free class.', 'harbor' ),
		'button'  => array(
			'url'    => home_url( '/classes/' ),
			'title'  => __( 'See all classes', 'harbor' ),
			'target' => '',
		),
		'style'   => 'light',
	)
);

// archive-event.php: the global content, dark.
get_template_part( 'template-parts/global/cta-block-section', null, array( 'style' => 'dark' ) );
````



<p>One call in <code>footer.php</code> puts it on inner pages, the blog, posts, classes and trainers. Landing pages and any page can also place it on purpose with the <strong>Global call to action</strong> layout from Part 4. On an Elementor site, the shortcode does the same.</p>



### Build it



<ol>
<li>Add the <code>global_cta</code> Group to Theme Settings and create the <strong>Page call to action</strong> group; confirm the two JSON files.</li>
<li>Create <code>cta-block-section.php</code>, <code>sections/global_cta.php</code> and the shortcode; add the footer lines.</li>
<li>Fill Theme Settings: heading "Your first class is free", text, a button to the enquiry page, style Brand. Open About, a post and a class: the section is above the footer on each.</li>
<li>On Pricing choose "A custom one for this page" and write a pricing-specific heading. On Contact choose "Nothing".</li>
<li>Add the Global call to action layout to the home page between testimonials and FAQ.</li>
<li>Empty the button in Theme Settings: the section disappears everywhere except Pricing.</li>
</ol>

<p><strong>On your own:</strong> a second global section with the same three pieces, <code>newsletter-section.php</code>: a Group on Theme Settings (heading, text, form shortcode), the same use/custom/hide box, one template.</p>



### Use it in every project



<ol>
<li>Copy the two JSON files into the new theme's <code>acf-json/</code> (or import them with <strong>ACF &rsaquo; Tools</strong>) and the two template files. In ACF the groups show "Sync available": sync them.</li>
<li>Rename the prefix in the template (<code>harbor_</code>) and the text domain; keep the field names or rename them in both JSON and template.</li>
<li>Add the footer call, or only the shortcode on an Elementor site. Fill Theme Settings. Done.</li>
</ol>



### Check the AI



<p>Make a global CTA section in WordPress with ACF options that I can include on every page and hide on some pages.</p>

AI answer



````php
<?php
// cta.php - include this in every page
$cta = get_field( 'cta', 'option' );
?>
<section class="cta" style="background:<?php echo $cta['color']; ?>">
	<h2><?php echo $cta['heading']; ?></h2>
	<p><?php echo $cta['text']; ?></p>
	<a href="<?php echo $cta['button']['url']; ?>" class="btn"><?php echo $cta['button']['title']; ?></a>
</section>
<?php
// and on each page: hide it with a checkbox
if ( ! get_field( 'hide_cta', get_the_ID() ) ) {
	include 'cta.php';
}
````



<details><summary>Show the problems (6)</summary>

<ol>
<li><strong>Nothing is escaped</strong>, including a colour printed into an inline <code>style</code>: an editor can inject CSS or break out of the attribute.</li>
<li><strong>No empty checks</strong>: <code>$cta['button']['url']</code> on an empty field gives PHP warnings and a broken button.</li>
<li><strong>A free colour field</strong> instead of fixed styles: the design drifts and the value is never checked.</li>
<li><strong><code>include 'cta.php'</code></strong>: a relative path, ignores child themes, cannot receive arguments; use <code>get_template_part()</code> with <code>$args</code>.</li>
<li><strong><code>get_the_ID()</code> on archives</strong> returns the first post in the list, so the blog page obeys a random post's "hide".</li>
<li><strong>Only hide, no replace, no override from code</strong>: pages with a different message must hide it and hard-code another section.</li>
</ol>

<p>The corrected version is <code>cta-block-section.php</code> above.</p>
</details>

<ul>
<li>
The global call to action shows above the footer on inner pages, blog and posts from one Theme Settings group.
</li>
<li>
A page can switch to custom content or hide it; the blog archive is not affected by any post's choice.
</li>
<li>
The layout and the shortcode place it on purpose, even on a page set to "Nothing".
</li>
<li>
With no heading or no button URL, nothing is printed; the two field groups are in <code>acf-json/</code>.
</li>
<li>
Copy the JSON and template files into a fresh test theme and get it working in under 15 minutes.
</li>
</ul>

## Landing page

<p>The home page and campaign pages built from the six Harbor sections, with one loop shared by both templates.</p>

<strong>You know this from Elementor</strong>

<p>A landing page in Elementor is a free canvas: anyone can change spacing, fonts and colours. Here the marketing team picks and orders <strong>sections</strong> (Lesson 13), fills in their fields, and the design stays consistent. You give up freedom you rarely want on a client site and get pages that cannot drift off-brand.</p>



### Anatomy of the Harbor home page



<table>
<thead><tr><th>Order</th><th>Section (layout)</th><th>Job on the page</th></tr></thead>
<tbody>
<tr><td>1</td><td><code>hero</code></td><td>Promise and main action ("Book a free class"); holds the page's only <code>h1</code></td></tr>
<tr><td>2</td><td><code>class_grid</code></td><td>Proof of choice: classes filtered by type</td></tr>
<tr><td>2b</td><td><code>latest_posts</code> (case studies, 3 I choose)</td><td>Best work, hand-picked; on a non-gym project this replaces the class grid</td></tr>
<tr><td>3</td><td><code>text_image</code></td><td>Why Harbor: trainers, equipment, community</td></tr>
<tr><td>4</td><td><code>testimonials</code></td><td>Social proof from chosen testimonial posts</td></tr>
<tr><td>4b</td><td><code>latest_posts</code> (blog, the 3 most recent)</td><td>Fresh content without any editing</td></tr>
<tr><td>5</td><td><code>faq</code></td><td>Answer objections (price, beginners, parking)</td></tr>
<tr><td>6</td><td><code>cta</code></td><td>Repeat the main action before the footer</td></tr>
</tbody>
</table>



### One loop, two templates



<p>Both templates call <code>template-parts/page-sections.php</code> from Part 4 with <code>first_is_h1</code>, so the flexible content loop renders the page's sections and gives the first one the <code>h1</code>.</p>

wp-content/themes/harbor/front-page.php



````php
<?php
/**
 * Front page. WordPress uses this file for the home page even when a page template
 * is chosen for that page, so it renders the same sections as page-template/landing.php.
 *
 * @package Harbor
 */

get_header();

while ( have_posts() ) :
	the_post();

	if ( function_exists( 'have_rows' ) && have_rows( 'page_sections' ) ) {
		get_template_part( 'template-parts/page-sections' );
	} else {
		// No sections yet: show the normal page content so the home page is never empty.
		?>
		<div class="wrap entry-content"><?php the_content(); ?></div>
		<?php
	}
endwhile;

get_footer();
````



wp-content/themes/harbor/page-template/landing.php



````php
<?php
/**
 * Template Name: Landing page
 *
 * @package Harbor
 */

get_header();

while ( have_posts() ) :
	the_post();
	get_template_part( 'template-parts/page-sections' );
endwhile;

get_footer();
````



<p>A new section is a layout in ACF, one file in <code>template-parts/sections/</code> and one allowlist entry. Rows whose layout is not in the allowlist are skipped instead of loading a file that does not exist.</p>

<blockquote>

<p><strong>Field group location</strong> The Page sections group from Part 4 has the location "Post Type is equal to Page", which includes the home page, so there is nothing to set here.</p></blockquote>



### One h1 per page



<p>The loop passes <code>heading_tag</code> <code>h1</code> to the row where <code>get_row_index()</code> is 1 (it starts at 1), and <code>h2</code> to every other row. Each section prints the tag through <code>tag_escape()</code>.</p>


### Build it



<ol>
<li>Create <code>front-page.php</code> and <code>page-template/landing.php</code> (the loop, <code>page-sections.php</code>, comes from Part 4).</li>
<li>Open the home page in the admin: the Sections box is there without any extra rule.</li>
<li>Build the home page with the six sections in the order above.</li>
<li>Create a second page, "Summer offer", with the Landing page template, using only hero, faq and cta.</li>
<li>Check the heading outline (a browser extension or the Accessibility panel of the developer tools): one <code>h1</code>, then <code>h2</code> per section.</li>
<li>Check the home page with all sections removed: the page content shows instead of an empty page.</li>
</ol>

<p><strong>On your own:</strong> make menu links scroll to sections. You do not need a new field: every section already has the common <code>section_anchor</code> setting from Part 4. Set "pricing" on a section and link a menu item to <code>/#pricing</code>; then add a short <code>scroll-margin-top</code> rule so the sticky header does not cover the heading.</p>


### Check the AI



<p>Write front-page.php that shows my ACF flexible content sections.</p>

AI answer



````php
<?php
// front-page.php
while ( have_rows( 'page_sections' ) ) : the_row();
	include get_template_directory() . '/template-parts/sections/' . get_row_layout() . '.php';
endwhile;
````



<details><summary>Show the problems (4)</summary>

<ol>
<li><strong>No header, footer or main loop</strong>, so the page has no <code>wp_head()</code> output and <code>the_post()</code> never runs.</li>
<li><strong>The layout name goes straight into <code>include</code></strong>: no allowlist, so a layout without a file causes a fatal error.</li>
<li><strong><code>include</code> with <code>get_template_directory()</code></strong> ignores child themes and skips WordPress's template-part handling; use <code>get_template_part()</code>.</li>
<li><strong>No fallback</strong>: with no sections (or no engine), the home page is blank, and <code>have_rows()</code> is undefined without the engine.</li>
</ol>

<p>The corrected version is <code>front-page.php</code> above and <code>page-sections.php</code> in Part 4.</p>
</details>

<ul>
<li>
Home page renders the six sections from <code>front-page.php</code>.
</li>
<li>
A second landing page uses the Landing page template and the same loop.
</li>
<li>
Exactly one <code>h1</code> on each landing page.
</li>
<li>
Empty sections or no engine show page content instead of a blank page.
</li>
</ul>

## Inner pages

<p>About, Pricing, Contact and every other page: a shared page hero, breadcrumbs, content and a section menu for page families.</p>

<strong>You know this from Elementor</strong>

<p>In Elementor you often build each inner page from scratch or from a saved template, and the title area drifts from page to page. Here every page gets the <strong>same hero</strong> from one template part, editors only fill a subtitle and an image, and the content area uses the normal editor.</p>

wp-content/themes/harbor/template-parts/page-hero.php



````php
<?php
/**
 * Page hero: breadcrumbs, title, optional subtitle and background image.
 * Used by inner pages, the blog listing and archives.
 *
 * Arguments ($args): title, subtitle, image_id.
 *
 * @package Harbor
 */

$args = wp_parse_args(
	$args,
	array(
		'title'    => '',
		'subtitle' => '',
		'image_id' => 0,
	)
);
?>
<header class="page-hero<?php echo $args['image_id'] ? ' page-hero--image' : ''; ?>">
	<?php
	if ( $args['image_id'] ) {
		// Decorative background: empty alt so screen readers skip it.
		echo wp_get_attachment_image( $args['image_id'], 'full', false, array( 'class' => 'page-hero__image', 'alt' => '' ) );
	}
	?>
	<div class="wrap page-hero__inner">
		<?php harbor_breadcrumbs(); ?>
		<h1 class="page-hero__title"><?php echo esc_html( $args['title'] ); ?></h1>
		<?php if ( $args['subtitle'] ) : ?>
			<p class="page-hero__subtitle"><?php echo esc_html( $args['subtitle'] ); ?></p>
		<?php endif; ?>
	</div>
</header>
````



<p><code>wp_parse_args()</code> fills in defaults so callers can leave out arguments. The same part is used by the blog and archives in Part 8.</p>

wp-content/themes/harbor/inc/template-tags.php (add)



````php
/**
 * Breadcrumbs for pages, the blog, posts and category or tag archives.
 */
function harbor_breadcrumbs() {
	if ( is_front_page() ) {
		return;
	}

	$items   = array();
	$items[] = array( __( 'Home', 'harbor' ), home_url( '/' ) );
	$blog_id = (int) get_option( 'page_for_posts' );

	if ( is_home() ) {
		$items[] = array( $blog_id ? get_the_title( $blog_id ) : __( 'Blog', 'harbor' ), '' );
	} elseif ( is_singular( 'post' ) || is_category() || is_tag() ) {
		if ( $blog_id ) {
			$items[] = array( get_the_title( $blog_id ), get_permalink( $blog_id ) );
		}
		if ( is_singular( 'post' ) ) {
			$items[] = array( get_the_title(), '' );
		} else {
			$items[] = array( single_term_title( '', false ), '' );
		}
	} elseif ( is_page() ) {
		foreach ( array_reverse( get_post_ancestors( get_the_ID() ) ) as $ancestor_id ) {
			$items[] = array( get_the_title( $ancestor_id ), get_permalink( $ancestor_id ) );
		}
		$items[] = array( get_the_title(), '' );
	} else {
		return; // Other screens: no breadcrumbs.
	}

	echo '<nav class="breadcrumbs" aria-label="' . esc_attr__( 'Breadcrumb', 'harbor' ) . '"><ol>';
	foreach ( $items as $item ) {
		if ( $item[1] ) {
			printf( '<li><a href="%1$s">%2$s</a></li>', esc_url( $item[1] ), esc_html( $item[0] ) );
		} else {
			printf( '<li aria-current="page">%s</li>', esc_html( $item[0] ) );
		}
	}
	echo '</ol></nav>';
}
````



wp-content/themes/harbor/page.php



````php
<?php
/**
 * Inner pages (About, Pricing, Contact...): page hero, content, and a section menu
 * when the page has a parent or children.
 *
 * @package Harbor
 */

get_header();

while ( have_posts() ) :
	the_post();

	$harbor_subtitle = function_exists( 'get_field' ) ? get_field( 'page_hero_subtitle' ) : '';
	$harbor_image_id = function_exists( 'get_field' ) ? get_field( 'page_hero_image' ) : 0;

	get_template_part(
		'template-parts/page-hero',
		null,
		array(
			'title'    => get_the_title(),
			'subtitle' => $harbor_subtitle,
			'image_id' => $harbor_image_id ? $harbor_image_id : get_post_thumbnail_id(),
		)
	);

	// Section menu: the top-level parent and its child pages.
	$harbor_ancestors = get_post_ancestors( get_the_ID() );
	$harbor_top_id    = $harbor_ancestors ? end( $harbor_ancestors ) : get_the_ID();
	$harbor_children  = wp_list_pages(
		array(
			'child_of' => $harbor_top_id,
			'depth'    => 1,
			'title_li' => '',
			'echo'     => false,
		)
	);
	?>
	<div class="wrap page-layout<?php echo $harbor_children ? ' page-layout--with-nav' : ''; ?>">
		<article <?php post_class( 'entry-content' ); ?>>
			<?php the_content(); ?>
			<?php wp_link_pages(); ?>
		</article>

		<?php if ( $harbor_children ) : ?>
			<nav class="section-nav" aria-label="<?php esc_attr_e( 'In this section', 'harbor' ); ?>">
				<h2 class="section-nav__title"><a href="<?php echo esc_url( get_permalink( $harbor_top_id ) ); ?>"><?php echo esc_html( get_the_title( $harbor_top_id ) ); ?></a></h2>
				<ul><?php echo $harbor_children; // phpcs:ignore WordPress.Security.EscapeOutput -- core-generated menu markup. ?></ul>
			</nav>
		<?php endif; ?>
	</div>
	<?php
	// The page's sections (Part 4), full width under the content.
	// The page hero holds the h1, so sections start at h2.
	get_template_part( 'template-parts/page-sections' );
endwhile;

get_footer();
````





### Line by line



<ul>
<li>The hero image falls back to the page's featured image, so editors can use either.</li>
<li><code>get_post_ancestors()</code> returns parents from nearest to top, so <code>end()</code> gives the top parent; on a top-level page it is the page itself.</li>
<li><code>wp_list_pages()</code> returns core-generated, escaped markup; the comment tells code checkers this was a deliberate choice.</li>
<li>Breadcrumbs use <code>aria-current="page"</code> on the last item, which screen readers announce.</li>
<li><code>page-sections.php</code> after the layout renders any sections the editor added in the page's Sections box (Part 4), so every page, not only landing pages, can use every layout.</li>
</ul>

<blockquote>

<p><strong>SEO plugins and breadcrumbs</strong> Yoast SEO and Rank Math can output breadcrumbs with structured data. On a real project use one source: either the theme's function or the plugin's, not both.</p></blockquote>

wp-content/themes/harbor/assets/css/app.css (add)



````text
/* Page hero, inner pages, blog */
.wrap--narrow { width: min(760px, 100% - 32px); }
.breadcrumbs ol { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 12px; padding: 0; list-style: none; font-size: .9rem; }
.breadcrumbs li + li::before { content: "/"; margin-right: 6px; color: var(--muted); }
.page-hero { position: relative; padding: 48px 0; background: var(--soft); }
.page-hero--image { color: #fff; }
.page-hero--image .breadcrumbs a { color: #fff; }
.page-hero__image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.page-hero--image::after { content: ""; position: absolute; inset: 0; background: rgba(10, 20, 30, .55); }
.page-hero__inner { position: relative; z-index: 1; }
.page-hero__title { margin: 0; font-size: clamp(2rem, 5vw, 3rem); }
.page-layout { display: grid; gap: 40px; padding: 40px 0; }
.page-layout--with-nav { grid-template-columns: minmax(0, 1fr) 260px; }
.section-nav ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.section-nav .current_page_item > a { font-weight: 700; }
.category-filter ul { display: flex; flex-wrap: wrap; gap: 8px; margin: 32px 0 24px; padding: 0; list-style: none; }
.category-filter a { display: inline-block; padding: 6px 14px; border: 1px solid #ccd5df; border-radius: 999px; text-decoration: none; }
.category-filter a[aria-current="page"] { background: var(--brand); border-color: var(--brand); color: #fff; }
.post-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr)); gap: 24px; }
.card--featured { grid-column: 1 / -1; }
.card__media img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
.card__meta, .post-meta { color: var(--muted); font-size: .9rem; }
.post-header { padding: 40px 0 24px; }
.post-image { margin-top: 0; margin-bottom: 32px; }
.post-tags { display: flex; flex-wrap: wrap; gap: 8px; padding: 0; list-style: none; }
.author-box { display: flex; gap: 16px; margin-top: 40px; padding: 20px; border-radius: 12px; background: var(--soft); }
.related-posts { padding: 48px 0; }

@media (max-width: 800px) {
	.page-layout--with-nav { grid-template-columns: minmax(0, 1fr); }
}
````





### Build it



<ol>
<li>Build the <strong>Page hero</strong> group in ACF (table in Part 1) with its location rule, then create <code>page-hero.php</code>, the breadcrumbs function and the new <code>page.php</code>.</li>
<li>Create About (with child pages "Our story" and "Careers"), Pricing and Contact.</li>
<li>Give About a subtitle and an image; leave Pricing with neither.</li>
<li>Open "Our story": breadcrumbs read Home / About / Our story, and the section menu lists the About family.</li>
<li>Open Pricing: a plain hero, no section menu, no empty subtitle tag.</li>
</ol>

<p><strong>On your own:</strong> create <code>page-template/full-width.php</code> (Template Name: Full width) without the section menu and with a wider content area.</p>

<ul>
<li>
Every page shows the shared hero with breadcrumbs and title.
</li>
<li>
Subtitle and image appear only when filled; featured image works as a fallback.
</li>
<li>
Child pages show a section menu with the current page marked.
</li>
<li>
The page hero field group does not appear on landing pages.
</li>
</ul>

## Blog listing and archives

<p>The Posts page and category archives: hero, category filter, a featured first post, cards, pagination and empty states.</p>

<strong>You know this from Elementor</strong>

<p>This is the Archive template plus the Posts or Loop Grid widget in Elementor Pro. The query is not something you configure here: WordPress already ran it for the URL. Your template only loops over it, which is why pagination and category URLs work without extra code.</p>

wp-content/themes/harbor/home.php



````php
<?php
/**
 * Blog listing: the page chosen as "Posts page" in Settings > Reading.
 *
 * @package Harbor
 */

get_header();

$harbor_blog_id = (int) get_option( 'page_for_posts' );

get_template_part(
	'template-parts/page-hero',
	null,
	array(
		'title'    => $harbor_blog_id ? get_the_title( $harbor_blog_id ) : __( 'Blog', 'harbor' ),
		'subtitle' => ( $harbor_blog_id && function_exists( 'get_field' ) ) ? get_field( 'page_hero_subtitle', $harbor_blog_id ) : '',
	)
);

get_template_part( 'template-parts/post-list' );

get_footer();
````



wp-content/themes/harbor/archive.php



````php
<?php
/**
 * Category, tag, author and date archives for posts.
 *
 * @package Harbor
 */

get_header();

get_template_part(
	'template-parts/page-hero',
	null,
	array(
		'title'    => wp_strip_all_tags( get_the_archive_title() ),
		'subtitle' => wp_strip_all_tags( get_the_archive_description() ),
	)
);

get_template_part( 'template-parts/post-list' );

get_footer();
````



wp-content/themes/harbor/template-parts/post-list.php



````php
<?php
/**
 * The post list for the blog and archives: grid of cards, pagination, empty state.
 * The first post on page 1 of the blog is shown larger.
 *
 * @package Harbor
 */

global $wp_query;
?>
<div class="wrap">
	<?php get_template_part( 'template-parts/category-filter' ); ?>

	<?php if ( have_posts() ) : ?>
		<div class="post-grid">
			<?php
			while ( have_posts() ) :
				the_post();
				get_template_part(
					'template-parts/card',
					'post',
					array( 'featured' => ( is_home() && ! is_paged() && 0 === $wp_query->current_post ) )
				);
			endwhile;
			?>
		</div>
		<?php the_posts_pagination( array( 'mid_size' => 1 ) ); ?>
	<?php else : ?>
		<p class="empty-state"><?php esc_html_e( 'No articles here yet. Check back soon.', 'harbor' ); ?></p>
	<?php endif; ?>
</div>
````



wp-content/themes/harbor/template-parts/category-filter.php



````php
<?php
/**
 * Category links above the post list. "All" goes back to the blog page.
 *
 * @package Harbor
 */

$harbor_categories = get_categories( array( 'hide_empty' => true ) );
if ( count( $harbor_categories ) < 2 ) {
	return; // A filter with one choice is not a filter.
}

$harbor_blog_id = (int) get_option( 'page_for_posts' );
$harbor_all_url = $harbor_blog_id ? get_permalink( $harbor_blog_id ) : home_url( '/' );
$harbor_current = is_category() ? get_queried_object_id() : 0;
?>
<nav class="category-filter" aria-label="<?php esc_attr_e( 'Categories', 'harbor' ); ?>">
	<ul>
		<li><a href="<?php echo esc_url( $harbor_all_url ); ?>"<?php echo $harbor_current ? '' : ' aria-current="page"'; ?>><?php esc_html_e( 'All', 'harbor' ); ?></a></li>
		<?php foreach ( $harbor_categories as $harbor_cat ) : ?>
			<li><a href="<?php echo esc_url( get_category_link( $harbor_cat ) ); ?>"<?php echo ( $harbor_current === $harbor_cat->term_id ) ? ' aria-current="page"' : ''; ?>><?php echo esc_html( $harbor_cat->name ); ?></a></li>
		<?php endforeach; ?>
	</ul>
</nav>
````



wp-content/themes/harbor/template-parts/card-post.php



````php
<?php
/**
 * Post card. Arguments ($args): featured (bool), heading ('h2' or 'h3').
 *
 * @package Harbor
 */

$harbor_featured = ! empty( $args['featured'] );
$harbor_heading  = ( isset( $args['heading'] ) && 'h3' === $args['heading'] ) ? 'h3' : 'h2';
?>
<article <?php post_class( $harbor_featured ? 'card card--post card--featured' : 'card card--post' ); ?>>
	<?php if ( has_post_thumbnail() ) : ?>
		<a class="card__media" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
			<?php the_post_thumbnail( $harbor_featured ? 'large' : 'medium_large' ); ?>
		</a>
	<?php endif; ?>
	<div class="card__body">
		<p class="card__meta">
			<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
			&middot; <?php echo esc_html( harbor_reading_time() ); ?>
		</p>
		<<?php echo tag_escape( $harbor_heading ); ?> class="card__title">
			<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
		</<?php echo tag_escape( $harbor_heading ); ?>>
		<p class="card__excerpt"><?php echo esc_html( wp_trim_words( get_the_excerpt(), $harbor_featured ? 40 : 22 ) ); ?></p>
	</div>
</article>
````





### Line by line



<ul>
<li><code>get_template_part( 'template-parts/card', 'post' )</code> loads <code>card-post.php</code>; the second argument is the "slug" suffix.</li>
<li><code>$wp_query-&gt;current_post</code> is the position in the main loop (starting at 0), used to make only the first post on page 1 a featured card.</li>
<li>The image link has <code>tabindex="-1"</code> and <code>aria-hidden="true"</code> because the title link goes to the same place: keyboard and screen-reader users get one link per card, not two.</li>
<li>The <code>get_the_archive_title_prefix</code> filter in <code>template-tags.php</code> removes "Category:" so archive titles read "Yoga", not "Category: Yoga".</li>
<li>Posts per page is set in <strong>Settings &rsaquo; Reading</strong>. If you need a different number for the blog only, change it with <code>pre_get_posts</code> (Lesson 4), never with a second query in the template.</li>
</ul>


### Build it



<ol>
<li>Create the five files above.</li>
<li>Add 12 posts in three categories (Training, Nutrition, Studio news), most with featured images, one without.</li>
<li>Set "Blog pages show at most" to 7 in <strong>Settings &rsaquo; Reading</strong>: one featured card plus a grid of six.</li>
<li>Check page 2 of the blog: no featured card, pagination works.</li>
<li>Click a category: the filter marks it as current and the hero shows the category name and description.</li>
<li>Visit an empty tag archive: the empty-state message shows.</li>
</ol>

<p><strong>On your own:</strong> create <code>search.php</code> that reuses the hero (title "Search results for ..." with <code>get_search_query()</code>, escaped) and <code>post-list.php</code>.</p>

<ul>
<li>
Blog page shows the hero, category filter, featured first post, card grid and pagination.
</li>
<li>
Category archives reuse the same list with the category title and description.
</li>
<li>
Posts without featured images still render a tidy card.
</li>
<li>
Empty archive shows the empty-state message.
</li>
</ul>

## Blog details

<p>A complete article page: header, featured image, content, tags, author box, previous and next, related posts and comments.</p>

<strong>You know this from Elementor</strong>

<p>The Single Post template in Elementor Pro: Post Title, Post Info, Featured Image, Post Content, Author Box, Post Navigation and Posts widgets. Each of those widgets is a function call here, and you choose what is escaped and when each part shows.</p>

wp-content/themes/harbor/single.php



````php
<?php
/**
 * Blog details: header, featured image, content, tags, author, navigation,
 * related posts and comments.
 *
 * @package Harbor
 */

get_header();

while ( have_posts() ) :
	the_post();

	$harbor_subtitle   = function_exists( 'get_field' ) ? get_field( 'post_subtitle' ) : '';
	$harbor_categories = get_the_category();
	$harbor_updated    = get_the_modified_date( 'U' ) > get_the_date( 'U' ) + DAY_IN_SECONDS;
	?>
	<article <?php post_class( 'single-post' ); ?>>
		<header class="wrap wrap--narrow post-header">
			<?php harbor_breadcrumbs(); ?>

			<?php if ( $harbor_categories ) : ?>
				<a class="post-category" href="<?php echo esc_url( get_category_link( $harbor_categories[0] ) ); ?>"><?php echo esc_html( $harbor_categories[0]->name ); ?></a>
			<?php endif; ?>

			<h1 class="post-title"><?php the_title(); ?></h1>

			<?php if ( $harbor_subtitle ) : ?>
				<p class="post-subtitle"><?php echo esc_html( $harbor_subtitle ); ?></p>
			<?php endif; ?>

			<p class="post-meta">
				<?php
				printf(
					/* translators: 1: author name, 2: publish date, 3: reading time. */
					esc_html__( 'By %1$s on %2$s, %3$s', 'harbor' ),
					esc_html( get_the_author() ),
					'<time datetime="' . esc_attr( get_the_date( 'c' ) ) . '">' . esc_html( get_the_date() ) . '</time>',
					esc_html( harbor_reading_time() )
				);
				if ( $harbor_updated ) {
					echo ' &middot; ';
					/* translators: %s: last updated date. */
					printf( esc_html__( 'Updated %s', 'harbor' ), esc_html( get_the_modified_date() ) );
				}
				?>
			</p>
		</header>

		<?php if ( has_post_thumbnail() ) : ?>
			<figure class="wrap post-image">
				<?php the_post_thumbnail( 'large' ); ?>
				<?php if ( get_the_post_thumbnail_caption() ) : ?>
					<figcaption><?php the_post_thumbnail_caption(); ?></figcaption>
				<?php endif; ?>
			</figure>
		<?php endif; ?>

		<div class="wrap wrap--narrow entry-content">
			<?php the_content(); ?>
			<?php wp_link_pages(); ?>
			<?php the_tags( '<ul class="post-tags"><li>', '</li><li>', '</li></ul>' ); ?>
		</div>

		<aside class="wrap wrap--narrow author-box" aria-label="<?php esc_attr_e( 'About the author', 'harbor' ); ?>">
			<?php echo get_avatar( get_the_author_meta( 'ID' ), 72 ); ?>
			<div>
				<p class="author-box__name"><?php echo esc_html( get_the_author() ); ?></p>
				<?php if ( get_the_author_meta( 'description' ) ) : ?>
					<p><?php echo esc_html( get_the_author_meta( 'description' ) ); ?></p>
				<?php endif; ?>
				<a href="<?php echo esc_url( get_author_posts_url( get_the_author_meta( 'ID' ) ) ); ?>"><?php esc_html_e( 'More articles by this author', 'harbor' ); ?></a>
			</div>
		</aside>
	</article>

	<div class="wrap wrap--narrow">
		<?php
		the_post_navigation(
			array(
				'prev_text' => '<span class="nav-label">' . esc_html__( 'Previous', 'harbor' ) . '</span> %title',
				'next_text' => '<span class="nav-label">' . esc_html__( 'Next', 'harbor' ) . '</span> %title',
			)
		);
		?>
	</div>

	<?php get_template_part( 'template-parts/related-posts' ); ?>

	<?php if ( comments_open() || get_comments_number() ) : ?>
		<div class="wrap wrap--narrow"><?php comments_template(); ?></div>
	<?php endif; ?>
	<?php
endwhile;

get_footer();
````



wp-content/themes/harbor/template-parts/related-posts.php



````php
<?php
/**
 * Related posts: the editor's choice (post_related field) or, if empty,
 * the latest posts from the same categories.
 *
 * @package Harbor
 */

$harbor_manual = function_exists( 'get_field' ) ? get_field( 'post_related' ) : array();

$harbor_args = array(
	'post_type'           => 'post',
	'posts_per_page'      => 3,
	'post__not_in'        => array( get_the_ID() ),
	'ignore_sticky_posts' => true,
	'no_found_rows'       => true, // No pagination here, so skip counting rows.
);

if ( $harbor_manual ) {
	$harbor_args['post__in'] = array_map( 'absint', (array) $harbor_manual );
	$harbor_args['orderby']  = 'post__in'; // Keep the editor's order.
} else {
	$harbor_args['category__in'] = wp_get_post_categories( get_the_ID() );
}

$harbor_related = new WP_Query( $harbor_args );

if ( ! $harbor_related->have_posts() ) {
	return;
}
?>
<section class="wrap related-posts" aria-labelledby="related-title">
	<h2 id="related-title"><?php esc_html_e( 'Keep reading', 'harbor' ); ?></h2>
	<div class="post-grid">
		<?php
		while ( $harbor_related->have_posts() ) :
			$harbor_related->the_post();
			get_template_part( 'template-parts/card', 'post', array( 'heading' => 'h3' ) );
		endwhile;
		wp_reset_postdata();
		?>
	</div>
</section>
````





### Line by line



<ul>
<li><code>esc_html__()</code> escapes the translatable sentence; the <code>&lt;time&gt;</code> element is built from escaped parts, then inserted by <code>printf()</code>. This is the safe way to put markup into a translated string.</li>
<li>The "Updated" date shows only when the post changed more than a day after publishing, so typo fixes on the same day do not count.</li>
<li>The related posts use the editor's <code>post_related</code> choice first (<code>orderby =&gt; post__in</code> keeps their order), otherwise the same categories. <code>no_found_rows</code> skips the counting query because there is no pagination.</li>
<li><code>wp_reset_postdata()</code> after the related loop restores the main post, so <code>comments_template()</code> below shows comments for the article, not for the last related post.</li>
<li>WordPress (6.3 and later) adds <code>fetchpriority="high"</code> to the first large image on its own; the featured image here gets it without extra code.</li>
</ul>


### Build it



<ol>
<li>Build the <strong>Post</strong> field group in ACF (table in Part 1), then create <code>single.php</code> and <code>related-posts.php</code>.</li>
<li>Open a post: breadcrumbs (Home / Blog / title), category link, title, subtitle, meta line, image with caption, content, tags, author box.</li>
<li>Fill your user's biography in <strong>Users &rsaquo; Profile</strong> and check the author box.</li>
<li>Choose two related posts in <code>post_related</code> on one article; leave another empty and check it falls back to the same category.</li>
<li>Edit an old post and check the "Updated" note appears.</li>
<li>Turn comments on for one post and leave a test comment: it shows under the right article.</li>
</ol>

<p><strong>On your own:</strong> add a table of contents built from the <code>h2</code> headings with a <code>the_content</code> filter that adds <code>id</code> attributes (only on single posts, only in the main loop).</p>


### Check the AI



<p>Add related posts under single.php and make a blog listing page template with pagination.</p>

AI answer



````php
<?php
// single.php: related posts under the article
$cats = get_the_category();
query_posts( 'cat=' . $cats[0]->term_id . '&posts_per_page=3' );
while ( have_posts() ) : the_post(); ?>
	<div class="related">
		<img src="<?php echo get_the_post_thumbnail_url(); ?>">
		<h3><?php the_title(); ?></h3>
		<?php the_excerpt(); ?>
	</div>
<?php endwhile; ?>

<?php
// blog listing page template
$page = $_GET['page'];
$posts = new WP_Query( array( 'posts_per_page' => 9, 'paged' => $page ) );
````



<details><summary>Show the problems (6)</summary>

<ol>
<li><strong><code>query_posts()</code></strong> replaces the main query: comments, the post navigation and anything after it now belong to the wrong post. Use a new <code>WP_Query</code>.</li>
<li><strong>No <code>wp_reset_postdata()</code></strong> (and <code>query_posts</code> would need <code>wp_reset_query()</code>), so later template tags use the last related post.</li>
<li><strong>The current post is not excluded</strong>, so an article recommends itself; <code>$cats[0]</code> fails when there are no categories.</li>
<li><strong>Image URL printed unescaped, without alt text, and even when there is no image</strong> (an empty <code>src</code>).</li>
<li><strong>A page template for the blog</strong> runs a second query, while WordPress already has the Posts page and <code>home.php</code>; pagination of custom queries on pages is a known source of 404s.</li>
<li><strong><code>$_GET['page']</code> used directly</strong>: wrong variable (WordPress uses <code>paged</code> through <code>get_query_var()</code>), unsanitized, and a warning when it is missing.</li>
</ol>

<p>The corrected versions are <code>related-posts.php</code> and <code>home.php</code> above.</p>
</details>

<ul>
<li>
Single post shows every part listed in step 2, each only when it has content.
</li>
<li>
Related posts use the editor's choice, fall back to the category, and never include the current post.
</li>
<li>
Comments belong to the article after the related posts loop.
</li>
<li>
Meta line is translatable and escaped (no raw HTML in the translation string except through printf).
</li>
</ul>

## Final checklist for all templates

<table>
<thead><tr><th>Check</th><th>How</th></tr></thead>
<tbody>
<tr><td>Escaping</td><td>Search your templates for <code>echo</code>: every value is wrapped in an escaping function or is core markup you chose on purpose</td></tr>
<tr><td>Empty values</td><td>Empty every field and setting once: no empty tags, links or headings remain</td></tr>
<tr><td>No engine</td><td>Deactivate ACF PRO or SCF on a copy of the site: header, footer, pages and blog still render (sections and settings disappear)</td></tr>
<tr><td>Headings</td><td>One <code>h1</code> per page; sections and cards use <code>h2</code> and <code>h3</code> in order</td></tr>
<tr><td>Keyboard</td><td>Skip link, menu, dropdowns, mobile toggle, cards, pagination and footer reachable with Tab and visibly focused</td></tr>
<tr><td>Phone width</td><td>375 px and 320 px: no sideways scrolling; hero, grids and footer stack</td></tr>
<tr><td>Queries</td><td>Query Monitor on the blog and a single post: no duplicate queries; only the related posts add one</td></tr>
<tr><td>Sections</td><td>Every file in <code>template-parts/sections/</code> starts with its <code>get_sub_field()</code> block and an early return; empty a section's required field: the section disappears. The field groups are in <code>acf-json/</code></td></tr>
<tr><td>Global sections</td><td>Change the global call to action once: every page that uses it updates; pages set to custom or "Nothing" do not</td></tr>
<tr><td>Hierarchy</td><td>Query Monitor's "Template" panel shows the expected file on each page type</td></tr>
</tbody>
</table>

<p><strong>Explain it out loud (no notes, no AI):</strong> why <code>home.php</code> is not the home page; why <code>front-page.php</code> must render the landing sections itself; why the header uses core's custom logo instead of a field; what <code>wp_reset_postdata()</code> protects in <code>single.php</code>.</p>

## Sources

<a href="https://developer.wordpress.org/themes/basics/template-hierarchy/">Template hierarchy
front-page.php, home.php, page.php, single.php, archive.php.
</a>
<a href="https://developer.wordpress.org/themes/functionality/custom-logo/">Custom logo
add_theme_support and the_custom_logo.
</a>
<a href="https://developer.wordpress.org/reference/functions/wp_nav_menu/">wp_nav_menu()
theme_location, container, fallback_cb.
</a>
<a href="https://developer.wordpress.org/reference/functions/wp_enqueue_script/">wp_enqueue_script()
in_footer and the defer strategy.
</a>
<a href="https://developer.wordpress.org/reference/functions/the_post_navigation/">the_post_navigation()
Previous and next links.
</a>
<a href="https://developer.wordpress.org/reference/hooks/get_the_archive_title_prefix/">get_the_archive_title_prefix
Removing "Category:" from titles.
</a>
<a href="https://www.advancedcustomfields.com/resources/link/">ACF link field
The url, title and target array.
</a>
<a href="https://www.advancedcustomfields.com/resources/get_row_index/">get_row_index()
Row position inside have_rows.
</a>
