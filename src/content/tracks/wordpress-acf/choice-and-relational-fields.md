---
title: "Choice and relational fields"
description: "Build the class field group, show a class's level and trainers, and list on a trainer page which classes they teach."
order: 8
section: "Phase 1: ACF fundamentals"
minutes: 17
level: "Beginner"
---

<em>35 min &middot; Learn</em> <b>Values, labels, IDs</b> Choice return formats, relationship fields, terms, reverse queries.

<em>50 min &middot; Guided</em> <b>Build with the steps</b> group_harbor_class and the first single-fitness_class.php.

<em>40 min &middot; Alone</em> <b>Build without help</b> Classes taught, on the trainer page.

<em>25 min &middot; Check</em> <b>AI check and self-check</b> Fix an AI relationship loop.

<strong>You know this from HTML, CSS and JS</strong>

<p>A select field works like <code>&lt;option value="beginner"&gt;Beginner&lt;/option&gt;</code>: it stores the value and shows the label, and you decide which one <code>get_field()</code> returns. A relationship field stores the IDs of other posts, like a <code>data-trainer-id</code> attribute that points from a class to its trainers.</p>

<strong>You know this from Elementor</strong>

<p>A Select control in an Elementor widget shows a friendly label ("Center") but saves a short value (<code>center</code>) that the widget's code uses. ACF choice fields work the same way. And when you use the Posts or Loop Grid widget in Elementor Pro, you pick which posts to show with query settings. A relationship field lets an editor pick specific posts by hand (the trainers who teach a class), and your template loops over them.</p>

## Learn

## 1 Choice fields: value, label or both

<p>Select, Checkbox and Radio Button fields store a <strong>value</strong> and show a <strong>label</strong>. You write choices one per line as <code>value : Label</code>. Their Return Format setting has three options:</p>

<table>
<thead><tr><th>Return Format</th><th>get_field( 'class_level' ) returns</th><th>Good for</th></tr></thead>
<tbody>
<tr><td>Value</td><td><code>'beginner'</code></td><td>Logic and CSS classes</td></tr>
<tr><td>Label</td><td><code>'Beginner'</code></td><td>Display only</td></tr>
<tr><td>Both (Array)</td><td><code>array( 'value' =&gt; 'beginner', 'label' =&gt; 'Beginner' )</code></td><td>Both at once, which is what Harbor needs</td></tr>
</tbody>
</table>

<p>For a checkbox (or a select with "Select Multiple" on) you get an array of these: an array of values, of labels, or of value/label arrays. The database always stores the value, so you can rename a label without touching saved content. A True / False field is the simplest choice field: it returns <code>true</code> or <code>false</code>.</p>

wp-content/themes/harbor/single-fitness_class.php (excerpt)


````php
<?php
$level = get_field( 'class_level' ); // Return Format: Both (Array).
if ( $level ) {
	printf(
		'<p class="class-level class-level--%1$s">%2$s</p>',
		esc_attr( $level['value'] ),
		esc_html( $level['label'] )
	);
}
````


<p><strong>What this prints.</strong> The level of the class "Barbell Basics", inside the page's wrap. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<p class="class-level class-level--intermediate">Intermediate</p>
</div>
````



````text
.wrap {
	padding: 24px 0;
}

.class-level {
	display: inline-block;
	margin: 0;
	padding: 4px 14px;
	border-radius: 999px;
	background: var(--soft);
	font-weight: 700;
}

/* The stored value picks the colour */
.class-level--beginner { background: #dff3e4; }
.class-level--intermediate { background: #fff0cc; }
.class-level--advanced { background: #fbdcdc; }
````


<p>The value goes into a CSS class (attribute context, <code>esc_attr()</code>), the label is the visible text (<code>esc_html()</code>). <code>%1$s</code> and <code>%2$s</code> are numbered placeholders that <code>printf()</code> fills in order.</p>

## 2 The relationship field: class\_trainers returns IDs

<p>A <strong>relationship field</strong> lets the editor pick one or more posts. <code>class_trainers</code> is filtered to the trainer post type and its Return Format is "Post ID", so <code>get_field( 'class_trainers' )</code> returns an array of trainer IDs such as <code>array( 42, 57 )</code>. (The other option, "Post Object", returns full <code>WP_Post</code> objects.)</p>

<p>With IDs you read everything through functions that accept a post ID: <code>get_the_title( $id )</code>, <code>get_permalink( $id )</code>, and <code>get_field()</code> with a <strong>second parameter</strong>, the post to read from: <code>get_field( 'trainer_role', $trainer_id )</code>. Without that second parameter, <code>get_field()</code> reads from the current post (the class), not the trainer.</p>

wp-content/themes/harbor/single-fitness_class.php (excerpt)


````php
<?php
$trainer_ids = get_field( 'class_trainers' ); // Return Format: Post ID.
if ( $trainer_ids ) :
	?>
	<h2><?php esc_html_e( 'Taught by', 'harbor' ); ?></h2>
	<ul class="class-trainers">
		<?php
		foreach ( $trainer_ids as $trainer_id ) :
			// A trainer can be unpublished after being picked.
			if ( 'publish' !== get_post_status( $trainer_id ) ) {
				continue;
			}
			$role = get_field( 'trainer_role', $trainer_id );
			?>
			<li>
				<a href="<?php echo esc_url( get_permalink( $trainer_id ) ); ?>"><?php echo esc_html( get_the_title( $trainer_id ) ); ?></a>
				<?php if ( $role ) : ?>
					<span class="trainer-role"><?php echo esc_html( $role ); ?></span>
				<?php endif; ?>
			</li>
		<?php endforeach; ?>
	</ul>
	<?php
endif;
````


<p><strong>What this prints.</strong> The two published trainers picked for "Barbell Basics", each with a link and a role, inside the page's wrap. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<h2>Taught by</h2>
	<ul class="class-trainers">
		<li>
			<a href="/trainers/maya-lopez/">Maya Lopez</a>
			<span class="trainer-role">Head coach</span>
		</li>
		<li>
			<a href="/trainers/sam-okafor/">Sam Okafor</a>
			<span class="trainer-role">Strength coach</span>
		</li>
	</ul>
</div>
````



````text
.wrap {
	padding: 24px 0;
}

h2 {
	margin: 0 0 8px;
	font-size: 1.2rem;
}

.class-trainers {
	margin: 0;
	padding: 0;
	list-style: none;
}

.class-trainers li {
	padding: 10px 0;
	border-bottom: 1px solid #e3e8ee;
}

.class-trainers a {
	font-weight: 700;
}

.trainer-role {
	margin-left: 8px;
	color: var(--muted);
}
````


<p>The other style, shown in the ACF docs, uses <code>setup_postdata()</code>. It makes template tags like <code>the_title()</code> and <code>the_permalink()</code> point at the related post. It changes the global <code>$post</code>, so you must restore it afterwards with <code>wp_reset_postdata()</code>, or everything after the loop (comments, the footer, other fields) reads from the wrong post.</p>

alternative style with setup_postdata()


````php
<?php
global $post;
$trainer_ids = get_field( 'class_trainers' );
if ( $trainer_ids ) {
	echo '<ul class="class-trainers">';
	foreach ( $trainer_ids as $trainer_id ) {
		$post = get_post( $trainer_id ); // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited
		setup_postdata( $post );
		echo '<li><a href="' . esc_url( get_permalink() ) . '">' . esc_html( get_the_title() ) . '</a></li>';
	}
	echo '</ul>';
	wp_reset_postdata(); // Put the class back as the current post.
}
````


<p>The course uses the ID style: it never touches the global post, so there is nothing to reset and nothing to forget.</p>

## 3 Taxonomy terms and the reverse query

<p>The class type (Yoga, Strength, Cardio) is not a field: it is the <code>class_type</code> taxonomy from Lesson 5. Read it with the core function <code>get_the_terms()</code>. It returns an array of term objects, <code>false</code> when there are none, or a <code>WP_Error</code> if the taxonomy does not exist, so check both.</p>

wp-content/themes/harbor/single-fitness_class.php (excerpt)


````php
<?php
$types = get_the_terms( get_the_ID(), 'class_type' );
if ( $types && ! is_wp_error( $types ) ) {
	echo '<ul class="class-types">';
	foreach ( $types as $type ) {
		$link = get_term_link( $type );
		if ( is_wp_error( $link ) ) {
			continue;
		}
		printf( '<li><a href="%1$s">%2$s</a></li>', esc_url( $link ), esc_html( $type->name ) );
	}
	echo '</ul>';
}
````


<p><strong>The reverse question.</strong> The class knows its trainers. But which classes does Maya teach? That data lives on the classes, so you query classes whose <code>class_trainers</code> contains Maya's ID. The relationship value is stored as a serialized array where each ID is a quoted string, for example <code>a:2:{i:0;s:2:"42";i:1;s:2:"57";}</code>. ACF's "Querying relationship fields" guide uses a <code>LIKE</code> search for the ID wrapped in double quotes:</p>

wp-content/themes/harbor/single-trainer.php (inside the loop, after the Instagram link)


````php
<?php
$classes = new WP_Query(
	array(
		'post_type'      => 'fitness_class',
		'posts_per_page' => 20,
		'no_found_rows'  => true, // No pagination needed, skip the count query.
		'meta_query'     => array(
			array(
				'key'     => 'class_trainers',
				'value'   => '"' . get_the_ID() . '"',
				'compare' => 'LIKE',
			),
		),
	)
);
if ( $classes->have_posts() ) :
	?>
	<h2><?php esc_html_e( 'Classes', 'harbor' ); ?></h2>
	<ul class="trainer-classes">
		<?php
		while ( $classes->have_posts() ) :
			$classes->the_post();
			?>
			<li><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></li>
		<?php endwhile; ?>
	</ul>
	<?php
	wp_reset_postdata(); // the_post() changed the global post; restore the trainer.
endif;
````


<p>Why the quotes? Without them, searching for <code>42</code> would also match <code>142</code> or <code>420</code>. With quotes, only the exact stored token <code>"42"</code> matches.</p>

<blockquote>

<p><strong>Why this is slow at scale</strong> The <code>meta_value</code> column has no useful index for a <code>LIKE '%"42"%'</code> search, so the database checks every <code>class_trainers</code> row. With dozens of classes that is fine. With thousands of posts it becomes a slow query. ACF also offers a <strong>Bidirectional</strong> setting on the relationship field's Advanced tab: when enabled, saving one side also updates a matching relationship field on the other posts. That would need a field on the trainer group that is not in the Harbor spec, so the course keeps the reverse query.</p></blockquote>

## Build it on Harbor Fitness

<ol>
<li>Go to <strong>ACF &rsaquo; Field Groups &rsaquo; Add New</strong>, title "Class details", location "Post Type is equal to Class" (your <code>fitness_class</code> label).</li>
<li>Add the five class fields from the spec: <code>class_intro</code> (Text Area, New Lines "No Formatting"), <code>class_level</code> (Select, choices <code>beginner : Beginner</code>, <code>intermediate : Intermediate</code>, <code>advanced : Advanced</code>, Return Format "Both (Array)"), <code>class_duration</code> (Number), <code>class_trainers</code> (Relationship, Filter by Post Type "Trainer", Return Format "Post ID"), <code>class_image</code> (Image, Return Format "Image ID"). Save.</li>
<li>Under <strong>Classes &rsaquo; Class types</strong> (or wherever your Lesson 5 taxonomy appears), confirm the terms Yoga, Strength and Cardio exist.</li>
<li>Create three classes: "Morning Flow" (Yoga, Beginner, Maya), "Barbell Basics" (Strength, Intermediate, two trainers), "HIIT 30" (Cardio, Advanced, one trainer).</li>
<li>Create <code>single-fitness_class.php</code> with the skeleton below. It has the same structure as <code>single-trainer.php</code> (header, Loop, engine guard, footer). At the marked place, add the three excerpts from this lesson: class types, level, trainers. Leave out the first <code>&lt;?php</code> line of each excerpt, because PHP is already open there. The trainers excerpt closes and reopens PHP inside itself; keep that as printed. Lesson 10 completes the file.
wp-content/themes/harbor/single-fitness_class.php (skeleton)

````php
<?php
/**
 * Single class.
 *
 * @package Harbor
 */

get_header();
?>
<div class="wrap">
	<?php
	while ( have_posts() ) :
		the_post();

		// Without an engine, show the name only instead of a fatal error.
		if ( ! function_exists( 'get_field' ) ) {
			the_title( '<h1 class="entry-title">', '</h1>' );
			continue;
		}
		?>
		<article <?php post_class( 'fitness-class' ); ?>>
			<h1 class="entry-title"><?php the_title(); ?></h1>
			<?php
			// The three excerpts go here: class types, level, trainers.
			?>
		</article>
		<?php
	endwhile;
	?>
</div>
<?php
get_footer();
````

</li>
<li>View "Barbell Basics". You see the type link, the level label and two trainer links with roles. View Source: the level paragraph has the class <code>class-level--intermediate</code>.</li>
<li>Add the reverse query to <code>single-trainer.php</code>. Paste the block between the <code>&lt;?php endif; ?&gt;</code> of the Instagram link and <code>&lt;/article&gt;</code>, and add a closing <code>?&gt;</code> on a new line after its last <code>endif;</code>, so the file is back in HTML before <code>&lt;/article&gt;</code>. Open Maya's page: "Morning Flow" is listed. Remove Maya from that class and reload: it disappears.</li>
<li>Move one trainer to Draft and reload "Barbell Basics": the draft trainer is no longer listed.</li>
</ol>

<p><strong>On your own:</strong> on the trainer page, show each class's level label next to its title inside the reverse query loop, using <code>get_field( 'class_level' )</code> (inside <code>the_post()</code> it reads the class). Then change <code>class_level</code> to Return Format "Value" and use <code>get_field_object( 'class_level' )</code> and its <code>choices</code> array to find the label instead.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>On my class page show the trainers from the ACF relationship field class_trainers, with their role field.</p>

AI answer


````php
<?php
$trainers = get_field( 'class_trainers' );
echo '<h2>Trainers</h2><ul>';
foreach ( $trainers as $trainer ) {
	setup_postdata( $trainer );
	echo '<li><a href="' . get_permalink( $trainer->ID ) . '">' . $trainer->post_title . '</a> ';
	echo get_field( 'trainer_role' ) . '</li>';
}
echo '</ul>';
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Wrong return format assumption.</strong> <code>$trainer-&gt;ID</code> and <code>-&gt;post_title</code> assume Post Objects. Harbor returns Post IDs, so these read a property of an integer: warnings and empty links.</li>
<li><strong>No empty check.</strong> A class without trainers gives an empty value, and <code>foreach</code> on it raises a warning. The heading "Trainers" also prints with an empty list.</li>
<li><strong>get_field() reads the wrong post.</strong> <code>get_field( 'trainer_role' )</code> without a second parameter reads from the current global post. <code>setup_postdata()</code> alone does not change the global <code>$post</code>, so this reads the class. Pass the trainer ID: <code>get_field( 'trainer_role', $trainer_id )</code>.</li>
<li><strong>setup_postdata() without wp_reset_postdata().</strong> Template tags after this block can point at the last trainer. With IDs you do not need <code>setup_postdata()</code> at all.</li>
<li><strong>No escaping.</strong> The URL, title and role are all printed raw. Use <code>esc_url()</code> and <code>esc_html()</code>.</li>
</ol>

<p><strong>Fixed version:</strong> the ID-based excerpt from section 2 of this lesson. In short:</p>
corrected

````php
<?php
$trainer_ids = get_field( 'class_trainers' );
if ( $trainer_ids ) {
	echo '<h2>' . esc_html__( 'Trainers', 'harbor' ) . '</h2><ul>';
	foreach ( $trainer_ids as $trainer_id ) {
		if ( 'publish' !== get_post_status( $trainer_id ) ) {
			continue; // Skip trainers that were unpublished after being picked.
		}
		$role = get_field( 'trainer_role', $trainer_id );
		echo '<li><a href="' . esc_url( get_permalink( $trainer_id ) ) . '">' . esc_html( get_the_title( $trainer_id ) ) . '</a>';
		if ( $role ) {
			echo ' ' . esc_html( $role );
		}
		echo '</li>';
	}
	echo '</ul>';
}
````

</details>

## Debug it

Find the cause before you open the answer.

**What you see:** A class with no day ticked causes a fatal error.

````php
$days = get_field( 'days' );
if ( in_array( 'mon', $days, true ) ) {
	echo 'Runs on Monday';
}
````

<details><summary>Show the fix</summary>

An empty checkbox field may not be an array, and `in_array` insists on one.

````php
$days = get_field( 'days' ) ?: array(); // nothing ticked may give false or null
if ( in_array( 'mon', $days, true ) ) {
	echo 'Runs on Monday';
}
````

</details>

## Common mistakes

<ul>
<li><b>Forgetting the second parameter.</b> Reading a related trainer's field with <code>get_field( 'trainer_role' )</code> gives the class's value (usually empty). Pass the ID.</li>
<li><b>Running a WP_Query for each related post.</b> You already have the IDs; <code>get_the_title( $id )</code> and <code>get_field( $name, $id )</code> are enough.</li>
<li><b>LIKE without the quotes.</b> <code>'value' =&gt; get_the_ID()</code> matches IDs that only contain the same digits.</li>
<li><b>Not checking get_the_terms() for WP_Error.</b> If the taxonomy name is misspelled you get an error object, and looping over it fails.</li>
</ul>

## Self-check

<details><summary>class_level uses Return Format "Both (Array)". What does get_field() return, and which escaping function goes with each part?</summary>
An array with <code>value</code> (for example <code>beginner</code>) and <code>label</code> (<code>Beginner</code>). The value usually goes into an attribute, so <code>esc_attr()</code>; the label is visible text, so <code>esc_html()</code>.
</details>

<details><summary>Why does the course pick "Post ID" for class_trainers?</summary>
IDs are light and work with every core function that accepts a post ID. You avoid changing the global post, so there is no <code>setup_postdata()</code> and no <code>wp_reset_postdata()</code> to forget.
</details>

<details><summary>What does the second parameter of get_field() do?</summary>
It tells the engine which post (or other object) to read the field from. Without it, the field is read from the current post in the Loop.
</details>

<details><summary>Why are there double quotes around the ID in the reverse meta_query, and why is the query slow on big sites?</summary>
The relationship value is a serialized array of quoted ID strings, so <code>"42"</code> matches only ID 42, not 142. It is slow because a <code>LIKE</code> with a wildcard at the start cannot use an index, so every matching meta row is scanned.
</details>

## Tasks

<ul>
<li>
"Class details" has the five class fields with spec names and the return formats above.
</li>
<li>
Three classes exist, each with a type, a level and at least one trainer.
</li>
<li>
A class page shows its type link, level label and linked trainers with roles.
</li>
<li>
A trainer page lists the classes that trainer teaches, and the rest of the page still reads the trainer.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can explain the difference between Value, Label and Both, and why the reverse query needs quotes and <code>wp_reset_postdata()</code>.</p></blockquote>

I finished Lesson 8
