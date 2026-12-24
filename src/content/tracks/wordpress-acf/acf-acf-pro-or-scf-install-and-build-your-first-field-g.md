---
title: "ACF, ACF PRO or SCF: install and build your first field group"
description: "Pick one engine, install it, and create the trainer field group so you can see exactly what it stores."
order: 6
section: "Phase 1: ACF fundamentals"
minutes: 15
level: "Beginner"
---

<em>30 min &middot; Learn</em> <b>Engines and storage</b> The three engines, the one-engine rule, label vs name vs key, postmeta rows.

<em>50 min &middot; Guided</em> <b>Build with the steps</b> Install an engine, create group_harbor_trainer, add the engine check to inc/acf-setup.php.

<em>45 min &middot; Alone</em> <b>Build without help</b> Fill in three trainers and find every row they created in the database.

<em>25 min &middot; Check</em> <b>AI check and self-check</b> Review an AI field group setup and answer the questions.

<strong>You know this from HTML, CSS and JS</strong>

<p>A field group is a form that you design for the editor. Each field is an input, and the <strong>field name</strong> does the job of the <code>name</code> attribute: it is the key the value is saved under. You are taking the text that was hard-coded in your HTML and giving each piece its own labelled input.</p>

<strong>You know this from Elementor</strong>

<p>An Elementor widget comes with controls: the Heading widget has a Title box, a Link box and a size dropdown. Elementor's developers decided those controls, and you fill them in. With ACF you are now the one who decides the controls. You build a form (a field group) once, and Harbor staff fill it in for every trainer. The difference: in Elementor the values are saved inside the page's own Elementor layout data, mixed with the design. ACF saves each value as its own database row, separate from the design, and your PHP template decides how it looks. (Elementor Pro can also read ACF fields through dynamic tags, but this course prints them with PHP.)</p>

## Learn

## 1 Three engines, one API

<p>A <strong>custom fields engine</strong> is the plugin that adds the field group editor to the admin and the PHP functions (like <code>get_field()</code>) that read values. This course calls them engines because you only ever run one, and your theme code talks to whichever one is active.</p>

<table>
<thead><tr><th>Engine</th><th>Where it comes from</th><th>What you get</th></tr></thead>
<tbody>
<tr><td>ACF (free)
free
</td><td>WordPress.org plugin directory</td><td>Field groups, basic fields, choice and relational fields, Local JSON, post types and taxonomies UI. No Repeater, Flexible Content, Clone, Gallery, options pages or ACF blocks.</td></tr>
<tr><td>ACF PRO
paid
</td><td>Paid licence; you download a zip from the vendor</td><td>Everything in ACF free plus Repeater, Flexible Content, Clone, Gallery, options pages and ACF blocks.</td></tr>
<tr><td>SCF (Secure Custom Fields)
free
</td><td>WordPress.org plugin, slug <code>secure-custom-fields</code>, maintained by WordPress.org; a fork (a copy that continues separately) of ACF</td><td>The same functions as ACF (<code>get_field</code>, <code>the_field</code>, <code>have_rows</code>, <code>acf_add_local_field_group</code> and more) and the PRO-level features: Repeater, Flexible Content, Clone, Gallery, options pages, blocks.</td></tr>
</tbody>
</table>

<p>Because SCF keeps the ACF function names, every code sample in this course runs on all three engines, as long as the feature exists in the engine you picked. Phase 1 only uses features that all three have.</p>

<blockquote>

<p><strong>The one-engine rule</strong> Never run two engines at the same time. They define the same PHP functions, and PHP cannot have two functions with the same name. SCF's WordPress.org listing says installing it deactivates ACF and ACF PRO. If you switch engines later, deactivate the old one first. Your field groups and values stay in the database, because both engines read the same data.</p></blockquote>

<p>Which one should you pick? For this course: <strong>SCF</strong> if you want every feature for free, <strong>ACF PRO</strong> if you or your employer already have a licence, <strong>ACF free</strong> if you only want to try Phase 1 and decide later. From Phase 2 you need ACF PRO or SCF.</p>

## 2 Field groups, location rules, and the three names of a field

<p>A <strong>field group</strong> is a set of fields that appear together on an edit screen. A <strong>location rule</strong> decides where the group appears. For trainers the rule is "Post Type is equal to Trainer": the group shows on the edit screen of every trainer and nowhere else.</p>

<p>Every field has three identifiers. Mixing them up is the most common beginner bug.</p>

<table>
<thead><tr><th>Identifier</th><th>Example</th><th>Who sees it</th><th>What it is for</th></tr></thead>
<tbody>
<tr><td>Field label</td><td>Role</td><td>Editors, on the edit screen</td><td>Human text. You can change it any time without breaking anything.</td></tr>
<tr><td>Field name</td><td><code>trainer_role</code></td><td>Developers, in templates</td><td>The meta key in the database. <code>get_field( 'trainer_role' )</code> uses it. Changing it after content exists "loses" the old values (they stay under the old name).</td></tr>
<tr><td>Field key</td><td><code>field_harbor_trainer_role</code></td><td>The engine itself</td><td>A unique ID for the field definition. The engine uses it to find the field's settings (type, return format) for a stored value.</td></tr>
</tbody>
</table>

<p>The course naming rules come from <code>PROJECT-SPEC.md</code>: field names are <code>snake_case</code> and start with what they belong to (<code>trainer_</code>, <code>class_</code>). Field keys are <code>field_harbor_&lt;field_name&gt;</code>, group keys are <code>group_harbor_&lt;name&gt;</code>.</p>

<blockquote>

<p><strong>Keys made in the admin</strong> When you create a field in the admin, the engine generates a random key such as <code>field_6702a1c4e93b1</code>. You cannot type your own key in the field editor. That is fine for now. In Lesson 9 you move the field groups into Local JSON files and give them the course keys (<code>field_harbor_trainer_role</code> and so on).</p></blockquote>

## 3 What is stored when an editor saves a trainer

<p>Custom field values live in the <code>wp_postmeta</code> table (Lesson 5): one row per value, with the post ID, a meta key and a meta value. For each field the engine saves <strong>two</strong> rows. Say trainer "Maya Lopez" has post ID 42:</p>

<table>
<thead><tr><th>post_id</th><th>meta_key</th><th>meta_value</th></tr></thead>
<tbody>
<tr><td>42</td><td><code>trainer_role</code></td><td>Head coach</td></tr>
<tr><td>42</td><td><code>_trainer_role</code></td><td><code>field_harbor_trainer_role</code> (until Lesson 9: a generated key)</td></tr>
</tbody>
</table>

<p>The first row is the value. The second row, with an underscore in front of the name, is a <strong>reference</strong>: it records which field definition produced the value. Why does that matter? A value on its own is just text, such as <code>123</code>. Only the field definition knows whether <code>123</code> is a number, an image ID that should become an image, or a post ID. When you call <code>get_field()</code>, the engine reads the reference row, loads that field's settings and formats the value. The reference also lets the engine tell apart two fields that share a name in different groups, and the ACF docs tell you to use the field key (not the name) when you save a value with <code>update_field()</code> for a post that has no value yet, because without the reference row there is nothing to connect the name to a definition.</p>

wp-content/themes/harbor/single.php (inside the loop; temporary test, remove afterwards)


````php
<?php
// Raw value, straight from wp_postmeta. No formatting.
$raw = get_post_meta( get_the_ID(), 'trainer_specialties', true );

// Same value, read through the engine. It uses the _trainer_specialties
// reference row to find the field settings and format the value.
$formatted = get_field( 'trainer_specialties' );

var_dump( $raw, $formatted ); // Print both into the page to compare them.
````


<p>Line by line: <code>get_post_meta()</code> is a WordPress core function. The third argument <code>true</code> means "give me one value, not an array of all rows with this key". <code>get_field()</code> is the engine function. Without a second argument it reads from the current post in the Loop. For a text field such as <code>trainer_role</code> both return the same string. For the checkbox they differ: <code>get_post_meta()</code> gives the stored values (<code>strength</code>, <code>mobility</code>), while <code>get_field()</code> gives what the field's return format says, here the labels (<code>Strength</code>, <code>Mobility</code>). The same is true for an image field: raw ID from one, the return format from the other (Lesson 7). You run this test in the Build steps below.</p>

<p>Field groups you build in the admin are also stored in the database, as posts of the internal post types <code>acf-field-group</code> and <code>acf-field</code>. That is the copy the admin editor works on. Because the starter theme contains an <code>acf-json</code> folder, the engine also wrote a JSON file when you saved. Lesson 9 explains those files and uses them.</p>

## 4 The engine check in inc/acf-setup.php

<p>Your theme now depends on a plugin. If someone deactivates it, every template that calls <code>get_field()</code> stops with a fatal error ("Call to undefined function"). The first defence is to tell administrators clearly. <code>functions.php</code> already loads <code>inc/acf-setup.php</code> when the file exists.</p>

wp-content/themes/harbor/inc/acf-setup.php


````php
<?php
/**
 * Custom fields engine setup.
 *
 * @package Harbor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Warn administrators when no custom fields engine is active.
 *
 * ACF, ACF PRO and SCF all define get_field(), so one check covers all three.
 */
function harbor_engine_missing_notice() {
	if ( function_exists( 'get_field' ) ) {
		return;
	}
	if ( ! current_user_can( 'activate_plugins' ) ) {
		return;
	}
	printf(
		'<div class="notice notice-warning"><p>%s</p></div>',
		esc_html__( 'Harbor needs a custom fields plugin. Activate ACF, ACF PRO or Secure Custom Fields (only one of them).', 'harbor' )
	);
}
add_action( 'admin_notices', 'harbor_engine_missing_notice' );
````


<ul>
<li><code>function_exists( 'get_field' )</code> returns true when an engine has loaded. All three engines define this function, so you do not need to know which one is active.</li>
<li><code>current_user_can( 'activate_plugins' )</code> limits the notice to people who can fix the problem. Editors do not need to see it.</li>
<li><code>admin_notices</code> is the core hook that prints messages at the top of admin screens. By the time it runs, all plugins have loaded, so the check is reliable.</li>
<li><code>esc_html__()</code> translates the text (text domain <code>harbor</code>) and escapes it for HTML in one step.</li>
</ul>

<p>The second defence, a guard inside each template, comes in Lesson 7.</p>

## Build it on Harbor Fitness

<ol>
<li>Choose your engine. Go to <strong>Plugins &rsaquo; Add New Plugin</strong> and search for "Secure Custom Fields" (or "Advanced Custom Fields"), then Install and Activate. For ACF PRO, use <strong>Plugins &rsaquo; Add New Plugin &rsaquo; Upload Plugin</strong> with the zip from your account. Check <strong>Plugins</strong>: exactly one engine must be active.</li>
<li>Before adding the code, deactivate the engine for a moment, then replace the contents of <code>inc/acf-setup.php</code> with the code above. Reload any admin screen: the yellow notice appears. Reactivate the engine: the notice disappears.</li>
<li>Open the field group editor: <strong>ACF &rsaquo; Field Groups &rsaquo; Add New</strong>. With SCF the menu label can differ; look for the same "Field Groups" screen under the plugin's menu. Title the group "Trainer details".</li>
<li>Add the first field: label "Role", name <code>trainer_role</code>, type Text. On its <strong>Validation</strong> tab, turn on Required.</li>
<li>Add the other trainer fields from the spec, with these names exactly: <code>trainer_photo</code> (Image, Return Format "Image ID"), <code>trainer_bio</code> (Text Area, New Lines "No Formatting"), <code>trainer_specialties</code> (Checkbox, choices below, Return Format "Label"), <code>trainer_years</code> (Number), <code>trainer_instagram</code> (URL), <code>trainer_featured</code> (True / False, Stylized UI on). Checkbox choices go one per line as <code>value : Label</code>: <code>strength : Strength</code>, <code>mobility : Mobility</code>, <code>cardio : Cardio</code>, <code>nutrition : Nutrition</code>, <code>rehab : Rehab</code>.</li>
<li>Under <strong>Settings &rsaquo; Location Rules</strong> set "Post Type" "is equal to" "Trainer". Click <strong>Save Changes</strong>.</li>
<li>Go to <strong>Trainers &rsaquo; All Trainers</strong> and open the trainer "Maya Lopez" from Lesson 5 (or rename one of your three trainers). The fields appear below the title. Fill in every field: role "Head coach", a photo, a bio of two paragraphs, two specialties, years 8, an Instagram URL, and Featured on. Click <strong>Update</strong>.</li>
<li>See raw and formatted values side by side. Open <code>single.php</code> and add the test lines from section 3 above right after <code>the_post();</code> (PHP is already open there, so leave out the first <code>&lt;?php</code> line). Open Maya's page: the first dump shows the stored values (<code>strength</code>, <code>mobility</code>), the second shows the labels (<code>Strength</code>, <code>Mobility</code>). Remove the test lines.</li>
<li>Open your database tool and run <code>SELECT meta_key, meta_value FROM wp_postmeta WHERE post_id = 42;</code> using Maya's real post ID (shown in the edit screen URL as <code>post=42</code>). Find the <code>trainer_role</code> and <code>_trainer_role</code> pairs. Note that <code>trainer_specialties</code> is stored as a serialized array (a PHP array saved as text, starting with <code>a:2:{</code>).</li>
</ol>

<p><strong>On your own:</strong> fill in the fields of your other two trainers, one with no photo and no Instagram link. In the database, compare which rows exist for an empty field. Then rename the field label "Role" to "Job title" and confirm that nothing changes in the database.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>My theme uses ACF. Add a trainer field group with a role field in PHP, and show an admin warning if ACF is not installed.</p>

AI answer


````php
<?php
// functions.php
add_action( 'admin_notices', function () {
	if ( ! class_exists( 'ACF' ) ) {
		echo '<div class="notice notice-error"><p>' . __( 'Please install ACF!', 'harbor' ) . '</p></div>';
	}
} );

acf_add_local_field_group( array(
	'key'      => 'group_1',
	'title'    => 'Trainer',
	'fields'   => array(
		array(
			'key'   => 'field_1',
			'label' => 'Role',
			'name'  => 'role',
			'type'  => 'text',
		),
	),
	'location' => array(
		array(
			array(
				'param'    => 'post_type',
				'operator' => '==',
				'value'    => 'trainers',
			),
		),
	),
) );
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Fatal error without an engine.</strong> <code>acf_add_local_field_group()</code> is called directly when <code>functions.php</code> loads. If no engine is active, PHP stops with "Call to undefined function" and the admin notice never gets a chance to show. Register groups on an engine hook (Lesson 9) so the code only runs when the engine exists.</li>
<li><strong>Generic keys.</strong> <code>group_1</code> and <code>field_1</code> are not unique across a site. The ACF docs say a group or field added later with the same key overrides the earlier one. Use <code>group_harbor_trainer</code> and <code>field_harbor_trainer_role</code>.</li>
<li><strong>Unprefixed field name.</strong> <code>role</code> can collide with other plugins' meta keys and breaks the spec. The name is <code>trainer_role</code>.</li>
<li><strong>Wrong post type slug.</strong> The location value <code>trainers</code> is the archive URL, not the post type. The post type is <code>trainer</code>, so the group never appears.</li>
<li><strong>Unescaped notice for everyone.</strong> <code>__()</code> output is echoed without escaping, and every logged-in user sees it, including editors who cannot install plugins. Use <code>esc_html__()</code> and a <code>current_user_can( 'activate_plugins' )</code> check. (Checking <code>class_exists( 'ACF' )</code> also works for SCF in practice, but <code>function_exists( 'get_field' )</code> tests exactly what the templates need.)</li>
</ol>

<p><strong>Fixed version:</strong> the notice is the <code>harbor_engine_missing_notice()</code> function from section 4 above. The group registration, done safely, is shown in Lesson 9:</p>
corrected (registration part, see Lesson 9 for the full group)

````php
<?php
function harbor_register_trainer_fields() {
	acf_add_local_field_group(
		array(
			'key'      => 'group_harbor_trainer',
			'title'    => __( 'Trainer details', 'harbor' ),
			'fields'   => array(
				array(
					'key'      => 'field_harbor_trainer_role',
					'label'    => __( 'Role', 'harbor' ),
					'name'     => 'trainer_role',
					'type'     => 'text',
					'required' => 1,
				),
			),
			'location' => array(
				array(
					array(
						'param'    => 'post_type',
						'operator' => '==',
						'value'    => 'trainer',
					),
				),
			),
		)
	);
}
// Runs only when an engine is active, so no fatal error without one.
add_action( 'acf/include_fields', 'harbor_register_trainer_fields' );
````

</details>

## Common mistakes

<ul>
<li><b>Two engines active.</b> Installing ACF PRO on a site that already runs ACF free or SCF. Deactivate one before activating the other; the values in the database stay.</li>
<li><b>Using the label in code.</b> <code>get_field( 'Role' )</code> returns nothing. Code always uses the field name, <code>trainer_role</code>.</li>
<li><b>Renaming a field name after content exists.</b> The old values stay under the old meta key, so the field looks empty. Decide names before editors start, and follow the spec.</li>
<li><b>Location rule on the wrong post type.</b> Choosing "Post" instead of "Trainer" puts the group on blog posts. If fields do not appear, check the location rule first.</li>
</ul>

## Self-check

<details><summary>Why should you never run ACF and SCF at the same time?</summary>
They define the same PHP functions, such as <code>get_field()</code>. PHP cannot declare a function twice, so you get errors or one plugin silently replacing the other. SCF's own listing says installing it deactivates ACF and ACF PRO.
</details>

<details><summary>What is the difference between a field's name and its key?</summary>
The name (<code>trainer_role</code>) is the meta key the value is saved under and what you pass to <code>get_field()</code>. The key (<code>field_harbor_trainer_role</code>) is the unique ID of the field definition. The engine stores it in the <code>_trainer_role</code> row so it can find the field's settings for that value.
</details>

<details><summary>A trainer has a role saved. How many wp_postmeta rows does that create, and what is in each?</summary>
Two. <code>trainer_role</code> holds the value, for example "Head coach". <code>_trainer_role</code> holds the field key, which points back to the field definition.
</details>

<details><summary>Why does the engine check use function_exists( 'get_field' ) instead of checking for one plugin's file?</summary>
All three engines define <code>get_field()</code>, and it is the function the templates actually call. One check covers ACF, ACF PRO and SCF without knowing which plugin folder is installed.
</details>

## Tasks

<ul>
<li>
Exactly one engine is active, and you can explain in one sentence why you picked it.
</li>
<li>
<code>inc/acf-setup.php</code> shows the notice when the engine is off and nothing when it is on.
</li>
<li>
The "Trainer details" group has all seven trainer fields with the spec names and appears only on trainers.
</li>
<li>
Three trainers are published with test data.
</li>
<li>
You found the value row and the reference row for <code>trainer_role</code> in the database.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can open the database, point to the two rows for one field, and explain what each row is for without notes.</p></blockquote>

I finished Lesson 6
