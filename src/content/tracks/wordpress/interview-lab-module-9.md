---
title: "Interview lab: module 9"
description: "Questions companies ask about module 9, with model answers."
order: 54
section: "Interview labs"
minutes: 15
level: "Intermediate"
---

<p>For ACF Blocks and the hybrid approach, interviewers want to know whether you can build editor-friendly components without giving editors enough rope to break the design, and whether you understand where the data lives. As a career-changer, lean on your front-end background: talk about components, props, design tokens and handoff, then show you know the WordPress mechanics (block.json, render templates, theme.json, allowed blocks).</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
What is an ACF Block, and how does it differ from a native Gutenberg block?</summary>

<p><strong>Model answer:</strong> An ACF Block is a block whose editing UI is built from ACF field groups and whose output is a PHP render template, so you do not need React or a JavaScript build step. ACF Blocks require ACF PRO. A native block is usually written in JavaScript with its own edit and save components, and can offer a richer, fully inline editing experience. With an ACF Block the values are stored as block attributes inside <code>post_content</code> and rendered server-side each time. The trade-off is speed of development and PHP familiarity versus less inline editing polish. For many agency projects, ACF Blocks are the pragmatic choice for custom components.</p>

<p><strong>Likely follow-up:</strong> When would you still write a native block? When you need rich inline editing, heavy client-side interactivity in the editor, or you are distributing a plugin without requiring ACF PRO.</p>

<p><strong>Red flag:</strong> Saying ACF Blocks are "just shortcodes" or claiming they work in the free version of ACF.</p>
</details>

<details>
<summary>
Junior
What goes in an ACF block's <code>block.json</code>, and what is the <code>acf</code> key for?</summary>

<p><strong>Model answer:</strong> <code>block.json</code> is the standard WordPress block metadata file: name, title, category, icon, description, <code>supports</code>, and asset references such as <code>style</code>. ACF 6 reads an extra <code>acf</code> object in it for ACF-specific settings. The two I use most are <code>renderTemplate</code>, which points to the PHP file that outputs the block, and <code>mode</code>, which controls whether editors see a live preview, an edit form, or auto (preview that flips to the form when the block is selected). Registering the block is then a call to <code>register_block_type()</code> on the block's folder. The older <code>acf_register_block_type()</code> still works, but block.json is the current recommended route.</p>

<p><strong>Likely follow-up:</strong> What if the block does not appear? Validate the JSON (a typo fails quietly), check the folder path passed to <code>register_block_type()</code>, then check the field group location rule targets the block.</p>

<p><strong>Red flag:</strong> Not knowing block.json exists, or hard-coding all block settings in PHP out of habit.</p>
</details>

<details>
<summary>
Mid
What are Flexible Content fields and ACF Blocks each good at, and how do they store data?</summary>

<p><strong>Model answer:</strong> Flexible Content stores layout rows as post meta and gives the editor a separate panel outside the block editor. That makes the data queryable and keeps editors away from styling, but the page is edited in a form, not visually. ACF Blocks live inside the block editor, keep their data in <code>post_content</code>, and can be mixed freely with core blocks, patterns and a theme.json design system. Flexible Content suits strictly structured pages or sites already built that way. ACF Blocks suit sites that want to move toward the block editor and native WordPress features. Neither is universally better; it depends on the editing model the client needs.</p>

<p><strong>Likely follow-up:</strong> Can you query by a value inside a block? Not easily with meta queries, because it sits in serialized block markup. If you need to query it, store it in a real field too.</p>

<p><strong>Red flag:</strong> Declaring one approach "dead" without discussing editor workflow, data portability or existing content.</p>
</details>

<details>
<summary>
Mid
You come from years of HTML/CSS/JS. How would you explain a block library and theme.json to a front-end team?</summary>

<p><strong>Model answer:</strong> I would call blocks components and the block library the design system. A block has inputs (fields, like props), a template (render file), and scoped styles. theme.json is the token layer: colors, font sizes, spacing scale, layout widths, and per-block defaults, which WordPress turns into CSS custom properties and editor controls. So designers define tokens once, and editors can only choose from them. The hybrid approach means the theme controls global design through theme.json, core blocks handle generic content, and ACF Blocks cover the bespoke components such as hero, testimonial or pricing table. The front-end team then writes CSS against those tokens instead of fighting editor-generated inline styles.</p>

<p><strong>Likely follow-up:</strong> How do you stop editors using arbitrary colors? Set a custom palette and disable custom color and gradients in theme.json settings.</p>

<p><strong>Red flag:</strong> Treating blocks as page-builder widgets and ignoring design tokens.</p>
</details>



### Real-world scenarios



<details>
<summary>
Mid
A client says the block preview in the editor looks different from the front end. How do you debug it?</summary>

<p><strong>Model answer:</strong> First I find out what differs: fonts, spacing, colors, or layout. Usually the cause is that the theme stylesheet is not loaded in the editor, or the block's own CSS is only enqueued on the front end. I would check that the block's <code>style</code> in block.json is used, since block styles registered that way load in both contexts. I also confirm the theme calls <code>add_editor_style()</code> or that theme.json styles apply, and look for selectors depending on front-end wrappers like <code>body</code> or <code>.site-main</code>. In the render template, <code>$is_preview</code> lets me handle editor-only differences, such as not autoplaying a video or showing placeholder text. I also test with <code>mode</code> set to preview so what editors see is the real render.</p>

<p><strong>Likely follow-up:</strong> The preview is empty for a new block. Provide <code>example</code> data in block.json, and render a sensible placeholder when fields are empty.</p>

<p><strong>Red flag:</strong> Duplicating all CSS into a separate editor stylesheet by hand without finding the root cause.</p>
</details>

<details>
<summary>
Mid
Performance review: a slider script loads on every page, but only one block uses it. What do you do?</summary>

<p><strong>Model answer:</strong> Move the asset registration into the block so it loads only when the block is on the page. With block.json, referencing <code>style</code> and script handles means WordPress enqueues them when that block renders, rather than globally. For ACF blocks, I register the script handle (with dependencies) and reference it from block.json, rather than enqueueing it in <code>wp_enqueue_scripts</code> unconditionally. I verify with the network tab on a page without the block, and check that the block still works when it appears in a pattern or reusable block. If the library is large, I would also consider lazy initialization or a lighter alternative such as CSS scroll snap.</p>

<p><strong>Likely follow-up:</strong> What about a block rendered by <code>do_blocks()</code> in a template? Assets load when the block is rendered through the block pipeline, which is why you should render via blocks, not hard-coded markup.</p>

<p><strong>Red flag:</strong> Dumping everything in one global bundle "to keep it simple."</p>
</details>

<details>
<summary>
Senior
Editors keep inserting blocks you did not design and breaking layouts. How do you govern what they can insert?</summary>

<p><strong>Model answer:</strong> I treat it as layered governance. Globally, I use an allow list with the <code>allowed_block_types_all</code> filter, scoped by context so the Site Editor and templates remain unrestricted; applying it everywhere can break the Site Editor. I can vary it by post type or by capability, for example giving administrators more. Inside container blocks I use <code>allowedBlocks</code> and template locking, so a layout block accepts only specific children in a fixed order. theme.json removes free-form options such as custom colors or font sizes. Then I give editors patterns for the common layouts, remembering that disabled blocks also make patterns that use them unavailable. Finally, documentation tells editors which block to use when.</p>

<p><strong>Likely follow-up:</strong> What if the client demands a block you have disabled? Add it deliberately, with a defined design, rather than opening everything.</p>

<p><strong>Red flag:</strong> Hiding blocks with CSS only, or locking the site so tightly the client cannot do their work.</p>
</details>

<details>
<summary>
Senior
You inherit a site built on Flexible Content and the client wants to move to blocks. How do you plan it?</summary>

<p><strong>Model answer:</strong> I start by auditing layouts: which are used, how often, and what content exists. I would not rewrite everything at once. A common route is to rebuild each layout as an ACF Block with the same field names and similar markup, so existing templates can be reused as render templates. Then I write a migration script, run first on staging, that converts each row into block markup in <code>post_content</code>, with backups and a dry-run mode. During the transition, both systems can coexist per post type. I also check things that depended on meta, such as archive queries, search and REST output. After content is migrated, I retire the old field group and test redirects, SEO output and editor training.</p>

<p><strong>Likely follow-up:</strong> What is the biggest risk? Losing content or breaking queries that relied on meta fields, so verification and rollback matter most.</p>

<p><strong>Red flag:</strong> Proposing a big-bang rewrite on the live site with no backup or content audit.</p>
</details>

<details>
<summary>
Senior
Your agency is handing a custom block library to another team. What do you deliver?</summary>

<p><strong>Model answer:</strong> Code that is predictable and documentation that is findable. Each block lives in its own folder with block.json, render template, styles and field group (stored as ACF JSON or registered in PHP so it is version controlled). I add a README per block covering purpose, fields, options, example markup and known limits. For editors, I provide a short guide with screenshots, plus patterns for common pages, and a reference page that shows every block. For developers, I document naming conventions, how to add a block, the allowed-block rules, theme.json tokens and the build or deploy process. I add test content or a staging site and walk the new team through it. I also agree on who owns future changes and how they are versioned.</p>

<p><strong>Likely follow-up:</strong> How do you avoid field group drift between environments? Keep ACF JSON in version control and sync it as part of deployment.</p>

<p><strong>Red flag:</strong> "The code is self-documenting," or field groups that exist only in one database.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Write the <code>block.json</code> and render template for a simple "Callout" ACF block with a title and text, with an editor preview.</summary>

<p><strong>Model answer:</strong> I register the block with ACF settings in block.json, keep the render template small, escape every output, and handle empty fields. The field group (title, text) is created separately in ACF and located on this block.</p>
blocks/callout/block.json


````json
{
  "$schema": "https://schemas.wp.org/trunk/block.json",
  "apiVersion": 3,
  "name": "acf/callout",
  "title": "Callout",
  "category": "text",
  "icon": "megaphone",
  "description": "A highlighted message with a title.",
  "style": "file:./style.css",
  "supports": { "align": false, "anchor": true },
  "acf": {
    "mode": "preview",
    "renderTemplate": "render.php"
  },
  "example": {
    "attributes": {
      "mode": "preview",
      "data": { "title": "Heads up", "text": "Preview text for the inserter." }
    }
  }
}
````


blocks/callout/render.php


````php
<?php
/**
 * Callout block render template.
 *
 * @var array $block The block settings and attributes.
 */
$title = get_field( 'title' );
$text  = get_field( 'text' );

if ( ! $title && ! $text ) {
	if ( ! empty( $is_preview ) ) {
		echo '<p>' . esc_html__( 'Add a title and text.', 'mytheme' ) . '</p>';
	}
	return;
}

$wrapper = get_block_wrapper_attributes( array( 'class' => 'callout' ) );
?>
<aside <?php echo $wrapper; // phpcs:ignore WordPress.Security.EscapeOutput ?>>
	<?php if ( $title ) : ?>
		<h3 class="callout__title"><?php echo esc_html( $title ); ?></h3>
	<?php endif; ?>
	<?php if ( $text ) : ?>
		<p class="callout__text"><?php echo esc_html( $text ); ?></p>
	<?php endif; ?>
</aside>
````



<p><strong>Likely follow-up:</strong> What if editors must nest other blocks inside it? Enable <code>supports.jsx</code> and output an <code>&lt;InnerBlocks /&gt;</code> element in the template, optionally constrained with <code>allowedBlocks</code>, <code>template</code> and <code>templateLock</code>. How does it get registered? A loop in <code>functions.php</code> calling <code>register_block_type()</code> on each block folder, as shown in the next question.</p>

<p><strong>Red flag:</strong> Echoing fields unescaped, or leaving an empty wrapper when no content is entered.</p>
</details>

<details>
<summary>
Mid
Register every block folder in a theme automatically, and restrict the editor to a set of allowed blocks without breaking the Site Editor.</summary>

<p><strong>Model answer:</strong> I glob for <code>block.json</code> files on <code>init</code> and register each folder. For restriction, I use <code>allowed_block_types_all</code>, return all blocks for template editing contexts, and an allow list for posts and pages. The allow list includes my ACF blocks plus a few core ones.</p>
functions.php


````php
<?php
add_action( 'init', 'mytheme_register_blocks' );
function mytheme_register_blocks() {
	foreach ( glob( get_theme_file_path( 'blocks/*/block.json' ) ) as $file ) {
		register_block_type( dirname( $file ) );
	}
}

add_filter( 'allowed_block_types_all', 'mytheme_allowed_blocks', 10, 2 );
function mytheme_allowed_blocks( $allowed, $context ) {
	// Leave template and template part editing (Site Editor) unrestricted.
	if ( ! empty( $context->post ) && in_array( $context->post->post_type, array( 'wp_template', 'wp_template_part' ), true ) ) {
		return $allowed;
	}
	if ( isset( $context->name ) && 'core/edit-site' === $context->name ) {
		return $allowed;
	}

	if ( ! empty( $context->post ) && in_array( $context->post->post_type, array( 'post', 'page' ), true ) ) {
		return array(
			'core/paragraph',
			'core/heading',
			'core/image',
			'core/list',
			'core/group',
			'acf/callout',
		);
	}
	return $allowed;
}
````



<p><strong>Likely follow-up:</strong> Why include <code>core/group</code>? Patterns and layouts often depend on it, and blocks used inside patterns must be allowed too.</p>

<p><strong>Red flag:</strong> Returning a fixed array unconditionally, which can break the Site Editor and template editing.</p>
</details>

<details>
<summary>
Senior
Build an FAQ block that outputs accessible markup and FAQPage structured data, using a repeater.</summary>

<p><strong>Model answer:</strong> A repeater (ACF PRO) holds question and answer pairs. The template renders <code>&lt;details&gt;</code> elements for the visible content, and builds a JSON-LD array from the same data so markup and schema never disagree. I encode with <code>wp_json_encode()</code> and only output the schema outside the editor preview. Schema must match visible content, and I would check it with a rich results test. I keep answers as plain text here; if I allowed HTML, I would sanitise with <code>wp_kses_post()</code> and strip tags for the schema. Also note that search engines have limited FAQ rich result display, so I would not promise visual search gains to the client.</p>
blocks/faq/render.php


````php
<?php
$items = array();
if ( have_rows( 'faq_items' ) ) {
	while ( have_rows( 'faq_items' ) ) {
		the_row();
		$q = sanitize_text_field( get_sub_field( 'question' ) );
		$a = sanitize_textarea_field( get_sub_field( 'answer' ) );
		if ( $q && $a ) {
			$items[] = array( 'q' => $q, 'a' => $a );
		}
	}
}
if ( ! $items ) {
	return;
}
?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => 'faq' ) ); // phpcs:ignore WordPress.Security.EscapeOutput ?>>
	<?php foreach ( $items as $item ) : ?>
		<details>
			<summary><?php echo esc_html( $item['q'] ); ?></summary>
			<p><?php echo esc_html( $item['a'] ); ?></p>
		</details>
	<?php endforeach; ?>
</div>
<?php
if ( empty( $is_preview ) ) {
	$schema = array(
		'@context'   => 'https://schema.org',
		'@type'      => 'FAQPage',
		'mainEntity' => array_map(
			static function ( $item ) {
				return array(
					'@type'          => 'Question',
					'name'           => $item['q'],
					'acceptedAnswer' => array(
						'@type' => 'Answer',
						'text'  => $item['a'],
					),
				);
			},
			$items
		),
	);
	echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_HEX_TAG ) . '</script>'; // phpcs:ignore WordPress.Security.EscapeOutput
}
````



<p><strong>Likely follow-up:</strong> Two FAQ blocks on one page? Merge or output one combined schema, since duplicate FAQPage entries can cause validation problems.</p>

<p><strong>Red flag:</strong> Schema text that does not appear on the page, or building JSON by string concatenation without encoding.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://www.billerickson.net/building-acf-blocks-with-block-json/">Building ACF Blocks with block.json (Bill Erickson)</a></li>
<li><a href="https://developer.wordpress.org/news/snippets/limiting-allowed-blocks-without-breaking-the-site-editor/">Limiting allowed blocks without breaking the Site Editor (WordPress Developer Blog)</a></li>
<li><a href="https://developer.wordpress.org/news/2024/01/how-to-disable-specific-blocks-in-wordpress/">How to disable specific blocks in WordPress (WordPress Developer Blog)</a></li>
<li><a href="https://phoenix.wordcamp.org/2023/session/migrating-your-workflow-from-acf-flexible-content-to-acf-blocks/">Migrating Your Workflow from ACF Flexible Content to ACF Blocks (WordCamp Phoenix 2023)</a></li>
<li><a href="https://www.advancedcustomfields.com/resources/acf-blocks/">ACF Blocks reference entry (Advanced Custom Fields)</a></li>
</ul></p>
