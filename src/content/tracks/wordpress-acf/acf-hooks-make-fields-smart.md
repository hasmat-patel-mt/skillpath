---
title: "ACF hooks: make fields smart"
description: "Fill select choices from code, reject bad input, and react after a save, without breaking anything."
order: 21
section: "Phase 4: Production skills"
minutes: 17
level: "Advanced"
---

<em>40 min &middot; Learn</em> <b>Four ACF hooks</b> <code>load_field</code>, <code>validate_value</code>, <code>save_post</code>, <code>format_value</code>.

<em>45 min &middot; Guided</em> <b>Build inc/acf-hooks.php</b> Room choices, phone validation, testimonial titles.

<em>35 min &middot; Alone</em> <b>A rule of your own</b> Validate the testimonial rating.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Find the infinite loop.

<strong>You know this from HTML, CSS and JS</strong>

<p>These hooks are form events on the server. <code>acf/load_field</code> fills a select with options when the form loads. <code>acf/validate_value</code> is <code>setCustomValidity()</code>: reject the value and show a message. <code>acf/save_post</code> runs after a successful submit.</p>

<strong>You know this from Elementor</strong>

<p>In the Elementor Pro Form widget you type the options of a Select field by hand, and you tick "Required" or choose the "Tel" field type so the form rejects bad input. ACF hooks are the code version of those settings, with two differences: the rules also apply in the WordPress admin (where staff edit content), and you decide the rules in PHP, so the options can come from a list in your theme and the error messages can be exactly what Harbor wants.</p>

## Learn

## 1 Filters, actions and the field-specific variants

<p>A <strong>hook</strong> is a named moment where WordPress or ACF lets your code run. A <strong>filter</strong> hands you a value and expects a value back (you change it and return it). An <strong>action</strong> just tells you something happened; nothing is returned.</p>

<table>
<thead><tr><th>Hook</th><th>Type</th><th>Runs when</th><th>Your function receives and returns</th></tr></thead>
<tbody>
<tr><td><code>acf/load_field</code></td><td>filter</td><td>A field's settings are loaded (editor screens, forms, <code>get_field()</code>).</td><td>Receives <code>$field</code> (settings array), must return <code>$field</code>.</td></tr>
<tr><td><code>acf/validate_value</code></td><td>filter</td><td>A field value is submitted, before saving.</td><td>Receives <code>$valid, $value, $field, $input_name</code>. Return <code>$valid</code> to pass, or a <strong>string</strong> (the error message) to fail.</td></tr>
<tr><td><code>acf/save_post</code></td><td>action</td><td>ACF saves the submitted fields of a post, options page, user or term.</td><td>Receives <code>$post_id</code> (a number, or a string like <code>'options'</code>).</td></tr>
<tr><td><code>acf/format_value</code></td><td>filter</td><td>A value is read with formatting, for example by <code>get_field()</code>.</td><td>Receives <code>$value, $post_id, $field</code>, returns the value.</td></tr>
</tbody>
</table>

<p>The three filters have variants that target fewer fields. The ACF docs list them as <code>/type={$type}</code>, <code>/name={$name}</code> and <code>/key={$key}</code>, for example <code>acf/load_field/name=schedule_room</code> or <code>acf/validate_value/key=field_harbor_site_phone</code>. The <code>key</code> variant is the most precise: Harbor reuses names like <code>hero_heading</code> in two places, but keys are unique.</p>

<blockquote>

<p><strong>Priority on acf/save_post</strong> ACF saves the submitted values on <code>acf/save_post</code> at priority 10. A function at a priority <em>below</em> 10 runs before the save (new values only in <code>$_POST['acf']</code>, keyed by field key). A function at <strong>priority 20</strong> runs after the save, so <code>get_field()</code> returns the new values. This course uses 20 whenever it reacts to a save.</p></blockquote>

## 2 load\_field and validate\_value

<p>Harbor's rooms change rarely, but staff kept typing "studio a", "Studio A " and "Studio-A" into the text field <code>schedule_room</code>. In this lesson you change it to a <strong>Select</strong> field and supply the choices from code, so there is one list in the theme.</p>

wp-content/themes/harbor/inc/acf-hooks.php


````php
<?php
/**
 * ACF hooks: field choices, validation, actions after saving.
 *
 * @package Harbor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * The rooms of the gym. Value and label are the same text,
 * so rows saved when schedule_room was a text field still match.
 *
 * @return array
 */
function harbor_rooms() {
	return array(
		'Studio A'     => __( 'Studio A', 'harbor' ),
		'Studio B'     => __( 'Studio B', 'harbor' ),
		'Spin room'    => __( 'Spin room', 'harbor' ),
		'Outdoor deck' => __( 'Outdoor deck', 'harbor' ),
	);
}

/**
 * Fill the schedule_room select with the room list.
 *
 * @param array $field Field settings.
 * @return array
 */
function harbor_load_room_choices( $field ) {
	$field['choices'] = harbor_rooms();
	return $field;
}
add_filter( 'acf/load_field/name=schedule_room', 'harbor_load_room_choices' );

/**
 * Site phone: digits, spaces, brackets and dashes, optional + at the start.
 *
 * @param bool|string $valid      True, or an error message from an earlier rule.
 * @param mixed       $value      The submitted value.
 * @param array       $field      Field settings.
 * @param string      $input_name The input's name attribute.
 * @return bool|string
 */
function harbor_validate_phone( $valid, $value, $field, $input_name ) {
	if ( true !== $valid ) {
		return $valid;
	}
	if ( '' === $value || null === $value ) {
		return $valid;
	}
	if ( ! preg_match( '/^\+?[0-9 ()-]{7,20}$/', $value ) ) {
		return __( 'Use digits, spaces, brackets and dashes, with an optional + at the start. Example: +1 555 010 0199', 'harbor' );
	}
	return $valid;
}
add_filter( 'acf/validate_value/name=site_phone', 'harbor_validate_phone', 10, 4 );
````


<ul>
<li><code>harbor_rooms()</code> is a normal function so the same list can be reused (for example in a front-end filter). Value and label are equal on purpose: old rows saved as "Studio A" still match a choice.</li>
<li><code>$field['choices'] = ...</code> overwrites whatever is typed in the field's Choices box. Then the function <strong>returns</strong> <code>$field</code>. Forgetting the return makes the field disappear.</li>
<li><code>add_filter( ..., 10, 4 )</code>: the last number tells WordPress to pass four arguments. Without it, your function receives only <code>$valid</code> and PHP throws an error about missing arguments.</li>
<li><code>true !== $valid</code>: if another rule (for example "required") already failed, keep that message.</li>
<li>The empty check lets the field stay optional. Remove it if the phone must be filled in (better: tick "Required" in the field settings).</li>
<li>Returning a string fails validation; ACF shows that text under the field and does not save.</li>
</ul>

## 3 acf/save\_post at priority 20, and avoiding infinite loops

<p>Testimonials have a title that staff must invent. Instead, set it automatically from <code>testimonial_name</code> after ACF saves.</p>

wp-content/themes/harbor/inc/acf-hooks.php (add below)


````php
/**
 * After ACF saves a testimonial, use the member name as the post title.
 *
 * @param int|string $post_id The saved post ID (or 'options', 'user_1'...).
 */
function harbor_testimonial_title( $post_id ) {
	if ( 'testimonial' !== get_post_type( $post_id ) ) {
		return;
	}

	$name = get_field( 'testimonial_name', $post_id );
	if ( ! $name ) {
		return;
	}

	// wp_update_post() triggers another save. Unhook first to avoid a loop.
	remove_action( 'acf/save_post', 'harbor_testimonial_title', 20 );
	wp_update_post(
		array(
			'ID'         => $post_id,
			'post_title' => sanitize_text_field( $name ),
		)
	);
	add_action( 'acf/save_post', 'harbor_testimonial_title', 20 );
}
add_action( 'acf/save_post', 'harbor_testimonial_title', 20 );
````


<ul>
<li><code>get_post_type( $post_id )</code> returns <code>false</code> for the options page (<code>'options'</code>) and the right type for posts. One check filters out everything else.</li>
<li>Priority 20 means ACF has already saved, so <code>get_field()</code> returns the new name.</li>
<li><strong>The loop risk:</strong> <code>wp_update_post()</code> saves the post again and fires <code>save_post</code>. Current ACF and SCF only accept their own nonce once per request, so <code>acf/save_post</code> does not run a second time. The same code hooked on WordPress's own <code>save_post</code> (or <code>save_post_testimonial</code>) would call itself until PHP runs out of memory. Unhooking with <code>remove_action()</code> before the update and re-hooking with <code>add_action()</code> after is the standard pattern and costs nothing, so use it in both cases. The priority in <code>remove_action()</code> must match the one you added with.</li>
</ul>

## 4 acf/format\_value, lightly

<p><code>format_value</code> changes what <code>get_field()</code> returns everywhere. That is powerful and easy to forget, so keep it to small, safe clean-ups. Example: always get the class duration as a whole number.</p>

wp-content/themes/harbor/inc/acf-hooks.php (add below)


````text
/**
 * class_duration: always an integer (minutes), 0 when empty.
 *
 * @param mixed      $value   Stored value.
 * @param int|string $post_id Post ID.
 * @param array      $field   Field settings.
 * @return int
 */
function harbor_format_duration( $value, $post_id, $field ) {
	return $value ? absint( $value ) : 0;
}
add_filter( 'acf/format_value/name=class_duration', 'harbor_format_duration', 10, 3 );
````


<p>Your templates can now do <code>if ( $duration &gt; 0 )</code> without worrying about empty strings. Do not put HTML in a format filter: escaping belongs at output, in the template.</p>

<blockquote>

<p><strong>Watch out</strong> These hooks only fire when the engine is active. If ACF or SCF is deactivated, <code>add_filter()</code> calls are harmless (nothing triggers them), but templates that call <code>get_field()</code> break. That is why earlier lessons guard templates with <code>function_exists()</code>.</p></blockquote>

## Build it on Harbor Fitness

<ol>
<li>Go to <strong>ACF &rsaquo; Field Groups</strong> (in SCF the menu is also called <strong>ACF</strong>), open "Class schedule" (<code>group_harbor_class_schedule</code>), open the <code>class_schedule</code> repeater and change <code>schedule_room</code> from Text to <strong>Select</strong>. Leave its Choices box empty, set Return Format to <strong>Value</strong>, and save. Check that <code>acf-json/group_harbor_class_schedule.json</code> was updated.</li>
<li>Create <code>wp-content/themes/harbor/inc/acf-hooks.php</code> and type <code>harbor_rooms()</code> and <code>harbor_load_room_choices()</code>.</li>
<li>Edit any class (<strong>Classes &rsaquo; All Classes</strong>). The room column of the schedule is now a dropdown with your four rooms. Rows that already said "Studio A" show it selected.</li>
<li>Add <code>harbor_validate_phone()</code>. Go to the Theme Settings options page, type <code>call us</code> into Phone and press Update. The error appears under the field and nothing is saved. Type <code>+1 555 010 0199</code>: it saves.</li>
<li>Add <code>harbor_testimonial_title()</code>. Create a new testimonial with an empty title and the name "Priya S.". After saving, the title in <strong>Testimonials &rsaquo; All Testimonials</strong> is "Priya S.". The page loads normally (no endless spinning, no memory error).</li>
<li>See the loop once, on your local site only. Temporarily change the last line to <code>add_action( 'save_post_testimonial', 'harbor_testimonial_title', 20 );</code> and comment out the <code>remove_action()</code> line. Save an existing testimonial that has a name and watch the request hang or fail. Restore both lines. Now you have seen the loop.</li>
<li>Add <code>harbor_format_duration()</code> and in <code>single-fitness_class.php</code> print the duration only <code>if ( $duration &gt; 0 )</code>, with <code>esc_html()</code>.</li>
<li>Replace <code>name=site_phone</code> with <code>key=field_harbor_site_phone</code> and confirm validation still works. Keep whichever you prefer, but know why key is the safer choice.</li>
</ol>

<p><strong>On your own:</strong> add <code>acf/validate_value/name=testimonial_rating</code> that rejects anything that is not a whole number from 1 to 5 with a clear message. Then make <code>harbor_testimonial_title()</code> also skip the update when the title already equals the name (fewer database writes).</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>When a testimonial is saved, set the post title to the ACF field testimonial_name. Put it in functions.php.</p>

AI answer


````php
add_action( 'acf/save_post', 'update_title' );
function update_title( $post_id ) {
	$name = $_POST['acf']['testimonial_name'];

	wp_update_post( array(
		'ID'         => $post_id,
		'post_title' => $name,
	) );
}
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Loop risk.</strong> <code>wp_update_post()</code> triggers another save. On WordPress's own <code>save_post</code> hook this code would call itself forever; on <code>acf/save_post</code> current ACF and SCF stop the second run, but do not rely on that. Unhook with <code>remove_action()</code> before updating and re-hook after.</li>
<li><strong>Wrong array key.</strong> <code>$_POST['acf']</code> is keyed by field <em>key</em> (<code>field_harbor_testimonial_name</code>), not by name. This reads an undefined index and sets an empty title. At priority 20 you can simply use <code>get_field()</code>.</li>
<li><strong>No post type check.</strong> It runs for every post, page, class and the options page (where <code>$post_id</code> is <code>'options'</code>), renaming things it should not touch.</li>
<li><strong>No empty check and no sanitizing.</strong> An empty name wipes the title; raw <code>$_POST</code> data goes straight into the database.</li>
<li><strong>Unprefixed function name.</strong> <code>update_title</code> can clash with a plugin and cause a fatal "cannot redeclare" error. Use the <code>harbor_</code> prefix and keep ACF hooks in <code>inc/acf-hooks.php</code>.</li>
</ol>

<p><strong>Fixed version:</strong> the <code>harbor_testimonial_title()</code> function in section 3 of this lesson, hooked at priority 20.</p>
corrected (core lines)

````php
function harbor_testimonial_title( $post_id ) {
	if ( 'testimonial' !== get_post_type( $post_id ) ) {
		return;
	}
	$name = get_field( 'testimonial_name', $post_id );
	if ( ! $name ) {
		return;
	}
	remove_action( 'acf/save_post', 'harbor_testimonial_title', 20 );
	wp_update_post( array( 'ID' => $post_id, 'post_title' => sanitize_text_field( $name ) ) );
	add_action( 'acf/save_post', 'harbor_testimonial_title', 20 );
}
add_action( 'acf/save_post', 'harbor_testimonial_title', 20 );
````

</details>

## Debug it

Find the cause before you open the answer.

**What you see:** The total you work out on save is always one save behind.

````php
add_action( 'acf/save_post', 'harbor_total', 5 );
function harbor_total( $post_id ) {
	echo 'total uses ' . get_field( 'seats', $post_id );
}
````

<details><summary>Show the fix</summary>

ACF writes the new values at priority 10 of `acf/save_post`. Before that, you read the old ones.

````php
add_action( 'acf/save_post', 'harbor_total', 20 ); // after ACF has saved, at 10
function harbor_total( $post_id ) {
	echo 'total uses ' . get_field( 'seats', $post_id );
}
````

</details>

## Common mistakes

<ul>
<li><b>Not returning the value from a filter.</b> A <code>load_field</code> or <code>format_value</code> function without <code>return</code> gives ACF <code>null</code>: the field vanishes or the value is empty.</li>
<li><b>Forgetting the argument count.</b> <code>validate_value</code> needs <code>10, 4</code> and <code>format_value</code> needs <code>10, 3</code> in <code>add_filter()</code>, or your function gets fewer arguments than it declares.</li>
<li><b>Returning false instead of a message.</b> A string tells the editor what is wrong. A bare <code>false</code> leaves them guessing.</li>
<li><b>Reading values at the wrong priority.</b> Below 10, <code>get_field()</code> still returns the old value. Use 20 to react to the saved data.</li>
</ul>

## Self-check

<details><summary>How do you make acf/validate_value fail, and what does the editor see?</summary>
Return a string. ACF treats any string as an error message, shows it next to the field and does not save. Returning the incoming <code>$valid</code> (normally <code>true</code>) lets the value through.
</details>

<details><summary>Why priority 20 on acf/save_post?</summary>
ACF itself saves the submitted values at priority 10. Your function at 20 runs afterwards, so <code>get_field()</code> returns the values that were just saved.
</details>

<details><summary>Explain the infinite loop in one or two sentences.</summary>
<code>wp_update_post()</code> inside a save hook starts a new save, which can fire the same hook again, which runs your function again, forever. It always happens on <code>save_post</code>; current ACF and SCF stop the second run on <code>acf/save_post</code>. Removing your hook before the update and adding it back after makes the code safe in both cases.
</details>

<details><summary>When is the key variant better than the name variant?</summary>
When the same field name is used in more than one place (Harbor uses <code>hero_heading</code> in a flexible layout and in a block). A field key is unique on the site, so <code>/key=</code> can only hit the one field you mean.
</details>

## Tasks

<ul>
<li>
Change <code>schedule_room</code> to a Select and fill its choices from <code>harbor_rooms()</code> with <code>acf/load_field</code>.
</li>
<li>
Validate <code>site_phone</code> and see your own error message on the Theme Settings page.
</li>
<li>
Set the testimonial title from <code>testimonial_name</code> at priority 20 without a loop.
</li>
<li>
Add rating validation (1 to 5) on your own.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> Room choices come from one PHP list, bad phone numbers and ratings are rejected with clear messages, testimonial titles fill themselves, and you can explain the save order (before 10, ACF at 10, after at 20) and the infinite loop.</p></blockquote>

I finished Lesson 21
