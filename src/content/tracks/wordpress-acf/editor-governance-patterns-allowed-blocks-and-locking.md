---
title: "Editor governance: patterns, allowed blocks and locking"
description: "Give the Harbor team ready-made layouts and take away the blocks they should not use."
order: 18
section: "Phase 3: ACF blocks"
minutes: 10
level: "Intermediate"
---

<em>35 min &middot; Learn</em> <b>Patterns, filters, templates</b> Three tools for controlling the editor.

<em>50 min &middot; Guided</em> <b>Landing pattern and block rule</b> A Harbor pattern and an allowed-blocks filter for pages.

<em>35 min &middot; Alone</em> <b>Starting template for pages</b> New pages open with a hero and a paragraph.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Review a flawed allowed-blocks filter.

<strong>You know this from HTML, CSS and JS</strong>

<p>A pattern is a saved snippet of blocks, like an entry in your snippets library. Allowed blocks and locking are design system rules enforced by the editor, like a linter for content: the editor cannot add what the design does not have.</p>

<strong>You know this from Elementor</strong>

<p>A <strong>block pattern</strong> is like an Elementor saved template or saved section that you insert from the library: a group of blocks with sample content, which the editor then changes. One difference: once inserted, a pattern is copied into the page, like inserting a saved template; later edits to the pattern file do not update existing pages. Limiting blocks is like hiding widgets from a client: in Elementor you would use the Element Manager or the Role Manager (the "edit content only" access in the Role Manager is Elementor Pro). Here you do it in code, per post type.</p>

## Learn

## 1 Why governance matters for clients

<p><strong>Governance</strong> means deciding what editors can and cannot do in the editor. A client with every core block, every color and free layout will, after a few months, have pages that no longer match the design. Harbor uses three tools:</p>

<table>
<thead><tr><th>Tool</th><th>What it does</th><th>Harbor use</th></tr></thead>
<tbody>
<tr><td>Block pattern</td><td>A ready-made group of blocks in the inserter's Patterns tab</td><td>"Harbor landing page": hero, CTA, testimonial</td></tr>
<tr><td><code>allowed_block_types_all</code> filter</td><td>Limits which blocks the inserter offers</td><td>Pages get Harbor blocks plus a few text blocks</td></tr>
<tr><td>Post type <code>template</code> and <code>template_lock</code></td><td>Blocks that a new post starts with, and whether they can be moved or removed</td><td>New pages start with a hero</td></tr>
</tbody>
</table>

## 2 Patterns from the patterns/ folder

<p>Since WordPress 6.0, any theme, classic or block, can put PHP files in a <code>patterns/</code> folder. WordPress registers each file as a pattern from the comment header at the top. The header needs at least <code>Title</code>, <code>Slug</code> and <code>Categories</code>. You can also call <code>register_block_pattern()</code> on <code>init</code>, but the folder is simpler and keeps markup out of PHP strings.</p>

wp-content/themes/harbor/patterns/landing-page.php


````php
<?php
/**
 * Title: Harbor landing page
 * Slug: harbor/landing-page
 * Categories: harbor
 * Description: Hero, call to action and a testimonial in the Harbor style.
 * Keywords: landing, harbor, campaign
 * Post Types: page
 */
?>
<!-- wp:harbor/hero {"name":"harbor/hero","data":{},"mode":"preview"} /-->

<!-- wp:heading -->
<h2 class="wp-block-heading"><?php esc_html_e( 'Why Harbor', 'harbor' ); ?></h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p><?php esc_html_e( 'Write two or three sentences about the offer.', 'harbor' ); ?></p>
<!-- /wp:paragraph -->

<!-- wp:harbor/testimonial {"name":"harbor/testimonial","data":{},"mode":"preview"} /-->

<!-- wp:harbor/cta {"name":"harbor/cta","data":{},"mode":"preview"} /-->
````


<ul>
<li>The header is a PHP comment. <code>Slug</code> must be unique, so it uses the <code>harbor/</code> namespace. <code>Post Types: page</code> shows the pattern only when editing pages.</li>
<li>The file is PHP, so text can be translated and escaped with <code>esc_html_e()</code>.</li>
<li>The ACF blocks have an empty <code>data</code> object, so each one shows its empty-state hint after inserting. The safest way to get the exact markup for your engine version is to build the layout in the editor, open <strong>Code editor</strong> and copy it. Pattern content with filled ACF data also contains the generated field keys.</li>
</ul>

<p>The category <code>harbor</code> does not exist yet. Register it on <code>init</code>:</p>

wp-content/themes/harbor/inc/acf-setup.php (add at the end)


````php
/**
 * Pattern category for Harbor patterns.
 */
function harbor_pattern_category() {
	register_block_pattern_category(
		'harbor',
		array( 'label' => __( 'Harbor', 'harbor' ) )
	);
}
add_action( 'init', 'harbor_pattern_category' );
````


## 3 Limiting blocks with allowed\_block\_types\_all

<p><code>allowed_block_types_all</code> is a filter (added in WordPress 5.8) that receives the list of allowed blocks and the <strong>editor context</strong>, an object that tells you what is being edited. Return <code>true</code> for all blocks, or an array of block names. On pages, Harbor offers its own blocks and a few text blocks; other post types keep every block.</p>

wp-content/themes/harbor/inc/acf-setup.php (add at the end)


````php
/**
 * Limit the blocks editors can insert on pages.
 *
 * @param bool|string[]           $allowed_block_types  Allowed block names, or true for all.
 * @param WP_Block_Editor_Context $block_editor_context Current editor context.
 * @return bool|string[]
 */
function harbor_allowed_blocks( $allowed_block_types, $block_editor_context ) {
	if ( empty( $block_editor_context->post ) || 'page' !== $block_editor_context->post->post_type ) {
		return $allowed_block_types;
	}

	return array(
		'harbor/hero',
		'harbor/cta',
		'harbor/pricing',
		'harbor/trainer-grid',
		'harbor/testimonial',
		'core/paragraph',
		'core/heading',
		'core/list',
		'core/list-item',
		'core/image',
		'core/separator',
	);
}
add_filter( 'allowed_block_types_all', 'harbor_allowed_blocks', 10, 2 );
````


<ul>
<li><code>empty( $block_editor_context-&gt;post )</code>: some editors, like the widgets screen, have no post. In that case we change nothing.</li>
<li><code>'page' !== ...-&gt;post_type</code>: posts and other types return the original value untouched.</li>
<li>The list includes Harbor blocks you build in Lesson 19. Listing a block that is not registered yet is harmless.</li>
<li>The filter applies to the whole editor, including inner areas. Blocks used inside the CTA (paragraph, list, list item) must be in this list too.</li>
<li><code>10, 2</code>: priority 10 and two arguments, because we need the context.</li>
</ul>

## 4 Templates and locking on a post type

<p>A post type can have a <code>template</code>: blocks that a new post starts with. <code>template_lock</code> controls changes: <code>'all'</code> (no inserting, moving or deleting), <code>'insert'</code> (move only) or <code>'contentOnly'</code> (edit content of existing blocks only). For a post type you register, pass both in <code>register_post_type()</code>; the post type also needs <code>'editor'</code> in <code>supports</code> and <code>'show_in_rest' =&gt; true</code>, or the block editor is not used.</p>

<p>Harbor's <code>trainer</code> post type supports only title, thumbnail and revisions: all its content is ACF fields, so a block template does not apply there. That is a valid governance choice too: no free content at all. For pages, which already exist, change the post type object on <code>init</code>:</p>

wp-content/themes/harbor/inc/acf-setup.php (add at the end)


````php
/**
 * New pages start with a hero and an intro paragraph.
 */
function harbor_page_template() {
	$page_type = get_post_type_object( 'page' );
	if ( ! $page_type ) {
		return;
	}

	$page_type->template = array(
		array( 'harbor/hero' ),
		array(
			'core/paragraph',
			array( 'placeholder' => __( 'Introduce the page in one or two sentences.', 'harbor' ) ),
		),
	);
}
add_action( 'init', 'harbor_page_template', 20 );
````


<p>We set no <code>template_lock</code>, so editors can still add and remove blocks. The template only applies to new pages; existing pages are not changed. Priority 20 runs after post types are registered.</p>

<blockquote>

<p><strong>Watch out</strong> A strict lock (<code>'all'</code>) on pages would block every page, including ones built with patterns. Use strict locks on dedicated post types with one fixed layout.</p></blockquote>

## Build it on Harbor Fitness

<ol>
<li>Add <code>harbor_pattern_category()</code> to <code>inc/acf-setup.php</code>.</li>
<li>Create <code>blocks/testimonial/</code> now with only a <code>block.json</code> (name <code>harbor/testimonial</code>, title "Testimonial", the same <code>"acf"</code> key) and a <code>render.php</code> that only prints a hint in the editor. You finish it in Lesson 19; the pattern needs the block to exist.
wp-content/themes/harbor/blocks/testimonial/render.php (placeholder until Lesson 19)

````php
<?php
if ( $is_preview ) {
	echo '<p class="harbor-block-empty">' . esc_html__( 'Testimonial: finished in Lesson 19.', 'harbor' ) . '</p>';
}
````

</li>
<li>Create <code>patterns/landing-page.php</code> from Learn 2. Better: build hero, heading, paragraph, testimonial and CTA on a test page, open <strong>Code editor</strong>, and paste that markup under the header.</li>
<li>Open <strong>Pages &rsaquo; Add New Page</strong>, click <strong>+</strong>, open the <strong>Patterns</strong> tab and pick the <strong>Harbor</strong> category. Insert "Harbor landing page". Each ACF block shows its hint.</li>
<li>Add <code>harbor_allowed_blocks()</code> from Learn 3. Reload the page editor and open the inserter: only the listed blocks appear. Open <strong>Posts &rsaquo; Add New Post</strong>: all blocks are still there.</li>
<li>Check the pattern still appears on pages. If a pattern contains a block that is not allowed, the editor may hide it, so keep pattern blocks inside the allowed list.</li>
<li>Add <code>harbor_page_template()</code> from Learn 4. Create a new page: it opens with an empty hero and a paragraph with the placeholder. Open an existing page: nothing changed.</li>
</ol>

<p><strong>On your own:</strong> create a second pattern, <code>patterns/class-promo.php</code> (slug <code>harbor/class-promo</code>), with a heading, a paragraph and a CTA whose inner area already holds a paragraph. Then add <code>$page_type-&gt;template_lock = 'insert';</code> below the <code>$page_type-&gt;template = ...;</code> statement in <code>harbor_page_template()</code>, create a new page, note what editors can no longer do, and remove the line again.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Only allow my Harbor blocks plus paragraphs and lists on pages in the block editor.</p>

AI answer: functions.php


````php
add_filter( 'allowed_block_types', function( $allowed ) {
	global $post;
	if ( $post->post_type == 'page' ) {
		return array( 'harbor/hero', 'harbor/cta', 'core/paragraph', 'core/list' );
	}
} );
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Old filter name.</strong> <code>allowed_block_types</code> was replaced by <code>allowed_block_types_all</code> in WordPress 5.8; the old one is deprecated. The new filter passes an editor context as the second argument.</li>
<li><strong>Relying on <code>global $post</code>.</strong> In some editors (widgets, site editor) there is no post, so <code>$post-&gt;post_type</code> triggers a warning. Use <code>$block_editor_context-&gt;post</code> and check it is not empty.</li>
<li><strong>No return value for other post types.</strong> For posts the function returns <code>null</code> instead of the value it received. A filter must always return something; return <code>$allowed</code> unchanged.</li>
<li><strong>List without list items.</strong> <code>core/list</code> is allowed but <code>core/list-item</code> is not, so editors cannot add items to a list.</li>
<li><strong>Incomplete Harbor list and an anonymous function.</strong> Pricing, trainer grid and testimonial are missing, and a closure cannot be removed by a child theme or plugin with <code>remove_filter()</code>. Use a named, prefixed function.</li>
</ol>

<p><strong>Fixed version:</strong> </p>
corrected: inc/acf-setup.php

````php
function harbor_allowed_blocks( $allowed_block_types, $block_editor_context ) {
	if ( empty( $block_editor_context->post ) || 'page' !== $block_editor_context->post->post_type ) {
		return $allowed_block_types;
	}
	return array(
		'harbor/hero',
		'harbor/cta',
		'harbor/pricing',
		'harbor/trainer-grid',
		'harbor/testimonial',
		'core/paragraph',
		'core/list',
		'core/list-item',
	);
}
add_filter( 'allowed_block_types_all', 'harbor_allowed_blocks', 10, 2 );
````

</details>

## Common mistakes

<ul>
<li><b>Pattern category not registered.</b> The pattern works but lands under "Uncategorized" or is hard to find. Register <code>harbor</code> with <code>register_block_pattern_category()</code>.</li>
<li><b>Expecting pattern changes to update pages.</b> Inserting a pattern copies its blocks. Editing <code>patterns/landing-page.php</code> later changes only future inserts.</li>
<li><b>Locking every page.</b> A strict <code>template_lock</code> on <code>page</code> stops editors from using patterns or adding sections. Lock dedicated post types, not general ones.</li>
<li><b>Forgetting that governance is not security.</b> Hiding blocks in the inserter is about guidance. Capabilities and roles still decide who can edit or publish.</li>
</ul>

## Self-check

<details><summary>Can a classic theme register patterns from a patterns/ folder?</summary>
Yes. Since WordPress 6.0 WordPress registers the files in the active theme's <code>patterns/</code> folder, without checking for a block theme. Each file needs a header with at least Title, Slug and Categories.
</details>

<details><summary>What are the two arguments of allowed_block_types_all, and what should you return?</summary>
The current value (true or an array of block names) and a <code>WP_Block_Editor_Context</code> object. Return an array of names to limit the inserter, or the original value unchanged when your rule does not apply.
</details>

<details><summary>What is the difference between template_lock 'all', 'insert' and 'contentOnly'?</summary>
<code>'all'</code>: no inserting, moving or deleting. <code>'insert'</code>: blocks can be moved but not added or removed. <code>'contentOnly'</code>: only the content of existing blocks can be edited.
</details>

<details><summary>Why does the trainer post type not need a block template?</summary>
It does not support the editor at all. All trainer content is in ACF fields, so editors fill a fixed form and cannot change the layout, which is the strictest governance.
</details>

## Tasks

<ul>
<li>
Register the <code>harbor</code> pattern category and create <code>patterns/landing-page.php</code>.
</li>
<li>
Insert the "Harbor landing page" pattern on a new page from the Patterns tab.
</li>
<li>
Add <code>harbor_allowed_blocks()</code> and confirm pages show only the allowed list while posts show all blocks.
</li>
<li>
Add the starting template for new pages and test it on a new and an existing page.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> A new page opens with a hero, the Harbor pattern is in its own category, the page inserter shows only the allowed blocks, and you can explain to a client why some blocks are missing.</p></blockquote>

I finished Lesson 18
