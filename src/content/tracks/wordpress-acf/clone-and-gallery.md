---
title: "Clone and gallery"
description: "Define a button once and reuse it in two sections, and show a set of images with the Gallery field."
order: 14
section: "Phase 2: Repeater, options and flexible content"
minutes: 16
level: "Intermediate"
---

<em>35 min &middot; Learn</em> <b>Clone settings and gallery</b> Seamless or group, prefixes, field names, image IDs.

<em>50 min &middot; Guided</em> <b>Reusable button</b> Button group, two clones, <code>template-parts/cta-button.php</code>.

<em>45 min &middot; Alone</em> <b>Class gallery</b> A gallery on classes, outside the course spec.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Fix an AI button and gallery.

<strong>You know this from HTML, CSS and JS</strong>

<p>A clone field reuses a set of fields the way a shared CSS class or a component reuses styles: you define a button (link and style) once and use it in many sections. A gallery returns a list of image IDs, and <code>wp_get_attachment_image()</code> writes the <code>srcset</code> and <code>sizes</code> you would otherwise write by hand.</p>

<strong>You know this from Elementor</strong>

<p>In Elementor you set button styles once as global settings, or save a section as a template and reuse it. With <strong>Elementor Pro</strong> you can make a Global Widget: change it once and every copy updates. The Clone field is that idea for fields: you define "a button" (link and style) once, and the hero and the call to action both include it. Change the button group, and both sections get the change. The Gallery field is close to Elementor's Basic Gallery widget, except the editor only picks images; your template decides the grid.</p>

## Learn

## 1 The button group and the Clone field

<p><code>group_harbor_button</code> holds two fields: <code>button_link</code> (Link, return format Link Array) and <code>button_style</code> (Select: <code>primary</code>, <code>secondary</code>; default <code>primary</code>). It has no location of its own; it exists only to be cloned. In the field group settings, switch <strong>Active</strong> off so it never appears on an edit screen by itself. (Check in your engine that the inactive group is still offered in the Clone field's list; if not, leave it active with a location rule that matches nothing on your site.)</p>

<p>A <strong>Clone</strong> field copies fields from another field or group into the current place, at load time. The original stays the single source: change the style choices once, and every clone gets them. Two settings decide the field names you get. The ACF clone docs describe them like this:</p>

<table>
<thead><tr><th>Display</th><th>Prefix Field Names</th><th>Names in the hero layout</th><th>How you read it</th></tr></thead>
<tbody>
<tr><td>Seamless</td><td>off</td><td><code>button_link</code>, <code>button_style</code> appear as if you had added them to the layout directly</td><td><code>get_sub_field( 'button_link' )</code></td></tr>
<tr><td>Seamless</td><td>on</td><td><code>hero_button_button_link</code>, <code>hero_button_button_style</code></td><td><code>get_sub_field( 'hero_button_button_link' )</code></td></tr>
<tr><td>Group</td><td>on</td><td>stored as <code>hero_button_button_link</code>, <code>hero_button_button_style</code></td><td><code>get_sub_field( 'hero_button' )</code> returns an array of both</td></tr>
</tbody>
</table>

<p><strong>Seamless</strong> replaces the clone with the cloned fields. <strong>Group</strong> wraps them under the clone's name, like a Group field. <strong>Prefix Field Names</strong> puts the clone's name in front of each stored name, so the same fields can be cloned twice on one screen without collisions. The docs give this rule of thumb: turn Prefix Field Names on when you choose Group display. Harbor does exactly that, for both <code>hero_button</code> and <code>cta_button</code>. In the database a hero in the first row then stores <code>page_sections_0_hero_button_button_link</code>.</p>

<blockquote>

<p><strong>Verify the array keys once</strong> The ACF docs show the group array with the original field names as keys (<code>button_link</code>, <code>button_style</code>) but do not spell out every combination of settings. After you set it up, add <code>var_dump( get_sub_field( 'hero_button' ) );</code> to the hero part, view the page, check the keys, and remove the line. Write down what you saw in a code comment.</p></blockquote>

## 2 One button template part

<p>Both sections print the button the same way, so the markup lives in one file. The starter theme already ships that file: <code>template-parts/cta-button.php</code>. Open it and read it; you do not need to change it. It reads three values from <code>$args</code>: <code>link</code> (a link array with <code>url</code>, <code>title</code> and <code>target</code>), <code>class</code> (the button classes, default <code>cta-btn</code>) and <code>align</code> (<code>start</code>, <code>center</code> or <code>end</code>).</p>

wp-content/themes/harbor/template-parts/cta-button.php (shipped with the starter theme)


````php
<?php
$args = wp_parse_args(
	$args,
	array(
		'link'  => null,
		'class' => 'cta-btn',
		'align' => 'start',
	)
);

if ( empty( $args['link']['url'] ) || empty( $args['link']['title'] ) ) {
	return;
}

$harbor_target = ! empty( $args['link']['target'] ) ? $args['link']['target'] : '_self';
$harbor_align  = in_array( $args['align'], array( 'start', 'center', 'end' ), true ) ? $args['align'] : 'start';
?>
<div class="cta-container d-flex justify-content-<?php echo esc_attr( $harbor_align ); ?>">
	<a href="<?php echo esc_url( $args['link']['url'] ); ?>"
	   class="<?php echo esc_attr( $args['class'] ); ?>"
	   target="<?php echo esc_attr( $harbor_target ); ?>"
	   <?php echo '_blank' === $harbor_target ? 'rel="noopener noreferrer"' : ''; ?>>
		<?php echo esc_html( $args['link']['title'] ); ?>
	</a>
</div>
````


<p><code>wp_parse_args()</code> fills in the defaults for any value the caller left out. The part prints nothing unless the link has both a URL and a link text, so an empty button never leaves a dead link. It adds <code>rel="noopener noreferrer"</code> when the link opens a new tab. The part does not know about the clone: the section takes the link out of the cloned group and turns <code>button_style</code> into a class. In <code>hero.php</code> (and the same way in <code>cta.php</code>, with <code>cta_button</code>), add before the closing <code>&lt;/div&gt;</code>:</p>

wp-content/themes/harbor/template-parts/sections/hero.php


````php
<?php
$button = get_sub_field( 'hero_button' );
$style  = ( is_array( $button ) && isset( $button['button_style'] ) && 'secondary' === $button['button_style'] ) ? 'secondary' : 'primary';

get_template_part(
	'template-parts/cta-button',
	null,
	array(
		'link'  => ! empty( $button['button_link'] ) ? $button['button_link'] : null,
		'class' => 'cta-btn cta-btn--' . $style,
	)
);
?>
````


<p><strong>What this prints.</strong> The button part's output twice: the hero's primary button, and the secondary button that opens in a new tab, as <code>cta.php</code> prints it with <code>cta_button</code>. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="cta-container d-flex justify-content-start">
	<a href="/classes/" class="cta-btn cta-btn--primary" target="_self">See classes</a>
</div>

<div class="cta-container d-flex justify-content-start">
	<a href="/enquiry/" class="cta-btn cta-btn--secondary" target="_blank" rel="noopener noreferrer">Book a free class</a>
</div>
````



````text
.cta-container {
	margin: 20px 16px;
}

/* The rule you add for the second style */
.cta-btn--secondary {
	background: transparent;
	color: var(--brand);
	box-shadow: inset 0 0 0 2px var(--brand);
}
````


<p>The style is limited to two known values before it becomes a class name. <code>empty()</code> does not warn when the clone returns nothing, so a section without a button is safe. The starter CSS styles <code>.cta-btn</code>; add your own rule for <code>.cta-btn--secondary</code> in <code>assets/css/app.css</code>.</p>

## 3 The Gallery field

<p>A <strong>Gallery</strong> field lets the editor pick and order several images. The ACF docs list three return formats: Array, URL and ID. As with single images in this course, choose <strong>Image ID</strong>: you get an array of attachment IDs, and <code>wp_get_attachment_image()</code> prints each one with <code>srcset</code>, <code>sizes</code> and the alt text from the Media Library.</p>

<p>The course spec has no gallery field. As an extension outside the spec, add a field <code>class_gallery</code> (Gallery, return Image ID) to the Class schedule group or a new group of your own on <code>fitness_class</code>. Output it like this:</p>

wp-content/themes/harbor/single-fitness_class.php


````php
<?php
$gallery_ids = function_exists( 'get_field' ) ? get_field( 'class_gallery' ) : array();

if ( $gallery_ids ) :
	?>
	<ul class="class-gallery">
		<?php foreach ( $gallery_ids as $image_id ) : ?>
			<li><?php echo wp_get_attachment_image( $image_id, 'medium_large' ); ?></li>
		<?php endforeach; ?>
	</ul>
<?php endif; ?>
````


<p><strong>What this prints.</strong> A gallery of three images on a yoga class, styled with the two CSS rules shown below. Edit the HTML or CSS and the preview follows.</p>


````html
<ul class="class-gallery">
	<li><img width="768" height="512" src="yoga-studio.jpg" class="attachment-medium_large size-medium_large" alt="Yoga studio with mats laid out" loading="lazy"></li>
	<li><img width="768" height="512" src="sunrise-flow.jpg" class="attachment-medium_large size-medium_large" alt="Members in a morning yoga class" loading="lazy"></li>
	<li><img width="768" height="512" src="harbour-view.jpg" class="attachment-medium_large size-medium_large" alt="View of the harbour from the studio window" loading="lazy"></li>
</ul>
````



````text
.class-gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; margin: 24px 0; padding: 0; list-style: none; }
.class-gallery img { display: block; width: 100%; height: 100%; object-fit: cover; aspect-ratio: 4 / 3; }
````


wp-content/themes/harbor/assets/css/app.css


````text
.class-gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; margin: 24px 0; padding: 0; list-style: none; }
.class-gallery img { display: block; width: 100%; height: 100%; object-fit: cover; aspect-ratio: 4 / 3; }
````


<p>No gallery, no list. Each image comes with its alt text, so editors must fill in alt text in the Media Library; an empty alt is correct only for purely decorative images.</p>

## Build it on Harbor Fitness

<ol>
<li><strong>ACF &rsaquo; Field Groups &rsaquo; Add New</strong>: title "Button", fields <code>button_link</code> (Link, Link Array) and <code>button_style</code> (Select, choices <code>primary : Primary</code>, <code>secondary : Secondary</code>, default <code>primary</code>). Switch Active off. Save and check the key <code>group_harbor_button</code>.</li>
<li>Open "Page sections". In the <code>hero</code> layout add a field: label "Button", name <code>hero_button</code>, type <strong>Clone</strong>. In Fields, choose "All fields from Button field group". Display: <strong>Group</strong>. Prefix Field Names: on. Save.</li>
<li>Do the same in the <code>cta</code> layout with the name <code>cta_button</code>.</li>
<li>Open <code>template-parts/cta-button.php</code> (it ships with the starter theme) and read it. Add the <code>get_template_part()</code> call from Learn 2 to <code>hero.php</code> and <code>cta.php</code>, and a <code>.cta-btn--secondary</code> rule to <code>assets/css/app.css</code>.</li>
<li>On the "Summer intro" page, fill in a hero button and a secondary CTA button that opens in a new tab. View: two buttons with different classes, and <code>rel="noopener noreferrer"</code> on the second. Clear the link text of one button and reload: that button is not printed.</li>
<li>Run the <code>var_dump()</code> check from Learn 1, note the keys, remove the line. Look at the database rows of the page: you should find <code>..._hero_button_button_link</code>.</li>
<li>Change the Button group: add a third style choice, <code>outline</code>. Open the page editor: both clones show the new choice. Then decide whether the sections should allow it, and update the <code>$style</code> check in <code>hero.php</code> and <code>cta.php</code>.</li>
<li>Commit.</li>
</ol>

<p><strong>On your own:</strong> add <code>class_gallery</code> to classes (outside the spec, as above), print the grid on <code>single-fitness_class.php</code>, and use the first gallery image as a fallback when <code>class_image</code> is empty.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>In my hero flexible content layout I cloned a button group (button_link link field, button_style select) as hero_button with Group display and prefixed names. Show the button. Also show my class_gallery field as images.</p>

AI answer


````php
<?php
$link = get_sub_field( 'button_link' );
echo '<a class="btn-' . get_sub_field( 'button_style' ) . '" href="' . $link . '" target="_blank">Book now</a>';

foreach ( get_field( 'class_gallery' ) as $img ) {
	echo '<img src="' . $img['url'] . '">';
}
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Wrong field names for the clone settings.</strong> With Group display and prefixed names there is no sub field <code>button_link</code>; read <code>get_sub_field( 'hero_button' )</code> and take the keys from that array. The AI wrote code for Seamless display without prefixes.</li>
<li><strong>Link field treated as a string.</strong> A Link Array return value is an array. Echoing it prints "Array" and a PHP warning. Use <code>$link['url']</code>, <code>$link['title']</code>, <code>$link['target']</code>.</li>
<li><strong>No escaping and no empty check.</strong> URL, class and text are printed raw, and an empty link prints a dead button. <code>foreach</code> on an empty gallery raises a warning.</li>
<li><strong>Return format assumed.</strong> <code>$img['url']</code> only works with the Array format. With Image ID, as in this course, use <code>wp_get_attachment_image()</code>; the raw <code>&lt;img&gt;</code> also has no alt text, no size and no <code>srcset</code>.</li>
<li><strong>Hardcoded text and target.</strong> "Book now" ignores the link title and is not translatable; <code>target="_blank"</code> is forced and has no <code>rel="noopener"</code>.</li>
</ol>

<p><strong>Fixed version:</strong> </p>
corrected

````php
<?php
$button = get_sub_field( 'hero_button' );
$style  = ( is_array( $button ) && isset( $button['button_style'] ) && 'secondary' === $button['button_style'] ) ? 'secondary' : 'primary';

get_template_part(
	'template-parts/cta-button',
	null,
	array(
		'link'  => ! empty( $button['button_link'] ) ? $button['button_link'] : null,
		'class' => 'cta-btn cta-btn--' . $style,
	)
);

$gallery_ids = get_field( 'class_gallery' );
if ( $gallery_ids ) {
	echo '<ul class="class-gallery">';
	foreach ( $gallery_ids as $image_id ) {
		echo '<li>' . wp_get_attachment_image( $image_id, 'medium_large' ) . '</li>';
	}
	echo '</ul>';
}
````

</details>

## Debug it

Find the cause before you open the answer.

**What you see:** Where the picture should be, the page shows the word “Array”.

````php
$photo = get_field( 'photo' );
echo '<img src="' . $photo . '" alt="">';
````

<details><summary>Show the fix</summary>

With the “Image Array” return format the field is a list of details. In a theme, `wp_get_attachment_image( $photo['ID'], 'large' )` is better still, because it adds sizes.

````php
$photo = get_field( 'photo' ); // Return Format: Image Array
if ( $photo ) {
	echo '<img src="' . esc_url( $photo['url'] ) . '" alt="' . esc_attr( $photo['alt'] ) . '">';
}
````

</details>

## Common mistakes

<ul>
<li><b>Not knowing which names the clone creates.</b> Display and prefix settings change the field names. Check the table above and confirm with <code>var_dump()</code> before you write template code.</li>
<li><b>Seamless clones twice in one place.</b> Two seamless, unprefixed clones of the same group in one field group create two fields with the same name; one overwrites the other. Use prefixes or Group display.</li>
<li><b>Changing clone settings after content exists.</b> Switching prefixes on later changes the stored names; old values are no longer found. Decide before editors enter content.</li>
<li><b>Gallery with URL return format.</b> You lose alt text, sizes and <code>srcset</code>. Use Image ID and <code>wp_get_attachment_image()</code>.</li>
</ul>

## Self-check

<details><summary>What is the difference between Seamless and Group display?</summary>
Seamless puts the cloned fields directly into the current place, as if you had added them there. Group wraps them under the clone's name, so you can read them together as one array with the clone's name.
</details>

<details><summary>With Group display and Prefix Field Names on, what is the stored name of the CTA button link inside the third section of a page?</summary>
<code>page_sections_2_cta_button_button_link</code>: the flexible content name, the row number from 0, the clone name as prefix, then the original field name.
</details>

<details><summary>Why does <code>cta-button.php</code> receive the link through <code>$args</code> instead of calling <code>get_sub_field()</code> itself?</summary>
Because it is shared. The hero passes the link from <code>hero_button</code>, the CTA passes the link from <code>cta_button</code>, and later a block could pass its own link field. The part only needs a link array, not to know where it came from.
</details>

<details><summary>Why return Image IDs from a Gallery field?</summary>
IDs let <code>wp_get_attachment_image()</code> build the full tag: correct size, <code>srcset</code> for responsive images, and the alt text from the Media Library.
</details>

## Tasks

<ul>
<li>
<code>group_harbor_button</code> exists, inactive, and is cloned as <code>hero_button</code> and <code>cta_button</code>.
</li>
<li>
<code>template-parts/cta-button.php</code> prints both buttons with the right style class and safe target handling.
</li>
<li>
You wrote down the real array keys and stored meta keys of the clone from your own <code>var_dump()</code> and database check.
</li>
<li>
The <code>class_gallery</code> grid (outside the spec) shows on a class page and disappears when empty.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You change the Button group once and both sections follow, and you can say which field names a clone creates for each Display and prefix choice.</p></blockquote>

I finished Lesson 14
