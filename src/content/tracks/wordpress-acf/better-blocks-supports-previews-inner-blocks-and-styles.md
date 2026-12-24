---
title: "Better blocks: supports, previews, inner blocks and styles"
description: "Give editors safe design options, a real inserter preview and a free content area, then build harbor/cta."
order: 17
section: "Phase 3: ACF blocks"
minutes: 12
level: "Intermediate"
---

<em>40 min &middot; Learn</em> <b>Supports, example, InnerBlocks</b> What each block.json option turns on in the editor.

<em>50 min &middot; Guided</em> <b>Build harbor/cta</b> Fields, inner content area, two styles and a stylesheet.

<em>30 min &middot; Alone</em> <b>Upgrade the hero</b> Add supports, an example and a style to harbor/hero.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Review a flawed InnerBlocks template.

<strong>You know this from HTML, CSS and JS</strong>

<p>Block supports are design controls (alignment, colour, spacing) that add classes and inline styles to your wrapper element, so your CSS must be written to accept classes such as <code>alignwide</code> or <code>has-background</code>. Inner blocks are a <code>&lt;slot&gt;</code>: a place inside your markup where the editor puts other blocks.</p>

<strong>You know this from Elementor</strong>

<p><code>supports</code> is like deciding which controls appear in a widget's Style and Advanced tabs. In Elementor every widget shows almost every control; here you switch on only the ones you allow (alignment, colors from the palette, spacing, an HTML anchor). <strong>InnerBlocks</strong> is like an Elementor container: a box that other widgets go into. <strong>Block styles</strong> are like a widget's "skin" option: a few preset looks the editor picks from, instead of free styling.</p>

## Learn

## 1 supports: controls you allow

<p><code>supports</code> is a block.json object that turns on editor features for a block. WordPress adds the controls, saves the choice in the block's attributes and outputs the matching classes or inline styles through <code>get_block_wrapper_attributes()</code>. That is why the wrapper from Lesson 16 matters.</p>

<table>
<thead><tr><th>Key</th><th>Example</th><th>What the editor gets</th></tr></thead>
<tbody>
<tr><td><code>align</code></td><td><code>[ "wide", "full" ]</code></td><td>Wide and full width buttons in the toolbar. A classic theme must also call <code>add_theme_support( 'align-wide' )</code>. The value is in <code>$block['align']</code>.</td></tr>
<tr><td><code>color</code></td><td><code>{ "background": true, "text": true }</code></td><td>Background and text color pickers.</td></tr>
<tr><td><code>spacing</code></td><td><code>{ "padding": true, "margin": [ "top", "bottom" ] }</code></td><td>Padding and margin controls (margin limited to top and bottom here).</td></tr>
<tr><td><code>anchor</code></td><td><code>true</code></td><td>An "HTML anchor" field (an <code>id</code> for links like <code>#join</code>). The value is in <code>$block['anchor']</code>; Harbor adds it to the wrapper itself.</td></tr>
<tr><td><code>mode</code> (ACF)</td><td><code>false</code></td><td>ACF-specific: hides the toggle between edit and preview mode. Default <code>true</code>.</td></tr>
<tr><td><code>jsx</code> (ACF)</td><td><code>true</code></td><td>ACF-specific: needed to use <code>&lt;InnerBlocks /&gt;</code> in the template. Sources differ on whether it is on by default, so always set it.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Watch out</strong> Each control you switch on is design freedom for the client. Harbor allows only a few. If you turn on every color and spacing option, you rebuild Elementor's "anything goes" problem.</p></blockquote>

## 2 example and styles

<p><code>example</code> holds sample data used for the preview that appears when an editor hovers over the block in the inserter. For ACF blocks, the ACF docs give the shape: an <code>attributes</code> object with <code>"mode": "preview"</code> and a <code>data</code> object of field names and values. The values in <code>data</code> are read by <code>get_field()</code> in your template, so no extra code is needed.</p>

<p><code>styles</code> lists named looks. Each one adds the class <code>is-style-&lt;name&gt;</code> to the block, and your CSS styles it. <code>style</code> (singular) points to a stylesheet. The <code>file:./</code> prefix means "a file next to block.json"; WordPress loads it in the editor and on the front end.</p>

wp-content/themes/harbor/blocks/cta/block.json


````json
{
	"$schema": "https://schemas.wp.org/trunk/block.json",
	"apiVersion": 3,
	"name": "harbor/cta",
	"title": "Call to action",
	"description": "Heading, text, a free content area and one button.",
	"category": "design",
	"icon": "megaphone",
	"textdomain": "harbor",
	"supports": {
		"align": [ "wide", "full" ],
		"anchor": true,
		"color": { "background": true, "text": true },
		"spacing": { "padding": true, "margin": [ "top", "bottom" ] },
		"mode": false,
		"jsx": true
	},
	"styles": [
		{ "name": "default", "label": "Light", "isDefault": true },
		{ "name": "dark", "label": "Dark" }
	],
	"example": {
		"attributes": {
			"mode": "preview",
			"data": {
				"cta_heading": "Your first class is free",
				"cta_text": "Book a trial session with any Harbor trainer."
			}
		}
	},
	"style": "file:./style.css",
	"acf": {
		"mode": "preview",
		"renderTemplate": "render.php"
	}
}
````


<p><code>"mode": false</code> in <code>supports</code> keeps the block in preview, which is what you want when it has an inner content area: editors type in the preview and edit the fields in the sidebar.</p>

## 3 InnerBlocks: a free area inside a fixed block

<p><strong>InnerBlocks</strong> is an area inside your block where editors can add normal blocks. In <code>render.php</code> you write a <code>&lt;InnerBlocks /&gt;</code> tag. ACF turns it into an editable area in the editor and replaces it with the saved inner blocks on the front end. The ACF docs say only one InnerBlocks tag is allowed per block.</p>

<p>Its settings are HTML attributes holding JSON: <code>allowedBlocks</code> (which blocks can go inside), <code>template</code> (blocks inserted at the start) and <code>templateLock</code> (<code>"all"</code> or <code>"insert"</code> lock the structure; leave it out to keep the area free). Build the arrays in PHP, turn them into JSON with <code>wp_json_encode()</code> and escape them with <code>esc_attr()</code>, because JSON contains double quotes that would end the attribute.</p>

wp-content/themes/harbor/blocks/cta/render.php


````php
<?php
/**
 * Call to action block.
 *
 * @package Harbor
 */

$heading = get_field( 'cta_heading' );
$text    = get_field( 'cta_text' );
$button  = get_field( 'cta_button' );

$allowed_blocks = array( 'core/paragraph', 'core/list', 'core/list-item' );
$template       = array(
	array(
		'core/paragraph',
		array( 'placeholder' => __( 'Optional extra text, for example opening hours.', 'harbor' ) ),
	),
);

$extra = array( 'class' => 'harbor-cta' );
if ( ! empty( $block['anchor'] ) ) {
	$extra['id'] = $block['anchor'];
}
$wrapper = $is_preview ? 'class="harbor-cta"' : get_block_wrapper_attributes( $extra );
?>
<section <?php echo wp_kses_data( $wrapper ); ?>>
	<?php if ( $heading ) : ?>
		<h2><?php echo esc_html( $heading ); ?></h2>
	<?php elseif ( $is_preview ) : ?>
		<p class="harbor-block-empty"><?php esc_html_e( 'Call to action: add a heading in the sidebar.', 'harbor' ); ?></p>
	<?php endif; ?>

	<?php if ( $text ) : ?>
		<p class="harbor-cta__text"><?php echo esc_html( $text ); ?></p>
	<?php endif; ?>

	<InnerBlocks
		class="harbor-cta__inner"
		allowedBlocks="<?php echo esc_attr( wp_json_encode( $allowed_blocks ) ); ?>"
		template="<?php echo esc_attr( wp_json_encode( $template ) ); ?>"
	/>

	<?php if ( ! empty( $button['url'] ) ) : ?>
		<a class="button" href="<?php echo esc_url( $button['url'] ); ?>"<?php echo ( '_blank' === $button['target'] ) ? ' target="_blank" rel="noopener"' : ''; ?>><?php echo esc_html( $button['title'] ? $button['title'] : __( 'Find out more', 'harbor' ) ); ?></a>
	<?php endif; ?>
</section>
````


<p><strong>What this prints.</strong> The front-end output for a call to action with the Light style, the anchor <code>join</code>, one paragraph typed in the inner area and a button, styled with the block's <code>style.css</code> from Learn 4 (it has no rule for the button). Add <code>is-style-dark</code> to the section's classes to see the Dark style. Edit the HTML or CSS and the preview follows.</p>


````html
<section class="harbor-cta wp-block-harbor-cta" id="join">
	<h2>Your first class is free</h2>

	<p class="harbor-cta__text">Book a trial session with any Harbor trainer.</p>

	<div class="acf-innerblocks-container harbor-cta__inner">
		<p>Open every day from 6:00 to 21:00.</p>
	</div>

	<a class="button" href="/enquiry/">Book a free class</a>
</section>
````



````text
.harbor-cta {
	padding: 2.5rem;
	border-radius: 12px;
	background: #f2f5f9;
	text-align: center;
}

.harbor-cta.is-style-dark,
.is-style-dark .harbor-cta {
	background: #142033;
	color: #fff;
}
````


<ul>
<li><code>$allowed_blocks</code>: only paragraphs and lists directly inside. <code>core/list-item</code> is not needed for this setting, but it does no harm, and it is required in the site-wide filter in Lesson 18.</li>
<li><code>$template</code>: each item is <code>array( block name, attributes )</code>. Here one paragraph with a placeholder text.</li>
<li><code>$extra</code>: our class, plus the anchor as <code>id</code> when the editor set one. <code>get_block_wrapper_attributes()</code> escapes these values and merges them with the color, spacing and alignment classes.</li>
<li>Unlike the hero, the CTA does not <code>return</code> early when the heading is empty: the inner area must stay in the template so the editor can still use it.</li>
</ul>

<blockquote>

<p><strong>Extra wrapper</strong> The ACF docs say that with ACF block version 2, inner blocks are wrapped in a <code>div</code> with the class <code>acf-innerblocks-container</code> in the editor (check the class in the browser inspector; it has changed between versions), and the same markup is used on the front end, so your CSS matches in both places. The class you put on <code>&lt;InnerBlocks&gt;</code> is used for that wrapper.</p></blockquote>

## 4 Per-block CSS

<p>Because of <code>"style": "file:./style.css"</code>, this file loads only for this block and also inside the editor. Keep block CSS here instead of in <code>assets/css/app.css</code>.</p>

wp-content/themes/harbor/blocks/cta/style.css


````text
.harbor-cta {
	padding: 2.5rem;
	border-radius: 12px;
	background: #f2f5f9;
	text-align: center;
}

.harbor-cta.is-style-dark,
.is-style-dark .harbor-cta {
	background: #142033;
	color: #fff;
}

.harbor-block-empty {
	padding: 1rem;
	border: 1px dashed #8a94a6;
	font-style: italic;
}
````


<p>The second rule has two selectors. On the front end <code>is-style-dark</code> sits on our <code>section</code>. In the editor preview the editor's own wrapper carries the style class, so <code>.is-style-dark .harbor-cta</code> covers that case. On the front end, colors chosen with the color support are inline styles on the same <code>section</code> and override the background here. In the editor preview the chosen color sits on the editor's wrapper around your <code>section</code>. If the editor preview does not show the chosen color, add <code>.has-background &gt; .harbor-cta { background: transparent; }</code> to this file.</p>

## Build it on Harbor Fitness

<ol>
<li>In <code>functions.php</code>, inside <code>harbor_setup()</code>, add <code>add_theme_support( 'align-wide' );</code> so wide and full alignment work in this classic theme.</li>
<li>Create <code>blocks/cta/</code> with <code>block.json</code>, <code>render.php</code> and <code>style.css</code> from Learn 2 to 4. The registration loop picks the folder up; you do not touch <code>inc/acf-setup.php</code>.</li>
<li>In <strong>ACF &rsaquo; Field Groups &rsaquo; Add New</strong> create "Block: Call to action" with <code>cta_heading</code> (Text), <code>cta_text</code> (Text Area) and <code>cta_button</code> (Link, return format Link Array). Location: <strong>Block is equal to Call to action</strong>. Save.</li>
<li>Open the "Block test" page. Hover over <strong>Call to action</strong> in the inserter: the preview shows "Your first class is free" from <code>example</code>.</li>
<li>Insert the block. Fill the sidebar fields, then click into the inner area and type a paragraph. Try to add an image inside: it is not offered, because of <code>allowedBlocks</code>.</li>
<li>In the block sidebar, open <strong>Styles</strong> and pick <strong>Dark</strong>. Set padding, a background color and the HTML anchor <code>join</code> under <strong>Advanced</strong>. Choose <strong>Full width</strong> in the toolbar.</li>
<li>Publish and view the page. Open the browser developer tools and inspect the <code>section</code>: you should see <code>harbor-cta</code>, <code>is-style-dark</code>, <code>alignfull</code>, the id <code>join</code> and inline padding and background styles.</li>
<li>Check the page source: <code>blocks/cta/style.css</code> is loaded. Whether it also loads on pages without the block depends on how WordPress loads block assets for your theme; in a classic theme it can load on every page, which is expected.</li>
</ol>

<p><strong>On your own:</strong> upgrade <code>harbor/hero</code>. Add <code>supports</code> with <code>align</code> (full only) and <code>anchor</code>, an <code>example</code> with a heading and text, a <code>style.css</code> and a second style called <code>centered</code>. Update its <code>render.php</code> to pass the anchor like the CTA does.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Add an InnerBlocks area to my ACF block harbor/cta that only allows paragraphs and headings, and a second one for buttons. Load a style.css for the block.</p>

AI answer: blocks/cta/block.json (part)


````text
	"supports": {
		"align": true
	},
	"style": "style.css",
````


AI answer: blocks/cta/render.php


````php
<?php
$allowed = array( 'core/paragraph', 'core/heading' );
?>
<section class="harbor-cta <?php echo $block['className']; ?>">
	<h2><?php echo esc_html( get_field( 'cta_heading' ) ); ?></h2>
	<InnerBlocks allowedBlocks="<?php echo json_encode( $allowed ); ?>" />
	<InnerBlocks allowedBlocks='["core/buttons"]' />
</section>
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong><code>jsx</code> support not set.</strong> ACF needs <code>jsx</code> support to turn <code>&lt;InnerBlocks /&gt;</code> into an editable area. Whether it is on by default depends on the engine version, so set <code>"jsx": true</code> in <code>supports</code> explicitly.</li>
<li><strong>Two InnerBlocks tags.</strong> ACF allows only one per block. Put the button in an ACF link field (as Harbor does) or allow <code>core/buttons</code> in the single area.</li>
<li><strong>Unescaped JSON in an attribute.</strong> <code>json_encode()</code> outputs double quotes, which end the <code>allowedBlocks="..."</code> attribute early, so the setting is broken. Use <code>esc_attr( wp_json_encode( $allowed ) )</code>.</li>
<li><strong>Wrong style path.</strong> <code>"style": "style.css"</code> is read as a registered style handle, not a file, so nothing loads. Use <code>"file:./style.css"</code>.</li>
<li><strong>Unescaped class and no wrapper attributes.</strong> <code>$block['className']</code> is printed raw (and may be missing, causing a warning), and without <code>get_block_wrapper_attributes()</code> on the front end the alignment classes from <code>supports</code> never reach the HTML.</li>
</ol>

<p><strong>Fixed version:</strong> add <code>"jsx": true</code> to <code>supports</code>, use <code>"style": "file:./style.css"</code>, and:</p>
corrected: blocks/cta/render.php (part)

````php
<?php
$heading = get_field( 'cta_heading' );
$allowed = array( 'core/paragraph', 'core/heading', 'core/buttons', 'core/button' );
$wrapper = $is_preview ? 'class="harbor-cta"' : get_block_wrapper_attributes( array( 'class' => 'harbor-cta' ) );
?>
<section <?php echo wp_kses_data( $wrapper ); ?>>
	<?php if ( $heading ) : ?>
		<h2><?php echo esc_html( $heading ); ?></h2>
	<?php endif; ?>
	<InnerBlocks allowedBlocks="<?php echo esc_attr( wp_json_encode( $allowed ) ); ?>" />
</section>
````

</details>

## Common mistakes

<ul>
<li><b>Supports switched on, but nothing changes on the front end.</b> The template does not call <code>get_block_wrapper_attributes()</code> outside the preview, so the classes and inline styles are never printed.</li>
<li><b>Wide and full buttons missing.</b> The classic theme has no <code>add_theme_support( 'align-wide' )</code>.</li>
<li><b>Returning early before InnerBlocks.</b> If the template stops when a field is empty, the inner area disappears in the editor and the content inside it is not shown.</li>
<li><b>Allowing a parent block without its children in <code>allowed_block_types_all</code>.</b> That filter (Lesson 18) covers every nesting level, so <code>core/list</code> without <code>core/list-item</code>, or <code>core/buttons</code> without <code>core/button</code>, gives a block that cannot hold anything.</li>
</ul>

## Self-check

<details><summary>What does "jsx": true do for an ACF block?</summary>
It is an ACF-specific support flag that lets the template use <code>&lt;InnerBlocks /&gt;</code>. Without it you cannot nest blocks inside your ACF block.
</details>

<details><summary>Why must the allowedBlocks value go through esc_attr( wp_json_encode() )?</summary>
<code>wp_json_encode()</code> turns the PHP array into JSON text. JSON uses double quotes, which would close the HTML attribute; <code>esc_attr()</code> converts them to <code>&amp;quot;</code> so the attribute stays intact and the editor reads the full list.
</details>

<details><summary>How does a block style reach your CSS?</summary>
Each entry in <code>styles</code> adds the class <code>is-style-&lt;name&gt;</code> when the editor picks it. The class arrives through the wrapper attributes, and your <code>style.css</code> targets it.
</details>

<details><summary>Where does the inserter preview get its content for an ACF block?</summary>
From <code>example.attributes.data</code> in block.json. Those values are read by <code>get_field()</code> in the same template, so the preview uses your real markup.
</details>

## Tasks

<ul>
<li>
Build <code>harbor/cta</code> with fields, an InnerBlocks area limited to paragraphs and lists, and an inserter example.
</li>
<li>
Add the Light and Dark styles and <code>blocks/cta/style.css</code>, and check both in the editor and on the front end.
</li>
<li>
Inspect the front-end HTML and find the classes and inline styles that the supports produced.
</li>
<li>
Upgrade <code>harbor/hero</code> with supports, an example, a style and its own stylesheet.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> The CTA block shows a preview in the inserter, accepts only paragraphs and lists inside, changes look with the Dark style, and you can point to the exact block.json key behind each editor control.</p></blockquote>

I finished Lesson 17
