---
title: "Mini-project: a six-block library with documentation"
description: "Ship Hero, CTA, Card Grid, Testimonial Slider, FAQ and Image + Text, a locked landing template, and a README for the team."
order: 35
section: "Module 9: ACF Blocks and the hybrid approach"
minutes: 10
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Plan the library</b> theme.json tokens, folder plan, decision table.

<em>Hour 2 · Guided</em> <b>Image + Text and shared setup</b> Finish the loader, theme.json and the locked template.

<em>Hour 3 · Build alone</em> <b>Assemble and test</b> Verify all six blocks and the landing page.

<em>Hour 4 · Review</em> <b>Document</b> Write the README table, take screenshots, run the checklist.

## Senior HTML developer fast-track

<p>Lesson 35 is the whole of <strong>Day 21</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Visual design of each block.</p>

<strong>Spend your time on</strong> 

<p>Packaging and documenting a block library so other developers and editors can use it.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Component library docs</td><td>README table: block, fields, usage</td></tr><tr><td>Design tokens</td><td>theme.json shared by all blocks</td></tr><tr><td>Release notes</td><td>Git tags and a changelog</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Write the documentation, then have someone else build a page using only your docs.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=build+acf+block+library+wordpress">ACF block library project</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+acf+blocks+workflow+agency">Reusable blocks workflow</a></li><li><a href="https://www.youtube.com/results?search_query=acf+flexible+content+vs+acf+blocks">Flexible content vs ACF blocks</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll build

## 1 The hybrid architecture

<p>A <em>hybrid</em> build uses the block editor and theme.json for the things core does well (typography, colour palette, spacing, simple text blocks) and ACF Blocks only where you need structured, repeatable, designed components. You get consistent design tokens <em>and</em> a controlled content model.</p>


````text
mytheme/
├─ style.css                theme header
├─ theme.json               ★ palette, font sizes, spacing, layout widths
├─ functions.php            requires the files in inc/
├─ inc/
│  ├─ blocks.php            registers every folder under blocks/
│  ├─ editor-governance.php allowed blocks, categories, styles
│  └─ post-types.php        landing post type + locked template
├─ blocks/
│  ├─ hero/  cta/  card-grid/  card/
│  └─ testimonial-slider/  faq/  image-text/
├─ patterns/
│  └─ landing-intro.php
├─ acf-json/                field groups (Local JSON), commit these
├─ assets/vendor/swiper/    local copy of Swiper (npm)
├─ templates/               block theme: index.html, single.html, ...
└─ README.md                block documentation (written in step 6)
````


<blockquote>

<p><strong>Classic theme variant</strong> If you prefer a classic theme, the block code is identical. Templates stay as PHP files. A <code>theme.json</code> file is also supported in classic themes and still provides the palette, font sizes and layout settings used by blocks.</p></blockquote>

## 2 Design tokens in theme.json

<p>Define colours, sizes and widths once, then use the generated CSS custom properties inside every block stylesheet. Keep it small:</p>

theme.json


````json
{
	"$schema": "https://schemas.wp.org/trunk/theme.json",
	"version": 3,
	"settings": {
		"layout": { "contentSize": "760px", "wideSize": "1200px" },
		"color": {
			"palette": [
				{ "slug": "ink",    "name": "Ink",    "color": "#14213d" },
				{ "slug": "paper",  "name": "Paper",  "color": "#ffffff" },
				{ "slug": "accent", "name": "Accent", "color": "#e76f51" },
				{ "slug": "soft",   "name": "Soft",   "color": "#f4f1ec" }
			]
		},
		"typography": {
			"fontSizes": [
				{ "slug": "small",  "name": "Small",  "size": "0.9rem" },
				{ "slug": "medium", "name": "Medium", "size": "1.125rem" },
				{ "slug": "large",  "name": "Large",  "size": "2rem" }
			]
		},
		"spacing": {
			"spacingSizes": [
				{ "slug": "30", "name": "S", "size": "1rem" },
				{ "slug": "50", "name": "M", "size": "2rem" },
				{ "slug": "70", "name": "L", "size": "4rem" }
			]
		}
	}
}
````


<p>After editing, open the Site Editor styles panel and confirm your palette appears; a typo in theme.json can be silently ignored. Check the <code>version</code> number against what your WordPress release documents (3 is used from WordPress 6.6; use 2 for older sites). In a block stylesheet, reference the tokens as CSS variables:</p>

blocks/cta/style.css


````text
.wp-block-acf-cta {
	background: var(--wp--preset--color--ink);
	color: var(--wp--preset--color--paper);
	padding: var(--wp--preset--spacing--50);
}
.wp-block-acf-cta .cta__button {
	background: var(--wp--preset--color--accent);
	color: var(--wp--preset--color--ink);
}
````


## 3 The six blocks: fields and rules

<p>You have already built Hero, CTA, Card and Card Grid (Lesson 33), Testimonial Slider and FAQ (Lesson 34). Build <strong>Image + Text</strong> today and make sure every block meets the same standard. Plan:</p>

<table>
<thead><tr><th>Block</th><th>Name</th><th>Fields</th><th>Mode</th></tr></thead>
<tbody>
<tr><td>Hero</td><td><code>acf/hero</code></td><td>headline, subheadline, background_image, button</td><td>preview</td></tr>
<tr><td>CTA</td><td><code>acf/cta</code></td><td>heading, text, button</td><td>preview</td></tr>
<tr><td>Card Grid</td><td><code>acf/card-grid</code> (+ <code>acf/card</code>)</td><td>columns; inner Card blocks</td><td>preview</td></tr>
<tr><td>Testimonial Slider</td><td><code>acf/testimonial-slider</code></td><td>testimonials (repeater: quote, name, role)</td><td>preview</td></tr>
<tr><td>FAQ</td><td><code>acf/faq</code></td><td>faqs (repeater: question, answer)</td><td>preview</td></tr>
<tr><td>Image + Text</td><td><code>acf/image-text</code></td><td>image, heading, text, layout (select: left / right), button</td><td>preview</td></tr>
</tbody>
</table>

blocks/image-text/render.php


````php
<?php
$image_id = get_field( 'image' );   // Image ID.
$heading  = get_field( 'heading' );
$text     = get_field( 'text' );    // WYSIWYG.
$layout   = get_field( 'layout' );  // Select: left | right.
$button   = get_field( 'button' );  // Link array.

$layout = in_array( $layout, array( 'left', 'right' ), true ) ? $layout : 'left';

$wrapper_attributes = get_block_wrapper_attributes(
	array( 'class' => 'image-text image-text--' . $layout )
);
?>
<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="image-text__media">
		<?php
		if ( $image_id ) {
			echo wp_get_attachment_image( (int) $image_id, 'large' );
		} elseif ( $is_preview ) {
			echo '<p>' . esc_html__( 'Choose an image.', 'mytheme' ) . '</p>';
		}
		?>
	</div>
	<div class="image-text__body">
		<?php if ( $heading ) : ?>
			<h2><?php echo esc_html( $heading ); ?></h2>
		<?php endif; ?>
		<?php if ( $text ) : ?>
			<div class="image-text__text"><?php echo wp_kses_post( $text ); ?></div>
		<?php endif; ?>
		<?php if ( ! empty( $button['url'] ) ) : ?>
			<a class="image-text__button" href="<?php echo esc_url( $button['url'] ); ?>"><?php echo esc_html( $button['title'] ); ?></a>
		<?php endif; ?>
	</div>
</section>
````


<p>Validate the select value against a whitelist (as above) before putting it into a class name: even editor-controlled values should not be echoed unchecked into attributes.</p>

## 4 The locked landing template

<p>Reuse the <code>landing</code> post type from Lesson 34. Its template starts every landing page with <em>Hero → Image + Text → FAQ → CTA</em> and uses <code>template_lock</code> <code>insert</code>, so editors can change content and reorder sections but not add or delete them. For a stricter version, try <code>contentOnly</code> and verify that every field you need to edit is still reachable in your WordPress version.</p>

<ol>
<li>Open <strong>Landing Pages → Add New</strong>. The four blocks appear already inserted.</li>
<li>Try to add a block: adding and removing should be unavailable (this is the lock).</li>
<li>Log in as an Editor in a second browser and repeat.</li>
<li>Check the Lesson 34 allowed-blocks function: it returns only the library blocks for the <code>landing</code> type.</li>
</ol>

## 5 Flexible Content or ACF Blocks?

<p>In Module 7 you built page sections with a Flexible Content field. Both approaches solve the same problem. Use this table to decide:</p>

<table>
<thead><tr><th>Question</th><th>Flexible Content</th><th>ACF Blocks</th></tr></thead>
<tbody>
<tr><td>Where do editors build the page?</td><td>A field group area on the edit screen</td><td>Inside the block editor, with live previews</td></tr>
<tr><td>Works without the block editor?</td><td>Yes (classic editor, any theme)</td><td>No, requires the block editor</td></tr>
<tr><td>Mixing sections with free text</td><td>Awkward: free text is a separate field</td><td>Natural: library blocks and core blocks live together</td></tr>
<tr><td>Reordering and duplicating sections</td><td>Drag rows in the field</td><td>Block toolbar, drag, copy and paste, patterns</td></tr>
<tr><td>Reuse across posts</td><td>Same field group on several post types</td><td>Patterns and block styles</td></tr>
<tr><td>Governance</td><td>Layouts you define are the allowed list</td><td><code>allowed_block_types_all</code> and template locks</td></tr>
<tr><td>Data in the database</td><td>Post meta rows, queryable with <code>meta_query</code></td><td>Stored in <code>post_content</code> block comments; much harder to query</td></tr>
<tr><td>Licence</td><td>ACF Pro</td><td>ACF Pro</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Decision rule</strong> Choose <strong>ACF Blocks</strong> when editors need live previews, mix designed sections with free-form content, or you want patterns. Choose <strong>Flexible Content</strong> when the page is a strict, templated stack of sections, when you must query section data with meta queries, or when the site uses the classic editor. Do not mix both on the same page type unless you have a reason.</p></blockquote>

## 6 Document the library

<p>An undocumented library does not get used. Add a <code>README.md</code> in the theme root with a table like the one below, plus a short “How to add a block” section (copy a folder, rename, change <code>name</code>, add a field group). Replace the screenshot placeholders with real images saved under <code>docs/</code>.</p>

README.md


````text
# Site block library

All blocks are ACF Blocks (ACF Pro 6.x). Registered from `blocks/*/block.json`.

| Block | Name | Fields | Usage notes | Screenshot |
|---|---|---|---|---|
| Hero | `acf/hero` | headline, subheadline, background_image, button | One per page, first on the page. Use full alignment. | `docs/hero.png` (placeholder) |
| CTA | `acf/cta` | heading, text, button | Place near the end of the page. Supports "Outline" style. | `docs/cta.png` (placeholder) |
| Card Grid | `acf/card-grid` | columns; inner `acf/card` blocks | Allows only Card blocks. 2 to 4 columns. | `docs/card-grid.png` (placeholder) |
| Card | `acf/card` | image, title, text, link | Only valid inside Card Grid. | `docs/card.png` (placeholder) |
| Testimonial Slider | `acf/testimonial-slider` | testimonials (quote, name, role) | Loads Swiper only on pages that use it. | `docs/slider.png` (placeholder) |
| FAQ | `acf/faq` | faqs (question, answer) | Prints FAQPage JSON-LD. One per page. | `docs/faq.png` (placeholder) |
| Image + Text | `acf/image-text` | image, heading, text, layout, button | Layout select flips image left or right. | `docs/image-text.png` (placeholder) |

## Rules
- Landing pages start from a locked template (Hero, Image + Text, FAQ, CTA).
- Editors on Pages may use these blocks plus paragraph, heading, list, image and buttons.
- Colours, sizes and spacing come from `theme.json`; do not hard-code them in block CSS.
````


## 7 Acceptance criteria

<ul>
<li>All six blocks appear under the “Site Blocks” category and each has an <code>acf/…</code> name, title, icon and keywords.</li>
<li>Every <code>render.php</code> escapes all output (<code>esc_html</code>, <code>esc_url</code>, <code>esc_attr</code>, <code>wp_kses_post</code>) and uses <code>get_block_wrapper_attributes()</code>.</li>
<li>Each block shows a helpful placeholder in the editor when empty, and prints nothing broken on the front end.</li>
<li>Editors on Pages see only the library plus the basics; landing pages cannot gain or lose sections.</li>
<li>A page without the slider does <strong>not</strong> load Swiper files (View Source proves it).</li>
<li>FAQ outputs valid JSON-LD only on the front end.</li>
<li>Field groups are saved in <code>acf-json/</code>; the README table is complete.</li>
<li>No PHP notices in <code>debug.log</code> while opening and saving a landing page.</li>
</ul>

## 8 Stretch goals (optional)

<ul>
<li>Add a block style “Dark” to Image + Text and a matching rule in its CSS.</li>
<li>Move the block loader and governance code into a site plugin so a theme change cannot break content.</li>
<li>Add a second pattern combining Testimonial Slider and CTA.</li>
<li>Use <code>contentOnly</code> locking on a second post type and note what editors lose.</li>
<li>Run PHPCS with the WordPress standard on the <code>blocks/</code> folder and fix every warning.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Add and validate <code>theme.json</code> (palette, sizes, layout) and use its CSS variables in at least three block stylesheets.
</li>
<li>
Build the Image + Text block and confirm all six blocks register and render on the front end.
</li>
<li>
Create a landing page from the locked template and test the lock as Administrator and Editor.
</li>
<li>
Write the README block table with real screenshots replacing every placeholder.
</li>
<li>
Walk through the acceptance criteria and tick each one; fix failures.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Hard-coding colours in every block.</b> Brand changes then need edits in six places. Use theme.json variables.</li>
<li><b>Leaving field groups only in the database.</b> Without <code>acf-json/</code> (or PHP-registered groups) a block deployed to another site has no fields.</li>
<li><b>Forgetting to deploy the vendor files.</b> Swiper works locally but breaks on the server when <code>assets/vendor/</code> was ignored by Git.</li>
</ul>

## Self-check

<details><summary>When would you still choose Flexible Content over ACF Blocks?</summary>
When the site uses the classic editor, the page is a strict stack of sections, or you need to query section data with meta queries.
</details>

<details><summary>Why validate a Select field's value before using it in a class name?</summary>
Defence in depth: the field is editor-controlled but values can be altered in the database or by imports. A whitelist makes sure only expected strings reach HTML attributes.
</details>

<details><summary>What does the template lock <code>insert</code> allow?</summary>
Editors can reorder and edit the blocks in the template but cannot add or remove blocks.
</details>

Mark Lesson 35 complete
