---
title: "Field design for editors, and field groups as code"
description: "Make the edit screens easy for staff, then move every field group into Local JSON files with the course keys and commit them."
order: 9
section: "Phase 1: ACF fundamentals"
minutes: 13
level: "Beginner"
---

<em>35 min &middot; Learn</em> <b>Editor UX and storage</b> Field settings for editors, Local JSON, PHP registration.

<em>55 min &middot; Guided</em> <b>Build with the steps</b> Event and testimonial groups, acf-json with course keys.

<em>35 min &middot; Alone</em> <b>Build without help</b> Improve every field's instructions and defaults.

<em>25 min &middot; Check</em> <b>AI check and self-check</b> Review an AI PHP registration.

<strong>You know this from HTML, CSS and JS</strong>

<p>Good field design is good form design, which you know: clear labels, hint text, required marks, sensible defaults, and inputs that appear only when they are needed. Local JSON is the field definitions saved as files in the theme, in Git, like a <code>package.json</code> or a design tokens file. The configuration travels with the code.</p>

<strong>You know this from Elementor</strong>

<p>In Elementor you can export a saved template as a <code>.json</code> file and import it on another site. Local JSON is the same idea for field groups, but automatic: every time you save a field group in the admin, the engine writes it to a <code>.json</code> file in your theme. Those files travel with the theme through Git, so the staging and live sites get the same fields without anyone rebuilding them by hand.</p>

## Learn

## 1 Design fields for the people who fill them in

<p>A field group is a user interface. Staff use it every week. Every field has settings that make it easier to fill in correctly:</p>

<table>
<thead><tr><th>Setting</th><th>What it does</th><th>Harbor example</th></tr></thead>
<tbody>
<tr><td>Instructions</td><td>Help text under the label</td><td><code>trainer_photo</code>: "Square photo, at least 800 x 800 pixels. Add alt text in the media library."</td></tr>
<tr><td>Required</td><td>The post cannot be saved without a value</td><td><code>trainer_role</code>, <code>testimonial_quote</code> (spec)</td></tr>
<tr><td>Default Value</td><td>Pre-filled for new posts</td><td><code>class_level</code>: beginner; <code>class_duration</code>: 45</td></tr>
<tr><td>Placeholder Text</td><td>Grey example text inside an empty input</td><td><code>trainer_instagram</code>: https://instagram.com/username</td></tr>
<tr><td>Minimum / Maximum Value</td><td>Number limits, checked on save</td><td><code>testimonial_rating</code>: 1 to 5</td></tr>
<tr><td>Append</td><td>Text after a number input</td><td><code>class_duration</code>: "minutes"</td></tr>
<tr><td>Conditional Logic</td><td>Show a field only when another field has a certain value</td><td>See below</td></tr>
</tbody>
</table>

<p><strong>Conditional logic</strong> hides fields that do not apply. The clearest Harbor case comes in Phase 2: the announcement bar group <code>site_announcement</code> has an <code>enabled</code> switch, and its <code>text</code> and <code>link</code> fields show only when <code>enabled</code> is on. A hidden field keeps any value it already had, so templates must still check the switch, not just the text.</p>

<p><strong>Group field.</strong> A Group field bundles sub fields under one name and returns them as an array: <code>get_field( 'site_announcement' )</code> returns <code>array( 'enabled' =&gt; true, 'text' =&gt; '...', 'link' =&gt; array(...) )</code>. In the database each sub field is saved under the parent name plus the sub field name, for example <code>site_announcement_text</code>. The first group field Harbor uses is <code>site_announcement</code>, which needs an options page (Phase 2), so you will build it there. Do not add extra groups to the class or event field groups: the spec is the contract the later lessons rely on.</p>

<blockquote>

<p><strong>Where the settings live</strong> In the field editor, settings are spread over tabs (General, Validation, Presentation, Conditional Logic). Required and Minimum/Maximum are on Validation; Instructions, Placeholder and Append on Presentation. If you cannot find a setting, check the other tabs.</p></blockquote>

## 2 Local JSON: field groups as files

<p>Until now you have ignored the files the engine has been writing to <code>acf-json/</code> since Lesson 6. Without them, field groups live only in the database. That causes real problems: you cannot see changes in Git, you cannot roll back a broken change, and every other copy of the site (a colleague's laptop, staging, live) has to rebuild them by hand.</p>

<p><strong>Local JSON</strong> fixes this. When a folder named <code>acf-json</code> exists in the active theme, the engine writes a JSON file there each time you save a field group (and post types, taxonomies and options pages made in its UI). Files are named after the group key, for example <code>group_harbor_trainer.json</code>. On page load the engine reads the files, which also saves database queries. The Harbor starter theme already has the folder.</p>

wp-content/themes/harbor/acf-json/group_harbor_testimonial.json (shortened: real files contain every setting)


````json
{
	"key": "group_harbor_testimonial",
	"title": "Testimonial",
	"fields": [
		{
			"key": "field_harbor_testimonial_quote",
			"label": "Quote",
			"name": "testimonial_quote",
			"type": "textarea",
			"required": 1,
			"new_lines": ""
		},
		{
			"key": "field_harbor_testimonial_name",
			"label": "Member name",
			"name": "testimonial_name",
			"type": "text"
		},
		{
			"key": "field_harbor_testimonial_rating",
			"label": "Rating",
			"name": "testimonial_rating",
			"type": "number",
			"min": 1,
			"max": 5
		}
	],
	"location": [
		[
			{
				"param": "post_type",
				"operator": "==",
				"value": "testimonial"
			}
		]
	]
}
````


<p><strong>Sync.</strong> When the engine finds a JSON file that is newer than the database copy, or a group that is not in the database at all, it shows a "Sync available" tab above the Field Groups list. Selecting a group there and syncing imports the file into the database so you can edit it in the admin again. Typical flow: you change a group on your laptop, commit the JSON, pull on staging, and staging shows "Sync available".</p>

<p>The save location is the theme's <code>acf-json</code> folder by default. If you ever need another folder, the engine has the filters <code>acf/settings/save_json</code> and <code>acf/settings/load_json</code>. Harbor uses the default, so <code>inc/acf-setup.php</code> needs no change for Local JSON yet. Make sure the web server can write to the folder.</p>

## 3 The other option: register field groups in PHP

<p>You can also define a field group entirely in PHP with <code>acf_add_local_field_group()</code>. The group then exists only in code and is not editable in the admin. Call it on the <code>acf/include_fields</code> action: the engine fires it during initialisation for exactly this purpose, and it only fires when an engine is active, so no <code>function_exists()</code> check is needed. (The ACF "Register fields via PHP" page uses <code>acf/init</code>, which also works.) Group keys must start with <code>group_</code> and field keys with <code>field_</code>, and every key must be unique.</p>

wp-content/themes/harbor/inc/acf/group-harbor-testimonial.php (comparison only, do not load it next to the JSON)


````php
<?php
/**
 * Testimonial fields, registered in PHP.
 *
 * @package Harbor
 */

function harbor_register_testimonial_fields() {
	acf_add_local_field_group(
		array(
			'key'      => 'group_harbor_testimonial',
			'title'    => __( 'Testimonial', 'harbor' ),
			'fields'   => array(
				array(
					'key'          => 'field_harbor_testimonial_quote',
					'label'        => __( 'Quote', 'harbor' ),
					'name'         => 'testimonial_quote',
					'type'         => 'textarea',
					'required'     => 1,
					'new_lines'    => '',
					'instructions' => __( 'The member\'s words, without quotation marks.', 'harbor' ),
				),
				array(
					'key'   => 'field_harbor_testimonial_name',
					'label' => __( 'Member name', 'harbor' ),
					'name'  => 'testimonial_name',
					'type'  => 'text',
				),
				array(
					'key'           => 'field_harbor_testimonial_rating',
					'label'         => __( 'Rating', 'harbor' ),
					'name'          => 'testimonial_rating',
					'type'          => 'number',
					'min'           => 1,
					'max'           => 5,
					'step'          => 1,
					'default_value' => 5,
				),
			),
			'location' => array(
				array(
					array(
						'param'    => 'post_type',
						'operator' => '==',
						'value'    => 'testimonial',
					),
				),
			),
		)
	);
}
add_action( 'acf/include_fields', 'harbor_register_testimonial_fields' );
````


<p>The <code>location</code> array has two levels of nesting: the outer array holds "or" groups, each inner array holds rules that must all match ("and").</p>

<table>
<thead><tr><th></th><th>Local JSON</th><th>PHP registration</th></tr></thead>
<tbody>
<tr><td>Edit in the admin</td><td>Yes (after sync)</td><td>No</td></tr>
<tr><td>Version control</td><td>Yes, files in <code>acf-json/</code></td><td>Yes, files in <code>inc/acf/</code></td></tr>
<tr><td>Translatable labels</td><td>No (plain strings in JSON)</td><td>Yes, with <code>__()</code></td></tr>
<tr><td>Logic (labels or choices built in code)</td><td>No</td><td>Yes</td></tr>
<tr><td>Best for</td><td>Site projects where developers build fields in the UI</td><td>Plugins, or themes where nobody should edit fields</td></tr>
</tbody>
</table>

<p><strong>The course uses Local JSON from now on.</strong> It keeps the admin field editor, which you need to learn, and gives you files in Git. Never define the same group both ways: two definitions with the same key override each other and you will edit one while the site uses the other.</p>

## Build it on Harbor Fitness

<ol>
<li>Commit your current theme to Git so you can compare before and after.</li>
<li>Create the two remaining Phase 1 groups in <strong>ACF &rsaquo; Field Groups &rsaquo; Add New</strong>. "Event details", location Post Type is equal to Event: <code>event_date</code> (Date Picker, Return Format Custom <code>Ymd</code>), <code>event_location</code> (Text), <code>event_price</code> (Number), <code>event_link</code> (Link, Return Format "Link Array"). "Testimonial", location Post Type is equal to Testimonial: <code>testimonial_quote</code> (Text Area, Required, New Lines "No Formatting"), <code>testimonial_name</code> (Text), <code>testimonial_rating</code> (Number, Minimum 1, Maximum 5).</li>
<li>Add editor help: instructions on <code>trainer_photo</code> and <code>class_image</code>, default value beginner on <code>class_level</code>, default 45 and append "minutes" on <code>class_duration</code>, placeholder on <code>trainer_instagram</code>. Save each group.</li>
<li>Check <code>wp-content/themes/harbor/acf-json/</code>: there are now four JSON files with generated names like <code>group_6702a1c4e93b1.json</code>. If the folder stays empty, check that the server can write to it.</li>
<li>Give the groups the course keys. Open each file in your editor and replace the group <code>"key"</code> with the spec key (<code>group_harbor_trainer</code>, <code>group_harbor_class</code>, <code>group_harbor_event</code>, <code>group_harbor_testimonial</code>) and every field <code>"key"</code> with <code>field_harbor_</code> plus the field name (for example <code>field_harbor_trainer_role</code>). Rename each file to its new group key, for example <code>group_harbor_trainer.json</code>. Change only keys; leave names and settings alone.</li>
<li>Go to <strong>ACF &rsaquo; Field Groups</strong>. The four old groups are still in the database with the old keys. Move those four to the Trash so each field appears only once. A "Sync available" tab now shows the four groups from your edited files. Select all four and sync them.</li>
<li>Open each trainer and class and click <strong>Update</strong> without changing anything. This rewrites the reference rows (<code>_trainer_role</code> and so on) to the new keys. Check one in the database: <code>_trainer_role</code> now holds <code>field_harbor_trainer_role</code>. This is why keys matter: until you update, those rows point at definitions that no longer exist.</li>
<li>View a trainer and a class page: everything still displays. Run <code>git status</code>: the four JSON files are new. Commit them with a message like "Field groups as Local JSON with course keys".</li>
<li>Prove the round trip: change an instruction text in the admin, save, and run <code>git diff</code>. Only that line and the <code>"modified"</code> timestamp changed.</li>
</ol>

<p><strong>On your own:</strong> go through every field in the four groups and ask "would a new receptionist fill this in correctly without asking me?" Add instructions where the answer is no. Commit the result and read the diff before committing.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Register a testimonial field group with quote, name and a 1 to 5 rating in PHP for my theme. We already have it in acf-json.</p>

AI answer


````php
<?php
// functions.php
if ( function_exists( 'acf_add_local_field_group' ) ) {
	acf_add_local_field_group( array(
		'key'    => 'group_testimonial',
		'title'  => 'Testimonial',
		'fields' => array(
			array( 'key' => 'field_quote', 'label' => 'Quote', 'name' => 'quote', 'type' => 'textarea' ),
			array( 'key' => 'field_name', 'label' => 'Name', 'name' => 'testimonial_name', 'type' => 'text' ),
			array( 'key' => 'field_rating', 'label' => 'Rating', 'name' => 'testimonial_rating', 'type' => 'number' ),
		),
		'location' => array(
			array(
				array( 'param' => 'post_type', 'operator' => '==', 'value' => 'testimonials' ),
			),
		),
	) );
}
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Defined twice.</strong> The prompt says the group is already in <code>acf-json</code>. A second definition in PHP means two groups (or, with the same key, one silently overriding the other). Pick one storage method; the course uses Local JSON.</li>
<li><strong>Field name does not match the spec.</strong> <code>quote</code> should be <code>testimonial_quote</code>. Existing values saved under <code>testimonial_quote</code> would look empty, and templates that use the spec name break.</li>
<li><strong>Generic keys.</strong> <code>field_name</code> and <code>field_quote</code> are likely to collide with other groups; the course keys are <code>field_harbor_testimonial_quote</code> and so on.</li>
<li><strong>Missing validation from the spec.</strong> The quote is required and the rating is limited to 1 to 5, but the code has no <code>required</code>, <code>min</code> or <code>max</code>, so editors can save a rating of 50.</li>
<li><strong>Wrong post type and timing.</strong> The post type is <code>testimonial</code>, not <code>testimonials</code>, so the group never appears. And the call runs when <code>functions.php</code> loads instead of on <code>acf/include_fields</code>; the ACF docs register local groups on <code>acf/init</code> or <code>acf/include_fields</code>, not when a file loads.</li>
</ol>

<p><strong>Fixed version:</strong> if you really want PHP, use <code>harbor_register_testimonial_fields()</code> from section 3, hooked to <code>acf/include_fields</code>, and delete <code>acf-json/group_harbor_testimonial.json</code> so only one definition exists. For Harbor, keep the JSON and add nothing to <code>functions.php</code>.</p>
</details>

## Common mistakes

<ul>
<li><b>acf-json not writable.</b> The engine cannot save files and nothing tells you loudly. After saving a group, always check the file appears.</li>
<li><b>Forgetting to sync on another site.</b> The files load, but the admin editor still shows the old database version. Sync when "Sync available" appears, before editing.</li>
<li><b>Editing keys after content exists without re-saving posts.</b> Reference rows keep the old keys. Update the posts (or only change keys before real content exists).</li>
<li><b>Hiding a field with conditional logic and trusting it in the template.</b> A hidden field can still hold an old value. Check the controlling field too.</li>
</ul>

## Self-check

<details><summary>What does Local JSON do when you save a field group in the admin?</summary>
It writes the whole group to a JSON file in the theme's <code>acf-json</code> folder, named after the group key. The engine also loads groups from those files on page load.
</details>

<details><summary>When does the "Sync available" tab appear, and what does syncing do?</summary>
When a JSON file contains a group that is newer than the database copy or not in the database at all. Syncing imports the file into the database so the group can be edited in the admin.
</details>

<details><summary>Why does acf_add_local_field_group() on acf/include_fields not need a function_exists() check?</summary>
The engine fires <code>acf/include_fields</code> itself. If no engine is active, the action never fires, so the function is never called.
</details>

<details><summary>Name two reasons to choose PHP registration over Local JSON.</summary>
Labels can be translated with <code>__()</code>, and settings can be built with code (for example choices from a list). It also stops anyone editing the fields in the admin, which suits plugins.
</details>

<details><summary>After you changed the field keys, why did you click Update on every trainer?</summary>
Each value has a reference row (<code>_trainer_role</code>) holding the field key. Updating rewrites those rows with the new keys, so the engine finds the right field definition for every value.
</details>

## Tasks

<ul>
<li>
Event and testimonial groups exist with spec names, return formats and validation.
</li>
<li>
<code>acf-json/</code> holds <code>group_harbor_trainer.json</code>, <code>group_harbor_class.json</code>, <code>group_harbor_event.json</code> and <code>group_harbor_testimonial.json</code> with <code>field_harbor_</code> keys.
</li>
<li>
The reference rows of your trainers and classes hold the new keys.
</li>
<li>
Every field a new editor could misunderstand has instructions, a placeholder or a default.
</li>
<li>
The JSON files are committed to Git.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> A fresh copy of the theme on another site shows all four groups under "Sync available", and you can explain when you would choose PHP instead.</p></blockquote>

I finished Lesson 9
