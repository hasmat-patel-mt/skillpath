---
title: "Milestone project: trainers and classes"
description: "Build the trainer and class archives with reusable cards, a class type filter, empty states and a basic accessibility pass."
order: 10
section: "Phase 1: ACF fundamentals"
minutes: 12
level: "Beginner"
---

<em>25 min &middot; Learn</em> <b>Template parts and archives</b> get_template_part() with $args, term filters, empty states.

<em>60 min &middot; Guided</em> <b>Build with the steps</b> Trainer archive, class archive, finished class page.

<em>45 min &middot; Alone</em> <b>Build without help</b> A class card template part.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Review an AI archive template.

<strong>You know this from HTML, CSS and JS</strong>

<p>This lesson is your home ground: a listing page with cards, a filter, an empty state and an accessibility pass. Two things are new. The cards come from a loop, and the filter is a real URL (<code>/class-type/yoga/</code>) that WordPress answers with a new page, where you may be used to hiding cards with JavaScript.</p>

<strong>You know this from Elementor</strong>

<p>In Elementor Pro you build an archive with the Theme Builder (an Archive template) and design one card as a Loop Item template that the Loop Grid repeats. Here, <code>archive-trainer.php</code> is the archive template and <code>template-parts/card-trainer.php</code> is the loop item. Both features need Elementor Pro; in a PHP theme they are just two files.</p>

## Learn

## 1 Reusable cards with get\_template\_part() and $args

<p><code>get_template_part( $slug, $name, $args )</code> loads a file from the theme. <code>get_template_part( 'template-parts/card', 'trainer' )</code> loads <code>template-parts/card-trainer.php</code>. The third parameter, <code>$args</code>, is an array that the part receives as a variable named <code>$args</code>. Passing the trainer ID this way makes the card independent of the global post, so you can reuse it anywhere: in the archive, in a "featured trainers" section, or in a block in Phase 3.</p>

wp-content/themes/harbor/template-parts/card-trainer.php


````php
<?php
/**
 * Trainer card.
 *
 * Expects $args['trainer_id'].
 *
 * @package Harbor
 */

$trainer_id = isset( $args['trainer_id'] ) ? (int) $args['trainer_id'] : 0;
if ( ! $trainer_id || ! function_exists( 'get_field' ) ) {
	return;
}

$role     = get_field( 'trainer_role', $trainer_id );
$photo_id = get_field( 'trainer_photo', $trainer_id );
$featured = get_field( 'trainer_featured', $trainer_id );
?>
<article class="card card-trainer<?php echo $featured ? ' is-featured' : ''; ?>">
	<?php
	if ( $photo_id ) {
		echo wp_get_attachment_image( $photo_id, 'medium', false, array( 'class' => 'card-image' ) );
	}
	?>
	<h2 class="card-title">
		<a href="<?php echo esc_url( get_permalink( $trainer_id ) ); ?>"><?php echo esc_html( get_the_title( $trainer_id ) ); ?></a>
	</h2>
	<?php if ( $role ) : ?>
		<p class="card-meta"><?php echo esc_html( $role ); ?></p>
	<?php endif; ?>
	<?php if ( $featured ) : ?>
		<p class="card-badge"><?php esc_html_e( 'Featured', 'harbor' ); ?></p>
	<?php endif; ?>
</article>
````


<ul>
<li><code>(int)</code> makes sure the ID is a whole number, even if someone passes a string.</li>
<li><code>return;</code> at the top of a template part stops it quietly when there is no ID or no engine.</li>
<li>The <code>is-featured</code> class is a fixed string chosen by you, so it is safe to print without escaping.</li>
<li>Only the title is a link. A second link around the image to the same page would make screen reader users hear the same link twice.</li>
</ul>

<p><strong>Performance note:</strong> calling <code>get_field()</code> for each card looks like "a query per card", but the main query loads all post meta for the posts on the page in one go (the meta cache), so these calls read from memory.</p>

## 2 The trainer archive, empty states and heading order

<p>WordPress uses <code>archive-trainer.php</code> for <code>/trainers/</code> (template hierarchy, Lesson 1). The main query already holds the trainers, so you loop with <code>have_posts()</code>; do not start a new <code>WP_Query</code>, or pagination breaks. An <strong>empty state</strong> is the message shown when there is nothing to list, instead of a blank page.</p>

wp-content/themes/harbor/archive-trainer.php


````php
<?php
/**
 * Trainer archive: /trainers/
 *
 * @package Harbor
 */

get_header();
?>
<div class="wrap">
	<h1><?php echo esc_html( post_type_archive_title( '', false ) ); ?></h1>

	<?php if ( have_posts() ) : ?>
		<div class="cards">
			<?php
			while ( have_posts() ) :
				the_post();
				get_template_part( 'template-parts/card', 'trainer', array( 'trainer_id' => get_the_ID() ) );
			endwhile;
			?>
		</div>
		<?php the_posts_pagination(); ?>
	<?php else : ?>
		<p class="empty-state"><?php esc_html_e( 'No trainers to show yet. Please check back soon.', 'harbor' ); ?></p>
	<?php endif; ?>
</div>
<?php
get_footer();
````


<p><strong>What this prints.</strong> The <code>/trainers/</code> archive with three trainers through <code>card-trainer.php</code>: Maya Lopez is featured and Lena Fischer has no photo. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<h1>Trainers</h1>

	<div class="cards">
		<article class="card card-trainer is-featured">
			<img width="300" height="300" src="maya.jpg" class="card-image" alt="Maya Lopez coaching a squat" decoding="async" loading="lazy">
			<h2 class="card-title">
				<a href="/trainers/maya-lopez/">Maya Lopez</a>
			</h2>
			<p class="card-meta">Head coach</p>
			<p class="card-badge">Featured</p>
		</article>
		<article class="card card-trainer">
			<img width="300" height="300" src="sam.jpg" class="card-image" alt="Sam Okafor at the squat rack" decoding="async" loading="lazy">
			<h2 class="card-title">
				<a href="/trainers/sam-okafor/">Sam Okafor</a>
			</h2>
			<p class="card-meta">Strength coach</p>
		</article>
		<article class="card card-trainer">
			<h2 class="card-title">
				<a href="/trainers/lena-fischer/">Lena Fischer</a>
			</h2>
			<p class="card-meta">Yoga teacher</p>
		</article>
	</div>
</div>
````



````text
h1 { margin: 32px 0 20px; font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.1; }

.cards {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
	gap: 24px;
	padding-bottom: 32px;
}

.card {
	position: relative;
	overflow: hidden;
	padding-bottom: 16px;
	border: 1px solid #e3e8ee;
	border-radius: 12px;
	background: #fff;
}

.card-image { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; }

.card-title { margin: 14px 16px 2px; font-size: 1.15rem; }
.card-title a { color: var(--ink); text-decoration: none; }
.card-title a:hover { text-decoration: underline; }

.card-meta { margin: 0 16px; color: var(--muted); }

/* The badge sits on the top left corner of the card */
.card-badge {
	position: absolute;
	top: 12px;
	left: 12px;
	margin: 0;
	padding: 2px 10px;
	border-radius: 999px;
	background: var(--brand);
	color: #fff;
	font-size: .78rem;
	font-weight: 700;
}

.is-featured { border-color: var(--brand); }
````


<p><strong>What this prints.</strong> The same archive when no trainer is published: the heading and the empty state. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<h1>Trainers</h1>

	<p class="empty-state">No trainers to show yet. Please check back soon.</p>
</div>
````



````text
h1 { margin: 32px 0 20px; font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.1; }

.empty-state {
	margin: 0 0 32px;
	padding: 24px;
	border: 1px dashed #c5d0d0;
	border-radius: 12px;
	background: var(--soft);
	color: var(--muted);
	text-align: center;
}
````


<p><strong>Heading order:</strong> one <code>&lt;h1&gt;</code> per page (the archive title), then <code>&lt;h2&gt;</code> for each card. Screen reader users jump between headings, so skipping from <code>h1</code> to <code>h4</code> because "it looks the right size" breaks their navigation. Change sizes with CSS, not heading levels.</p>

<p><strong>Alt text:</strong> <code>wp_get_attachment_image()</code> uses the "Alternative Text" saved on the image in the <strong>Media Library</strong>. If it is empty, the image gets <code>alt=""</code>, which tells screen readers to skip it. For trainer photos, editors should describe the photo ("Maya Lopez coaching a squat"), which is why the Lesson 9 instructions on <code>trainer_photo</code> mention it.</p>

## 3 The class archive with a class type filter

<p>The filter is a list of links: "All classes" plus one link per <code>class_type</code> term. Each term link goes to the term's archive (<code>/class-type/yoga/</code>, from the <code>rewrite</code> slug <code>class-type</code> set in Lesson 5). WordPress looks for <code>taxonomy-class_type.php</code> there: the file name uses the taxonomy key, not the URL slug. You make that file load the same template as the class archive.</p>

wp-content/themes/harbor/archive-fitness_class.php


````php
<?php
/**
 * Class archive (/classes/) and class type archives.
 *
 * @package Harbor
 */

get_header();

$current_term = is_tax( 'class_type' ) ? get_queried_object() : null;
$types        = get_terms(
	array(
		'taxonomy'   => 'class_type',
		'hide_empty' => true,
	)
);
?>
<div class="wrap">
	<h1>
		<?php
		if ( $current_term ) {
			echo esc_html( $current_term->name );
		} else {
			echo esc_html( post_type_archive_title( '', false ) );
		}
		?>
	</h1>

	<?php if ( $types && ! is_wp_error( $types ) ) : ?>
		<nav class="class-filter" aria-label="<?php esc_attr_e( 'Class types', 'harbor' ); ?>">
			<ul>
				<li><a href="<?php echo esc_url( get_post_type_archive_link( 'fitness_class' ) ); ?>"<?php echo $current_term ? '' : ' aria-current="page"'; ?>><?php esc_html_e( 'All classes', 'harbor' ); ?></a></li>
				<?php
				foreach ( $types as $type ) :
					$is_current = $current_term && (int) $current_term->term_id === (int) $type->term_id;
					?>
					<li><a href="<?php echo esc_url( get_term_link( $type ) ); ?>"<?php echo $is_current ? ' aria-current="page"' : ''; ?>><?php echo esc_html( $type->name ); ?></a></li>
				<?php endforeach; ?>
			</ul>
		</nav>
	<?php endif; ?>

	<?php if ( have_posts() && function_exists( 'get_field' ) ) : ?>
		<div class="cards">
			<?php
			while ( have_posts() ) :
				the_post();
				$level    = get_field( 'class_level' );
				$duration = (int) get_field( 'class_duration' );
				$image_id = get_field( 'class_image' );
				?>
				<article class="card card-class">
					<?php
					if ( $image_id ) {
						echo wp_get_attachment_image( $image_id, 'medium', false, array( 'class' => 'card-image' ) );
					}
					?>
					<h2 class="card-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
					<?php if ( $level ) : ?>
						<p class="card-meta class-level--<?php echo esc_attr( $level['value'] ); ?>"><?php echo esc_html( $level['label'] ); ?></p>
					<?php endif; ?>
					<?php if ( $duration > 0 ) : ?>
						<p class="card-meta">
							<?php
							/* translators: %d: class length in minutes. */
							printf( esc_html__( '%d minutes', 'harbor' ), $duration );
							?>
						</p>
					<?php endif; ?>
				</article>
			<?php endwhile; ?>
		</div>
		<?php the_posts_pagination(); ?>
	<?php else : ?>
		<p class="empty-state"><?php esc_html_e( 'No classes match this filter right now.', 'harbor' ); ?></p>
	<?php endif; ?>
</div>
<?php
get_footer();
````


<p><strong>What this prints.</strong> The <code>/classes/</code> archive with the class type filter ("All classes" is current) and the three sample classes. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<h1>Classes</h1>

	<nav class="class-filter" aria-label="Class types">
		<ul>
			<li><a href="/classes/" aria-current="page">All classes</a></li>
			<li><a href="/class-type/cardio/">Cardio</a></li>
			<li><a href="/class-type/strength/">Strength</a></li>
			<li><a href="/class-type/yoga/">Yoga</a></li>
		</ul>
	</nav>

	<div class="cards">
		<article class="card card-class">
			<img width="300" height="200" src="hiit.jpg" class="card-image" alt="Members sprinting on rowing machines" decoding="async" loading="lazy">
			<h2 class="card-title"><a href="/classes/hiit-30/">HIIT 30</a></h2>
			<p class="card-meta class-level--advanced">Advanced</p>
			<p class="card-meta">
				30 minutes
			</p>
		</article>
		<article class="card card-class">
			<img width="300" height="200" src="barbell.jpg" class="card-image" alt="A coach checking a deadlift" decoding="async" loading="lazy">
			<h2 class="card-title"><a href="/classes/barbell-basics/">Barbell Basics</a></h2>
			<p class="card-meta class-level--intermediate">Intermediate</p>
			<p class="card-meta">
				60 minutes
			</p>
		</article>
		<article class="card card-class">
			<img width="300" height="200" src="morning-flow.jpg" class="card-image" alt="A yoga class by the window at sunrise" decoding="async" loading="lazy">
			<h2 class="card-title"><a href="/classes/morning-flow/">Morning Flow</a></h2>
			<p class="card-meta class-level--beginner">Beginner</p>
			<p class="card-meta">
				45 minutes
			</p>
		</article>
	</div>
</div>
````



````text
h1 { margin: 32px 0 20px; font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.1; }

/* The filter: a row of pill links; the current one is filled */
.class-filter ul { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 24px; padding: 0; list-style: none; }
.class-filter a { display: block; padding: 6px 14px; border-radius: 999px; background: var(--soft); text-decoration: none; }
.class-filter [aria-current="page"] { background: var(--brand); color: #fff; }

.cards {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
	gap: 24px;
	padding-bottom: 32px;
}

.card {
	position: relative;
	overflow: hidden;
	padding-bottom: 16px;
	border: 1px solid #e3e8ee;
	border-radius: 12px;
	background: #fff;
}

.card-image { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; }

.card-title { margin: 14px 16px 2px; font-size: 1.15rem; }
.card-title a { color: var(--ink); text-decoration: none; }
.card-title a:hover { text-decoration: underline; }

.card-meta { margin: 0 16px; color: var(--muted); }
.card-meta[class*="class-level--"] { color: var(--ink); font-weight: 700; }
````


wp-content/themes/harbor/taxonomy-class_type.php


````php
<?php
/**
 * Class type archive (Yoga, Strength, Cardio): same layout as /classes/.
 *
 * @package Harbor
 */

get_template_part( 'archive', 'fitness_class' );
````


<ul>
<li><code>is_tax( 'class_type' )</code> is true on a term archive. <code>get_queried_object()</code> then returns that term, so the template knows which filter is active.</li>
<li><code>'hide_empty' =&gt; true</code> leaves out types with no classes, so the filter never leads to an empty page.</li>
<li><code>aria-current="page"</code> tells screen readers which filter link is the current page. You can style it in CSS with <code>[aria-current="page"]</code>.</li>
<li><code>get_template_part( 'archive', 'fitness_class' )</code> loads <code>archive-fitness_class.php</code>; the main query is already the term's classes.</li>
</ul>

## Build it on Harbor Fitness

<ol>
<li>Create <code>template-parts/card-trainer.php</code> from section 1, and replace the contents of <code>archive-trainer.php</code> (from the Lesson 5 exercise) with the code from section 2. Visit <code>/trainers/</code>: one card per trainer, the featured one has the badge.</li>
<li>Move all trainers to Draft for a moment and reload <code>/trainers/</code>: the empty state appears. Publish them again.</li>
<li>Create <code>archive-fitness_class.php</code> and <code>taxonomy-class_type.php</code>. Visit <code>/classes/</code>: the filter shows Yoga, Strength, Cardio and "All classes" is marked current in View Source.</li>
<li>Click "Yoga": the URL changes to the term archive, the heading says "Yoga", only yoga classes are listed, and the Yoga link carries <code>aria-current="page"</code>.</li>
<li>Finish <code>single-fitness_class.php</code>: below the title add <code>class_image</code> (Image ID with <code>wp_get_attachment_image()</code>), <code>class_intro</code> (<code>wpautop( esc_html() )</code>), <code>class_duration</code> (as in the archive card), then the type links, level and trainers from Lesson 8. Every field has an empty check.</li>
<li>Accessibility pass. In <strong>Media &rsaquo; Library</strong>, open each trainer photo and class image and fill in Alternative Text. On every Harbor page, check that there is exactly one <code>&lt;h1&gt;</code> and no skipped levels (a browser extension such as a headings outline viewer helps, or search View Source for <code>&lt;h</code>).</li>
<li>Safety pass. Search your theme for <code>echo</code> and <code>the_field</code>. Every <code>echo</code> of field data goes through <code>esc_html()</code>, <code>esc_attr()</code>, <code>esc_url()</code>, <code>wp_kses_post()</code> or <code>wp_get_attachment_image()</code>; there is no <code>the_field()</code>.</li>
<li>Commit the templates with a clear message. Your theme now has: <code>single-trainer.php</code>, <code>archive-trainer.php</code>, <code>single-fitness_class.php</code>, <code>archive-fitness_class.php</code>, <code>taxonomy-class_type.php</code>, <code>template-parts/card-trainer.php</code> and four JSON files in <code>acf-json/</code>.</li>
</ol>

<p><strong>On your own:</strong> move the class card markup from <code>archive-fitness_class.php</code> into <code>template-parts/card-class.php</code> that takes <code>$args['class_id']</code>, like the trainer card. Then reuse it on the trainer page in place of the plain list of classes from Lesson 8.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Make archive-trainer.php for my trainer post type showing cards with photo (ACF trainer_photo), name and role. Use a template part for the card.</p>

AI answer


````php
<?php get_header(); ?>
<h1>Our Trainers</h1>
<?php
$trainers = new WP_Query( array( 'post_type' => 'trainer', 'posts_per_page' => -1 ) );
while ( $trainers->have_posts() ) : $trainers->the_post();
	set_query_var( 'role', get_field( 'trainer_role' ) );
	get_template_part( 'template-parts/card-trainer' );
endwhile;
?>
<?php get_footer(); ?>

<?php // template-parts/card-trainer.php ?>
<div class="card">
	<img src="<?php echo wp_get_attachment_url( get_field( 'trainer_photo' ) ); ?>" alt="">
	<h4><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h4>
	<p><?php echo $role; ?></p>
</div>
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>A second query instead of the main query.</strong> WordPress already queried the trainers for <code>/trainers/</code>. The new <code>WP_Query</code> doubles the work, ignores pagination and with <code>-1</code> loads every trainer at once. Loop with <code>have_posts()</code> / <code>the_post()</code>.</li>
<li><strong>Missing wp_reset_postdata() and no empty state.</strong> After the custom loop the global post is the last trainer, so anything after it (footer widgets, other templates) reads the wrong post. And with no trainers the page shows only a heading.</li>
<li><strong>Data passed through a query var.</strong> <code>set_query_var()</code> plus a bare <code>$role</code> is an old workaround that relies on WordPress extracting query vars into the part. Use the <code>$args</code> parameter of <code>get_template_part()</code>, and pass the ID, not one field.</li>
<li><strong>Unsafe and incomplete image and text output.</strong> The image URL and <code>$role</code> are not escaped, there is no empty check (no photo gives <code>src=""</code>), and <code>alt=""</code> throws away the alt text from the media library. Use <code>wp_get_attachment_image()</code>.</li>
<li><strong>Heading levels and hardcoded text.</strong> Cards jump from <code>h1</code> to <code>h4</code>, and "Our Trainers" is not translatable or escaped through the text domain. Use <code>h2</code> and <code>post_type_archive_title()</code> or <code>esc_html_e()</code>.</li>
</ol>

<p><strong>Fixed version:</strong> <code>archive-trainer.php</code> and <code>template-parts/card-trainer.php</code> from sections 1 and 2 of this lesson.</p>
</details>

## Common mistakes

<ul>
<li><b>A template part that reads the global post.</b> It works in the archive and silently shows the wrong data when reused elsewhere. Pass IDs through <code>$args</code>.</li>
<li><b>Archive changes that do not appear.</b> The archive URL depends on <code>has_archive</code> from Lesson 5. After changing post type settings, visit <strong>Settings &rsaquo; Permalinks</strong> and click Save to refresh the rewrite rules.</li>
<li><b>Calling esc_url() on get_term_link() without checking.</b> <code>get_term_link()</code> can return a <code>WP_Error</code>. Terms from <code>get_terms()</code> on a registered taxonomy are safe; terms from elsewhere need an <code>is_wp_error()</code> check.</li>
<li><b>Empty states that blame the visitor.</b> "Nothing found" reads like an error. Say what is missing and what to do.</li>
</ul>

## Self-check

<details><summary>How does a template part receive data from get_template_part()?</summary>
Through the third parameter, an array. Inside the part it is available as <code>$args</code>, for example <code>$args['trainer_id']</code>.
</details>

<details><summary>Why should archive-trainer.php not create its own WP_Query?</summary>
WordPress has already run the main query for <code>/trainers/</code>, including pagination. A second query repeats the work, breaks <code>the_posts_pagination()</code> and needs <code>wp_reset_postdata()</code>.
</details>

<details><summary>Where does the alt text of a trainer photo come from, and what happens when it is empty?</summary>
From the image's Alternative Text in the Media Library, which <code>wp_get_attachment_image()</code> reads. When it is empty the image gets <code>alt=""</code> and screen readers skip it.
</details>

<details><summary>How does archive-fitness_class.php know which filter link is active?</summary>
<code>is_tax( 'class_type' )</code> is true on a term archive, and <code>get_queried_object()</code> returns the term. The template compares its <code>term_id</code> with each link's term and adds <code>aria-current="page"</code> to the match.
</details>

## Tasks

<ul>
<li>
<code>/trainers/</code> shows trainer cards from <code>template-parts/card-trainer.php</code>, and an empty state when no trainers are published.
</li>
<li>
<code>/classes/</code> shows class cards and a working class type filter with <code>aria-current</code>.
</li>
<li>
<code>single-fitness_class.php</code> shows image, intro, duration, types, level and trainers, each with an empty check.
</li>
<li>
Every image has alt text in the Media Library, and every page has one <code>h1</code> and no skipped heading levels.
</li>
<li>
The safety pass finds no unescaped field output and no <code>the_field()</code>.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> A Harbor staff member could add a trainer or class in the admin and see it correctly on all four page types, without you touching code.</p></blockquote>

I finished Lesson 10
