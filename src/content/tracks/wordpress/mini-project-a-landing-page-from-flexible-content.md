---
title: "Mini-project: a landing page from Flexible Content"
description: "Build Hero, Services grid, Testimonials, and CTA sections in your classic theme, with safe output, empty states, and responsive CSS."
order: 28
section: "Module 7: ACF fundamentals in PHP templates"
minutes: 7
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Read the plan</b> Fields, files, acceptance criteria.

<em>Hour 2 · Guided</em> <b>Field group + loader</b> Build with the steps below, then Hero.

<em>Hour 3 · Build alone</em> <b>Other 3 sections</b> Write them without copying; add CSS.

<em>Hour 4 · Review</em> <b>Test &amp; polish</b> Empty states, mobile, validation.

## Senior HTML developer fast-track

<p>Lesson 28 is the whole of <strong>Day 17</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Section CSS and responsive layout.</p>

<strong>Spend your time on</strong> 

<p>Assembling a whole landing page from layouts, handling empty values, and keeping templates tidy.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Landing page template</td><td>Flexible Content field on a page</td></tr><tr><td>Section components</td><td>template-parts/flexible/*.php</td></tr><tr><td>Content edits by a client</td><td>Editor changes values; markup stays clean</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Make every layout safe when fields are empty and verify with a page that has only one field filled.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=build+wordpress+page+with+acf+flexible+content">Landing page with ACF</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+custom+theme+acf+pro+tutorial">Custom theme with ACF Pro</a></li><li><a href="https://www.youtube.com/results?search_query=acf+local+json+tutorial">ACF Local JSON basics</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll build

## 1 The target and the file plan

<p>One page, using a custom <strong>Landing</strong> page template, made of four sections that editors can reorder: <strong>Hero</strong>, <strong>Services grid</strong>, <strong>Testimonials</strong>, <strong>CTA</strong>. No page builder and no blocks. Everything is PHP templates plus ACF.</p>


````text
acf-theme/
├─ style.css
├─ functions.php                  enqueue CSS, load inc/*.php
├─ inc/
│  ├─ post-types.php              from Lesson 26
│  └─ sections.php                from Lesson 27
├─ template-landing.php          Template Name: Landing
├─ acf-json/                     Local JSON folder: ACF saves field groups here
├─ assets/css/sections.css
└─ template-parts/flexible/
   ├─ hero.php
   ├─ services-grid.php
   ├─ testimonials.php
   └─ cta.php
````


## 2 Step 1: template, enqueue, and acf-json

template-landing.php


````php
<?php
/**
 * Template Name: Landing
 */

get_header();
?>
<main id="main" class="landing">
	<?php
	while ( have_posts() ) :
		the_post();
		theme_render_sections( 'sections' );
	endwhile;
	?>
</main>
<?php
get_footer();
````


functions.php (additions)


````php
require_once get_theme_file_path( 'inc/sections.php' );

function theme_enqueue_assets() {
	$file = get_theme_file_path( 'assets/css/sections.css' );
	wp_enqueue_style(
		'theme-sections',
		get_theme_file_uri( 'assets/css/sections.css' ),
		array(),
		file_exists( $file ) ? (string) filemtime( $file ) : null
	);
}
add_action( 'wp_enqueue_scripts', 'theme_enqueue_assets' );
````


<p>Create an empty <strong><code>acf-json</code></strong> folder in the theme root. ACF writes a <code>.json</code> file there each time you save a field group (the folder just needs to exist and be writable), and shows a <strong>Sync available</strong> notice on another copy of the site when the files are newer than the database. This is <strong>Local JSON</strong>; Module 8 covers it in depth. For now, commit those files with your theme.</p>

## 3 Step 2: build the field group

<p>Create a field group named <strong>Landing sections</strong>, location <em>Page Template is equal to Landing</em>. Add one <strong>Flexible Content</strong> field named <code>sections</code> with these layouts. Use the layout <em>Name</em> exactly as shown, and use the return formats listed:</p>

<table>
<thead><tr><th>Layout (name)</th><th>Sub-fields (name · type · return)</th><th>Limits</th></tr></thead>
<tbody>
<tr><td>Hero (<code>hero</code>)</td><td><code>heading</code> text · <code>subheading</code> textarea (no formatting) · <code>image</code> image (ID) · <code>button</code> link (array)</td><td>Min 0, Max 1</td></tr>
<tr><td>Services grid (<code>services_grid</code>)</td><td><code>heading</code> text · <code>intro</code> textarea · <code>services</code> repeater: <code>title</code> text, <code>text</code> textarea, <code>link</code> link (array)</td><td>Max 2</td></tr>
<tr><td>Testimonials (<code>testimonials</code>)</td><td><code>heading</code> text · <code>items</code> relationship (post type Testimonial, Post Object)</td><td>Max 2</td></tr>
<tr><td>CTA (<code>cta</code>)</td><td><code>heading</code> text · <code>button</code> link (array) · <code>style</code> select (<code>light</code>, <code>dark</code>), return Value</td><td>No limit</td></tr>
</tbody>
</table>

<p>Create a page called <strong>Home</strong> (or “Landing”), choose the Landing template, and add one section of each layout with sample content. Make sure you have at least three Testimonials from Lesson 26.</p>

## 4 Step 3: the Hero and Services templates

template-parts/flexible/hero.php


````php
<?php
$heading    = get_sub_field( 'heading' );
$subheading = get_sub_field( 'subheading' );
$image_id   = get_sub_field( 'image' );
$button     = get_sub_field( 'button' );

if ( ! $heading && ! $subheading && ! $image_id ) {
	return;
}
?>
<section class="section hero">
	<div class="container hero__inner">
		<div class="hero__text">
			<?php if ( $heading ) : ?>
				<h1><?php echo esc_html( $heading ); ?></h1>
			<?php endif; ?>
			<?php if ( $subheading ) : ?>
				<p class="hero__lead"><?php echo nl2br( esc_html( $subheading ) ); ?></p>
			<?php endif; ?>
			<?php if ( $button && ! empty( $button['url'] ) ) : ?>
				<?php $rel = ( ! empty( $button['target'] ) && '_blank' === $button['target'] ) ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>
				<a class="btn" href="<?php echo esc_url( $button['url'] ); ?>"<?php echo $rel; // Fixed string. ?>><?php echo esc_html( $button['title'] ); ?></a>
			<?php endif; ?>
		</div>
		<?php if ( $image_id ) : ?>
			<div class="hero__media">
				<?php echo wp_get_attachment_image( $image_id, 'large', false, array( 'class' => 'hero__img' ) ); ?>
			</div>
		<?php endif; ?>
	</div>
</section>
````


template-parts/flexible/services-grid.php


````php
<?php
$heading = get_sub_field( 'heading' );
$intro   = get_sub_field( 'intro' );
?>
<section class="section section--services">
	<div class="container">
		<?php if ( $heading ) : ?>
			<h2><?php echo esc_html( $heading ); ?></h2>
		<?php endif; ?>
		<?php if ( $intro ) : ?>
			<p class="section__intro"><?php echo esc_html( $intro ); ?></p>
		<?php endif; ?>

		<?php if ( have_rows( 'services' ) ) : ?>
			<div class="card-grid">
				<?php
				while ( have_rows( 'services' ) ) :
					the_row();
					$title = get_sub_field( 'title' );
					$text  = get_sub_field( 'text' );
					$link  = get_sub_field( 'link' );
					if ( ! $title ) {
						continue;
					}
					?>
					<article class="card">
						<h3 class="card__title"><?php echo esc_html( $title ); ?></h3>
						<?php if ( $text ) : ?>
							<p><?php echo esc_html( $text ); ?></p>
						<?php endif; ?>
						<?php if ( $link && ! empty( $link['url'] ) ) : ?>
							<a href="<?php echo esc_url( $link['url'] ); ?>"><?php echo esc_html( $link['title'] ); ?></a>
						<?php endif; ?>
					</article>
				<?php endwhile; ?>
			</div>
		<?php endif; ?>
	</div>
</section>
````


## 5 Step 4: Testimonials, CTA, and empty states

<p>Write <code>testimonials.php</code> and finish <code>cta.php</code> (from Lesson 27) yourself first. The testimonials section loops a relationship field. Here is a reference for the tricky parts: the nested <code>get_field()</code> calls take the testimonial's post ID, and the whole section is skipped when nothing is selected.</p>

template-parts/flexible/testimonials.php


````php
<?php
$heading = get_sub_field( 'heading' );
$items   = get_sub_field( 'items' ); // Array of WP_Post objects, or false.

if ( empty( $items ) ) {
	return; // Empty state: do not print an empty section.
}
?>
<section class="section section--testimonials">
	<div class="container">
		<?php if ( $heading ) : ?>
			<h2><?php echo esc_html( $heading ); ?></h2>
		<?php endif; ?>
		<div class="card-grid">
			<?php foreach ( $items as $item ) : ?>
				<?php
				$quote = get_field( 'quote', $item->ID );
				$role  = get_field( 'role', $item->ID );
				if ( ! $quote ) {
					continue;
				}
				?>
				<figure class="card quote">
					<blockquote><?php echo esc_html( $quote ); ?></blockquote>
					<figcaption>
						<strong><?php echo esc_html( get_the_title( $item ) ); ?></strong>
						<?php if ( $role ) : ?>
							<span><?php echo esc_html( $role ); ?></span>
						<?php endif; ?>
					</figcaption>
				</figure>
			<?php endforeach; ?>
		</div>
	</div>
</section>
````


<p>In <code>cta.php</code>, map the <code>style</code> select to a class from an allowed list, as you did on Lesson 25, and print it with <code>esc_attr()</code>: <code>section--cta-light</code> or <code>section--cta-dark</code>. Never print a select value into a class without checking it against your own list.</p>

## 6 Step 5: responsive CSS

assets/css/sections.css


````text
.container { width: min(100% - 2rem, 70rem); margin-inline: auto; }
.section { padding-block: clamp(2.5rem, 6vw, 5rem); }
.section__intro { max-width: 40rem; }

/* Hero: stacked on phones, two columns from 48em. */
.hero__inner { display: grid; gap: 2rem; align-items: center; }
.hero__img { display: block; width: 100%; height: auto; }
@media (min-width: 48em) {
	.hero__inner { grid-template-columns: 1fr 1fr; }
}

/* Cards: automatically 1, 2, or 3 columns, no breakpoints needed. */
.card-grid {
	display: grid;
	gap: 1.5rem;
	grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
}
.card { padding: 1.25rem; border: 1px solid #d8dde3; border-radius: 8px; background: #fff; }

.quote blockquote { margin: 0 0 1rem; font-size: 1.1rem; }
.quote figcaption span { display: block; color: #5a6470; }

.btn { display: inline-block; padding: .7rem 1.2rem; background: #1d4ed8; color: #fff; border-radius: 6px; text-decoration: none; }
.section--cta-dark { background: #111827; color: #fff; }
.section--cta-dark .btn { background: #fff; color: #111827; }
````


<p>Test at 360px, 768px, and 1280px wide using browser DevTools' device toolbar. Nothing should scroll sideways, and images should never overflow the container.</p>

## 7 Acceptance criteria and stretch goals

<p>The project is done when <strong>all</strong> of these are true:</p>

<ul>
<li>A page using the <em>Landing</em> template renders from the <code>sections</code> Flexible Content field only; there is no page builder content.</li>
<li>Editors can reorder, add, and delete sections, and each of the four layouts works multiple times (within its limits).</li>
<li>Every output is escaped for its context, and the template contains no raw <code>echo get_field(...)</code> or <code>the_field()</code>.</li>
<li>With every field blank (or a layout with no content), the page renders with no PHP warnings in <code>debug.log</code> and no empty headings, buttons, or <code>href=""</code> links.</li>
<li>A layout with no matching template file does not break the page.</li>
<li>The layout works at 360px, 768px, and 1280px.</li>
<li>The field group is saved in <code>acf-json/</code> (a <code>.json</code> file exists).</li>
</ul>

<p><strong>Stretch goals:</strong> </p>

<ul>
<li>Add a fifth layout, “Team strip”, that lists Team Members with a relationship field and reuses a card template part.</li>
<li>Replace the services repeater with a Relationship to the Service CPT and reuse <code>card-service.php</code>.</li>
<li>Add a Clone-based “Button” group and use it in Hero and CTA.</li>
<li>Add an optional <em>Section ID</em> text field to every layout and use it as the section's <code>id</code> (sanitise with <code>sanitize_title()</code> and print with <code>esc_attr()</code>).</li>
<li>Add <code>wp_get_attachment_image()</code> sizes for the hero image and compare the page weight in DevTools.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Create <code>template-landing.php</code>, the <code>acf-json</code> folder, and the CSS enqueue; confirm the stylesheet loads.
</li>
<li>
Build the “Landing sections” field group and a Landing page with one section of each layout.
</li>
<li>
Write the four section template parts (Hero, Services grid, Testimonials, CTA) with escaping and empty checks.
</li>
<li>
Write <code>sections.css</code> and verify the page at 360px, 768px, and 1280px.
</li>
<li>
Run the empty-state test (blank every field, remove a template file) and tick every acceptance criterion; check <code>debug.log</code> is clean.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Layout name and file name mismatch.</b> <code>services_grid</code> must map to <code>services-grid.php</code>; a typo skips the section with no error shown.</li>
<li><b>Editing the field group but not saving JSON.</b> If <code>acf-json</code> is missing or not writable, no file is created and the field group exists only in your database.</li>
<li><b>Testing only with perfect content.</b> Real editors leave fields blank. Test the empty page first.</li>
</ul>

## Self-check

<details><summary>Why is each section a separate template part?</summary>
It keeps each layout small and reusable, avoids a long <code>if/elseif</code> chain, and lets you add a layout by adding one file.
</details>

<details><summary>How did you make sure no section prints empty markup?</summary>
By reading the sub-fields into variables, returning early when a section has no content, and wrapping each heading, text, and link in its own <code>if</code> check.
</details>

<details><summary>What does the acf-json folder give you?</summary>
ACF saves field groups there as JSON files, so field structure can be committed with the theme and synced to other environments (Module 8 covers the details).
</details>

Mark Lesson 28 complete
