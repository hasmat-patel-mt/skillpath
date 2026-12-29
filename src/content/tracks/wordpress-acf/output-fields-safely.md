---
title: "Output fields safely"
description: "Print every trainer field in single-trainer.php with the right return format, an empty check and the right escaping function."
order: 7
section: "Phase 1: ACF fundamentals"
minutes: 17
level: "Beginner"
---

<em>35 min &middot; Learn</em> <b>Read, check, escape</b> get_field vs the_field, return formats, the escaping table.

<em>50 min &middot; Guided</em> <b>Build with the steps</b> single-trainer.php with all seven fields.

<em>40 min &middot; Alone</em> <b>Build without help</b> Print a link field and switch the bio to line breaks.

<em>25 min &middot; Check</em> <b>AI check and self-check</b> Find the unsafe output in an AI template.

<strong>You know this from HTML, CSS and JS</strong>

<p>You already type <code>&amp;amp;</code> and <code>&amp;lt;</code> when text contains special characters, and you know that <code>textContent</code> is safe where <code>innerHTML</code> is not. Escaping is the same care, applied to every value that comes from the database. The function depends on where the value lands (between tags, in an attribute, in a URL), and you know those three places better than most PHP developers.</p>

<strong>You know this from Elementor</strong>

<p>When you type a heading into an Elementor widget, the widget's PHP code (written by Elementor's developers) is responsible for printing it safely. You never think about it. In your own templates there is no widget in between: whatever <code>get_field()</code> returns goes straight into the HTML unless you escape it. In this lesson you take over the job the widget used to do for you.</p>

## Learn

## 1 get\_field() vs the\_field(), and why the course uses get\_field()

<p><code>get_field( $selector, $post_id )</code> <strong>returns</strong> a value so you can check it and store it in a variable. The ACF docs say the returned value is not escaped and you should escape it before output. <code>the_field()</code> <strong>prints</strong> the value directly. Since ACF 6.2.7 it escapes what it prints using <code>wp_kses</code> (which strips unsafe HTML but keeps some tags).</p>

<p>The course uses <code>get_field()</code> plus your own escaping every time, for three reasons:</p>

<ul>
<li>You almost always need to check for an empty value first, so you need the value in a variable anyway.</li>
<li>Only you know the output context. A value inside an <code>href</code> needs <code>esc_url()</code>; text inside a <code>&lt;p&gt;</code> needs <code>esc_html()</code>. <code>the_field()</code> cannot know which one you need.</li>
<li>Arrays (images, links, checkboxes) cannot be printed directly at all.</li>
</ul>

wp-content/themes/harbor/single-trainer.php (excerpt)


````php
<?php
$role = get_field( 'trainer_role' );          // 1. read into a variable
if ( $role ) :                               // 2. check it is not empty
	?>
	<p class="trainer-role"><?php echo esc_html( $role ); ?></p>
	<?php                                    // 3. escape for the context
endif;
````


<p>This read, check, escape pattern repeats for every field in the course. The <code>if</code> also stops empty HTML: without it, a trainer with no role would get an empty <code>&lt;p&gt;</code>.</p>

## 2 Return formats: what get\_field() gives you per field type

<p>A <strong>return format</strong> is a field setting that decides what <code>get_field()</code> returns. The value in the database does not change; only the formatting on the way out. Always check the setting before writing template code.</p>

<table>
<thead><tr><th>Field type</th><th>Return format options</th><th>Course choice</th><th>Output with</th></tr></thead>
<tbody>
<tr><td>Image</td><td>Image Array, Image URL, Image ID</td><td>Image ID</td><td><code>wp_get_attachment_image( $id, 'medium' )</code></td></tr>
<tr><td>Link</td><td>Link Array (<code>url</code>, <code>title</code>, <code>target</code>), Link URL</td><td>Link Array</td><td><code>esc_url()</code> for url, <code>esc_html()</code> for title, <code>esc_attr()</code> for target</td></tr>
<tr><td>Number</td><td>none</td><td>-</td><td>Cast with <code>(int)</code> or <code>(float)</code>, then print</td></tr>
<tr><td>URL</td><td>none (a string)</td><td>-</td><td><code>esc_url()</code></td></tr>
<tr><td>Text Area</td><td>New Lines: "Automatically add paragraphs", "Automatically add &lt;br&gt;", "No Formatting"</td><td>No Formatting</td><td><code>wpautop( esc_html( $text ) )</code> or <code>nl2br( esc_html( $text ) )</code></td></tr>
<tr><td>True / False</td><td>none; returns <code>true</code> or <code>false</code> (stored as 1 or 0)</td><td>-</td><td>Use in an <code>if</code>, never print it</td></tr>
<tr><td>Checkbox</td><td>Value, Label, Both (Array)</td><td>Label for <code>trainer_specialties</code></td><td>Loop the array, <code>esc_html()</code> each item</td></tr>
</tbody>
</table>

<p><strong>Why Image ID?</strong> <code>wp_get_attachment_image()</code> builds the whole <code>&lt;img&gt;</code> tag for you: the right size, a <code>srcset</code> so phones download smaller files, and the alt text the editor typed in the media library. With Image URL you would build the tag by hand and lose all of that.</p>

<p><strong>Why "No Formatting" for text areas?</strong> With the other two options, the engine adds <code>&lt;p&gt;</code> or <code>&lt;br&gt;</code> tags to the value, so you can no longer pass it through <code>esc_html()</code> without showing the tags as text. With "No Formatting" you escape the plain text first and then add the paragraphs yourself. <code>wpautop()</code> turns blank lines into paragraphs; <code>nl2br()</code> turns every line break into <code>&lt;br&gt;</code>. Both are safe after <code>esc_html()</code> because they only add tags to text that is already escaped.</p>

example: event_link (Link field, Link Array)


````php
<?php
$link = get_field( 'event_link' );
if ( $link && ! empty( $link['url'] ) ) :
	$title  = $link['title'] ? $link['title'] : __( 'Book now', 'harbor' );
	$target = $link['target'] ? $link['target'] : '_self';
	?>
	<a class="button" href="<?php echo esc_url( $link['url'] ); ?>" target="<?php echo esc_attr( $target ); ?>"><?php echo esc_html( $title ); ?></a>
	<?php
endif;
````


<p>An editor can leave the link title empty, so the code falls back to "Book now". The target is either empty or <code>_blank</code>, so it falls back to <code>_self</code>. You build the event templates later; this is just the pattern.</p>

## 3 Which escaping function for which context

<p><strong>Escaping</strong> means converting a value so the browser treats it as data, not code. If an editor types <code>&lt;script&gt;</code> into the role field, <code>esc_html()</code> turns it into harmless text on the page. The rule: escape late, at the moment you print, with the function that matches where the value goes.</p>

<table>
<thead><tr><th>Where the value goes</th><th>Function</th><th>Harbor example</th></tr></thead>
<tbody>
<tr><td>Text between tags</td><td><code>esc_html()</code></td><td><code>trainer_role</code> in a <code>&lt;p&gt;</code></td></tr>
<tr><td>Inside an HTML attribute</td><td><code>esc_attr()</code></td><td><code>class_level</code> value in a <code>class=""</code></td></tr>
<tr><td>A URL in <code>href</code> or <code>src</code></td><td><code>esc_url()</code></td><td><code>trainer_instagram</code></td></tr>
<tr><td>Inside a <code>&lt;textarea&gt;</code></td><td><code>esc_textarea()</code></td><td>Rare in front-end templates</td></tr>
<tr><td>Rich text where some HTML is allowed</td><td><code>wp_kses_post()</code></td><td>A WYSIWYG field (Phase 2, <code>ti_text</code>)</td></tr>
<tr><td>Your own translatable text</td><td><code>esc_html_e()</code>, <code>esc_html__()</code>, <code>esc_attr__()</code></td><td>"Specialties" heading</td></tr>
<tr><td>Image from an ID</td><td><code>wp_get_attachment_image()</code> (escapes internally)</td><td><code>trainer_photo</code></td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Watch out</strong>"Editors are trusted" is not a reason to skip escaping. An editor account can be compromised, content can be pasted from another site, and a value can be imported. Escaping costs nothing and closes the door.</p></blockquote>

## 4 The complete single-trainer.php

<p>WordPress picks <code>single-trainer.php</code> for a single trainer because of the template hierarchy (Lesson 1). The template guards against a missing engine, reads every field once at the top, then prints each one with a check.</p>

wp-content/themes/harbor/single-trainer.php


````php
<?php
/**
 * Single trainer.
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

		$role        = get_field( 'trainer_role' );
		$photo_id    = get_field( 'trainer_photo' );       // Image ID.
		$bio         = get_field( 'trainer_bio' );         // No Formatting.
		$specialties = get_field( 'trainer_specialties' ); // Labels.
		$years       = (int) get_field( 'trainer_years' );
		$instagram   = get_field( 'trainer_instagram' );
		$featured    = get_field( 'trainer_featured' );    // true or false.
		?>
		<article <?php post_class( 'trainer' ); ?>>
			<?php
			if ( $photo_id ) {
				echo wp_get_attachment_image( $photo_id, 'large', false, array( 'class' => 'trainer-photo' ) );
			}
			?>

			<h1 class="entry-title"><?php the_title(); ?></h1>

			<?php if ( $featured ) : ?>
				<p class="trainer-badge"><?php esc_html_e( 'Featured trainer', 'harbor' ); ?></p>
			<?php endif; ?>

			<?php if ( $role ) : ?>
				<p class="trainer-role"><?php echo esc_html( $role ); ?></p>
			<?php endif; ?>

			<?php if ( $years > 0 ) : ?>
				<p class="trainer-years">
					<?php
					printf(
						/* translators: %d: number of years. */
						esc_html( _n( '%d year of experience', '%d years of experience', $years, 'harbor' ) ),
						$years
					);
					?>
				</p>
			<?php endif; ?>

			<?php if ( $bio ) : ?>
				<div class="trainer-bio"><?php echo wpautop( esc_html( $bio ) ); ?></div>
			<?php endif; ?>

			<?php if ( $specialties ) : ?>
				<h2><?php esc_html_e( 'Specialties', 'harbor' ); ?></h2>
				<ul class="trainer-specialties">
					<?php foreach ( $specialties as $specialty ) : ?>
						<li><?php echo esc_html( $specialty ); ?></li>
					<?php endforeach; ?>
				</ul>
			<?php endif; ?>

			<?php if ( $instagram ) : ?>
				<p><a href="<?php echo esc_url( $instagram ); ?>"><?php esc_html_e( 'Follow on Instagram', 'harbor' ); ?></a></p>
			<?php endif; ?>
		</article>
		<?php
	endwhile;
	?>
</div>
<?php
get_footer();
````


<p><strong>What this prints.</strong> The page of trainer Maya Lopez with every field filled in, between the header and the footer. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<article class="trainer post-42 type-trainer status-publish has-post-thumbnail hentry">
		<img width="1024" height="1024" src="maya.jpg" class="trainer-photo" alt="Maya Lopez coaching a squat" decoding="async" loading="lazy">

		<h1 class="entry-title">Maya Lopez</h1>

		<p class="trainer-badge">Featured trainer</p>

		<p class="trainer-role">Head coach</p>

		<p class="trainer-years">
			8 years of experience
		</p>

		<div class="trainer-bio"><p>Maya has coached strength and mobility at Harbor Fitness since 2018.</p>
<p>Her sessions start slowly and build up, so beginners are welcome.</p>
</div>

		<h2>Specialties</h2>
		<ul class="trainer-specialties">
			<li>Strength</li>
			<li>Mobility</li>
		</ul>

		<p><a href="https://instagram.com/mayalopez.coach">Follow on Instagram</a></p>
	</article>
</div>
````



````text
.trainer { padding: 32px 0; }

.trainer-photo {
	display: block;
	width: 240px;
	aspect-ratio: 1;
	object-fit: cover;
	border-radius: 12px;
}

.entry-title { margin: 20px 0 8px; font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.1; }

.trainer-badge {
	display: inline-block;
	margin: 0 0 8px;
	padding: 2px 10px;
	border-radius: 999px;
	background: var(--brand);
	color: #fff;
	font-size: .78rem;
	font-weight: 700;
}

.trainer-role { margin: 0; font-weight: 700; }
.trainer-years { margin: 0 0 16px; color: var(--muted); }
.trainer-bio p { margin: 0 0 12px; max-width: 60ch; }

.trainer h2 { margin: 24px 0 8px; font-size: 1.2rem; }

/* Specialties as a row of pills */
.trainer-specialties { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 20px; padding: 0; list-style: none; }
.trainer-specialties li { padding: 2px 12px; border-radius: 999px; background: var(--soft); }
````


<ul>
<li><code>continue;</code> skips the rest of the loop body for this post. The page still renders header and footer.</li>
<li><code>(int) get_field( 'trainer_years' )</code> turns the stored value (which may come back as a string) into a whole number. An empty field becomes <code>0</code>, so <code>$years &gt; 0</code> is the empty check.</li>
<li><code>_n()</code> picks the singular or plural sentence; <code>printf()</code> puts the number into <code>%d</code>, which only accepts integers, so the number is safe.</li>
<li><code>the_title()</code> is a core template tag. Core themes print it directly; WordPress filters the title on output.</li>
<li>The checkbox returns an array of labels because you set Return Format to "Label". Each label is escaped inside the loop.</li>
</ul>

## Build it on Harbor Fitness

<ol>
<li>In <strong>ACF &rsaquo; Field Groups &rsaquo; Trainer details</strong>, confirm the settings this template expects: <code>trainer_photo</code> Return Format "Image ID", <code>trainer_bio</code> New Lines "No Formatting", <code>trainer_specialties</code> Return Format "Label". Save.</li>
<li>Create <code>wp-content/themes/harbor/single-trainer.php</code> and type the template above. Type it; do not paste.</li>
<li>Open Maya's trainer page from <strong>Trainers &rsaquo; All Trainers &rsaquo; View</strong>. You see the photo, role, years, bio paragraphs, specialties and Instagram link.</li>
<li>Open a trainer with no photo and no Instagram link. Use your browser's View Source: there is no empty <code>&lt;img&gt;</code> and no empty <code>&lt;a&gt;</code>.</li>
<li>Test escaping: set a trainer's role to <code>Coach &lt;script&gt;alert(1)&lt;/script&gt;</code> and view the page. The text shows literally and no alert appears. Set the role back afterwards.</li>
<li>Set <code>trainer_years</code> to 1 on one trainer: the page says "1 year of experience", not "1 years".</li>
<li>Temporarily deactivate the engine and open a trainer page: you see the name, not a fatal error. Reactivate the engine.</li>
</ol>

<p><strong>On your own:</strong> change the bio to use <code>nl2br()</code> instead of <code>wpautop()</code> and compare the HTML. Then add a "Featured" CSS class to the <code>&lt;article&gt;</code> only when <code>trainer_featured</code> is on, using <code>post_class()</code>'s first argument.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Write single-trainer.php for my ACF fields trainer_photo, trainer_role, trainer_specialties, trainer_instagram and trainer_featured.</p>

AI answer


````php
<?php get_header(); ?>
<?php while ( have_posts() ) : the_post(); ?>
	<img src="<?php echo get_field( 'trainer_photo' )['url']; ?>" alt="<?php the_title(); ?>">
	<h1><?php the_title(); ?></h1>
	<?php if ( get_field( 'trainer_featured' ) == 'yes' ) : ?>
		<span class="badge">Featured</span>
	<?php endif; ?>
	<p><?php echo get_field( 'trainer_role' ); ?></p>
	<p>Specialties: <?php echo implode( ', ', get_field( 'trainer_specialties' ) ); ?></p>
	<a href="<?php the_field( 'trainer_instagram' ); ?>">Instagram</a>
<?php endwhile; ?>
<?php get_footer(); ?>
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Wrong return format assumption.</strong> <code>['url']</code> assumes Image Array. Harbor returns the Image ID, so this reads an index on an integer and prints nothing. With no photo it prints <code>src=""</code>. Use <code>wp_get_attachment_image()</code> with an empty check; it also uses the real alt text from the media library instead of the trainer name.</li>
<li><strong>True / False compared to a string.</strong> The field returns <code>true</code> or <code>false</code>. <code>true == 'yes'</code> is true in PHP only by loose comparison luck, and <code>false == 'yes'</code> is false, so it happens to work, but it hides the real type. Write <code>if ( $featured )</code>.</li>
<li><strong>Unescaped text.</strong> <code>trainer_role</code> and the specialties are echoed raw. Use <code>esc_html()</code>.</li>
<li><strong>No empty check before implode().</strong> <code>get_field()</code> returns <code>null</code> for a trainer saved before the field existed, and <code>implode()</code> then raises a TypeError on PHP 8. When the field was saved with no specialty ticked, the value is empty and you get an empty "Specialties:" line.</li>
<li><strong>the_field() inside an href.</strong> It escapes with <code>wp_kses</code>, which is meant for HTML, not URLs, and there is no empty check, so a trainer without Instagram gets a link to the current page. Use <code>esc_url( $instagram )</code> inside an <code>if</code>.</li>
</ol>

<p><strong>Fixed version:</strong> </p>
corrected (inside the loop)

````php
<?php
$photo_id    = get_field( 'trainer_photo' );
$role        = get_field( 'trainer_role' );
$specialties = get_field( 'trainer_specialties' );
$instagram   = get_field( 'trainer_instagram' );

if ( $photo_id ) {
	echo wp_get_attachment_image( $photo_id, 'large' );
}
the_title( '<h1>', '</h1>' );
if ( get_field( 'trainer_featured' ) ) {
	echo '<span class="badge">' . esc_html__( 'Featured', 'harbor' ) . '</span>';
}
if ( $role ) {
	echo '<p>' . esc_html( $role ) . '</p>';
}
if ( $specialties ) {
	echo '<p>' . esc_html__( 'Specialties:', 'harbor' ) . ' ' . esc_html( implode( ', ', $specialties ) ) . '</p>';
}
if ( $instagram ) {
	echo '<a href="' . esc_url( $instagram ) . '">' . esc_html__( 'Instagram', 'harbor' ) . '</a>';
}
````

</details>

## Debug it

Find the cause before you open the answer.

**What you see:** A free class, with the price set to 0, shows no price at all.

````php
$price = get_field( 'price' );
if ( $price ) {
	echo 'Price: ' . esc_html( $price );
}
````

<details><summary>Show the fix</summary>

PHP treats 0 as false. Ask the question you mean: is there a number?

````php
$price = get_field( 'price' );
if ( is_numeric( $price ) ) { // true for 0, false for an empty field
	echo 'Price: ' . esc_html( $price );
}
````

</details>

## Common mistakes

<ul>
<li><b>Echoing an array.</b> <code>echo get_field( 'trainer_specialties' )</code> prints "Array" and a warning. Check the return format and loop or implode.</li>
<li><b>esc_html() on a URL.</b> It does not remove <code>javascript:</code> links. URLs always get <code>esc_url()</code>.</li>
<li><b>Escaping too early.</b> Writing <code>$role = esc_html( get_field( 'trainer_role' ) )</code> and then using <code>$role</code> in an attribute. Store raw values, escape at the moment of output for that context.</li>
<li><b>Text area with "Automatically add paragraphs" plus esc_html().</b> The page shows <code>&lt;p&gt;</code> as visible text. Set New Lines to "No Formatting" and add paragraphs yourself.</li>
</ul>

## Self-check

<details><summary>Why does the course prefer get_field() with esc_html() over the_field()?</summary>
<code>get_field()</code> gives you the value so you can check it is not empty and choose the escaping function for the exact context (text, attribute, URL). <code>the_field()</code> prints immediately with one generic escaping method and cannot handle arrays.
</details>

<details><summary>Which function do you use for trainer_instagram inside href, and why not esc_html()?</summary>
<code>esc_url()</code>. It checks the protocol and removes dangerous ones such as <code>javascript:</code>, and encodes characters that are not valid in a URL. <code>esc_html()</code> only converts HTML special characters.
</details>

<details><summary>What three things does wp_get_attachment_image() give you that an img tag built from a URL does not?</summary>
A <code>srcset</code> and <code>sizes</code> so browsers load a suitable size, the alt text from the media library, and correct width and height attributes. All attributes are escaped for you.
</details>

<details><summary>What does a True / False field return, and how should you use it?</summary>
<code>true</code> or <code>false</code> (stored as 1 or 0). Use it directly in an <code>if</code>; never print it and never compare it to strings like 'yes'.
</details>

## Tasks

<ul>
<li>
<code>single-trainer.php</code> prints all seven trainer fields with checks and escaping.
</li>
<li>
A trainer with empty optional fields produces no empty tags (checked in View Source).
</li>
<li>
The <code>&lt;script&gt;</code> test shows plain text, not an alert.
</li>
<li>
You can fill in the escaping table from memory for text, attribute, URL and rich text.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> Every <code>echo</code> in <code>single-trainer.php</code> goes through an escaping function or <code>wp_get_attachment_image()</code>, and you can say why <code>get_field()</code> output needs escaping.</p></blockquote>

I finished Lesson 7
