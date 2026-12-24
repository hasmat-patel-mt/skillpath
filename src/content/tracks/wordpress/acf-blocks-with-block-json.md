---
title: "ACF Blocks with block.json"
description: "Register PHP-rendered Gutenberg blocks, attach field groups, and build Hero, CTA and Card blocks."
order: 33
section: "Module 9: ACF Blocks and the hybrid approach"
minutes: 11
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Anatomy of an ACF block</b> block.json, render template, field group.

<em>Hour 2 · Guided</em> <b>Build the Hero block</b> Register, add fields, render, preview.

<em>Hour 3 · Build alone</em> <b>CTA and Card blocks</b> Repeat the pattern without copying.

<em>Hour 4 · Review</em> <b>Add InnerBlocks</b> Wrap a Card in a Card Grid; write notes.

## Senior HTML developer fast-track

<p>Lesson 33 shares <strong>Day 20</strong> of the 30-day plan with Lesson 34. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Component structure and props.</p>

<strong>Spend your time on</strong> 

<p>block.json for ACF blocks, render templates, InnerBlocks, and editor previews, without writing React.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Web component with attributes</td><td>ACF block with fields</td></tr><tr><td>Slots / children</td><td>InnerBlocks in an ACF block (supports.jsx)</td></tr><tr><td>Storybook preview</td><td>Block preview in the editor</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Build a block that mixes ACF fields with nested core blocks and test the editor preview at three widths.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=acf+blocks+tutorial">ACF blocks tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=acf+block+json+register+tutorial">ACF block json</a></li><li><a href="https://www.youtube.com/results?search_query=acf+innerblocks+tutorial">ACF InnerBlocks</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 What an ACF Block is

<p>A normal Gutenberg block (Module 3) is written in JavaScript/React and usually saves static HTML into the post content. An <strong>ACF Block</strong> is different: you define the block with a small JSON file, define its fields with an ordinary ACF field group, and write the output as a <strong>PHP template</strong>. The block editor shows a form of ACF fields; on the front end WordPress runs your PHP file every time the page is rendered.</p>

<table>
<thead><tr><th></th><th>Standard JS block</th><th>ACF Block</th></tr></thead>
<tbody>
<tr><td>Language</td><td>JavaScript / React + build step</td><td>PHP template, no build step needed</td></tr>
<tr><td>Editor UI</td><td>Custom React controls</td><td>ACF field group (all the field types you know)</td></tr>
<tr><td>Saved in the post as</td><td>Static HTML (usually)</td><td>A block comment holding field data; HTML is generated at render time</td></tr>
<tr><td>Change the markup later</td><td>May trigger “block validation” errors</td><td>Edit the PHP; every existing block updates immediately</td></tr>
<tr><td>Licence</td><td>Core WordPress</td><td><strong>ACF Pro only</strong> </td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Why this matters</strong> Because the HTML is produced at render time, you can fix a typo in your template once and every page using the block is corrected. That is the main reason agencies choose ACF Blocks over hand-built HTML.</p></blockquote>

## 2 The folder layout and block.json

<p>Each block gets its own folder. Keep all blocks under one <code>blocks/</code> directory in your theme (or in a site plugin):</p>


````text
my-theme/
├─ functions.php
├─ blocks/
│  └─ hero/
│     ├─ block.json     ★ metadata: name, title, category, supports, acf settings
│     ├─ render.php     ★ PHP template that outputs the HTML
│     ├─ style.css      block styles (front end + editor)
│     └─ script.js      optional front-end JavaScript
└─ acf-json/           optional: Local JSON saves the field group here
````


<p>The heart of the block is <code>block.json</code>. WordPress reads it for every block; ACF adds its own settings under an <code>acf</code> key:</p>

blocks/hero/block.json


````json
{
	"$schema": "https://schemas.wp.org/trunk/block.json",
	"apiVersion": 3,
	"name": "acf/hero",
	"title": "Hero",
	"description": "Large intro section with heading, text, image and button.",
	"category": "design",
	"icon": "cover-image",
	"keywords": [ "hero", "banner", "header" ],
	"acf": {
		"mode": "preview",
		"renderTemplate": "render.php"
	},
	"supports": {
		"align": [ "wide", "full" ],
		"anchor": true,
		"color": { "background": true, "text": true },
		"spacing": { "padding": true },
		"jsx": false
	},
	"style": "file:./style.css"
}
````


<ul>
<li><strong>name</strong>: must be <code>namespace/slug</code>. ACF blocks use the <code>acf/</code> namespace, so this one is <code>acf/hero</code>.</li>
<li><strong>acf.renderTemplate</strong>: the PHP file, relative to the block folder.</li>
<li><strong>acf.mode</strong>: how the block behaves in the editor (see subtopic 5).</li>
<li><strong>style</strong>: <code>file:./style.css</code> tells WordPress to register that stylesheet for the block (see Lesson 34 for loading rules).</li>
<li><strong>category</strong>: a core category slug (<code>text</code>, <code>media</code>, <code>design</code>, <code>widgets</code>, <code>theme</code>, <code>embed</code>) or one you create on Lesson 34. Until then, use <code>design</code>.</li>
</ul>

<blockquote>

<p><strong>apiVersion</strong> Use the value shown in the current ACF documentation for your installed ACF 6.x version. If the editor behaves strangely with a given <code>apiVersion</code>, check the ACF blocks documentation for that version's recommendation.</p></blockquote>

## 3 Registering the block on init

<p>WordPress will not find your block just because the folder exists. Register the folder from PHP. <code>register_block_type()</code> accepts a path to a folder containing <code>block.json</code>, and it must run on the <code>init</code> hook:</p>

functions.php


````php
<?php
/**
 * Register every block folder inside /blocks that has a block.json file.
 */
function mytheme_register_blocks() {
	// ACF Blocks need ACF PRO or SCF; fail quietly if neither is active.
	if ( ! function_exists( 'acf_register_block_type' ) ) {
		return;
	}

	$block_files = glob( get_theme_file_path( 'blocks/*/block.json' ) );

	foreach ( (array) $block_files as $block_file ) {
		register_block_type( dirname( $block_file ) );
	}
}
add_action( 'init', 'mytheme_register_blocks' );
````


<p>The <code>function_exists( 'acf_register_block_type' )</code> check is a simple guard: that function is part of the blocks feature in ACF PRO and SCF, so if it is missing, neither engine is active. For a single block you could write <code>register_block_type( get_theme_file_path( 'blocks/hero' ) )</code> directly; the loop just means a new block works as soon as its folder exists.</p>

<blockquote>

<p><strong>Theme vs plugin</strong> Blocks registered from a theme disappear if the theme is switched. If blocks are part of the <em>content</em> model (pages will break without them), put the same code in a site-specific plugin or mu-plugin and use <code>plugin_dir_path( __FILE__ )</code> instead of <code>get_theme_file_path()</code>. This module uses the theme for simplicity.</p></blockquote>

## 4 The field group and the render template

<p>Create the fields in <strong>ACF → Field Groups → Add New</strong> as you did in Module 7. The only new part is the location rule: choose <strong>Block</strong> <em>is equal to</em> <strong>Hero</strong>. The list shows the <code>title</code> from block.json, which is why the block has to be registered first.</p>

<table>
<thead><tr><th>Field label</th><th>Name</th><th>Type</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Headline</td><td><code>headline</code></td><td>Text</td><td>Required</td></tr>
<tr><td>Subheadline</td><td><code>subheadline</code></td><td>Textarea</td><td>Plain text; the template adds line breaks</td></tr>
<tr><td>Background image</td><td><code>background_image</code></td><td>Image</td><td>Return format: <strong>Image ID</strong> </td></tr>
<tr><td>Button</td><td><code>button</code></td><td>Link</td><td>Return format: Link array</td></tr>
</tbody>
</table>

<p>Now the render template. WordPress and ACF pass several variables into it, so you do not need to look anything up:</p>

<table>
<thead><tr><th>Variable</th><th>What it holds</th></tr></thead>
<tbody>
<tr><td><code>$block</code></td><td>Array of block settings and the saved attributes (name, id, align, className, data, and so on).</td></tr>
<tr><td><code>$content</code></td><td>Inner blocks content (empty unless the block uses InnerBlocks).</td></tr>
<tr><td><code>$is_preview</code></td><td><code>true</code> while rendering inside the editor, <code>false</code> on the front end.</td></tr>
<tr><td><code>$post_id</code></td><td>ID of the post the block sits in. <code>get_field()</code> uses it automatically.</td></tr>
<tr><td><code>$wp_block</code></td><td>The <code>WP_Block</code> object.</td></tr>
<tr><td><code>$context</code></td><td>Block context passed from parent blocks (array).</td></tr>
</tbody>
</table>

blocks/hero/render.php


````php
<?php
/**
 * Hero block template.
 *
 * @var array    $block      Block settings and attributes.
 * @var string   $content    Inner blocks content.
 * @var bool     $is_preview True in the editor.
 * @var int      $post_id    Current post ID.
 */

$headline   = get_field( 'headline' );
$subheading = get_field( 'subheadline' );
$image_id   = get_field( 'background_image' );
$button     = get_field( 'button' );

// In the editor, show a hint instead of an empty box.
if ( ! $headline && $is_preview ) {
	echo '<p class="acf-empty-hint">' . esc_html__( 'Hero: add a headline in the sidebar.', 'mytheme' ) . '</p>';
	return;
}

$wrapper_attributes = get_block_wrapper_attributes( array( 'class' => 'hero' ) );
?>
<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by core. ?>>
	<?php if ( $image_id ) : ?>
		<?php echo wp_get_attachment_image( (int) $image_id, 'full', false, array( 'class' => 'hero__image', 'loading' => 'eager' ) ); ?>
	<?php endif; ?>
	<div class="hero__inner">
		<?php if ( $headline ) : ?>
			<h1 class="hero__title"><?php echo esc_html( $headline ); ?></h1>
		<?php endif; ?>
		<?php if ( $subheading ) : ?>
			<p class="hero__text"><?php echo wp_kses_post( nl2br( esc_html( $subheading ) ) ); ?></p>
		<?php endif; ?>
		<?php if ( ! empty( $button['url'] ) ) : ?>
			<a class="hero__button" href="<?php echo esc_url( $button['url'] ); ?>"
				<?php echo ( ! empty( $button['target'] ) ) ? 'target="' . esc_attr( $button['target'] ) . '" rel="noopener"' : ''; ?>>
				<?php echo esc_html( $button['title'] ); ?>
			</a>
		<?php endif; ?>
	</div>
</section>
````


<ul>
<li><code>get_field( 'headline' )</code> needs no post ID: inside a block, ACF reads the block's own saved data. Do not pass <code>$post_id</code> to read block fields.</li>
<li><code>wp_get_attachment_image()</code> returns complete <code>&lt;img&gt;</code> HTML including <code>srcset</code>, built by WordPress with escaped attributes, so you do not wrap it again.</li>
<li><code>esc_html()</code> for plain text, <code>esc_url()</code> for links, <code>esc_attr()</code> for attribute values. Every output is escaped. The subheadline is escaped first and then <code>nl2br()</code> adds line breaks.</li>
</ul>

## 5 mode, supports and the editor preview

<p><strong>acf.mode</strong> controls what editors see:</p>

<table>
<thead><tr><th>mode</th><th>Behaviour</th><th>Use it for</th></tr></thead>
<tbody>
<tr><td><code>preview</code></td><td>Shows a rendered preview. Fields appear in the right-hand sidebar when the block is selected.</td><td>Most visual blocks (hero, cards). Cleanest for editors.</td></tr>
<tr><td><code>edit</code></td><td>Shows the ACF fields directly inside the block, no preview.</td><td>Data-heavy blocks where a preview adds little.</td></tr>
<tr><td><code>auto</code></td><td>Preview by default; switches to fields while the block is selected.</td><td>Blocks where editors mostly type content directly.</td></tr>
</tbody>
</table>

<p><strong>supports</strong> turns on standard block-editor features without you writing code. The commonly used ones are:</p>

<ul>
<li><code>align</code>: <code>true</code> or an array such as <code>[ "wide", "full" ]</code>. Wide and full options also need the theme to allow them (a block theme's <code>layout</code> sizes in theme.json, or <code>add_theme_support( 'align-wide' )</code> in a classic theme).</li>
<li><code>anchor</code>: adds an “HTML anchor” field so editors can link to <code>#id</code>.</li>
<li><code>color</code>: <code>background</code>, <code>text</code>, <code>gradients</code>, <code>link</code> controls.</li>
<li><code>spacing</code>: <code>margin</code>, <code>padding</code> controls (and <code>blockGap</code> for blocks with inner content).</li>
<li><code>typography</code>: <code>fontSize</code>, <code>lineHeight</code> and similar.</li>
<li><code>customClassName</code>: the “Additional CSS class(es)” box (on by default).</li>
<li><code>jsx</code>: an <strong>ACF-specific</strong> setting. Set it to <code>true</code> when the template contains an <code>&lt;InnerBlocks /&gt;</code> tag (next subtopic).</li>
</ul>

<p>Everything except <code>jsx</code> follows the standard block API, so the full list lives in the WordPress block supports reference. Each option an editor changes becomes a class or inline style on the block's wrapper element, which is why the template calls <code>get_block_wrapper_attributes()</code>: it prints <code>class="..."</code>, an <code>id</code> for the anchor, and any inline styles. If you forget it, the controls appear in the editor but have no effect on the front end.</p>

<blockquote>

<p><strong>Editor-only tip</strong> Use <code>$is_preview</code> to show placeholder text, skip autoplaying videos, or avoid heavy queries. Never use it to change the real output of a block: the front end must be what editors expect from the preview.</p></blockquote>

## 6 InnerBlocks inside an ACF block

<p>Sometimes the block should contain other blocks: a <em>Card Grid</em> holding several <em>Card</em> blocks, or a CTA with free paragraphs. Enable it in two steps. First, set <code>"supports": { "jsx": true }</code> in block.json. Second, put an <code>&lt;InnerBlocks /&gt;</code> tag in the template. ACF turns that tag into the real inner-blocks area.</p>

blocks/card-grid/render.php


````php
<?php
/**
 * Card Grid block template.
 */

$allowed_blocks = array( 'acf/card' );
$template       = array(
	array( 'acf/card' ),
	array( 'acf/card' ),
	array( 'acf/card' ),
);
$columns = (int) get_field( 'columns' ); // Select field: 2, 3 or 4.
$columns = in_array( $columns, array( 2, 3, 4 ), true ) ? $columns : 3;

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => 'card-grid card-grid--cols-' . $columns,
	)
);
?>
<div <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<InnerBlocks
		allowedBlocks="<?php echo esc_attr( wp_json_encode( $allowed_blocks ) ); ?>"
		template="<?php echo esc_attr( wp_json_encode( $template ) ); ?>"
		templateLock="false"
	/>
</div>
````


<ul>
<li><code>"supports": { "jsx": true }</code> must be in this block's block.json, otherwise the tag is ignored.</li>
<li><code>allowedBlocks</code> lists which blocks may be inserted (a JSON array of block names, passed through <code>esc_attr( wp_json_encode() )</code>).</li>
<li><code>template</code> pre-fills the area with starting blocks, here three empty cards.</li>
<li><code>templateLock</code> can be <code>"all"</code> (no add/remove/move), <code>"insert"</code> (no add/remove, but reorder) or <code>"false"</code>. Lesson 34 covers locking in depth.</li>
<li>The Card Grid has its own field group (location: Block is equal to Card Grid) containing just <code>columns</code>. Each <code>acf/card</code> has its own fields. On the front end, ACF outputs the saved inner blocks where the tag sits.</li>
</ul>

<blockquote>

<p><strong>Layout tip</strong> Inside the editor, WordPress wraps inner blocks in extra markup, so a CSS grid on <code>.card-grid</code> may not reach the direct children there. Inspect the editor DOM with DevTools and add an editor-only rule targeting the inner-blocks layout container.</p></blockquote>

## 7 block.json vs the legacy acf\_register\_block\_type()

<p>Older tutorials register blocks purely in PHP. That function still exists and works, but block.json is the recommended method today.</p>

functions.php (legacy style, for reading old code)


````php
add_action( 'acf/init', 'mytheme_register_legacy_block' );
function mytheme_register_legacy_block() {
	acf_register_block_type(
		array(
			'name'            => 'hero',
			'title'           => __( 'Hero', 'mytheme' ),
			'render_template' => 'blocks/hero/render.php',
			'category'        => 'design',
			'icon'            => 'cover-image',
			'mode'            => 'preview',
			'supports'        => array( 'align' => false ),
		)
	);
}
````


<table>
<thead><tr><th></th><th>block.json (use this)</th><th>acf_register_block_type() (legacy)</th></tr></thead>
<tbody>
<tr><td>Hook</td><td><code>init</code></td><td><code>acf/init</code></td></tr>
<tr><td>Settings live in</td><td>JSON file next to the template</td><td>PHP array</td></tr>
<tr><td>Key names</td><td><code>acf.renderTemplate</code>, <code>acf.mode</code></td><td><code>render_template</code>, <code>mode</code></td></tr>
<tr><td>Standard WP block features (assets, styles)</td><td>Native, declared in the JSON</td><td>Done by hand in PHP</td></tr>
<tr><td>Block name</td><td>The JSON <code>name</code> (<code>acf/hero</code>)</td><td><code>acf/</code> + <code>name</code></td></tr>
</tbody>
</table>

<p>When you inherit a site using the legacy function, do not rewrite it all at once. New blocks use block.json; old ones migrate when you next touch them.</p>

## Hands-on tasks

<ul>
<li>
Create <code>blocks/hero/</code> with <code>block.json</code> and <code>render.php</code>; register it on <code>init</code> and find it in the inserter.
</li>
<li>
Build the Hero field group with the location rule “Block is equal to Hero” and see the fields in the editor sidebar.
</li>
<li>
Build a CTA block (heading, text, button link) without copying the Hero code; escape every output.
</li>
<li>
Build a Card block (image, title, text, link) and a Card Grid block that allows only cards via InnerBlocks.
</li>
<li>
Turn on <code>align</code>, <code>anchor</code>, <code>color</code> and <code>spacing</code> supports and confirm each setting changes the front-end HTML.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Block does not appear in the inserter.</b> Usually the registration code is not running (wrong hook, path typo) or <code>block.json</code> is invalid JSON (a trailing comma). Validate the JSON and check <code>debug.log</code>.</li>
<li><b>Forgetting <code>get_block_wrapper_attributes()</code>.</b> Align, colour, spacing, anchor and custom class settings then do nothing on the front end.</li>
<li><b>Field group has no fields in the block.</b> The location rule must say Block is equal to <em>this block's title</em>. Changing the block title in block.json can orphan a rule created by hand.</li>
</ul>

## Self-check

<details><summary>Why does an ACF block not suffer from “block validation” errors when you change its markup?</summary>
The saved post only stores the field data. The HTML is generated by your PHP template each time the page is rendered, so changing the template changes every instance, and there is no stored HTML for WordPress to compare against.
</details>

<details><summary>Which hook should register a block folder with register_block_type()?</summary>
<code>init</code>. (The legacy <code>acf_register_block_type()</code> is the one used on <code>acf/init</code>.)
</details>

<details><summary>What does <code>supports.jsx</code> do?</summary>
It is an ACF-specific setting that enables the <code>&lt;InnerBlocks /&gt;</code> tag in your render template, so the block can contain other blocks.
</details>

Mark Lesson 33 complete
