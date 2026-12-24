---
title: "Repeater, Group, Clone, and Flexible Content"
description: "Model repeating and layout-based content, and learn the loader pattern that turns each layout into a template part."
order: 27
section: "Module 7: ACF fundamentals in PHP templates"
minutes: 8
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Field patterns</b> Group, Repeater, Clone, Flexible.

<em>Hour 2 · Guided</em> <b>Repeater loop</b> Features on the Service single.

<em>Hour 3 · Build alone</em> <b>Flexible + loader</b> Two layouts and <code>theme_render_sections()</code>.

<em>Hour 4 · Review</em> <b>Performance check</b> Count postmeta rows; review empty states.

## Senior HTML developer fast-track

<p>Lesson 27 is the whole of <strong>Day 16</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Component variants and sections.</p>

<strong>Spend your time on</strong> 

<p>Repeater, Group, Clone and Flexible Content, with one template part per layout and a loader that handles missing files safely.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Component with variants</td><td>Flexible Content layouts</td></tr><tr><td>List of items</td><td>Repeater rows (have_rows / the_row)</td></tr><tr><td>Shared config</td><td>Clone field</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Build a section loader with a fallback for unknown layouts and a way to cache expensive output.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=acf+flexible+content+tutorial">Flexible Content tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=acf+repeater+field+tutorial">Repeater field</a></li><li><a href="https://www.youtube.com/results?search_query=acf+clone+field+tutorial">Clone field</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Group vs Repeater: one set, or many?

<p>A <strong>Group</strong> field bundles related sub-fields into one named unit (exactly one set). A <strong>Repeater</strong> (Pro) lets editors add many rows of the same sub-fields. If you would ever say “and another one”, you want a repeater.</p>

<table>
<thead><tr><th></th><th>Group</th><th>Repeater (Pro)</th></tr></thead>
<tbody>
<tr><td>Rows</td><td>Exactly one set</td><td>Zero to many rows (min/max can be set)</td></tr>
<tr><td>Read in PHP</td><td><code>get_field( 'hero' )</code> returns an associative array</td><td><code>have_rows()</code> loop, or <code>get_field()</code> returns an array of rows</td></tr>
<tr><td>Example</td><td>Hero: heading, text, button</td><td>Features, FAQ items, opening hours</td></tr>
</tbody>
</table>

Group field


````php
<?php
$hero = get_field( 'hero' ); // Group named "hero" with sub-fields heading, text, cta.
if ( $hero ) {
	if ( ! empty( $hero['heading'] ) ) {
		echo '<h1>' . esc_html( $hero['heading'] ) . '</h1>';
	}
	if ( ! empty( $hero['text'] ) ) {
		echo '<p>' . esc_html( $hero['text'] ) . '</p>';
	}
}

// Or loop-style, which reads sub-fields one by one:
if ( have_rows( 'hero' ) ) {
	while ( have_rows( 'hero' ) ) {
		the_row();
		$heading = get_sub_field( 'heading' );
		if ( $heading ) {
			echo '<h1>' . esc_html( $heading ) . '</h1>';
		}
	}
}
````


## 2 The Repeater loop

<p>Four functions do the work: <code>have_rows( 'name' )</code> asks “is there another row?”, <code>the_row()</code> moves to it, <code>get_sub_field( 'sub' )</code> returns a sub-field of the current row, and <code>the_sub_field()</code> echoes it (same rule as before: prefer the <code>get</code> version and escape).</p>

single-service.php


````php
<?php if ( have_rows( 'features' ) ) : ?>
	<ul class="features">
		<?php
		while ( have_rows( 'features' ) ) :
			the_row();
			$label = get_sub_field( 'label' );
			$text  = get_sub_field( 'text' );
			if ( ! $label ) {
				continue; // Skip rows with no label.
			}
			?>
			<li>
				<strong><?php echo esc_html( $label ); ?></strong>
				<?php if ( $text ) : ?>
					<span><?php echo esc_html( $text ); ?></span>
				<?php endif; ?>
			</li>
		<?php endwhile; ?>
	</ul>
<?php endif; ?>
````


<p><strong>Nested repeaters:</strong> inside a row, call <code>have_rows( 'child_name' )</code> again; ACF tracks the current row at each level, so you do not pass the parent. <code>get_row_index()</code> returns the current row number starting from 1, handy for classes or counters. Reading the same repeater twice on one request is fine; just start each pass with a fresh <code>have_rows()</code>.</p>

Nested repeater: FAQ categories with questions


````php
<?php if ( have_rows( 'faq_groups' ) ) : ?>
	<?php while ( have_rows( 'faq_groups' ) ) : the_row(); ?>
		<h3><?php echo esc_html( get_sub_field( 'group_title' ) ); ?></h3>
		<?php if ( have_rows( 'questions' ) ) : ?>
			<?php while ( have_rows( 'questions' ) ) : the_row(); ?>
				<details>
					<summary><?php echo esc_html( get_sub_field( 'question' ) ); ?></summary>
					<?php echo wp_kses_post( get_sub_field( 'answer' ) ); ?>
				</details>
			<?php endwhile; ?>
		<?php endif; ?>
	<?php endwhile; ?>
<?php endif; ?>
````


## 3 Clone fields: reuse without copy-paste

<p>A <strong>Clone</strong> field (Pro) reuses existing fields or whole field groups somewhere else. Build a <em>Button</em> group once (link plus style), then clone it into every layout that needs a button. Edit the original and all clones update.</p>

<ul>
<li><strong>Display: Seamless</strong> replaces the clone field with the cloned fields, as if they were defined there. <strong>Display: Group</strong> keeps them inside one group field.</li>
<li><strong>Prefix Field Names</strong> adds the clone field's name in front of each cloned name (for example <code>hero_cta_link</code>). Use it when you clone the same fields twice in one place, so names do not collide.</li>
<li>Use clone for small shared pieces (buttons, headings, background options). For a whole section reused in several places, a Flexible Content layout is usually a better fit.</li>
</ul>

<blockquote>

<p><strong>Check your names</strong> The PHP name of a cloned sub-field depends on the Display and Prefix settings. Open the field group, read the generated names, and test with a quick <code>var_dump()</code> on a local site before building the template.</p></blockquote>

## 4 Flexible Content: layouts chosen by the editor

<p><strong>Flexible Content</strong> (Pro) is a field where the editor adds <em>layouts</em> (Hero, Services, CTA) in any order, each with its own fields. In PHP you loop over rows and read <code>get_row_layout()</code> to know which layout the current row is.</p>

Basic version with if/elseif


````php
<?php if ( have_rows( 'sections' ) ) : ?>
	<?php while ( have_rows( 'sections' ) ) : the_row(); ?>
		<?php if ( 'hero' === get_row_layout() ) : ?>
			<h1><?php echo esc_html( get_sub_field( 'heading' ) ); ?></h1>
		<?php elseif ( 'cta' === get_row_layout() ) : ?>
			<p><?php echo esc_html( get_sub_field( 'text' ) ); ?></p>
		<?php endif; ?>
	<?php endwhile; ?>
<?php endif; ?>
````


<p>This works, but a giant <code>if/elseif</code> turns your template into a pile. The cleaner pattern is the next one.</p>

<p>Set <strong>Min</strong> and <strong>Max</strong> on each layout (for example a Hero layout limited to Max 1) and a button label, such as <em>Add Section</em>, in the field settings. These limits are enforced in the editor, so still handle a missing or repeated layout in PHP.</p>

## 5 One template part per layout, with a loader

<p>Give every layout its own file in <code>template-parts/flexible/</code> and write a single loader function that finds the file by layout name. Adding a new layout then means a new field group layout and a new file, with no edit to page templates.</p>


````text
acf-theme/
├─ functions.php
├─ inc/
│  └─ sections.php               the loader: theme_render_sections()
├─ template-landing.php          calls the loader
└─ template-parts/
   └─ flexible/
      ├─ hero.php
      ├─ services-grid.php         layout name: services_grid
      ├─ testimonials.php
      └─ cta.php
````


inc/sections.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Render a Flexible Content field as one template part per layout.
 *
 * @param string     $field_name Flexible Content field name.
 * @param int|string $post_id    Optional. Post ID or ACF context. Defaults to current post.
 */
function theme_render_sections( $field_name = 'sections', $post_id = false ) {
	if ( ! function_exists( 'have_rows' ) ) {
		return; // ACF is not active: output nothing instead of a fatal error.
	}

	if ( ! have_rows( $field_name, $post_id ) ) {
		return;
	}

	while ( have_rows( $field_name, $post_id ) ) {
		the_row();

		$layout = get_row_layout();
		if ( ! $layout ) {
			continue;
		}

		// Layout "services_grid" uses template-parts/flexible/services-grid.php.
		$slug = sanitize_key( str_replace( '_', '-', $layout ) );
		$part = 'template-parts/flexible/' . $slug;

		if ( locate_template( $part . '.php' ) ) {
			get_template_part( $part );
		} elseif ( defined( 'WP_DEBUG' ) && WP_DEBUG ) {
			echo '<!-- ' . esc_html( 'Missing section template: ' . $part . '.php' ) . ' -->';
		}
	}
}
````


template-parts/flexible/cta.php


````php
<?php
$heading = get_sub_field( 'heading' );
$link    = get_sub_field( 'button' ); // Link Array.

if ( ! $heading && ! ( $link && ! empty( $link['url'] ) ) ) {
	return; // Nothing to show: skip the whole section.
}
?>
<section class="section section--cta">
	<div class="container">
		<?php if ( $heading ) : ?>
			<h2><?php echo esc_html( $heading ); ?></h2>
		<?php endif; ?>
		<?php if ( $link && ! empty( $link['url'] ) ) : ?>
			<a class="btn" href="<?php echo esc_url( $link['url'] ); ?>"><?php echo esc_html( $link['title'] ); ?></a>
		<?php endif; ?>
	</div>
</section>
````


<p>Why this is safe: the layout name comes from your own field definition, not from visitors, but <code>sanitize_key()</code> plus <code>locate_template()</code> still guarantees you only include a file that exists in your theme. A missing file prints nothing for visitors (and a comment while debugging) instead of a fatal error. Because <code>get_template_part()</code> runs inside the loop, <code>get_sub_field()</code> works inside the part with the current row, and a part can use <code>return;</code> to bail out early.</p>

## 6 Field key vs field name, and performance

<p>Every field has a <strong>name</strong> (<code>hero_title</code>, what you use in PHP) and a unique <strong>key</strong> (<code>field_65f1...</code>). Names are for humans and templates. Keys are what ACF stores internally and what <code>update_field()</code> can use for fields that do not yet have a value. Rename carefully: names appear in <code>wp_postmeta</code> rows, so renaming a field after content exists means old rows no longer match.</p>

<blockquote>

<p><strong>Performance</strong> Each repeater or flexible row stores multiple meta rows per sub-field (names like <code>sections_0_heading</code>, <code>sections_0_cta</code>, and the hidden <code>_sections_0_heading</code> keys). A hundred rows with ten sub-fields can mean thousands of <code>wp_postmeta</code> rows for a single post.</p></blockquote>

<ul>
<li>Keep repeaters short. Thousands of rows belong in a CPT (one post per item), not a repeater.</li>
<li>Do not call <code>get_field()</code> for the same field in a tight loop; read it once into a variable.</li>
<li>ACF caches values for the request, and WordPress primes the meta cache for a post, so reading many fields from one post is cheap. Many <em>different</em> posts in a loop is where queries multiply (Module 8 covers queries and caching).</li>
<li>Do not nest repeaters three levels deep unless you must; the editor gets slow and the data hard to query.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Add a Features repeater (label, text) to the Service group and loop it in <code>single-service.php</code> with escaping and a skip for empty labels.
</li>
<li>
Create a Group field “Hero” on a test page and print it twice: once as an array, once with <code>have_rows()</code>.
</li>
<li>
Create a reusable “Button” field group (link + style select) and clone it into two places; inspect the resulting field names.
</li>
<li>
Create a Flexible Content field “sections” with Hero and CTA layouts, add <code>inc/sections.php</code>, and render it from a page template.
</li>
<li>
Add a layout in the field group with no matching template file, view the page source, and confirm the debug comment appears while the page keeps working.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Using <code>get_field()</code> inside a loop for sub-fields.</b> Inside <code>have_rows()</code> use <code>get_sub_field()</code>; <code>get_field()</code> reads the top-level post field.</li>
<li><b>Giant if/elseif templates.</b> One template part per layout keeps every section small and testable.</li>
<li><b>Repeaters used as databases.</b> A repeater with hundreds of rows bloats <code>wp_postmeta</code>. Use a CPT for large collections.</li>
</ul>

## Self-check

<details><summary>What does get_row_layout() return and where is it valid?</summary>
The name of the current Flexible Content layout (for example <code>hero</code>). It is only meaningful inside a <code>have_rows()</code> / <code>the_row()</code> loop over a flexible field.
</details>

<details><summary>When would you choose Clone over copy-pasting fields?</summary>
When the same set of fields (buttons, background options) appears in several places. Editing the original updates every clone, so the definitions never drift apart.
</details>

<details><summary>Why does the loader use locate_template() before get_template_part()?</summary>
To check the file exists and handle a missing one deliberately (skip, or comment while debugging), since <code>get_template_part()</code> alone fails silently with no signal.
</details>

Mark Lesson 27 complete
