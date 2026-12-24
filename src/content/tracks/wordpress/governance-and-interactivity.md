---
title: "Governance and interactivity"
description: "Restrict the editor, ship patterns and styles, load assets only where needed, and build a slider and an FAQ block."
order: 34
section: "Module 9: ACF Blocks and the hybrid approach"
minutes: 14
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Governance tools</b> Allowed blocks, locks, patterns, categories, styles.

<em>Hour 2 · Guided</em> <b>Lock down the editor</b> Filter blocks, lock a template, add a pattern.

<em>Hour 3 · Build alone</em> <b>Slider + FAQ blocks</b> Swiper via npm; FAQ with JSON-LD.

<em>Hour 4 · Review</em> <b>Test as an editor</b> Log in as an Editor and try to break it.

## Senior HTML developer fast-track

<p>Lesson 34 shares <strong>Day 20</strong> of the 30-day plan with Lesson 33. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Slider and accordion front-end behaviour.</p>

<strong>Spend your time on</strong> 

<p>Governing the editor: allowed blocks, locked templates, per-block assets, and structured data for FAQs.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Design-system governance</td><td>allowed_block_types_all and locked templates</td></tr><tr><td>Code-splitting per component</td><td>Block-level style/script handles</td></tr><tr><td>Third-party slider via npm</td><td>Bundled locally (for example Swiper), not a CDN</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Restrict a page type to six approved blocks and prove unapproved blocks cannot be inserted.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=restrict+gutenberg+blocks+wordpress+allowed+blocks">Restrict Gutenberg blocks</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+block+patterns+acf+blocks">Block patterns with ACF</a></li><li><a href="https://www.youtube.com/results?search_query=swiper+js+wordpress+tutorial">Swiper slider in WordPress</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Allowing only approved blocks

<p>By default an editor can insert every block from core and every plugin: dozens of options, many of which break your design. The <code>allowed_block_types_all</code> filter lets you return the exact list. It receives the current list (<code>true</code> means “all”) and a <code>WP_Block_Editor_Context</code> object that tells you which post type is being edited.</p>

inc/editor-governance.php (required from functions.php)


````php
<?php
/**
 * Limit which blocks editors can insert, per post type.
 *
 * @param bool|string[]            $allowed_blocks Current allowed list (true = all).
 * @param WP_Block_Editor_Context  $context        Where the editor is loading.
 * @return bool|string[]
 */
function mytheme_allowed_blocks( $allowed_blocks, $context ) {
	$post_type = ( ! empty( $context->post ) ) ? $context->post->post_type : '';

	// Our shared library.
	$library = array(
		'acf/hero',
		'acf/cta',
		'acf/card-grid',
		'acf/card',
		'acf/testimonial-slider',
		'acf/faq',
		'acf/image-text',
	);

	// Basic content blocks everyone needs.
	$basics = array(
		'core/paragraph',
		'core/heading',
		'core/list',
		'core/list-item',
		'core/image',
		'core/buttons',
		'core/button',
		'core/spacer',
	);

	if ( 'landing' === $post_type ) {
		return $library; // Landing pages: library only.
	}

	if ( 'post' === $post_type ) {
		return array_merge( $basics, array( 'core/quote', 'core/gallery', 'core/embed' ) );
	}

	if ( 'page' === $post_type ) {
		return array_merge( $library, $basics );
	}

	return $allowed_blocks; // Everything else: leave untouched.
}
add_filter( 'allowed_block_types_all', 'mytheme_allowed_blocks', 10, 2 );
````


<ul>
<li>Returning an array of block names allows only those. Returning <code>true</code> allows all.</li>
<li>Container blocks need their children allowed too: <code>core/list</code> also needs <code>core/list-item</code>, and <code>core/buttons</code> needs <code>core/button</code>. Test each block you allow.</li>
<li>This filter restricts <em>insertion in the editor</em>. It does not delete blocks already saved in older posts and does not block REST API writes. It is governance, not security.</li>
</ul>

<p>Two more tidy-ups that editors appreciate:</p>

inc/editor-governance.php


````php
// Hide the block directory suggestions in the inserter.
remove_action( 'enqueue_block_editor_assets', 'wp_enqueue_editor_block_directory_assets' );

// Remove the patterns that ship with core (keep your own).
add_action(
	'after_setup_theme',
	function () {
		remove_theme_support( 'core-block-patterns' );
	}
);
````


<blockquote>

<p><strong>Version check</strong> Openverse (the stock-photo tab in the media inserter) can be disabled through the <code>block_editor_settings_all</code> filter by setting <code>enableOpenverseMediaCategory</code> to <code>false</code> in the settings array. I believe this key exists in recent WordPress 6.x releases, but test it on your version and read the filter's documentation before relying on it. If it does nothing, leave it alone: it is cosmetic.</p></blockquote>

## 2 Locking templates and layout

<p>A <strong>block template</strong> is a pre-filled list of blocks that every new post of a type starts with. A <strong>template lock</strong> controls how much editors may change that list. You can set both on a post type, or per-block with <code>templateLock</code> on InnerBlocks (Lesson 33).</p>

<table>
<thead><tr><th>Lock value</th><th>Editors can…</th></tr></thead>
<tbody>
<tr><td><code>all</code></td><td>Edit block content only. Cannot add, remove or move blocks.</td></tr>
<tr><td><code>insert</code></td><td>Reorder and edit existing blocks. Cannot add or remove.</td></tr>
<tr><td><code>contentOnly</code></td><td>Edit text and field content only; structure and block settings are hidden (WordPress 6.1+).</td></tr>
<tr><td>(none)</td><td>Everything permitted by the allowed-blocks list.</td></tr>
</tbody>
</table>

inc/post-types.php


````php
<?php
add_action(
	'init',
	function () {
		register_post_type(
			'landing',
			array(
				'labels'        => array(
					'name'          => __( 'Landing Pages', 'mytheme' ),
					'singular_name' => __( 'Landing Page', 'mytheme' ),
				),
				'public'        => true,
				'show_in_rest'  => true, // Required for the block editor.
				'menu_icon'     => 'dashicons-megaphone',
				'supports'      => array( 'title', 'editor', 'thumbnail' ),
				'template'      => array(
					array( 'acf/hero' ),
					array( 'acf/image-text' ),
					array( 'acf/faq' ),
					array( 'acf/cta' ),
				),
				'template_lock' => 'insert', // Reorder and edit; no add/remove.
			)
		);
	}
);

// Give the built-in Page type a starting template too.
add_action(
	'init',
	function () {
		$page = get_post_type_object( 'page' );
		if ( $page ) {
			$page->template = array( array( 'acf/hero' ) ); // New pages start with a Hero.
		}
	},
	20
);
````


<ul>
<li><code>template</code> only affects <em>new</em> posts. Existing posts keep whatever they already contain.</li>
<li>A locked template is enforced in the editor UI. Users with code-level access (and API calls) can still bypass it. Treat it as a guard rail, not a vault.</li>
<li>Locking individual blocks (a <code>lock</code> attribute with <code>move</code> and <code>remove</code>) is a separate feature. Template locks are the simpler tool for whole pages.</li>
</ul>

## 3 Block patterns that use ACF blocks

<p>A <strong>pattern</strong> is a saved arrangement of blocks that an editor inserts in one click (a landing-page section, a pricing layout). Patterns can be made of your ACF blocks. WordPress automatically registers every PHP file in a theme's <code>patterns/</code> folder, as long as it has a header comment:</p>

patterns/landing-intro.php


````php
<?php
/**
 * Title: Landing intro
 * Slug: mytheme/landing-intro
 * Description: Hero followed by a card grid.
 * Categories: mytheme-sections
 * Keywords: landing, hero, cards
 * Viewport Width: 1280
 */
?>
<!-- wp:acf/hero {"name":"acf/hero","data":{"headline":"Your headline here","_headline":"field_hero_headline"},"mode":"preview","align":"full"} /-->

<!-- wp:acf/card-grid {"name":"acf/card-grid","data":{"columns":"3","_columns":"field_grid_columns"},"mode":"preview"} -->
	<!-- wp:acf/card {"name":"acf/card","data":{"title":"Card one","_title":"field_card_title"},"mode":"preview"} /-->
	<!-- wp:acf/card {"name":"acf/card","data":{"title":"Card two","_title":"field_card_title"},"mode":"preview"} /-->
<!-- /wp:acf/card-grid -->
````


<ul>
<li>The <code>Categories:</code> value must match a registered pattern category slug. Register your own with <code>register_block_pattern_category( 'mytheme-sections', array( 'label' =&gt; __( 'Sections', 'mytheme' ) ) )</code> on <code>init</code>.</li>
<li>The ACF <code>data</code> object holds each field value <em>and</em> a hidden <code>_fieldname</code> entry pointing to the field's key (the <code>field_...</code> values above are placeholders; your real keys differ). Do not write this by hand: build the arrangement in the editor, switch to the <strong>Code editor</strong> (three-dot menu), and copy the block comments into the pattern file. Then wrap any translatable text and remove attachment IDs.</li>
<li>Never paste a real media ID into a shared pattern. IDs differ between sites, so leave image fields empty.</li>
</ul>

## 4 Custom categories and block styles

<p><strong>Categories</strong> group blocks in the inserter. Add a category with the <code>block_categories_all</code> filter, then use its slug in each block.json (<code>"category": "theme-blocks"</code>; update the Lesson 33 files when you add it):</p>

inc/editor-governance.php


````text
add_filter(
	'block_categories_all',
	function ( $categories ) {
		array_unshift(
			$categories,
			array(
				'slug'  => 'theme-blocks',
				'title' => __( 'Site Blocks', 'mytheme' ),
			)
		);
		return $categories;
	}
);
````


<p><strong>Block styles</strong> are one-click design variations (for example “Outline” on a CTA) that add a class named <code>is-style-{name}</code> to the block wrapper. Register them in PHP:</p>

inc/editor-governance.php


````php
add_action(
	'init',
	function () {
		register_block_style(
			'acf/cta',
			array(
				'name'  => 'outline',
				'label' => __( 'Outline', 'mytheme' ),
			)
		);
	}
);
````


blocks/cta/style.css


````text
.wp-block-acf-cta.is-style-outline {
	background: transparent;
	border: 2px solid currentColor;
}
````


<p>You can also declare styles inside block.json with a <code>"styles": [ { "name": "outline", "label": "Outline" } ]</code> array. Pick one method per block so they do not duplicate. <code>get_block_wrapper_attributes()</code> adds the generated class <code>wp-block-acf-{slug}</code> (for <code>acf/cta</code> that is <code>wp-block-acf-cta</code>), which is the safest selector; confirm it in DevTools.</p>

## 5 Loading assets only when the block is used

<p>block.json asset fields tell WordPress which files belong to a block. Because WordPress knows which blocks appear on a page, it can enqueue those files <em>only when needed</em>:</p>

<table>
<thead><tr><th>block.json key</th><th>Loaded where</th><th>Typical use</th></tr></thead>
<tbody>
<tr><td><code>style</code></td><td>Front end and editor, when the block is rendered</td><td>Base styles for the block</td></tr>
<tr><td><code>editorStyle</code></td><td>Editor only</td><td>Editor-specific adjustments</td></tr>
<tr><td><code>script</code></td><td>Front end and editor, when the block is rendered</td><td>Rarely; scripts that must run in both places</td></tr>
<tr><td><code>viewScript</code></td><td>Front end only, when the block is rendered</td><td><strong>Sliders, accordions, animations</strong> </td></tr>
<tr><td><code>editorScript</code></td><td>Editor only</td><td>Optional editor behaviour (see subtopic 7)</td></tr>
</tbody>
</table>

<p>Each key accepts a <code>file:./relative-path</code> string, a registered script/style handle, or an array of these. A page with no Hero block should not download <code>hero/style.css</code>.</p>

<blockquote>

<p><strong>Be precise about what “only when used” means</strong> The files are enqueued when the block is rendered on the page. Where they print (header or footer) depends on the theme type and WordPress version, so a stylesheet may appear in the footer. Verify rather than assume: view the page source on a page without the block and confirm the file is absent.</p></blockquote>

<p>To share a library between blocks, or to add dependencies, register the handle yourself on <code>init</code> and reference the handle in block.json:</p>

functions.php


````php
add_action(
	'init',
	function () {
		wp_register_script(
			'mytheme-swiper',
			get_theme_file_uri( 'assets/vendor/swiper/swiper-bundle.min.js' ),
			array(),
			'11.0.0',
			array( 'in_footer' => true )
		);
		wp_register_style(
			'mytheme-swiper',
			get_theme_file_uri( 'assets/vendor/swiper/swiper-bundle.min.css' ),
			array(),
			'11.0.0'
		);
	}
);
````


<p>Then in block.json: <code>"style": [ "mytheme-swiper", "file:./style.css" ]</code> and <code>"viewScript": [ "mytheme-swiper", "file:./script.js" ]</code>. Handles listed there are enqueued only with the block. Set the version to the Swiper version you installed (check <code>node_modules/swiper/package.json</code>) and change it on updates, because it is used for cache busting.</p>

## 6 A slider block, with Swiper installed locally

<p>Many tutorials load Swiper from a CDN. Do not: a CDN adds a third-party request, can fail, and complicates privacy and caching. Install it with npm and copy the files into your theme.</p>

<p><strong>Step by step (once per project):</strong> </p>

<ol>
<li>Install Node.js (LTS) if you have not already. In the theme folder run <code>npm init -y</code>, then <code>npm install swiper</code>.</li>
<li>Create the folder <code>assets/vendor/swiper/</code>.</li>
<li>Copy the two distribution files into it. A simple <code>package.json</code> script works on macOS, Linux and Git Bash (on Windows PowerShell use <code>Copy-Item</code> instead):
package.json (scripts section)

````text
"scripts": {
	"vendor": "cp node_modules/swiper/swiper-bundle.min.js node_modules/swiper/swiper-bundle.min.css assets/vendor/swiper/"
}
````

</li>
<li>Run <code>npm run vendor</code>. Commit the two copied files; you do not need <code>node_modules</code> on the server. (If those file names differ in your Swiper version, look inside <code>node_modules/swiper/</code>.)</li>
<li>Register the handles as shown in subtopic 5.</li>
</ol>

blocks/testimonial-slider/block.json


````json
{
	"$schema": "https://schemas.wp.org/trunk/block.json",
	"apiVersion": 3,
	"name": "acf/testimonial-slider",
	"title": "Testimonial Slider",
	"category": "theme-blocks",
	"icon": "format-quote",
	"acf": { "mode": "preview", "renderTemplate": "render.php" },
	"supports": { "align": [ "wide", "full" ], "anchor": true },
	"style": [ "mytheme-swiper", "file:./style.css" ],
	"viewScript": [ "mytheme-swiper", "file:./script.js" ]
}
````


<p>The block uses a <strong>Repeater</strong> field named <code>testimonials</code> with sub fields <code>quote</code> (textarea), <code>name</code> (text) and <code>role</code> (text):</p>

blocks/testimonial-slider/render.php


````php
<?php
$wrapper_attributes = get_block_wrapper_attributes( array( 'class' => 'testimonial-slider' ) );
?>
<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php if ( have_rows( 'testimonials' ) ) : ?>
		<div class="swiper" data-slider>
			<div class="swiper-wrapper">
				<?php while ( have_rows( 'testimonials' ) ) : the_row(); ?>
					<figure class="swiper-slide testimonial">
						<blockquote><?php echo esc_html( get_sub_field( 'quote' ) ); ?></blockquote>
						<figcaption>
							<strong><?php echo esc_html( get_sub_field( 'name' ) ); ?></strong>
							<span><?php echo esc_html( get_sub_field( 'role' ) ); ?></span>
						</figcaption>
					</figure>
				<?php endwhile; ?>
			</div>
			<div class="swiper-pagination"></div>
		</div>
	<?php elseif ( $is_preview ) : ?>
		<p><?php esc_html_e( 'Add at least one testimonial in the sidebar.', 'mytheme' ); ?></p>
	<?php endif; ?>
</section>
````


blocks/testimonial-slider/script.js


````text
document.querySelectorAll( '.testimonial-slider [data-slider]' ).forEach( ( el ) => {
	new Swiper( el, {
		loop: false,
		slidesPerView: 1,
		spaceBetween: 24,
		pagination: { el: el.querySelector( '.swiper-pagination' ), clickable: true },
	} );
} );
````


<p>Because the script is a <code>viewScript</code>, it runs only on the front end, so the slider is not initialised in the editor. There the slides simply stack, which is acceptable (style them to look reasonable). Subtopic 7 shows how to initialise a preview if you want one.</p>

## 7 Editor vs front-end JavaScript

<p>The editor renders ACF blocks by asking the server for the HTML and then inserting it into the page. Two consequences:</p>

<ul>
<li>Scripts that run on <code>DOMContentLoaded</code> will <strong>not</strong> see the block, because it is inserted afterwards.</li>
<li>The HTML can be replaced every time a field changes, so listeners attached once to the old markup disappear.</li>
</ul>

<p>If you want live JavaScript behaviour in the editor preview, ACF provides a JavaScript action fired after each preview renders. Load this file with <code>editorScript</code> in block.json and keep your front-end file as <code>viewScript</code>:</p>

blocks/testimonial-slider/editor.js


````text
( function () {
	function initSlider( $block ) {
		const el = $block[ 0 ].querySelector( '[data-slider]' );
		if ( el && window.Swiper && ! el.swiper ) {
			new window.Swiper( el, { slidesPerView: 1, spaceBetween: 24 } );
		}
	}

	if ( window.acf ) {
		window.acf.addAction( 'render_block_preview/type=testimonial-slider', initSlider );
	}
} )();
````


<ul>
<li>The action name pattern is <code>render_block_preview/type={block-slug}</code>, where the slug is the block name without <code>acf/</code>.</li>
<li>Check <code>! el.swiper</code> so you never initialise the same element twice.</li>
<li>You also need the Swiper script available in the editor (for example by listing the handle in <code>editorScript</code> too). In PHP, <code>$is_preview</code> is the matching guard: use it to skip analytics snippets or autoplay.</li>
</ul>

<blockquote>

<p><strong>Accuracy note</strong> The exact action name and its arguments are documented in ACF's blocks reference under its JavaScript section. Read it before shipping editor JavaScript; this part is optional for the module.</p></blockquote>

## 8 An FAQ block with FAQPage JSON-LD

<p>An FAQ block is a repeater of questions and answers. Besides the visible accordion, it can print structured data (JSON-LD) so search engines understand the page. Build the array in PHP and let <code>wp_json_encode()</code> do the encoding; never concatenate JSON by hand.</p>

blocks/faq/render.php


````php
<?php
$items     = array();
$schema_qa = array();

if ( have_rows( 'faqs' ) ) {
	while ( have_rows( 'faqs' ) ) {
		the_row();
		$question = get_sub_field( 'question' ); // Text.
		$answer   = get_sub_field( 'answer' );   // Textarea / WYSIWYG.
		if ( ! $question || ! $answer ) {
			continue;
		}
		$items[] = array( 'q' => $question, 'a' => $answer );

		$schema_qa[] = array(
			'@type'          => 'Question',
			'name'           => wp_strip_all_tags( $question ),
			'acceptedAnswer' => array(
				'@type' => 'Answer',
				'text'  => wp_kses_post( $answer ),
			),
		);
	}
}

$wrapper_attributes = get_block_wrapper_attributes( array( 'class' => 'faq' ) );
?>
<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php foreach ( $items as $item ) : ?>
		<details class="faq__item">
			<summary><?php echo esc_html( $item['q'] ); ?></summary>
			<div class="faq__answer"><?php echo wp_kses_post( $item['a'] ); ?></div>
		</details>
	<?php endforeach; ?>

	<?php if ( ! $is_preview && $schema_qa ) : ?>
		<script type="application/ld+json">
			<?php
			echo wp_json_encode(
				array(
					'@context'   => 'https://schema.org',
					'@type'      => 'FAQPage',
					'mainEntity' => $schema_qa,
				),
				JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES
			); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- JSON-encoded with HEX flags.
			?>
		</script>
	<?php endif; ?>
</section>
````


<ul>
<li>The <code>&lt;details&gt;</code>/<code>&lt;summary&gt;</code> pair is a native, JavaScript-free accordion that is accessible by default.</li>
<li><code>JSON_HEX_TAG</code> turns <code>&lt;</code> and <code>&gt;</code> into escape sequences, so an answer containing a closing script tag cannot break out of the script element. Always include it when printing JSON into HTML.</li>
<li><code>! $is_preview</code> keeps the schema out of the editor.</li>
<li>Only one FAQ block per page should print the schema; two <code>FAQPage</code> objects on one URL is invalid structured data. Document “one FAQ per page” in your README, or guard with a static variable if you ever allow several.</li>
<li>Google currently limits FAQ rich results to certain authoritative sites, so do not promise clients a search-appearance change. The markup remains valid. Validate with the Rich Results Test.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Add <code>allowed_block_types_all</code> so pages allow only your library and basics; verify as an Editor user that other blocks are gone.
</li>
<li>
Register the <code>landing</code> post type with a template and <code>template_lock</code> of <code>insert</code>; confirm you cannot add or remove blocks on a new landing page.
</li>
<li>
Create <code>patterns/landing-intro.php</code> and a custom pattern category; insert the pattern in a page.
</li>
<li>
Install Swiper with npm, copy the files into <code>assets/vendor/swiper</code>, and build the Testimonial Slider so its files load only on pages containing the block (check View Source).
</li>
<li>
Build the FAQ block with JSON-LD; validate the page with the Rich Results Test or a JSON validator and confirm no schema prints in the editor preview.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Allowing a parent but not its children.</b> The block appears but inner blocks vanish or cannot be added. Allow every child block you need, and test.</li>
<li><b>Assuming a lock is a security feature.</b> Template locks and allowed-block lists are editor-UI controls. Use capabilities and roles for real restrictions.</li>
<li><b>Printing JSON-LD without escape flags, or by string concatenation.</b> A single quote or a closing script tag in an answer breaks the page or opens an injection hole. Use <code>wp_json_encode()</code> with <code>JSON_HEX_TAG</code>.</li>
</ul>

## Self-check

<details><summary>How can allowed blocks differ by post type?</summary>
The <code>allowed_block_types_all</code> filter receives a block editor context object; read <code>$context-&gt;post-&gt;post_type</code> and return a different array per type.
</details>

<details><summary>Where should a slider's initialisation script live and why?</summary>
In <code>viewScript</code> in block.json, so it only loads on the front end and only on pages that contain the block. Editor preview behaviour, if wanted, goes in a separate script using ACF's preview action.
</details>

<details><summary>Why is the CDN approach to Swiper discouraged?</summary>
It adds a third-party dependency and request, may fail or be blocked, and complicates privacy and caching. A local copy installed with npm is versioned with your theme.
</details>

Mark Lesson 34 complete
