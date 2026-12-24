---
title: "Guide: Section library: preview and code"
description: "Every Harbor Fitness section, shown twice: on the left the design as a visitor sees it, on the right the code that makes it. Edit the HTML, CSS or JavaScript and the preview changes as you type. The PHP tab shows the WordPress template that prints that HTML from the fields."
order: 32
section: "Guides"
minutes: 22
level: "Intermediate"
---

## How to read a section

<table>
<thead><tr><th>View</th><th>What it shows</th><th>Can you edit it here?</th></tr></thead>
<tbody>
<tr><td><strong>Preview</strong> </td><td>The section as the browser draws it. The Phone, Tablet and Full buttons change its width, so you see the responsive CSS work.</td><td>It follows your edits</td></tr>
<tr><td><strong>HTML</strong> </td><td>What the browser receives: the output of the PHP template for one example of content.</td><td>Yes</td></tr>
<tr><td><strong>CSS</strong> </td><td>The rules for this section only. In the theme they go in <code>assets/css/sections.css</code>.</td><td>Yes</td></tr>
<tr><td><strong>JavaScript</strong> </td><td>Only where a section needs it. Most sections need none.</td><td>Yes</td></tr>
<tr><td><strong>PHP (WordPress)</strong> </td><td>The template part that reads the fields and prints the HTML. Compare it line by line with the HTML tab.</td><td>No. PHP runs on a server, not in a browser</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>What the preview is, honestly</strong> The preview is built in your browser from the HTML, CSS and JavaScript tabs. It does not run WordPress or PHP. Image files are replaced by generated placeholder pictures that show the file name. To see the real section with real content, build it on your local site in Lessons 13 to 15.</p></blockquote>

<p><strong>The method for each section:</strong> look at the preview, find each visible piece in the HTML tab, find the rule that styles it in the CSS tab, then open the PHP tab and find the field that supplies it. Then do the "Try it" steps.</p>

<details><summary>Shared styles used by every preview (from <code>assets/css/app.css</code>)</summary>

<p>Each preview loads these first, then the section's own CSS. They are the starter theme's base rules and button, plus stand-ins for the few Bootstrap classes the markup uses. In the theme, Bootstrap itself provides those.</p>
assets/css/app.css (the part every section relies on)


````text
:root {
	--ink: #14202e;
	--muted: #5a6475;
	--brand: #0b6e6e;
	--bg: #fff;
	--soft: #f2f6f6;
}
* { box-sizing: border-box; }
body { margin: 0; font: 17px/1.6 system-ui, -apple-system, "Segoe UI", sans-serif; color: var(--ink); background: var(--bg); }
img { max-width: 100%; height: auto; }
a { color: var(--brand); }

/* Layout */
.wrap { width: min(1100px, 100% - 32px); margin-inline: auto; }
.section { padding: 56px 0; }
.section h2 { margin: 0 0 16px; font-size: clamp(1.5rem, 3vw, 2rem); line-height: 1.2; }

/* Buttons */
.cta-btn { display: inline-block; padding: 10px 18px; border-radius: 8px; background: var(--brand); color: #fff; font-weight: 700; text-decoration: none; }
.cta-btn--secondary { background: transparent; color: var(--brand); box-shadow: inset 0 0 0 2px var(--brand); }
.cta-btn:focus-visible { outline: 3px solid #f5b942; outline-offset: 3px; }

/* Stand-ins for Bootstrap classes used in the markup */
.d-flex { display: flex; }
.justify-content-start { justify-content: flex-start; }
.justify-content-center { justify-content: center; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
````


</details>

## 1 &middot; Hero

<p>The first section of a landing page: one heading, a short text, one button and a background image. It holds the page's only <code>h1</code>.</p>



````html
<section class="section section--hero">
	<div class="wrap">
		<h1>Train by the water</h1>
		<p class="section-hero__text">Small classes, real coaches, and a view of the harbour from every rowing machine.</p>
		<div class="cta-container d-flex justify-content-start">
			<a href="/classes/" class="cta-btn cta-btn--primary" target="_self">See classes</a>
		</div>
	</div>
	<img width="1600" height="900" src="hero.jpg" class="section-hero__image" alt="" loading="lazy">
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

.section--hero .cta-btn {
	background: #fff;
	color: #0c2a33;
}
````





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
$button   = get_sub_field( 'hero_button' );
$style    = ( is_array( $button ) && isset( $button['button_style'] ) && 'secondary' === $button['button_style'] ) ? 'secondary' : 'primary';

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
		<?php
		get_template_part(
			'template-parts/cta-button',
			null,
			array(
				'link'  => ! empty( $button['button_link'] ) ? $button['button_link'] : null,
				'class' => 'cta-btn cta-btn--' . $style,
			)
		);
		?>
	</div>
	<?php
	if ( $image_id ) {
		echo wp_get_attachment_image( $image_id, 'full', false, array( 'class' => 'section-hero__image', 'alt' => '' ) );
	}
	?>
</section>
````



<ul>
<li><code>hero_heading</code> (text) becomes the <code>&lt;h1&gt;</code>. No heading, no section.</li>
<li><code>hero_text</code> (textarea) becomes <code>p.section-hero__text</code>, printed only when filled.</li>
<li><code>hero_button</code> (clone of the button group) becomes the <code>a.cta-btn</code>, printed by <code>template-parts/cta-button.php</code>.</li>
<li><code>hero_image</code> (image ID) becomes the <code>&lt;img&gt;</code>. The image is decoration behind the text, so its alt text is empty.</li>
</ul>

<strong>Try it</strong>

<ol>
<li>In the HTML tab, delete the whole <code>&lt;p class="section-hero__text"&gt;</code> line. That is the page when the editor leaves <code>hero_text</code> empty. Does the layout still look right? This is why the template has <code>if ( $text )</code>.</li>
<li>Replace the heading with a sentence of 15 words. Then press Phone. Which CSS property keeps it readable?</li>
<li>In the CSS tab, change <code>opacity: .45</code> to <code>1</code>. Can you still read the text? Now you know what that line is for.</li>
<li>In the HTML tab, change <code>cta-btn--primary</code> to <code>cta-btn--secondary</code>. That is what the editor's "Style" choice does.</li>
</ol>

## 2 &middot; Text and image

<p>A heading, rich text from the editor, and an image on the left or the right. One select field decides the side, and it reaches the page as a class name.</p>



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

.section-text p {
	margin: 0 0 12px;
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



<ul>
<li><code>ti_heading</code> (text) becomes the <code>&lt;h2&gt;</code>.</li>
<li><code>ti_text</code> (WYSIWYG) becomes the content of <code>div.section-text</code>. It already contains <code>&lt;p&gt;</code> and <code>&lt;a&gt;</code> tags, so it is printed with <code>wp_kses_post()</code>, not <code>esc_html()</code>.</li>
<li><code>ti_image</code> (image ID) becomes the <code>&lt;img&gt;</code>, with the size classes and the alt text that WordPress adds.</li>
<li><code>ti_image_side</code> (select: left, right) becomes the class <code>section--image-left</code> or <code>section--image-right</code>.</li>
</ul>

<strong>Try it</strong>

<ol>
<li>In the HTML tab, change <code>section--image-right</code> to <code>section--image-left</code>. One word in a class moves the image. In WordPress the editor does this with a dropdown.</li>
<li>Press Phone. The image goes under the text on both settings. Find the CSS that does it.</li>
<li>Delete the <code>&lt;img&gt;</code> line. The text stays in half the width. How would you change the CSS so text without an image uses the full width? (One answer: a class <code>section--no-image</code> added by the template when <code>$image_id</code> is empty.)</li>
</ol>

## 3 &middot; Class grid

<p>A list of classes that WordPress fetches by itself. The editor chooses only a heading, a class type and how many to show. The cards are not typed by anyone: they come from a query.</p>



````html
<section class="section section--class-grid">
	<div class="wrap">
		<h2>Yoga classes</h2>
		<ul class="class-grid">
			<li class="class-card">
				<a href="/classes/sunrise-flow/">Sunrise Flow</a>
				<span class="class-card__level">Beginner</span>
			</li>
			<li class="class-card">
				<a href="/classes/power-yoga/">Power Yoga</a>
				<span class="class-card__level">Intermediate</span>
			</li>
			<li class="class-card">
				<a href="/classes/harbour-stretch/">Harbour Stretch</a>
				<span class="class-card__level">Beginner</span>
			</li>
		</ul>
	</div>
</section>
````





````text
.section--class-grid {
	background: var(--soft);
}

/* As many columns as fit, each at least 220px wide */
.class-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
	gap: 16px;
	margin: 0;
	padding: 0;
	list-style: none;
}

.class-card {
	position: relative;
	display: flex;
	flex-direction: column;
	gap: 8px;
	padding: 20px;
	border: 1px solid #dfe7e7;
	border-radius: 12px;
	background: #fff;
}

.class-card a {
	color: var(--ink);
	font-size: 1.15rem;
	font-weight: 700;
	text-decoration: none;
}

/* The whole card is clickable, but there is still only one link */
.class-card a::after {
	content: "";
	position: absolute;
	inset: 0;
}

.class-card:hover,
.class-card:focus-within {
	border-color: var(--brand);
}

.class-card__level {
	align-self: flex-start;
	padding: 2px 10px;
	border-radius: 999px;
	background: var(--soft);
	color: var(--muted);
	font-size: .85rem;
}
````





````php
<?php
/**
 * Section: class grid.
 *
 * @package Harbor
 */

$heading = get_sub_field( 'cg_heading' );
$type_id = (int) get_sub_field( 'cg_type' );
$count   = (int) get_sub_field( 'cg_count' );

if ( $count < 1 || $count > 12 ) {
	$count = 3; // Sensible default and an upper limit.
}

$query_args = array(
	'post_type'      => 'fitness_class',
	'posts_per_page' => $count,
	'no_found_rows'  => true,
);

if ( $type_id ) {
	$query_args['tax_query'] = array(
		array(
			'taxonomy' => 'class_type',
			'field'    => 'term_id',
			'terms'    => $type_id,
		),
	);
}

$classes = new WP_Query( $query_args );

if ( ! $classes->have_posts() ) {
	return;
}
?>
<section class="section section--class-grid">
	<div class="wrap">
		<?php if ( $heading ) : ?>
			<h2><?php echo esc_html( $heading ); ?></h2>
		<?php endif; ?>
		<ul class="class-grid">
			<?php
			while ( $classes->have_posts() ) :
				$classes->the_post();
				$level = get_field( 'class_level' );
				?>
				<li class="class-card">
					<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
					<?php if ( $level ) : ?>
						<span class="class-card__level"><?php echo esc_html( ucfirst( $level ) ); ?></span>
					<?php endif; ?>
				</li>
			<?php endwhile; ?>
		</ul>
	</div>
</section>
<?php
wp_reset_postdata();
````



<ul>
<li><code>cg_heading</code> (text) becomes the <code>&lt;h2&gt;</code>.</li>
<li><code>cg_type</code> (taxonomy, term ID) is not printed. It filters which classes the query returns.</li>
<li><code>cg_count</code> (number) is not printed either. It is the number of <code>&lt;li&gt;</code> items, limited to 12.</li>
<li>Each <code>&lt;li&gt;</code> is one <code>fitness_class</code> post: its title, its permalink, and its field <code>class_level</code>.</li>
</ul>

<strong>Try it</strong>

<ol>
<li>In the HTML tab, copy one <code>&lt;li class="class-card"&gt;</code> block three more times. The grid makes new rows by itself. In WordPress that happens when the editor changes <code>cg_count</code> from 3 to 6. You wrote the card once; the <code>while</code> loop in the PHP tab repeats it.</li>
<li>Delete two cards so one is left. Does one card alone look acceptable? If the design needs a different layout for one item, the CSS must say so.</li>
<li>Press Phone, Tablet and Full. There is no media query in this CSS. Which line makes the number of columns change?</li>
</ol>

## 4 &middot; Testimonials

<p>Quotes that the editor picks from the Testimonials post type. Each one is a <code>&lt;figure&gt;</code> with a <code>&lt;blockquote&gt;</code> and a <code>&lt;figcaption&gt;</code>, which is the correct markup for a quotation with its source.</p>



````html
<section class="section section--testimonials">
	<div class="wrap">
		<h2>What members say</h2>
		<div class="testimonial-list">
			<figure class="testimonial">
				<p class="testimonial__rating"><span aria-hidden="true">★★★★★</span> <span class="visually-hidden">Rated 5 out of 5</span></p>
				<blockquote><p>I came for one free class and stayed for three years. The coaches know my name and my bad knee.</p></blockquote>
				<figcaption>Priya N.</figcaption>
			</figure>
			<figure class="testimonial">
				<p class="testimonial__rating"><span aria-hidden="true">★★★★</span> <span class="visually-hidden">Rated 4 out of 5</span></p>
				<blockquote><p>The 6 a.m. rowing class is hard. I have not missed one since March.</p></blockquote>
				<figcaption>Daniel O.</figcaption>
			</figure>
		</div>
	</div>
</section>
````





````text
.testimonial-list {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
	gap: 20px;
}

.testimonial {
	margin: 0;
	padding: 24px;
	border-left: 4px solid var(--brand);
	border-radius: 0 12px 12px 0;
	background: var(--soft);
}

.testimonial__rating {
	margin: 0 0 8px;
	color: #c98a00;
	letter-spacing: 2px;
}

.testimonial blockquote {
	margin: 0;
}

.testimonial blockquote p {
	margin: 0 0 12px;
	font-size: 1.1rem;
}

.testimonial figcaption {
	color: var(--muted);
	font-weight: 700;
}

.testimonial figcaption::before {
	content: "\2014\00a0";
}
````





````php
<?php
/**
 * Section: testimonials.
 *
 * @package Harbor
 */

$heading = get_sub_field( 'tm_heading' );
$ids     = get_sub_field( 'tm_items' );

if ( empty( $ids ) || ! is_array( $ids ) ) {
	return; // Nothing chosen: print nothing.
}

$testimonials = get_posts(
	array(
		'post_type'      => 'testimonial',
		'post_status'    => 'publish',
		'post__in'       => array_map( 'absint', $ids ),
		'orderby'        => 'post__in',
		'posts_per_page' => count( $ids ),
	)
);

if ( ! $testimonials ) {
	return;
}
?>
<section class="section section--testimonials">
	<div class="wrap">
		<?php if ( $heading ) : ?>
			<h2><?php echo esc_html( $heading ); ?></h2>
		<?php endif; ?>
		<div class="testimonial-list">
			<?php
			foreach ( $testimonials as $testimonial ) :
				$quote  = get_field( 'testimonial_quote', $testimonial->ID );
				$name   = get_field( 'testimonial_name', $testimonial->ID );
				$rating = (int) get_field( 'testimonial_rating', $testimonial->ID );

				if ( ! $quote ) {
					continue;
				}
				?>
				<figure class="testimonial">
					<?php if ( $rating >= 1 && $rating <= 5 ) : ?>
						<p class="testimonial__rating">
							<span aria-hidden="true"><?php echo esc_html( str_repeat( '★', $rating ) ); ?></span>
							<span class="visually-hidden">
								<?php
								/* translators: %d: rating from 1 to 5. */
								echo esc_html( sprintf( __( 'Rated %d out of 5', 'harbor' ), $rating ) );
								?>
							</span>
						</p>
					<?php endif; ?>
					<blockquote><?php echo wpautop( esc_html( $quote ) ); ?></blockquote>
					<?php if ( $name ) : ?>
						<figcaption><?php echo esc_html( $name ); ?></figcaption>
					<?php endif; ?>
				</figure>
			<?php endforeach; ?>
		</div>
	</div>
</section>
````



<ul>
<li><code>tm_heading</code> (text) becomes the <code>&lt;h2&gt;</code>.</li>
<li><code>tm_items</code> (relationship, post IDs) decides which testimonials appear, in the editor's order.</li>
<li>From each testimonial post: <code>testimonial_quote</code> becomes the <code>&lt;blockquote&gt;</code>, <code>testimonial_name</code> the <code>&lt;figcaption&gt;</code>, <code>testimonial_rating</code> the stars.</li>
<li>The stars are decoration for the eye (<code>aria-hidden</code>). A screen reader hears "Rated 5 out of 5" from the hidden text.</li>
</ul>

<strong>Try it</strong>

<ol>
<li>Delete one <code>&lt;figcaption&gt;</code> line: a testimonial without a name. The card still looks complete, because the template prints the caption only when there is a name.</li>
<li>Add a third <code>&lt;figure&gt;</code> with a quote of four sentences. Do the cards keep the same height? Should they?</li>
<li>In the CSS, change <code>auto-fit</code> to <code>auto-fill</code> and look at Full width with two cards. See the difference: <code>auto-fit</code> stretches the cards over empty columns, <code>auto-fill</code> keeps the empty columns.</li>
</ol>

## 5 &middot; Call to action

<p>A band with a heading, one sentence and a button. It reuses the same button part as the hero, so a button looks and behaves the same everywhere.</p>



````html
<section class="section section--cta">
	<div class="wrap">
		<h2>Your first class is free</h2>
		<p class="section-cta__text">Come and try any class this week. Bring a towel; we have the rest.</p>
		<div class="cta-container d-flex justify-content-center">
			<a href="/enquiry/" class="cta-btn cta-btn--primary" target="_self">Book a free class</a>
		</div>
	</div>
</section>
````





````text
.section--cta {
	background: var(--brand);
	color: #fff;
	text-align: center;
}

.section--cta h2 {
	margin-bottom: 8px;
}

.section-cta__text {
	max-width: 50ch;
	margin: 0 auto 24px;
	color: #d9f0ee;
	font-size: 1.1rem;
}

/* On a brand background the button turns white */
.section--cta .cta-btn {
	background: #fff;
	color: var(--brand);
}

.section--cta .cta-btn--secondary {
	background: transparent;
	color: #fff;
	box-shadow: inset 0 0 0 2px #fff;
}
````





````php
<?php
/**
 * Section: call to action.
 *
 * @package Harbor
 */

$heading = get_sub_field( 'cta_heading' );
$text    = get_sub_field( 'cta_text' );
$button  = get_sub_field( 'cta_button' );
$style   = ( is_array( $button ) && isset( $button['button_style'] ) && 'secondary' === $button['button_style'] ) ? 'secondary' : 'primary';

if ( ! $heading ) {
	return;
}
?>
<section class="section section--cta">
	<div class="wrap">
		<h2><?php echo esc_html( $heading ); ?></h2>
		<?php if ( $text ) : ?>
			<p class="section-cta__text"><?php echo esc_html( $text ); ?></p>
		<?php endif; ?>
		<?php
		get_template_part(
			'template-parts/cta-button',
			null,
			array(
				'link'  => ! empty( $button['button_link'] ) ? $button['button_link'] : null,
				'class' => 'cta-btn cta-btn--' . $style,
				'align' => 'center',
			)
		);
		?>
	</div>
</section>
````



<ul>
<li><code>cta_heading</code> (text) becomes the <code>&lt;h2&gt;</code>. No heading, no section.</li>
<li><code>cta_text</code> (textarea) becomes <code>p.section-cta__text</code>.</li>
<li><code>cta_button</code> (clone: <code>button_link</code> and <code>button_style</code>) becomes the link. The argument <code>'align' =&gt; 'center'</code> becomes the class <code>justify-content-center</code>.</li>
</ul>

<strong>Try it</strong>

<ol>
<li>Change <code>cta-btn--primary</code> to <code>cta-btn--secondary</code> in the HTML. The same class gave a different look in the hero. Find the two CSS rules that explain why.</li>
<li>Delete the whole <code>&lt;div class="cta-container"&gt;</code> block: a call to action without a button. Is the section still worth showing? If not, the template should return early when the link is empty. Write that <code>if</code> in your head, then check it against the first lines of the PHP tab.</li>
</ol>

## 6 &middot; FAQ

<p>Questions that open and close. The browser's own <code>&lt;details&gt;</code> element does the work, with keyboard and screen reader support and no JavaScript. The JavaScript tab adds one optional behaviour: opening a question closes the others.</p>



````html
<section class="section section--faq">
	<div class="wrap">
		<h2>Questions before you join</h2>

		<details class="faq-item">
			<summary>Do I need to book a class?</summary>
			<div class="faq-answer"><p>Yes, up to seven days ahead. Most classes have 12 places.</p></div>
		</details>
		<details class="faq-item">
			<summary>Can I pause my membership?</summary>
			<div class="faq-answer"><p>Once a year, for up to two months.</p>
<p>Tell us at the desk or by email at least a week before.</p></div>
		</details>
		<details class="faq-item">
			<summary>Is there parking?</summary>
			<div class="faq-answer"><p>Twenty free spaces behind the building, and bike racks at the door.</p></div>
		</details>
	</div>
</section>
````





````text
.section--faq .wrap {
	max-width: 760px;
}

.faq-item {
	border-bottom: 1px solid #dfe7e7;
}

.faq-item summary {
	display: flex;
	justify-content: space-between;
	gap: 16px;
	padding: 16px 0;
	font-weight: 700;
	cursor: pointer;
	list-style: none;
}

/* Replace the browser's triangle with a plus and minus */
.faq-item summary::-webkit-details-marker {
	display: none;
}

.faq-item summary::after {
	content: "+";
	color: var(--brand);
	font-size: 1.3rem;
	line-height: 1;
}

.faq-item[open] summary::after {
	content: "\2212";
}

.faq-item summary:focus-visible {
	outline: 3px solid #f5b942;
	outline-offset: 2px;
}

.faq-answer {
	padding: 0 0 16px;
	color: var(--muted);
}

.faq-answer p {
	margin: 0 0 8px;
}
````





````text
// Optional: when one question opens, close the others in the same section.
// Without this script every question still opens and closes.
document.querySelectorAll('.section--faq').forEach((section) => {
	const items = section.querySelectorAll('.faq-item');

	items.forEach((item) => {
		item.addEventListener('toggle', () => {
			if (!item.open) {
				return;
			}
			items.forEach((other) => {
				if (other !== item) {
					other.open = false;
				}
			});
		});
	});
});
````





````php
<?php
/**
 * Section: FAQ.
 *
 * @package Harbor
 */

$heading = get_sub_field( 'faq_heading' );

if ( ! have_rows( 'faq_items' ) ) {
	return;
}
?>
<section class="section section--faq">
	<div class="wrap">
		<?php if ( $heading ) : ?>
			<h2><?php echo esc_html( $heading ); ?></h2>
		<?php endif; ?>

		<?php
		while ( have_rows( 'faq_items' ) ) :
			the_row();
			$question = get_sub_field( 'faq_question' );
			$answer   = get_sub_field( 'faq_answer' );

			if ( ! $question || ! $answer ) {
				continue;
			}
			?>
			<details class="faq-item">
				<summary><?php echo esc_html( $question ); ?></summary>
				<div class="faq-answer"><?php echo wpautop( esc_html( $answer ) ); ?></div>
			</details>
		<?php endwhile; ?>
	</div>
</section>
````



<ul>
<li><code>faq_heading</code> (text) becomes the <code>&lt;h2&gt;</code>.</li>
<li><code>faq_items</code> (repeater) becomes the list: one <code>&lt;details&gt;</code> per row.</li>
<li>In each row, <code>faq_question</code> becomes the <code>&lt;summary&gt;</code> and <code>faq_answer</code> the <code>div.faq-answer</code>. A blank line in the answer becomes a new <code>&lt;p&gt;</code> (the second question shows it).</li>
</ul>

<strong>Try it</strong>

<ol>
<li>Open the JavaScript tab, select everything and delete it. Open two questions in the preview: both stay open. The section works without the script, which is the right way round.</li>
<li>Press Reset. Now add <code>name="faq"</code> to all three <code>&lt;details&gt;</code> tags and delete the JavaScript again. Current browsers close the others by themselves. One attribute can replace the script.</li>
<li>Add <code>open</code> to the first <code>&lt;details&gt;</code> tag. How would the template do that for the first row only? (A counter, or <code>get_row_index()</code>.)</li>
<li>Use only the keyboard in the preview: Tab to a question, Enter to open it. You did not write any code for that.</li>
</ol>

## 7 &middot; Trainer cards

<p>Not a landing page layout but the trainers archive at <code>/trainers/</code>: one card per trainer post, with a photo, the name, the role and a badge for featured trainers. This is the card you copied three times in the static page of the start guide.</p>



````html
<div class="wrap">
	<h1>Trainers</h1>
	<div class="cards">
		<article class="card trainer type-trainer">
			<a class="card-media" href="/trainers/maya-lopez/" tabindex="-1" aria-hidden="true"><img width="600" height="600" src="maya.jpg" alt="" loading="lazy"></a>
			<span class="card-badge">Featured</span>
			<h2 class="card-title"><a href="/trainers/maya-lopez/">Maya Lopez</a></h2>
			<p class="card-role">Head coach</p>
		</article>
		<article class="card trainer type-trainer">
			<a class="card-media" href="/trainers/sam-okafor/" tabindex="-1" aria-hidden="true"><img width="600" height="600" src="sam.jpg" alt="" loading="lazy"></a>
			<h2 class="card-title"><a href="/trainers/sam-okafor/">Sam Okafor</a></h2>
			<p class="card-role">Strength coach</p>
		</article>
		<article class="card trainer type-trainer">
			<h2 class="card-title"><a href="/trainers/lena-fischer/">Lena Fischer</a></h2>
			<p class="card-role">Yoga teacher</p>
		</article>
	</div>
</div>
````





````text
h1 {
	margin: 32px 0 20px;
	font-size: clamp(1.8rem, 4vw, 2.6rem);
	line-height: 1.1;
}

.cards {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
	gap: 24px;
	padding-bottom: 32px;
}

.card {
	position: relative;
	overflow: hidden;
	border: 1px solid #e3e8ee;
	border-radius: 12px;
	background: #fff;
}

/* A square photo, or a plain block when there is no photo */
.card-media {
	display: block;
	aspect-ratio: 1;
	background: var(--soft);
}

.card-media img {
	display: block;
	width: 100%;
	height: 100%;
	object-fit: cover;
}

.card-title {
	margin: 14px 16px 2px;
	font-size: 1.15rem;
}

.card-title a {
	color: var(--ink);
	text-decoration: none;
}

.card-title a:hover {
	text-decoration: underline;
}

.card-role {
	margin: 0 16px 16px;
	color: var(--muted);
}

.card-badge {
	position: absolute;
	top: 12px;
	left: 12px;
	padding: 2px 10px;
	border-radius: 999px;
	background: var(--brand);
	color: #fff;
	font-size: .78rem;
	font-weight: 700;
}
````





````php
<?php
/**
 * Trainers archive.
 *
 * @package Harbor
 */

get_header();
?>
<div class="wrap">
	<h1><?php post_type_archive_title(); ?></h1>

	<?php if ( have_posts() ) : ?>
		<div class="cards">
			<?php
			while ( have_posts() ) :
				the_post();
				$role     = get_field( 'trainer_role' );
				$photo_id = get_field( 'trainer_photo' );
				$featured = get_field( 'trainer_featured' );
				?>
				<article <?php post_class( 'card' ); ?>>
					<?php if ( $photo_id ) : ?>
						<a class="card-media" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
							<?php echo wp_get_attachment_image( $photo_id, 'medium_large', false, array( 'alt' => '' ) ); ?>
						</a>
					<?php endif; ?>
					<?php if ( $featured ) : ?>
						<span class="card-badge"><?php esc_html_e( 'Featured', 'harbor' ); ?></span>
					<?php endif; ?>
					<h2 class="card-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
					<?php if ( $role ) : ?>
						<p class="card-role"><?php echo esc_html( $role ); ?></p>
					<?php endif; ?>
				</article>
			<?php endwhile; ?>
		</div>
	<?php else : ?>
		<p><?php esc_html_e( 'No trainers yet.', 'harbor' ); ?></p>
	<?php endif; ?>
</div>
<?php
get_footer();
````



<ul>
<li>The post title becomes the linked <code>&lt;h2&gt;</code>. <code>post_class( 'card' )</code> prints <code>card</code> plus the classes WordPress adds, such as <code>type-trainer</code>.</li>
<li><code>trainer_photo</code> (image ID) becomes the picture. The picture link repeats the title link, so it is hidden from the keyboard and screen readers and its alt text is empty: one link per card is announced.</li>
<li><code>trainer_role</code> (text) becomes <code>p.card-role</code>. <code>trainer_featured</code> (true or false) adds the badge.</li>
</ul>

<strong>Try it</strong>

<ol>
<li>Look at the third card: this trainer has no photo. Is that acceptable for the design? One fix is in the template (always print <code>.card-media</code>, empty when there is no photo). Try it: add <code>&lt;a class="card-media" href="#"&gt;&lt;/a&gt;</code> as the first line of the third card.</li>
<li>Delete all three <code>&lt;article&gt;</code> blocks. The page shows only a heading. That is the empty state, and it is why the template has an <code>else</code> with "No trainers yet."</li>
<li>Change <code>aspect-ratio: 1</code> to <code>4 / 5</code>. Every photo changes shape and none is distorted. Which property prevents the distortion?</li>
</ol>

## From here to your own site

<ol>
<li>Build the field group and the template parts in Lesson 13 (Flexible Content), Lesson 14 (the button clone) and Lesson 15 (all six sections).</li>
<li>Create <code>assets/css/sections.css</code> in the theme, copy the CSS tab of each section into it, and enqueue it after <code>app.css</code> in <code>harbor_assets()</code>.</li>
<li>Open your landing page next to this page and compare the HTML in your browser's developer tools with the HTML tab here. A difference is either a field you left empty or a line of the template to check.</li>
<li>When you design a new section, work in the same order as this page: static HTML and CSS first, then the PHP that prints it.</li>
</ol>
