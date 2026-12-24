---
title: "Milestone: a landing page and site settings"
description: "Finish all six sections, build a real landing page with them, and test it as an Editor would use it."
order: 15
section: "Phase 2: Repeater, options and flexible content"
minutes: 12
level: "Intermediate"
---

<em>30 min &middot; Learn</em> <b>The last three parts</b> FAQ, class grid, testimonials.

<em>60 min &middot; Guided</em> <b>Build the landing page</b> All six sections on one page, settings in header and footer.

<em>45 min &middot; Alone</em> <b>Editor test</b> Build a second page as an Editor user and fix what is unclear.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Review an AI class grid.

<strong>You know this from HTML, CSS and JS</strong>

<p>This is the content QA you already do before a hand-over: long headings, missing images, one item where three were designed, small screens. Add one question for every field, "what does the page look like when this is empty?", and do the test logged in with the role the client will have.</p>

<strong>You know this from Elementor</strong>

<p>A class grid is what you would build with the Posts widget or, in <strong>Elementor Pro</strong>, the Loop Grid from the Loop Builder: pick a post type, a category, a number of items. An FAQ is Elementor's Accordion or Toggle widget. Here the editor picks the class type and the count in the section, and your PHP runs the query and prints the markup. Testing as an Editor is what you already do when you hand a site over: log in as the client and see if they can do their job without breaking the design.</p>

<blockquote>

<p><strong>See the sections before you build them</strong> The section library shows each section of this lesson rendered, next to its HTML, CSS and PHP. You can edit the HTML and CSS there and watch the preview change. It also has the CSS for every section, which this lesson does not repeat.</p></blockquote>

## Learn

## 1 FAQ with details and summary

<p>HTML has a built-in accordion: <code>&lt;details&gt;</code> with a <code>&lt;summary&gt;</code> inside. The browser opens and closes it, it works with the keyboard, and screen readers announce it as expandable, all without JavaScript. The FAQ section is a repeater inside a flexible content row, so it needs a second <code>have_rows()</code> loop.</p>

wp-content/themes/harbor/template-parts/sections/faq.php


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


<p><strong>What this prints.</strong> An FAQ with three questions; the second answer has a blank line, which <code>wpautop()</code> turned into two paragraphs. Edit the HTML or CSS and the preview follows.</p>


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

.faq-answer {
	padding: 0 0 16px;
	color: var(--muted);
}

.faq-answer p {
	margin: 0 0 8px;
}
````


<p><code>have_rows( 'faq_items' )</code> here works on the sub field of the current section row, because we are inside the outer loop. Rows with a missing question or answer are skipped. <code>faq_answer</code> is a textarea set to No Formatting, so the code escapes it first and then <code>wpautop()</code> turns blank lines into paragraphs.</p>

## 2 Class grid: a query inside a section

<p><code>cg_type</code> returns a <code>class_type</code> term ID and <code>cg_count</code> a number. The part builds a <code>WP_Query</code> from them.</p>

wp-content/themes/harbor/template-parts/sections/class_grid.php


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


<p><strong>What this prints.</strong> A grid for the class type Yoga with a count of 3; the cards come from the query, not from the editor. Edit the HTML or CSS and the preview follows.</p>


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

.class-card__level {
	align-self: flex-start;
	padding: 2px 10px;
	border-radius: 999px;
	background: var(--soft);
	color: var(--muted);
	font-size: .85rem;
}
````


<p>The count is cast to an integer and kept between 1 and 12, so an editor typing 500 cannot slow the page. <code>no_found_rows</code> skips the total count that only pagination needs. The <code>tax_query</code> is added only when a type was chosen; without it the grid shows the newest classes of every type. Inside the loop, <code>get_field( 'class_level' )</code> reads the class, because <code>the_post()</code> made it the current post.</p>

<blockquote>

<p><strong>Why wp_reset_postdata() matters twice here</strong> <code>$classes-&gt;the_post()</code> replaces the global post. <code>wp_reset_postdata()</code> puts the landing page back. Without it, the code after this section, including the outer <code>have_rows( 'page_sections' )</code> loop in <code>landing.php</code>, would look at the last class instead of the page, and the remaining sections can break or disappear.</p></blockquote>

<p><strong>Testimonials</strong> work the other way round: the editor already chose posts, so you load exactly those. Pass the IDs from <code>tm_items</code> to <code>get_posts()</code> with <code>'post_type' =&gt; 'testimonial'</code>, <code>'post__in' =&gt; $ids</code>, <code>'orderby' =&gt; 'post__in'</code> (keeps the editor's order) and <code>'posts_per_page' =&gt; count( $ids )</code>. This fetches them in one query, skips drafts and trashed ones, and loads their fields in bulk. Then loop with <code>foreach</code> and read <code>get_field( 'testimonial_quote', $testimonial-&gt;ID )</code>, name and rating. Print each one as <code>&lt;figure&gt;&lt;blockquote&gt;</code> with a <code>&lt;figcaption&gt;</code>. Check the selection before you query: when nothing is chosen, <code>tm_items</code> returns <code>false</code>, <code>count()</code> on it is a PHP error, and an empty <code>post__in</code> is ignored by WordPress, so the section would print the latest testimonials nobody chose. Start the part like this:</p>

wp-content/themes/harbor/template-parts/sections/testimonials.php (top of the file)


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
	return; // All chosen testimonials were trashed or unpublished.
}
?>
````


<p><code>array_map( 'absint', $ids )</code> turns every ID into a positive whole number. After this block, print the heading and the <code>foreach</code> loop yourself.</p>

## 3 Testing as an Editor, and empty states

<p>You build as an Administrator, but marketing staff are usually Editors. An Editor can edit pages and choose templates, but with <code>manage_options</code> on the options page they do not see Theme Settings. That is what you want, and you should see it with your own eyes.</p>

<table>
<thead><tr><th>Situation</th><th>What the page should do</th></tr></thead>
<tbody>
<tr><td>Landing page with no sections</td><td>Visitors see an empty page body; editors see the hint from <code>landing.php</code></td></tr>
<tr><td>Hero without heading</td><td>Section is not printed</td></tr>
<tr><td>Class grid with a type that has no classes</td><td>Section is not printed (no empty heading)</td></tr>
<tr><td>Testimonials section with nothing chosen</td><td>Section is not printed</td></tr>
<tr><td>Testimonials that were trashed later</td><td>Skipped; if none are left, the section is not printed</td></tr>
<tr><td>FAQ row with an empty answer</td><td>That row is skipped</td></tr>
<tr><td>Button without a link or without link text</td><td>No button</td></tr>
<tr><td>Announcement enabled without text</td><td>No bar</td></tr>
</tbody>
</table>

## Build it on Harbor Fitness

<ol>
<li>Create <code>template-parts/sections/faq.php</code> and <code>class_grid.php</code> from Learn 1 and 2.</li>
<li>Write <code>template-parts/sections/testimonials.php</code> from the description in Learn 2. Show the rating as text ("Rated 5 out of 5") with <code>sprintf()</code> and <code>esc_html__()</code>.</li>
<li>Check that <code>text_image.php</code> and <code>cta.php</code> from Lessons 13 and 14 are finished.</li>
<li>Create a page "Start strong", template Landing page, with all six sections: hero with button, text and image (image on the left), class grid for Yoga with 3 classes, testimonials with 2 picked items, FAQ with 4 questions, CTA with a secondary button. Publish and view.</li>
<li>Check the header and footer on this page: the announcement bar, the phone link, the encoded email and the social links from Lesson 12.</li>
<li>Go through every row of the empty states table: create each situation and look at the result. Fix any section that prints an empty heading or a PHP warning (turn on <code>WP_DEBUG</code> in <code>wp-config.php</code> on your local site).</li>
<li>Go to <strong>Users &rsaquo; Add New User</strong> on your local site and create a test user with the role <strong>Editor</strong>. Log in as that user in a private browser window. Confirm Theme Settings is not in the menu and that you can build a new landing page.</li>
<li>As the Editor, build a second landing page "Corporate memberships" without looking at your code. Write down every moment you were unsure what a field does, and fix it with a better label or Instructions text.</li>
<li>Commit everything with a message such as "Phase 2 milestone: landing pages and site settings".</li>
</ol>

<p><strong>On your own:</strong> add an optional <code>cg_heading</code> fallback: when it is empty and a type is chosen, use the term name (<code>get_term( $type_id, 'class_type' )</code>) in the heading, for example "Yoga classes". Escape it and handle the case where the term no longer exists.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Write template-parts/sections/class_grid.php for my flexible content layout. Fields: cg_heading, cg_type (taxonomy class_type, returns term ID), cg_count. Show fitness_class posts of that type.</p>

AI answer


````php
<?php
$type = get_field( 'cg_type' );
$classes = new WP_Query( array(
	'post_type'      => 'fitness_class',
	'posts_per_page' => -1,
	'tax_query'      => array(
		array(
			'taxonomy' => 'class_type',
			'field'    => 'slug',
			'terms'    => $type,
		),
	),
) );
?>
<h2><?php echo get_sub_field( 'cg_heading' ); ?></h2>
<?php while ( $classes->have_posts() ) : $classes->the_post(); ?>
	<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
<?php endwhile; ?>
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong><code>get_field()</code> instead of <code>get_sub_field()</code>.</strong> <code>cg_type</code> is a sub field of the section row; <code>get_field()</code> returns nothing, so the query matches no type.</li>
<li><strong>Wrong <code>field</code> in the tax query.</strong> The field returns a term ID, but the query says <code>'slug'</code>. Use <code>'term_id'</code>, and skip the tax query when no type is set.</li>
<li><strong><code>cg_count</code> ignored.</strong> <code>-1</code> loads every class on every page view. Use the editor's number, cast to an integer, with a sensible limit.</li>
<li><strong>Missing <code>wp_reset_postdata()</code>.</strong> The global post stays on the last class, which can break the outer <code>page_sections</code> loop and every section after this one.</li>
<li><strong>No escaping and no empty state.</strong> The heading is printed raw, and an empty result still prints a heading with nothing under it.</li>
</ol>

<p><strong>Fixed version:</strong> the <code>class_grid.php</code> from Learn 2.</p>
</details>

## Common mistakes

<ul>
<li><b>Testing only as Administrator.</b> Admins see everything and can do everything. Bugs in capabilities and confusing labels only show up when you log in as the role the client uses.</li>
<li><b>A <code>WP_Query</code> per testimonial.</b> Looping over IDs and running a query for each is slow. One <code>get_posts()</code> with <code>post__in</code> loads them all.</li>
<li><b>Accordions built with <code>div</code> and JavaScript.</b> They often miss keyboard and screen reader support. <code>&lt;details&gt;</code> and <code>&lt;summary&gt;</code> give you that for free.</li>
<li><b>Empty headings.</b> A section that prints its heading before checking for content leaves "What members say" above nothing. Check first, print second.</li>
</ul>

## Self-check

<details><summary>Why does <code>have_rows( 'faq_items' )</code> work inside <code>faq.php</code> without a post ID?</summary>
The part runs inside the outer <code>page_sections</code> loop. ACF then treats <code>faq_items</code> as a sub field of the current section row and loops over its rows.
</details>

<details><summary>What happens if <code>class_grid.php</code> forgets <code>wp_reset_postdata()</code>?</summary>
The global post stays on the last class from the grid. Code after it, such as the next sections and the outer flexible content loop, reads the wrong post, so sections can show wrong data or stop rendering.
</details>

<details><summary>Why load testimonials with <code>post__in</code> and <code>'orderby' =&gt; 'post__in'</code>?</summary>
<code>post__in</code> fetches exactly the chosen posts in one query and only published ones. <code>orderby</code> <code>post__in</code> keeps the order the editor set in the relationship field.
</details>

<details><summary>What did the Editor test show you that the Administrator view did not?</summary>
Your own answer: at least the hidden Theme Settings menu and any field labels you had to improve. If you found nothing to improve, ask a friend to try.
</details>

## Tasks

<ul>
<li>
"Start strong" shows all six sections, built only from the editor.
</li>
<li>
Every situation in the empty states table gives the expected result with <code>WP_DEBUG</code> on and no warnings.
</li>
<li>
An Editor user built "Corporate memberships" and cannot open Theme Settings.
</li>
<li>
You improved at least two labels or instructions after the Editor test.
</li>
<li>
All Phase 2 field groups are in <code>acf-json/</code> and committed.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> Someone who has never seen your code can build a landing page from the six sections, the page always looks on-brand, and you can walk through <code>landing.php</code> line by line.</p></blockquote>

I finished Lesson 15
