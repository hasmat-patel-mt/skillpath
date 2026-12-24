---
title: "Flexible content: build your own page builder"
description: "Give editors a list of approved sections they can add and reorder, while every section's markup stays in your theme."
order: 13
section: "Phase 2: Repeater, options and flexible content"
minutes: 12
level: "Intermediate"
---

<em>35 min &middot; Learn</em> <b>Layouts and the render loop</b> Page template, layouts, allowlist, template parts.

<em>60 min &middot; Guided</em> <b>Build the builder</b> Field group with six layouts, landing.php, hero and text_image parts.

<em>40 min &middot; Alone</em> <b>The cta part</b> Write a part from the field list alone.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Spot the missing allowlist.

<strong>You know this from HTML, CSS and JS</strong>

<p>You probably keep a library of sections (hero, text with image, call to action) and paste them into a page in the order the design asks for. Flexible Content hands that library to the editor. Each section is one PHP partial with your markup; the editor only chooses which sections and in what order.</p>

<strong>You know this from Elementor</strong>

<p>In Elementor an editor can add any section, any widget, any colour. That freedom is why client sites drift away from the design. Flexible content is the controlled version: the editor still clicks "Add section" and drags sections up and down, but they can only choose from the sections you built (hero, text and image, class grid, testimonials, call to action, FAQ), and they only fill in content. Spacing, fonts and markup come from your template parts. Think of each layout as a saved Elementor section template that the editor can fill but not restyle.</p>

<blockquote>

<p><strong>See the sections before you build them</strong> The section library shows each section of this lesson rendered, next to its HTML, CSS and PHP. You can edit the HTML and CSS there and watch the preview change. It also has the CSS for every section, which this lesson does not repeat.</p></blockquote>

## Learn

## 1 Layouts

<p>A <strong>flexible content</strong> field is like a repeater where each row can have a different set of sub fields. Each set is a <strong>layout</strong>. A layout has a <strong>Label</strong> (what the editor sees, "Call to action") and a <strong>Name</strong> (what your code sees, <code>cta</code>). Harbor's field <code>page_sections</code> has six layouts:</p>

<table>
<thead><tr><th>Layout name</th><th>Label</th><th>Sub fields</th></tr></thead>
<tbody>
<tr><td><code>hero</code></td><td>Hero</td><td><code>hero_heading</code> text, <code>hero_text</code> textarea, <code>hero_image</code> image (ID), <code>hero_button</code> clone (Lesson 14)</td></tr>
<tr><td><code>text_image</code></td><td>Text and image</td><td><code>ti_heading</code> text, <code>ti_text</code> WYSIWYG, <code>ti_image</code> image (ID), <code>ti_image_side</code> select (left, right)</td></tr>
<tr><td><code>class_grid</code></td><td>Class grid</td><td><code>cg_heading</code> text, <code>cg_type</code> taxonomy (class_type, Term ID), <code>cg_count</code> number</td></tr>
<tr><td><code>testimonials</code></td><td>Testimonials</td><td><code>tm_heading</code> text, <code>tm_items</code> relationship to testimonial (Post ID)</td></tr>
<tr><td><code>cta</code></td><td>Call to action</td><td><code>cta_heading</code> text, <code>cta_text</code> textarea, <code>cta_button</code> clone (Lesson 14)</td></tr>
<tr><td><code>faq</code></td><td>FAQ</td><td><code>faq_heading</code> text, <code>faq_items</code> repeater (<code>faq_question</code> text, <code>faq_answer</code> textarea)</td></tr>
</tbody>
</table>

<p>The sub field names start with a layout prefix (<code>hero_</code>, <code>ti_</code>, <code>cg_</code> ...). They would work without it, but the prefix makes it obvious in code and in the database which section a value belongs to. The group <code>group_harbor_page_sections</code> is shown only on pages that use the "Landing page" template.</p>

<p>Storage follows the repeater pattern: the meta key <code>page_sections</code> holds the list of layout names in order, and each value is saved as <code>page_sections_{row}_{sub field}</code>, for example <code>page_sections_0_hero_heading</code>.</p>

## 2 The page template and the render loop

<p>A <strong>page template</strong> is a PHP file with a <code>Template Name:</code> comment at the top. WordPress then lists it in the page editor's Template setting. Templates can sit in a sub folder of the theme (one level deep). Harbor uses <code>page-template/</code>.</p>

wp-content/themes/harbor/page-template/landing.php


````php
<?php
/**
 * Template Name: Landing page
 * Template Post Type: page
 *
 * Builds the page from the page_sections flexible content field.
 *
 * @package Harbor
 */

get_header();

// The only layouts this template knows how to render.
$harbor_layouts = array( 'hero', 'text_image', 'class_grid', 'testimonials', 'cta', 'faq' );

while ( have_posts() ) :
	the_post();
	?>
	<article <?php post_class( 'landing' ); ?>>
		<?php
		if ( function_exists( 'have_rows' ) && have_rows( 'page_sections' ) ) :
			while ( have_rows( 'page_sections' ) ) :
				the_row();
				$harbor_layout = get_row_layout();

				if ( ! in_array( $harbor_layout, $harbor_layouts, true ) ) {
					continue; // Unknown or removed layout: skip it.
				}

				get_template_part(
					'template-parts/sections/' . $harbor_layout,
					null,
					array( 'index' => get_row_index() )
				);
			endwhile;
		elseif ( current_user_can( 'edit_post', get_the_ID() ) ) :
			?>
			<p class="landing-empty"><?php esc_html_e( 'This landing page has no sections yet. Edit the page and add a section.', 'harbor' ); ?></p>
			<?php
		endif;
		?>
	</article>
	<?php
endwhile;

get_footer();
````


<p>Line by line: <code>Template Post Type: page</code> limits the template to pages. <code>$harbor_layouts</code> is the <strong>allowlist</strong>: a fixed list of names the template accepts. Inside the loop, <code>get_row_layout()</code> returns the layout name of the current row, for example <code>'hero'</code>. <code>in_array( ..., true )</code> checks it against the list with a strict comparison; anything else is skipped with <code>continue</code>. <code>get_template_part()</code> then loads <code>template-parts/sections/hero.php</code>. Its third argument, <code>$args</code>, passes data into the part (available as <code>$args</code> inside it); here the row number, useful for unique ids. The <code>elseif</code> shows a hint only to people who can edit the page; visitors see an empty article instead of a message meant for staff.</p>

<blockquote>

<p><strong>Why an allowlist</strong> Without it, the file path is built from data in the database. If someone renames or deletes a layout, adds one in the admin without writing its part, or imports content from another site, <code>get_template_part()</code> looks for a file that does not exist (it fails silently) or loads a file you did not intend. The allowlist makes the template decide what can render. Building file paths only from your own fixed list is a good habit everywhere.</p></blockquote>

## 3 One template part per layout

<p>Each part runs while its row is current, so <code>get_sub_field()</code> reads that row's values. Variables inside a part are local to it. This is the hero part (the button comes in Lesson 14):</p>

wp-content/themes/harbor/template-parts/sections/hero.php


````php
<?php
/**
 * Section: hero. Loaded inside the page_sections loop.
 *
 * @package Harbor
 */

$heading  = get_sub_field( 'hero_heading' );
$text     = get_sub_field( 'hero_text' );
$image_id = get_sub_field( 'hero_image' );

if ( ! $heading ) {
	return; // A hero without a heading is not shown.
}
?>
<section class="section section--hero">
	<div class="wrap">
		<h1><?php echo esc_html( $heading ); ?></h1>
		<?php if ( $text ) : ?>
			<p class="section-hero__text"><?php echo esc_html( $text ); ?></p>
		<?php endif; ?>
	</div>
	<?php
	if ( $image_id ) {
		echo wp_get_attachment_image( $image_id, 'full', false, array( 'class' => 'section-hero__image' ) );
	}
	?>
</section>
````


<p><strong>What this prints.</strong> The hero at this stage, with a heading, a text and an image, and no button yet (that comes in Lesson 14). Edit the HTML or CSS and the preview follows.</p>


````html
<section class="section section--hero">
	<div class="wrap">
		<h1>Train by the water</h1>
		<p class="section-hero__text">Small classes, real coaches, and a view of the harbour from every rowing machine.</p>
	</div>
	<img width="1600" height="900" src="hero.jpg" class="section-hero__image" alt="Rowing machines facing the harbour" loading="lazy">
</section>
````



````text
.section--hero {
	position: relative;
	display: grid;
	align-items: center;
	min-height: 420px;
	padding: 72px 0;
	overflow: hidden;
	background: #0c2a33;
	color: #fff;
}

/* The text sits above the image */
.section--hero .wrap {
	position: relative;
	z-index: 1;
}

.section--hero h1 {
	max-width: 14ch;
	margin: 0 0 12px;
	font-size: clamp(2rem, 6vw, 3.5rem);
	line-height: 1.05;
}

.section-hero__text {
	max-width: 46ch;
	margin: 0 0 24px;
	color: #d6e6e6;
	font-size: 1.15rem;
}

/* The image fills the section, behind the text */
.section-hero__image {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	object-fit: cover;
	opacity: .45;
}
````


<p>All six sections with their final CSS are in the section library.</p>

<p><code>return</code> at the top level of a part stops that file only; the loop in <code>landing.php</code> goes on to the next section. The hero uses the page's <code>h1</code>; other sections use <code>h2</code>. For <code>text_image</code>, use <code>wp_kses_post()</code> on <code>ti_text</code> (it is HTML from the WYSIWYG editor) and turn <code>ti_image_side</code> into a class only through a check: <code>$side = ( 'left' === get_sub_field( 'ti_image_side' ) ) ? 'left' : 'right';</code>. Never print a select value straight into a class attribute without limiting it to the values you expect.</p>

## 4 The editor experience

<p>A builder is only good if editors can use it without help.</p>

<ul>
<li><strong>Clear labels.</strong> Layout labels are what editors pick from, so write "Call to action", not <code>cta</code>. Add Instructions to fields that need them ("Shown at most once per page").</li>
<li><strong>Limits.</strong> The flexible content field has Minimum and Maximum Layouts. Each layout has a Limit setting for its own minimum and maximum: set the hero to a maximum of 1, because a page should have one <code>h1</code>.</li>
<li><strong>Button label.</strong> Change "Add Row" to "Add section".</li>
<li><strong>Collapsed rows.</strong> Long pages are easier to manage when sections are folded. Editors can collapse each layout in the editor; for the <code>faq_items</code> repeater, set <strong>Collapsed</strong> to <code>faq_question</code> so each folded row shows its question.</li>
<li><strong>Hide the editor.</strong> In the field group settings, use <strong>Hide on screen</strong> to hide the Content Editor on landing pages, so editors do not type text that the template never prints.</li>
</ul>

## Build it on Harbor Fitness

<ol>
<li>Create <code>page-template/landing.php</code> with the code above. Edit a page. In the <strong>Page Attributes</strong> box on the right, open the <strong>Template</strong> dropdown and check that "Landing page" is listed. (Pages use the classic editor in Harbor; in the block editor the same setting is under Page &rsaquo; Template in the sidebar.)</li>
<li>Go to <strong>ACF &rsaquo; Field Groups &rsaquo; Add New</strong>, title "Page sections". Add one field: label "Sections", name <code>page_sections</code>, type <strong>Flexible Content</strong>, button label "Add section".</li>
<li>Add the six layouts with the labels and names from the table. Add the sub fields of <code>hero</code>, <code>text_image</code>, <code>class_grid</code>, <code>testimonials</code> and <code>faq</code> now. Set image fields to return <strong>Image ID</strong>, the taxonomy field to <strong>Term ID</strong> and the relationship field to <strong>Post ID</strong>. Leave the two button clones for Lesson 14.</li>
<li>Location: <strong>Page Template &rsaquo; is equal to &rsaquo; Landing page</strong>. Hide the Content Editor. Save and check the JSON file key is <code>group_harbor_page_sections</code>.</li>
<li>Create the folder <code>template-parts/sections/</code>. Add <code>hero.php</code> from above and write <code>text_image.php</code> using the notes in Learn 3. Compare your file with this one:
wp-content/themes/harbor/template-parts/sections/text_image.php

````php
<?php
/**
 * Section: text and image. Loaded inside the page_sections loop.
 *
 * @package Harbor
 */

$heading  = get_sub_field( 'ti_heading' );
$text     = get_sub_field( 'ti_text' );
$image_id = get_sub_field( 'ti_image' );
$side     = ( 'left' === get_sub_field( 'ti_image_side' ) ) ? 'left' : 'right';

if ( ! $text && ! $image_id ) {
	return; // Nothing to show.
}
?>
<section class="section section--text-image section--image-<?php echo esc_attr( $side ); ?>">
	<div class="wrap">
		<?php if ( $heading ) : ?>
			<h2><?php echo esc_html( $heading ); ?></h2>
		<?php endif; ?>
		<?php if ( $text ) : ?>
			<div class="section-text"><?php echo wp_kses_post( $text ); ?></div>
		<?php endif; ?>
		<?php
		if ( $image_id ) {
			echo wp_get_attachment_image( $image_id, 'large' );
		}
		?>
	</div>
</section>
````


<p><strong>What this prints.</strong> A section with a heading, two paragraphs from the editor and the image on the right. Edit the HTML or CSS and the preview follows.</p>

````html
<section class="section section--text-image section--image-right">
	<div class="wrap">
		<h2>Coaching that fits your week</h2>
		<div class="section-text">
			<p>Every member gets a plan from a coach, not from an app. We check it with you every six weeks.</p>
			<p>Classes run from 6 in the morning to 9 at night. <a href="/classes/">See the timetable</a>.</p>
		</div>
		<img width="1024" height="683" src="studio.jpg" class="attachment-large size-large" alt="Coach and member looking at a training plan" loading="lazy">
	</div>
</section>
````


````text
.section--text-image .wrap {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 12px 40px;
	align-items: start;
}

/* Default: text in column 1, image in column 2 */
.section--text-image h2,
.section--text-image .section-text {
	grid-column: 1;
}

.section--text-image img {
	grid-column: 2;
	grid-row: 1 / span 2;
	border-radius: 14px;
}

/* Image on the left: swap the columns */
.section--image-left h2,
.section--image-left .section-text {
	grid-column: 2;
}

.section--image-left img {
	grid-column: 1;
}

/* Small screens: one column, image last */
@media (max-width: 700px) {
	.section--text-image .wrap {
		grid-template-columns: 1fr;
	}

	.section--text-image h2,
	.section--text-image .section-text,
	.section--text-image img {
		grid-column: 1;
		grid-row: auto;
	}
}
````

</li>
<li>Create a page "Summer intro", choose the Landing page template, add a hero and a text and image section. Publish and view: both sections render in the order you set.</li>
<li>Drag the text and image section above the hero and update. The page order changes, and your markup does not.</li>
<li>Test the allowlist: add a seventh layout <code>banner</code> in the field group with one text field, and create <code>template-parts/sections/banner.php</code> containing <code>&lt;p&gt;Banner&lt;/p&gt;</code>. Add the layout to the page and view it: nothing renders, although the file exists, because <code>banner</code> is not in <code>$harbor_layouts</code>. Add <code>'banner'</code> to the array and reload: it renders. Then remove the layout, the file and the array entry.</li>
<li>Commit the template, the parts and the JSON file.</li>
</ol>

<p><strong>On your own:</strong> write <code>template-parts/sections/cta.php</code> for <code>cta_heading</code> and <code>cta_text</code> without looking at the hero part. Leave a comment where the button will go in Lesson 14.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>I have an ACF flexible content field page_sections with layouts hero, text_image, cta and others. Write a page template that loops through the layouts and loads a template part for each one from template-parts/sections/.</p>

AI answer


````php
<?php
/* Template Name: Landing */
get_header();

$sections = get_field( 'page_sections' );
foreach ( $sections as $section ) {
	include get_template_directory() . '/template-parts/sections/' . $section['acf_fc_layout'] . '.php';
}

get_footer();

// template-parts/sections/hero.php
<section class="hero">
	<h1><?php echo $section['hero_heading']; ?></h1>
	<?php echo $section['hero_image']; ?>
</section>
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>No allowlist.</strong> The file path comes straight from the database. An unknown layout name makes <code>include</code> fail with a PHP warning on the page; a crafted value could point at another file.</li>
<li><strong>No empty check and no engine check.</strong> A page with no sections makes <code>foreach</code> run on a falsy value (warning), and without the engine <code>get_field()</code> is a fatal error.</li>
<li><strong>Image ID printed as text.</strong> With return format Image ID, <code>hero_image</code> is a number; the page shows "123". Use <code>wp_get_attachment_image()</code>.</li>
<li><strong>No escaping.</strong> <code>hero_heading</code> is printed raw. Use <code>esc_html()</code>.</li>
<li><strong>Hardcoded path and shared variables.</strong> <code>get_template_directory()</code> ignores child themes, and the part depends on a <code>$section</code> variable from the parent file. <code>get_template_part()</code> with the row loop (or <code>$args</code>) is clearer and child-theme safe. The template also has no Loop.</li>
</ol>

<p><strong>Fixed version:</strong> the <code>page-template/landing.php</code> and <code>hero.php</code> from this lesson. The key lines:</p>
corrected

````php
<?php
$allowed = array( 'hero', 'text_image', 'class_grid', 'testimonials', 'cta', 'faq' );

if ( function_exists( 'have_rows' ) && have_rows( 'page_sections' ) ) {
	while ( have_rows( 'page_sections' ) ) {
		the_row();
		$layout = get_row_layout();
		if ( in_array( $layout, $allowed, true ) ) {
			get_template_part( 'template-parts/sections/' . $layout );
		}
	}
}
````

</details>

## Common mistakes

<ul>
<li><b>Layout name and file name differ.</b> A layout named <code>text_image</code> needs <code>text_image.php</code>, not <code>text-image.php</code>. Keep them identical and list the name in the allowlist.</li>
<li><b>Renaming a layout after content exists.</b> Saved rows keep the old name. Existing pages stop rendering that section. Rename only before launch, or keep the old name in code.</li>
<li><b>Using <code>get_field()</code> inside a part.</b> Section values are sub fields of the current row. <code>get_field( 'hero_heading' )</code> returns nothing.</li>
<li><b>Too many layouts.</b> Fifteen similar layouts confuse editors. Six well-designed ones with clear labels serve better.</li>
</ul>

## Self-check

<details><summary>What does <code>get_row_layout()</code> return, and where can you call it?</summary>
The name (not the label) of the current layout, for example <code>'faq'</code>. Call it inside a <code>have_rows()</code> loop of a flexible content field, after <code>the_row()</code>.
</details>

<details><summary>Why does the template keep its own list of layouts when ACF already knows them?</summary>
The database decides which names arrive; the template decides which names it trusts. The allowlist protects against removed, renamed, unfinished or imported layouts and keeps file paths under your control.
</details>

<details><summary>How does a template part get the values of its section?</summary>
The part is loaded while the row is current, so it calls <code>get_sub_field()</code>. Extra data, like the row index, comes through the third argument of <code>get_template_part()</code> and is read from <code>$args</code> in the part.
</details>

<details><summary>Why limit the hero layout to one per page?</summary>
The hero prints the page's <code>h1</code>. A page should have one main heading, for accessibility and search engines. The layout's Limit setting enforces this in the editor.
</details>

## Tasks

<ul>
<li>
The Landing page template is listed in the page editor and shows the Page sections field.
</li>
<li>
All six layouts exist with clear labels and the exact names from the spec.
</li>
<li>
<code>hero.php</code>, <code>text_image.php</code> and <code>cta.php</code> render, in the order chosen in the editor.
</li>
<li>
A layout that is not in the allowlist renders nothing and causes no error.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can reorder sections in the editor and see the page change, and you can explain the allowlist to someone in two sentences.</p></blockquote>

I finished Lesson 13
