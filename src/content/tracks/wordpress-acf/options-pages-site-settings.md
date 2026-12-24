---
title: "Options pages: site settings"
description: "Create one Theme Settings page for contact details, social links, footer text and an announcement bar, and use them in the header and footer."
order: 12
section: "Phase 2: Repeater, options and flexible content"
minutes: 11
level: "Intermediate"
---

<em>30 min &middot; Learn</em> <b>Global values</b> Options pages, reading with <code>'option'</code>, storage.

<em>60 min &middot; Guided</em> <b>Build Theme Settings</b> Register the page, add fields, update header and footer.

<em>40 min &middot; Alone</em> <b>Opening hours</b> Add a repeater of opening hours to the footer.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Review an AI options page.

<strong>You know this from HTML, CSS and JS</strong>

<p>When a phone number changes on a static site, you find and replace it in every file. An options page stores it once and every template reads it from there. It works like a CSS custom property, for content: define once, use everywhere.</p>

<strong>You know this from Elementor</strong>

<p>In Elementor you set global colours, fonts and the site logo once in <strong>Theme Settings</strong>, and every page uses them. With <strong>Elementor Pro</strong> you also build a header and footer in the <strong>Theme Builder</strong> and type the phone number there once. An ACF options page plays both roles for content: the client edits the phone, email and announcement in one admin screen, and your <code>header.php</code> and <code>footer.php</code> read those values on every page. Elementor Pro dynamic tags can also read ACF option fields; whether that works the same with SCF was not verified for this course.</p>

## Learn

## 1 Registering the options page

<p>An <strong>options page</strong> is an admin screen that holds field values for the whole site instead of one post. You register it in PHP with <code>acf_add_options_page()</code>. The ACF docs advise calling it on the <code>acf/init</code> action, which fires when the engine is ready. ACF PRO 6.2 also added a way to create options pages in the admin; Harbor registers it in code so the page lives in the theme and in Git.</p>

wp-content/themes/harbor/inc/acf-setup.php (add at the end)


````php
/**
 * Theme Settings options page (ACF PRO or SCF).
 */
function harbor_register_options_page() {
	if ( ! function_exists( 'acf_add_options_page' ) ) {
		return; // Free ACF: no options pages.
	}

	acf_add_options_page(
		array(
			'page_title' => __( 'Theme Settings', 'harbor' ),
			'menu_title' => __( 'Theme Settings', 'harbor' ),
			'menu_slug'  => 'theme-general-settings',
			'capability' => 'manage_options',
			'icon_url'   => 'dashicons-admin-generic',
			'redirect'   => false,
		)
	);
}
add_action( 'acf/init', 'harbor_register_options_page' );
````


<p><code>page_title</code> is the heading on the screen and <code>menu_title</code> the label in the admin menu. <code>menu_slug</code> is the page's ID in the URL (<code>admin.php?page=theme-general-settings</code>); the field group's location rule uses it. <code>capability</code> decides who sees the page. The default is <code>edit_posts</code>, which Contributors and Authors also have, so set it on purpose: <code>manage_options</code> means Administrators only. If Harbor's Editors should manage the announcement bar, use <code>edit_others_posts</code> instead. <code>redirect</code> set to <code>false</code> keeps this page as its own screen; <code>true</code> (the default) makes a parent page jump to its first child page. <code>function_exists()</code> stops a fatal error if someone switches to free ACF.</p>

## 2 The Theme Settings field group

<table>
<thead><tr><th>Field name</th><th>Type</th><th>Notes</th></tr></thead>
<tbody>
<tr><td><code>site_phone</code></td><td>Text</td><td>As people should read it: <code>+44 20 7946 0000</code></td></tr>
<tr><td><code>site_email</code></td><td>Email</td><td>ACF checks the format on save</td></tr>
<tr><td><code>site_address</code></td><td>Textarea</td><td>New Lines: No Formatting (you format it in PHP)</td></tr>
<tr><td><code>site_social</code></td><td>Repeater</td><td><code>social_network</code> select (instagram, facebook, youtube, tiktok), <code>social_url</code> URL</td></tr>
<tr><td><code>site_footer_text</code></td><td>Text</td><td>One line under the footer menu</td></tr>
<tr><td><code>site_announcement</code></td><td>Group</td><td><code>enabled</code> true/false, <code>text</code> text, <code>link</code> link (return format Link Array)</td></tr>
</tbody>
</table>

<p>Location rule: <strong>Options Page</strong> is equal to <strong>Theme Settings</strong>. A <strong>Group</strong> field (available in free ACF too) bundles sub fields under one name; <code>get_field( 'site_announcement', 'option' )</code> returns an array like <code>array( 'enabled' =&gt; true, 'text' =&gt; '...', 'link' =&gt; array( 'url' =&gt; ..., 'title' =&gt; ..., 'target' =&gt; ... ) )</code>.</p>

<p><strong>Reading values.</strong> The second argument of <code>get_field()</code> says where to read from. For an options page it is the string <code>'option'</code>: <code>get_field( 'site_phone', 'option' )</code>. A small helper keeps templates short and safe when the engine is off:</p>

wp-content/themes/harbor/functions.php


````php
/**
 * Read one value from the Theme Settings options page.
 *
 * @param string $name Field name, for example 'site_phone'.
 * @return mixed Field value, or null without an engine.
 */
function harbor_get_setting( $name ) {
	if ( ! function_exists( 'get_field' ) ) {
		return null;
	}
	return get_field( $name, 'option' );
}
````


## 3 Header and footer from settings

<p>The announcement bar goes in <code>header.php</code>, right after the skip link and before <code>&lt;header class="site-header"&gt;</code>. It shows only when the editor switched it on and wrote a text.</p>

wp-content/themes/harbor/header.php


````php
<?php
$announcement = harbor_get_setting( 'site_announcement' );
if ( ! empty( $announcement['enabled'] ) && ! empty( $announcement['text'] ) ) :
	$link = ! empty( $announcement['link']['url'] ) ? $announcement['link'] : null;
	?>
	<div class="announcement-bar" role="region" aria-label="<?php esc_attr_e( 'Announcement', 'harbor' ); ?>">
		<div class="wrap">
			<p>
				<?php echo esc_html( $announcement['text'] ); ?>
				<?php if ( $link ) : ?>
					<a href="<?php echo esc_url( $link['url'] ); ?>"<?php echo ( '_blank' === $link['target'] ) ? ' target="_blank" rel="noopener"' : ''; ?>>
						<?php echo esc_html( $link['title'] ? $link['title'] : __( 'Read more', 'harbor' ) ); ?>
					</a>
				<?php endif; ?>
			</p>
		</div>
	</div>
<?php endif; ?>
````


<p><strong>What this prints.</strong> The bar when it is switched on, with a text and a link that opens in the same tab. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="announcement-bar" role="region" aria-label="Announcement">
	<div class="wrap">
		<p>
			Summer open day on 12 July: bring a friend for free.
			<a href="/events/">
				See the events
			</a>
		</p>
	</div>
</div>
````



````text
.announcement-bar {
	padding: 10px 0;
	background: var(--brand);
	color: #fff;
	font-size: .95rem;
	text-align: center;
}

.announcement-bar p {
	margin: 0;
}

.announcement-bar a {
	margin-left: 8px;
	color: #fff;
	font-weight: 700;
}
````


<p><code>empty()</code> does not warn when the array or key is missing, so this is safe before the editor saves anything. The link field returns an array with <code>url</code>, <code>title</code> and <code>target</code>; the code checks the URL, falls back to "Read more" when the title is empty, and adds <code>rel="noopener"</code> when the link opens a new tab.</p>

<p>In <code>footer.php</code>, replace the static paragraph with the contact details:</p>

wp-content/themes/harbor/footer.php (inside .wrap, after the menu)


````php
<?php
$phone       = harbor_get_setting( 'site_phone' );
$email       = harbor_get_setting( 'site_email' );
$address     = harbor_get_setting( 'site_address' );
$social      = harbor_get_setting( 'site_social' );
$footer_text = harbor_get_setting( 'site_footer_text' );
$networks    = array(
	'instagram' => 'Instagram',
	'facebook'  => 'Facebook',
	'youtube'   => 'YouTube',
	'tiktok'    => 'TikTok',
);
?>
<?php if ( $phone || $email || $address ) : ?>
	<address class="site-contact">
		<?php if ( $address ) : ?>
			<p><?php echo nl2br( esc_html( $address ) ); ?></p>
		<?php endif; ?>
		<?php if ( $phone ) : ?>
			<p><a href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $phone ) ); ?>"><?php echo esc_html( $phone ); ?></a></p>
		<?php endif; ?>
		<?php if ( $email && is_email( $email ) ) : ?>
			<p><a href="<?php echo esc_url( 'mailto:' . antispambot( $email ) ); ?>"><?php echo esc_html( antispambot( $email ) ); ?></a></p>
		<?php endif; ?>
	</address>
<?php endif; ?>

<?php if ( $social ) : ?>
	<ul class="social-links">
		<?php foreach ( $social as $item ) : ?>
			<?php if ( ! empty( $item['social_url'] ) && isset( $networks[ $item['social_network'] ] ) ) : ?>
				<li><a href="<?php echo esc_url( $item['social_url'] ); ?>" rel="me noopener"><?php echo esc_html( $networks[ $item['social_network'] ] ); ?></a></li>
			<?php endif; ?>
		<?php endforeach; ?>
	</ul>
<?php endif; ?>

<p>&copy; <?php echo esc_html( wp_date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?><?php echo $footer_text ? ' &middot; ' . esc_html( $footer_text ) : ''; ?></p>
````


<p><strong>What this prints.</strong> The footer details for a two-line address, a phone number, an email (two of its characters encoded by <code>antispambot()</code>, as in the real page source) and two social links, inside the footer's <code>.wrap</code>. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<address class="site-contact">
		<p>12 Quay Street<br />
Bristol BS1 4DJ</p>
		<p><a href="tel:+442079460000">+44 20 7946 0000</a></p>
		<p><a href="mailto:&#104;ello&#64;harborfitness.test">&#104;ello&#64;harborfitness.test</a></p>
	</address>

	<ul class="social-links">
		<li><a href="https://www.instagram.com/harborfitness" rel="me noopener">Instagram</a></li>
		<li><a href="https://www.youtube.com/@harborfitness" rel="me noopener">YouTube</a></li>
	</ul>

	<p>&copy; 2026 Harbor Fitness &middot; Train by the water</p>
</div>
````



````text
.wrap {
	padding: 32px 0;
	color: var(--muted);
}

.site-contact {
	font-style: normal;
}

.site-contact p {
	margin: 0 0 6px;
}

.social-links {
	display: flex;
	gap: 16px;
	margin: 16px 0;
	padding: 0;
	list-style: none;
}

.social-links a {
	font-weight: 700;
}
````


<p>The <code>tel:</code> link keeps only digits and <code>+</code>, because spaces and brackets are for humans; <code>esc_url()</code> accepts <code>tel:</code> and <code>mailto:</code> links. <code>antispambot()</code> is a WordPress function that turns characters of the address into HTML entities, so simple spam bots that scan the page source find no plain address; browsers still show and use it normally. The pattern <code>esc_url( 'mailto:' . antispambot( $email ) )</code> follows the example on its developer.wordpress.org page. <code>nl2br( esc_html( ... ) )</code> escapes first, then turns line breaks into <code>&lt;br&gt;</code>. The social list skips rows without a URL and only shows networks from the allowed list.</p>

## 4 Where option values live

<p>The ACF docs say options page values are saved in the <code>wp_options</code> table. With the default <code>post_id</code> of <code>'options'</code>, each field becomes an option named with an <code>options_</code> prefix, plus an underscore version holding the field key:</p>

<table>
<thead><tr><th>option_name</th><th>option_value</th></tr></thead>
<tbody>
<tr><td><code>options_site_phone</code></td><td><code>+44 20 7946 0000</code></td></tr>
<tr><td><code>_options_site_phone</code></td><td>the field key</td></tr>
<tr><td><code>options_site_social</code></td><td>the row count, like a repeater on a post</td></tr>
<tr><td><code>options_site_social_0_social_url</code></td><td>the first social URL</td></tr>
<tr><td><code>options_site_announcement_text</code></td><td>group sub fields are stored as <code>{group}_{sub field}</code></td></tr>
</tbody>
</table>

<p>Confirm the names in your database tool. This is why <code>get_option( 'site_phone' )</code> returns nothing: the option is not called that. Always read through <code>get_field( ..., 'option' )</code>, which also formats the value (link arrays, true/false as booleans).</p>

## Build it on Harbor Fitness

<ol>
<li>Add <code>harbor_register_options_page()</code> to <code>inc/acf-setup.php</code>. Reload the admin: a <strong>Theme Settings</strong> item appears in the left menu.</li>
<li>Go to <strong>ACF &rsaquo; Field Groups &rsaquo; Add New</strong>. Title "Site settings". Add the six fields from the table. Inside <code>site_social</code> add the two sub fields; inside <code>site_announcement</code> add <code>enabled</code>, <code>text</code> and <code>link</code>.</li>
<li>Set the location rule to <strong>Options Page &rsaquo; is equal to &rsaquo; Theme Settings</strong>. Save. Check that <code>acf-json/</code> has a new file and that the group key matches <code>group_harbor_settings</code> (use your Lesson 9 method for fixed keys).</li>
<li>Open <strong>Theme Settings</strong>, fill in a phone with spaces, an email, a two-line address, two social links, a footer text and an announcement with a link. Leave <code>enabled</code> off. Update.</li>
<li>Add <code>harbor_get_setting()</code> to <code>functions.php</code>.</li>
<li>Add the announcement bar to <code>header.php</code>. View the site: no bar yet. Switch <code>enabled</code> on, update, reload: the bar appears on every page.</li>
<li>Update <code>footer.php</code>. Reload and view the page source (<kbd>Ctrl</kbd>+<kbd>U</kbd>): the email in the source is made of entities, the phone link has no spaces.</li>
<li>Clear the phone field and update: the footer shows no empty link. Then add the settings to your Git commit.</li>
</ol>

<p><strong>On your own:</strong> add a <code>site_hours</code> repeater (outside the course spec; name it with the <code>site_</code> prefix) with a day label and an hours text, and print it in the footer as a definition list (<code>&lt;dl&gt;</code>), with an empty state that prints nothing.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Add an ACF options page called Theme Settings to my theme and show the phone and email from it in the footer.</p>

AI answer


````php
// functions.php
add_action( 'init', function () {
	acf_add_options_page( array(
		'page_title' => 'Theme Settings',
		'menu_slug'  => 'theme-general-settings',
	) );
} );

// footer.php
<p>Call us: <a href="tel:<?php echo get_option( 'site_phone' ); ?>"><?php the_field( 'site_phone' ); ?></a></p>
<p><a href="mailto:<?php echo get_field( 'site_email', 'option' ); ?>">Email us</a></p>
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Wrong hook and no engine check.</strong> The ACF docs advise <code>acf/init</code>. Without <code>function_exists( 'acf_add_options_page' )</code> the site has a fatal error on free ACF or with the engine off.</li>
<li><strong>Default capability.</strong> No <code>capability</code> means <code>edit_posts</code>: Contributors can change the site phone number.</li>
<li><strong>Wrong storage assumption.</strong> <code>get_option( 'site_phone' )</code> returns false; the value is stored as <code>options_site_phone</code>. Use <code>get_field( 'site_phone', 'option' )</code>.</li>
<li><strong>Missing <code>'option'</code>.</strong> <code>the_field( 'site_phone' )</code> reads from the current post, so it prints nothing on most pages.</li>
<li><strong>No escaping, no empty check, no spam protection.</strong> Values go into <code>href</code> unescaped, empty values print broken links, and the email is in plain text. Use <code>esc_url()</code>, <code>esc_html()</code>, <code>antispambot()</code> and <code>if</code> checks. Strings are not translatable either.</li>
</ol>

<p><strong>Fixed version:</strong> the <code>harbor_register_options_page()</code> function from this lesson, plus:</p>
corrected footer.php

````php
<?php
$phone = harbor_get_setting( 'site_phone' );
$email = harbor_get_setting( 'site_email' );

if ( $phone ) {
	printf(
		'<p>%s <a href="%s">%s</a></p>',
		esc_html__( 'Call us:', 'harbor' ),
		esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $phone ) ),
		esc_html( $phone )
	);
}
if ( $email && is_email( $email ) ) {
	printf(
		'<p><a href="%s">%s</a></p>',
		esc_url( 'mailto:' . antispambot( $email ) ),
		esc_html__( 'Email us', 'harbor' )
	);
}
````

</details>

## Common mistakes

<ul>
<li><b>Forgetting <code>'option'</code>.</b> Without the second argument, <code>get_field()</code> reads from the current post and returns nothing. The field group appears fine in the admin, so this one is easy to miss.</li>
<li><b>Leaving the default capability.</b> <code>edit_posts</code> is a low bar. Decide who should edit site-wide settings and set the capability on purpose.</li>
<li><b>Calling <code>acf_add_options_page()</code> too late.</b> The ACF docs say it must run before <code>admin_menu</code> (priority 99). <code>acf/init</code> is safe; a call inside a template is not.</li>
<li><b>Textarea double formatting.</b> If <code>site_address</code> has New Lines set to "Automatically add &lt;br&gt;", the value already contains HTML and <code>esc_html()</code> prints the tags as text. Set No Formatting and format in PHP.</li>
</ul>

## Self-check

<details><summary>Why register the options page on <code>acf/init</code> instead of <code>init</code>?</summary>
<code>acf/init</code> fires when the engine has loaded, so its functions exist. The ACF docs recommend it, and it runs early enough, before the admin menu is built.
</details>

<details><summary>Where is <code>site_footer_text</code> stored and how do you read it?</summary>
In <code>wp_options</code>, as <code>options_site_footer_text</code> (with the default options page settings). Read it with <code>get_field( 'site_footer_text', 'option' )</code>, never with <code>get_option( 'site_footer_text' )</code>.
</details>

<details><summary>What does <code>antispambot()</code> do, and does it make the email secret?</summary>
It encodes characters of the address as HTML entities, so bots that read raw HTML for plain addresses miss it. It does not make it secret: browsers decode it and any smarter scraper can too. It is a cheap extra layer.
</details>

<details><summary>Why does the announcement check both <code>enabled</code> and <code>text</code>?</summary>
An editor might switch it on and forget the text, which would print an empty coloured bar. Checking both gives a clean empty state.
</details>

## Tasks

<ul>
<li>
A Theme Settings page with slug <code>theme-general-settings</code> appears for Administrators only.
</li>
<li>
The footer shows address, a working <code>tel:</code> link, an encoded email link and the social links from the settings.
</li>
<li>
The announcement bar appears only when enabled and when text is filled in.
</li>
<li>
You found the <code>options_site_*</code> rows in <code>wp_options</code>.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> A non-developer can change the phone number and the announcement in one screen, every page updates, and empty fields never leave broken links.</p></blockquote>

I finished Lesson 12
