---
title: "Milestone: the Harbor block library"
description: "Build pricing, trainer grid and testimonial blocks, finish the hero, and decide when blocks beat flexible content."
order: 19
section: "Phase 3: ACF blocks"
minutes: 14
level: "Intermediate"
---

<em>35 min &middot; Learn</em> <b>Repeaters, queries, related posts</b> Three data patterns inside blocks.

<em>60 min &middot; Guided</em> <b>Three new blocks</b> Pricing, trainer grid, testimonial.

<em>35 min &middot; Alone</em> <b>Rebuild a landing page</b> The Phase 2 landing page made with blocks.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Review a flawed trainer grid.

<strong>You know this from HTML, CSS and JS</strong>

<p>You are building a component library, and you review it like one: each block with empty content, with long content, on a narrow screen, with the keyboard. The new part is that some blocks fetch their own data with a query.</p>

<strong>You know this from Elementor</strong>

<p>The pricing block is like Elementor Pro's Price Table widget, but with your fields and markup. The trainer grid is like a Posts widget or a Loop Grid from the Elementor Pro Loop Builder: it queries posts and repeats a card. The testimonial block is like pointing a widget at one existing post. The difference: you write the query and the card yourself, so you control every field and every class.</p>

## Learn

## 1 A repeater inside a block: harbor/pricing

<p>Repeaters work in blocks the same way as on posts: <code>have_rows()</code>, <code>the_row()</code> and <code>get_sub_field()</code>, with no post ID because the block is the source. <code>plan_features</code> is a textarea with one feature per line. We split it into a list.</p>

wp-content/themes/harbor/blocks/pricing/render.php


````php
<?php
/**
 * Pricing table block.
 *
 * @package Harbor
 */

if ( ! have_rows( 'pricing_plans' ) ) {
	if ( $is_preview ) {
		echo '<p class="harbor-block-empty">' . esc_html__( 'Pricing: add at least one plan in the sidebar.', 'harbor' ) . '</p>';
	}
	return;
}

$wrapper = $is_preview ? 'class="harbor-pricing"' : get_block_wrapper_attributes( array( 'class' => 'harbor-pricing' ) );
?>
<section <?php echo wp_kses_data( $wrapper ); ?>>
	<?php
	while ( have_rows( 'pricing_plans' ) ) :
		the_row();
		$name      = get_sub_field( 'plan_name' );
		$price     = get_sub_field( 'plan_price' );
		$period    = get_sub_field( 'plan_period' );
		$highlight = get_sub_field( 'plan_highlight' );
		$features  = array_filter( array_map( 'trim', explode( "\n", (string) get_sub_field( 'plan_features' ) ) ) );

		$period_label = ( 'year' === $period ) ? __( 'per year', 'harbor' ) : __( 'per month', 'harbor' );
		$classes      = $highlight ? 'harbor-plan harbor-plan--highlight' : 'harbor-plan';
		?>
		<article class="<?php echo esc_attr( $classes ); ?>">
			<?php if ( $highlight ) : ?>
				<p class="harbor-plan__badge"><?php esc_html_e( 'Most popular', 'harbor' ); ?></p>
			<?php endif; ?>
			<h3><?php echo esc_html( $name ); ?></h3>
			<p class="harbor-plan__price"><?php echo esc_html( $price ); ?> <span><?php echo esc_html( $period_label ); ?></span></p>
			<?php if ( $features ) : ?>
				<ul>
					<?php foreach ( $features as $feature ) : ?>
						<li><?php echo esc_html( $feature ); ?></li>
					<?php endforeach; ?>
				</ul>
			<?php endif; ?>
		</article>
	<?php endwhile; ?>
</section>
````


<p><strong>What this prints.</strong> The front-end output for three plans, the middle one highlighted; each line of <code>plan_features</code> became one list item. Edit the HTML or CSS and the preview follows.</p>


````html
<section class="harbor-pricing wp-block-harbor-pricing">
	<article class="harbor-plan">
		<h3>Off-peak</h3>
		<p class="harbor-plan__price">£29 <span>per month</span></p>
		<ul>
			<li>Gym access 10:00 to 16:00</li>
			<li>2 classes a week</li>
		</ul>
	</article>
	<article class="harbor-plan harbor-plan--highlight">
		<p class="harbor-plan__badge">Most popular</p>
		<h3>Full</h3>
		<p class="harbor-plan__price">£45 <span>per month</span></p>
		<ul>
			<li>Gym access all day</li>
			<li>Unlimited classes</li>
			<li>A plan from a coach</li>
		</ul>
	</article>
	<article class="harbor-plan">
		<h3>Annual</h3>
		<p class="harbor-plan__price">£450 <span>per year</span></p>
		<ul>
			<li>Everything in Full</li>
			<li>Two months free</li>
		</ul>
	</article>
</section>
````



````text
.harbor-pricing {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
	gap: 16px;
	padding: 24px 16px;
}

.harbor-plan {
	padding: 24px;
	border: 1px solid #dfe7e7;
	border-radius: 12px;
	background: #fff;
}

.harbor-plan--highlight {
	border: 2px solid var(--brand);
}

.harbor-plan__badge {
	display: inline-block;
	margin: 0 0 8px;
	padding: 2px 10px;
	border-radius: 999px;
	background: var(--brand);
	color: #fff;
	font-size: .8rem;
	font-weight: 700;
}

.harbor-plan h3 {
	margin: 0 0 4px;
}

.harbor-plan__price {
	margin: 0 0 12px;
	font-size: 1.6rem;
	font-weight: 700;
}

.harbor-plan__price span {
	color: var(--muted);
	font-size: .9rem;
	font-weight: 400;
}

.harbor-plan ul {
	margin: 0;
	padding-left: 18px;
}
````


<ul>
<li><code>explode( "\n", ... )</code>: cuts the text at each line break into an array. The double quotes matter: <code>'\n'</code> in single quotes is a backslash and an n, not a line break.</li>
<li><code>array_map( 'trim', ... )</code>: removes spaces and the <code>\r</code> that Windows line breaks leave at the end of each line.</li>
<li><code>array_filter()</code>: removes empty lines, so a blank line does not create an empty <code>&lt;li&gt;</code>.</li>
<li><code>(string)</code>: if the field is empty, <code>get_sub_field()</code> may return <code>null</code>; casting keeps <code>explode()</code> happy.</li>
<li><code>$period_label</code>: we never print the raw select value. We map it to translated text.</li>
</ul>

<blockquote>

<p><strong>Watch out</strong> Set the <code>plan_features</code> textarea's <strong>New Lines</strong> setting to <strong>No Formatting</strong>. With "Automatically add &lt;br&gt;" the value contains <code>&lt;br /&gt;</code> tags, and <code>esc_html()</code> shows them as text.</p></blockquote>

## 2 A query inside a block: harbor/trainer-grid

<p>This block shows trainers. The editor chooses how many (<code>tg_count</code>) and whether to show only featured ones (<code>tg_featured_only</code>). Because <code>trainer_featured</code> is a normal post field, it is in postmeta, so a <code>meta_query</code> can filter on it. A true/false field saves <code>1</code> when on.</p>

wp-content/themes/harbor/blocks/trainer-grid/render.php


````php
<?php
/**
 * Trainer grid block.
 *
 * @package Harbor
 */

$count = (int) get_field( 'tg_count' );
if ( $count < 1 || $count > 12 ) {
	$count = 3;
}

$args = array(
	'post_type'      => 'trainer',
	'post_status'    => 'publish',
	'posts_per_page' => $count,
	'orderby'        => 'title',
	'order'          => 'ASC',
	'no_found_rows'  => true,
);
if ( get_field( 'tg_featured_only' ) ) {
	$args['meta_query'] = array(
		array(
			'key'     => 'trainer_featured',
			'value'   => '1',
			'compare' => '=',
		),
	);
}

$trainers = new WP_Query( $args );

if ( ! $trainers->have_posts() ) {
	if ( $is_preview ) {
		echo '<p class="harbor-block-empty">' . esc_html__( 'Trainer grid: no trainers match these settings.', 'harbor' ) . '</p>';
	}
	return;
}

$wrapper = $is_preview ? 'class="harbor-trainer-grid"' : get_block_wrapper_attributes( array( 'class' => 'harbor-trainer-grid' ) );
?>
<section <?php echo wp_kses_data( $wrapper ); ?>>
	<?php
	while ( $trainers->have_posts() ) :
		$trainers->the_post();
		$trainer_id = get_the_ID();
		$photo_id   = get_field( 'trainer_photo', $trainer_id );
		$role       = get_field( 'trainer_role', $trainer_id );
		?>
		<article class="harbor-trainer-card">
			<a href="<?php echo esc_url( get_permalink( $trainer_id ) ); ?>">
				<?php if ( $photo_id ) : ?>
					<?php echo wp_get_attachment_image( $photo_id, 'medium' ); ?>
				<?php endif; ?>
				<h3><?php echo esc_html( get_the_title( $trainer_id ) ); ?></h3>
			</a>
			<?php if ( $role ) : ?>
				<p class="harbor-trainer-card__role"><?php echo esc_html( $role ); ?></p>
			<?php endif; ?>
		</article>
	<?php endwhile; ?>
</section>
<?php
wp_reset_postdata();
````


<p><strong>What this prints.</strong> The front-end output for a count of 3 with three published trainers, in title order; the alt text of each photo comes from the Media Library. Edit the HTML or CSS and the preview follows.</p>


````html
<section class="harbor-trainer-grid wp-block-harbor-trainer-grid">
	<article class="harbor-trainer-card">
		<a href="/trainers/lena-fischer/">
			<img width="300" height="300" src="lena.jpg" class="attachment-medium size-medium" alt="Lena Fischer" loading="lazy">
			<h3>Lena Fischer</h3>
		</a>
		<p class="harbor-trainer-card__role">Yoga teacher</p>
	</article>
	<article class="harbor-trainer-card">
		<a href="/trainers/maya-lopez/">
			<img width="300" height="300" src="maya.jpg" class="attachment-medium size-medium" alt="Maya Lopez" loading="lazy">
			<h3>Maya Lopez</h3>
		</a>
		<p class="harbor-trainer-card__role">Head coach</p>
	</article>
	<article class="harbor-trainer-card">
		<a href="/trainers/sam-okafor/">
			<img width="300" height="300" src="sam.jpg" class="attachment-medium size-medium" alt="Sam Okafor" loading="lazy">
			<h3>Sam Okafor</h3>
		</a>
		<p class="harbor-trainer-card__role">Strength coach</p>
	</article>
</section>
````



````text
.harbor-trainer-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
	gap: 20px;
	padding: 24px 16px;
}

.harbor-trainer-card {
	overflow: hidden;
	border: 1px solid #e3e8ee;
	border-radius: 12px;
	background: #fff;
}

.harbor-trainer-card a {
	display: block;
	color: var(--ink);
	text-decoration: none;
}

.harbor-trainer-card img {
	display: block;
	width: 100%;
	aspect-ratio: 1;
	object-fit: cover;
}

.harbor-trainer-card h3 {
	margin: 12px 16px 2px;
	font-size: 1.1rem;
}

.harbor-trainer-card__role {
	margin: 0 16px 16px;
	color: var(--muted);
}
````


<ul>
<li>The count is cast to an integer and kept between 1 and 12. An empty field or <code>-1</code> (which means "all posts" in WP_Query) falls back to 3.</li>
<li><code>no_found_rows</code>: we do not paginate, so WordPress can skip counting all matching rows.</li>
<li>The <code>meta_query</code> is added only when the switch is on. When it is off, all published trainers are shown.</li>
<li>Inside the loop we pass <code>$trainer_id</code> to <code>get_field()</code>. In a block template, <code>get_field()</code> without an ID reads the block, not the trainer.</li>
<li><code>wp_reset_postdata()</code> puts the global post back to the page, so blocks after this one and the rest of the page use the right post.</li>
</ul>

<blockquote>

<p><strong>Caution: queries in blocks</strong> The template runs on every page view and on every preview refresh in the editor. Keep queries small (a limit, <code>no_found_rows</code>), never query inside another loop, and always reset post data. If a page has five trainer grids, that is five queries. When a list is the main content of a page, an archive template (like <code>archive-trainer.php</code>) is the better tool.</p></blockquote>

## 3 Pointing at another post: harbor/testimonial

<p><code>testimonial_post</code> is a post object field limited to the <code>testimonial</code> post type, with return format <strong>Post ID</strong>. The block stores only the ID; the quote, name and rating come from the testimonial's own fields, so you edit a testimonial once and every block that uses it updates.</p>

wp-content/themes/harbor/blocks/testimonial/render.php


````php
<?php
/**
 * Testimonial block.
 *
 * @package Harbor
 */

$testimonial_id = (int) get_field( 'testimonial_post' );

if ( ! $testimonial_id || 'testimonial' !== get_post_type( $testimonial_id ) || 'publish' !== get_post_status( $testimonial_id ) ) {
	if ( $is_preview ) {
		echo '<p class="harbor-block-empty">' . esc_html__( 'Testimonial: choose a published testimonial.', 'harbor' ) . '</p>';
	}
	return;
}

$quote  = get_field( 'testimonial_quote', $testimonial_id );
$name   = get_field( 'testimonial_name', $testimonial_id );
$rating = (int) get_field( 'testimonial_rating', $testimonial_id );

if ( ! $quote ) {
	return;
}

$wrapper = $is_preview ? 'class="harbor-testimonial"' : get_block_wrapper_attributes( array( 'class' => 'harbor-testimonial' ) );
?>
<figure <?php echo wp_kses_data( $wrapper ); ?>>
	<blockquote><p><?php echo esc_html( $quote ); ?></p></blockquote>
	<?php if ( $name || $rating ) : ?>
		<figcaption>
			<?php echo esc_html( $name ); ?>
			<?php if ( $rating >= 1 && $rating <= 5 ) : ?>
				<span class="harbor-testimonial__rating">
					<?php
					/* translators: %d: rating from 1 to 5. */
					echo esc_html( sprintf( __( 'Rated %d out of 5', 'harbor' ), $rating ) );
					?>
				</span>
			<?php endif; ?>
		</figcaption>
	<?php endif; ?>
</figure>
````


<p><strong>What this prints.</strong> The front-end output for one published testimonial with a name and a rating of 5. Edit the HTML or CSS and the preview follows.</p>


````html
<figure class="harbor-testimonial wp-block-harbor-testimonial">
	<blockquote><p>I came for one free class and stayed for three years. The coaches know my name and my bad knee.</p></blockquote>
	<figcaption>
		Priya N.
		<span class="harbor-testimonial__rating">
			Rated 5 out of 5
		</span>
	</figcaption>
</figure>
````



````text
.harbor-testimonial {
	max-width: 640px;
	margin: 24px auto;
	padding: 24px;
	border-left: 4px solid var(--brand);
	border-radius: 0 12px 12px 0;
	background: var(--soft);
}

.harbor-testimonial blockquote {
	margin: 0;
}

.harbor-testimonial blockquote p {
	margin: 0 0 12px;
	font-size: 1.1rem;
}

.harbor-testimonial figcaption {
	color: var(--muted);
	font-weight: 700;
}

.harbor-testimonial__rating {
	display: block;
	font-size: .9rem;
	font-weight: 400;
}
````


<ul>
<li>The checks after reading the ID guard against a deleted, drafted or wrong-type post: the block then shows nothing on the front end.</li>
<li><code>get_field( 'testimonial_quote', $testimonial_id )</code>: the second argument makes ACF read the testimonial post, not the block.</li>
<li>The rating is printed only when it is a valid number from 1 to 5, as text that screen readers can read.</li>
</ul>

## 4 Flexible content page or block page?

<p>You now have two ways to build a Harbor landing page: the Phase 2 "Landing page" template with <code>page_sections</code>, and a normal page made of Harbor blocks. Both are valid.</p>

<table>
<thead><tr><th>Question</th><th>Flexible content (Phase 2)</th><th>ACF blocks (Phase 3)</th></tr></thead>
<tbody>
<tr><td>Where is the data?</td><td>Postmeta of the page</td><td>Block comments in <code>post_content</code></td></tr>
<tr><td>Editing experience</td><td>A form under the editor, no live preview</td><td>Visual, with live preview, mixed with normal blocks</td></tr>
<tr><td>Freedom</td><td>Only the layouts you defined, in a section list</td><td>Any allowed block, plus patterns and inner areas</td></tr>
<tr><td>Can you query values?</td><td>Possible in principle (postmeta), though repeater sub field names are awkward</td><td>No, not without parsing content</td></tr>
<tr><td>Works with the classic editor or a page builder?</td><td>Yes, it is a meta box</td><td>No, needs the block editor</td></tr>
<tr><td>Best for</td><td>Section-wise pages with a strict structure, editors who want a form</td><td>Block-wise pages where editors mix structured pieces with free text</td></tr>
</tbody>
</table>

<p>A rule of thumb: if the client thinks in fixed sections ("the page has a hero, then classes, then FAQ") and must not break it, choose flexible content. If they write content and want to drop a pricing table or a trainer grid between paragraphs, choose blocks.</p>

## Build it on Harbor Fitness

<ol>
<li>Create <code>blocks/pricing/</code>, <code>blocks/trainer-grid/</code> and finish <code>blocks/testimonial/</code>. Each gets a <code>block.json</code> like the hero (names <code>harbor/pricing</code>, <code>harbor/trainer-grid</code>, <code>harbor/testimonial</code>; icons such as <code>money-alt</code>, <code>groups</code> and <code>format-quote</code>) and the <code>render.php</code> from Learn 1 to 3.</li>
<li>In <strong>ACF &rsaquo; Field Groups</strong> create "Block: Pricing": <code>pricing_plans</code> (Repeater) with sub fields <code>plan_name</code> (Text), <code>plan_price</code> (Text), <code>plan_period</code> (Select: <code>month : Per month</code>, <code>year : Per year</code>), <code>plan_features</code> (Text Area, New Lines: No Formatting) and <code>plan_highlight</code> (True / False). Location: <strong>Block is equal to Pricing</strong>.</li>
<li>Create "Block: Trainer grid": <code>tg_count</code> (Number, default 3, min 1, max 12) and <code>tg_featured_only</code> (True / False, stylized UI). Location: <strong>Block is equal to Trainer grid</strong>.</li>
<li>Create "Block: Testimonial": <code>testimonial_post</code> (Post Object, filter by post type Testimonial, return format Post ID). Location: <strong>Block is equal to Testimonial</strong>.</li>
<li>Finish the hero: check that it has the supports, example and <code>style.css</code> from the Lesson 17 "On your own" task, and that a block with only a heading still looks right.</li>
<li>Create a page "Membership" with: hero, a paragraph, pricing with three plans (mark the middle one as highlighted), trainer grid with featured only on, a testimonial and a CTA. Publish and view it.</li>
<li>Test the edge cases: switch off every trainer's Featured setting (the grid disappears on the front end and shows the hint in the editor), move the chosen testimonial to draft (the block disappears), add an empty line in a plan's features (no empty list item).</li>
<li>Check that every block folder is in the theme and every "Block:" field group has a JSON file in <code>acf-json/</code>.</li>
</ol>

<p><strong>On your own:</strong> rebuild the Phase 2 landing page as a block page using the Harbor pattern plus the new blocks. Write a short note (five lines) for the Harbor marketing team: which of the two pages they should use for a summer campaign, and why.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Write render.php for my ACF block harbor/trainer-grid. Fields: tg_count (number) and tg_featured_only (true/false). Trainers have trainer_photo, trainer_role and trainer_featured.</p>

AI answer: blocks/trainer-grid/render.php


````php
<?php
$trainers = new WP_Query( array(
	'post_type'      => 'trainer',
	'posts_per_page' => get_field( 'tg_count' ),
	'meta_key'       => 'trainer_featured',
	'meta_value'     => get_field( 'tg_featured_only' ),
) );
while ( $trainers->have_posts() ) : $trainers->the_post(); ?>
	<div class="trainer">
		<img src="<?php echo get_field( 'trainer_photo' )['url']; ?>">
		<h3><?php the_title(); ?></h3>
		<p><?php echo get_field( 'trainer_role' ); ?></p>
	</div>
<?php endwhile; ?>
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>The featured filter is always on.</strong> <code>meta_key</code> is always set, so even with the switch off, trainers that never saved a <code>trainer_featured</code> value are left out, and the comparison against a <code>false</code> value is unclear. Add a <code>meta_query</code> only when <code>tg_featured_only</code> is on.</li>
<li><strong>No validation of the count.</strong> An empty field or <code>-1</code> gives an unexpected number of trainers, possibly all of them. Cast to an integer and keep it in a range.</li>
<li><strong>get_field() without the trainer ID.</strong> Inside a block template, <code>get_field()</code> without an ID reads the block, so photo and role come back empty. Also, <code>trainer_photo</code> returns an ID, so <code>['url']</code> on an integer fails. Pass <code>get_the_ID()</code> and use <code>wp_get_attachment_image()</code>.</li>
<li><strong>No <code>wp_reset_postdata()</code>.</strong> After the loop, the global post is the last trainer, so later blocks and template tags on the page show the wrong post.</li>
<li><strong>No escaping, no wrapper, no empty state.</strong> The role is echoed raw, supports never reach the HTML, and an empty result leaves editors with a blank block.</li>
</ol>

<p><strong>Fixed version:</strong> the template in Learn 2. The key lines:</p>
corrected (key lines)

````php
<?php
$count = (int) get_field( 'tg_count' );
if ( $count < 1 || $count > 12 ) {
	$count = 3;
}
$args = array(
	'post_type'      => 'trainer',
	'posts_per_page' => $count,
	'no_found_rows'  => true,
);
if ( get_field( 'tg_featured_only' ) ) {
	$args['meta_query'] = array(
		array(
			'key'   => 'trainer_featured',
			'value' => '1',
		),
	);
}
$trainers = new WP_Query( $args );
while ( $trainers->have_posts() ) {
	$trainers->the_post();
	$photo_id = get_field( 'trainer_photo', get_the_ID() );
	$role     = get_field( 'trainer_role', get_the_ID() );
	if ( $photo_id ) {
		echo wp_get_attachment_image( $photo_id, 'medium' );
	}
	echo '<h3>' . esc_html( get_the_title() ) . '</h3>';
	if ( $role ) {
		echo '<p>' . esc_html( $role ) . '</p>';
	}
}
wp_reset_postdata();
````

</details>

## Common mistakes

<ul>
<li><b>Reading another post's fields without its ID.</b> In a block template, <code>get_field( 'trainer_role' )</code> reads the block. Pass the trainer or testimonial ID every time.</li>
<li><b>Splitting with <code>'\n'</code> in single quotes.</b> PHP does not turn it into a line break, so <code>explode()</code> finds nothing to split and all features end up in one item.</li>
<li><b>Trusting a saved post ID.</b> The chosen testimonial can be deleted or set to draft later. Check the post type and status before you print it.</li>
<li><b>Heavy queries in many blocks.</b> Each trainer grid is a database query on every view and preview. Keep limits small and use archive templates for full lists.</li>
</ul>

## Self-check

<details><summary>Why can the trainer grid filter by trainer_featured, while nobody can filter pages by hero_heading?</summary>
<code>trainer_featured</code> is a post field on the trainer post type, saved in postmeta, so <code>meta_query</code> can read it. <code>hero_heading</code> is block data inside <code>post_content</code>, which a meta query cannot see.
</details>

<details><summary>What do explode, array_map( 'trim' ) and array_filter each do for plan_features?</summary>
<code>explode()</code> cuts the text into lines, <code>array_map( 'trim', ... )</code> removes spaces and leftover <code>\r</code> characters from each line, and <code>array_filter()</code> removes empty lines.
</details>

<details><summary>Why must the trainer grid call wp_reset_postdata()?</summary>
<code>the_post()</code> changes the global <code>$post</code> to each trainer. Without a reset, everything after the block on the same page (other blocks, the footer, comments) uses the last trainer instead of the page.
</details>

<details><summary>A client wants landing pages where editors can only reorder fixed sections. Blocks or flexible content?</summary>
Flexible content fits best: a fixed list of layouts in a form, no free blocks between them. Blocks with strict locking can come close, but flexible content is simpler for section-wise pages.
</details>

<details><summary>Why does the testimonial block store an ID instead of copying the quote?</summary>
The testimonial is edited in one place. Every block that points to it shows the current quote, name and rating, and the data stays queryable on the testimonial post.
</details>

## Tasks

<ul>
<li>
Build <code>harbor/pricing</code> with the repeater, feature lines split into a list and a highlighted plan.
</li>
<li>
Build <code>harbor/trainer-grid</code> with the count limit, the featured filter and <code>wp_reset_postdata()</code>.
</li>
<li>
Build <code>harbor/testimonial</code> with the post object ID and status checks.
</li>
<li>
Assemble the "Membership" page from all five blocks and test the edge cases from step 7.
</li>
<li>
Write the five-line note comparing the flexible content page and the block page.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> All five Harbor blocks are in the inserter and render on the front end with escaped output and empty states, and you can explain without notes where each block's data comes from.</p></blockquote>

I finished Lesson 19
