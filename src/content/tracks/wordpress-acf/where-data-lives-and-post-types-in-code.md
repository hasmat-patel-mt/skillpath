---
title: "Where data lives, and post types in code"
description: "Learn which database tables hold your content and register the Harbor post types and taxonomy in code."
order: 5
section: "Phase 0: WordPress under the hood"
minutes: 14
level: "Beginner"
---

<em>40 min &middot; Learn</em> <b>Tables and post types</b> wp_posts, wp_postmeta, options, terms, register_post_type.

<em>50 min &middot; Guided</em> <b>inc/post-types.php</b> Five post types and one taxonomy.

<em>40 min &middot; Alone</em> <b>Sample content</b> Add content and inspect it in the database.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> A post type answer with five problems.

<strong>You know this from HTML, CSS and JS</strong>

<p>In static HTML the content sits inside the markup. Here it moves out, into database rows. Think of a post type as a JSON array of objects that all have the same shape, such as <code>trainers.json</code>: each post is one object. A taxonomy is the list of categories you would otherwise put in a <code>data-category</code> attribute to filter cards.</p>

<strong>You know this from Elementor</strong>

<p>Elementor Pro's Loop Grid can list any custom post type, and Theme Builder can design its single and archive templates. But neither creates the post type: you need a plugin or code for that. Many Elementor sites use a plugin such as CPT UI. In this course the post types are registered in the theme's code, so the whole data structure is in files you can read, copy and keep in version control.</p>

## Learn

## 1 The tables that matter

<p>WordPress stores content in a MySQL or MariaDB database. The default table prefix is <code>wp_</code>, but your install may use another one. Five groups of tables matter for this course:</p>

<table>
<thead><tr><th>Table</th><th>What it stores</th><th>Harbor example</th></tr></thead>
<tbody>
<tr><td><code>wp_posts</code></td><td>One row per post of any type: pages, posts, menu items, attachments, your custom post types. Columns include <code>ID</code>, <code>post_title</code>, <code>post_content</code>, <code>post_status</code>, <code>post_name</code> (slug) and <code>post_type</code>.</td><td>The trainer "Maya Lopez" is a row with <code>post_type</code> <code>trainer</code>.</td></tr>
<tr><td><code>wp_postmeta</code></td><td>Extra values attached to a post: <code>post_id</code>, <code>meta_key</code>, <code>meta_value</code>. Many rows per post.</td><td>From Lesson 6: <code>trainer_role</code> = "Head coach" for Maya's ID.</td></tr>
<tr><td><code>wp_options</code></td><td>Site-wide settings: <code>option_name</code>, <code>option_value</code>, <code>autoload</code>.</td><td>Site title, active theme, permalink rules; in Phase 2 the Theme Settings values.</td></tr>
<tr><td><code>wp_terms</code>, <code>wp_term_taxonomy</code>, <code>wp_term_relationships</code></td><td>Terms (name and slug), which taxonomy each term belongs to, and which posts have which terms.</td><td>"Yoga" is a term in <code>class_type</code>, linked to the class posts.</td></tr>
<tr><td><code>wp_users</code>, <code>wp_usermeta</code></td><td>Accounts and their extra values.</td><td>Staff who edit the site.</td></tr>
</tbody>
</table>

<p><strong>Post meta</strong> is a key and a value attached to one post. It is how WordPress stores anything that is not a standard post column: the featured image ID (<code>_thumbnail_id</code>), Elementor's layout (<code>_elementor_data</code>), and from Lesson 6 your ACF fields. ACF and SCF save each field value under the field name, plus a second row whose key starts with an underscore and holds the field key, for example <code>_trainer_role</code> = <code>field_harbor_trainer_role</code>. That second row tells ACF which field definition the value belongs to.</p>

Database tool, SQL tab (read only, local site)


````text
-- Every post meta row of the post with ID 12.
SELECT meta_key, meta_value
FROM wp_postmeta
WHERE post_id = 12;
````


<p>In Local, the site's <strong>Database</strong> tab opens a database tool in the browser. Use it to look, not to edit: changing rows by hand skips WordPress's caches and checks. In PHP, you read the same data with <code>get_post_meta( 12, 'trainer_role', true )</code>; ACF's <code>get_field()</code> builds on this and also formats the value.</p>

## 2 Registering the Harbor post types

<p>A <strong>post type</strong> is a kind of content stored in <code>wp_posts</code>. Registering one with <code>register_post_type()</code> tells WordPress how it behaves: its admin menu, its URLs, which editing features it has. The registration is not stored in the database: the code runs on every request, on the <code>init</code> hook. If the code stops running (for example you switch theme), the posts remain in the database but are hidden.</p>

wp-content/themes/harbor/inc/post-types.php


````php
<?php
/**
 * Post types and taxonomy.
 *
 * @package Harbor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register the Harbor post types.
 */
function harbor_register_post_types() {
	register_post_type(
		'trainer',
		array(
			'labels'       => array(
				'name'          => __( 'Trainers', 'harbor' ),
				'singular_name' => __( 'Trainer', 'harbor' ),
				'add_new_item'  => __( 'Add New Trainer', 'harbor' ),
				'edit_item'     => __( 'Edit Trainer', 'harbor' ),
				'all_items'     => __( 'All Trainers', 'harbor' ),
			),
			'public'       => true,
			'has_archive'  => 'trainers',
			'rewrite'      => array( 'slug' => 'trainers', 'with_front' => false ),
			'supports'     => array( 'title', 'thumbnail', 'revisions' ),
			'menu_icon'    => 'dashicons-groups',
			'show_in_rest' => true,
		)
	);

	register_post_type(
		'fitness_class',
		array(
			'labels'       => array(
				'name'          => __( 'Classes', 'harbor' ),
				'singular_name' => __( 'Class', 'harbor' ),
				'add_new_item'  => __( 'Add New Class', 'harbor' ),
				'edit_item'     => __( 'Edit Class', 'harbor' ),
				'all_items'     => __( 'All Classes', 'harbor' ),
			),
			'public'       => true,
			'has_archive'  => 'classes',
			'rewrite'      => array( 'slug' => 'classes', 'with_front' => false ),
			'supports'     => array( 'title', 'thumbnail', 'excerpt', 'revisions' ),
			'menu_icon'    => 'dashicons-calendar-alt',
			'show_in_rest' => true,
		)
	);

	register_post_type(
		'event',
		array(
			'labels'       => array(
				'name'          => __( 'Events', 'harbor' ),
				'singular_name' => __( 'Event', 'harbor' ),
				'add_new_item'  => __( 'Add New Event', 'harbor' ),
				'edit_item'     => __( 'Edit Event', 'harbor' ),
				'all_items'     => __( 'All Events', 'harbor' ),
			),
			'public'       => true,
			'has_archive'  => 'events',
			'rewrite'      => array( 'slug' => 'events', 'with_front' => false ),
			'supports'     => array( 'title', 'revisions' ),
			'menu_icon'    => 'dashicons-tickets-alt',
			'show_in_rest' => true,
		)
	);

	register_post_type(
		'testimonial',
		array(
			'labels'             => array(
				'name'          => __( 'Testimonials', 'harbor' ),
				'singular_name' => __( 'Testimonial', 'harbor' ),
				'add_new_item'  => __( 'Add New Testimonial', 'harbor' ),
				'edit_item'     => __( 'Edit Testimonial', 'harbor' ),
			),
			'public'             => false, // No single pages or archive.
			'publicly_queryable' => false,
			'show_ui'            => true,  // But editable in the admin.
			'rewrite'            => false,
			'supports'           => array( 'title' ),
			'menu_icon'          => 'dashicons-format-quote',
			'show_in_rest'       => true,
		)
	);

	register_post_type(
		'enquiry',
		array(
			'labels'       => array(
				'name'          => __( 'Enquiries', 'harbor' ),
				'singular_name' => __( 'Enquiry', 'harbor' ),
				'edit_item'     => __( 'View Enquiry', 'harbor' ),
			),
			'public'       => false, // Private: personal data.
			'show_ui'      => true,
			'rewrite'      => false,
			'supports'     => array( 'title' ),
			'menu_icon'    => 'dashicons-email',
			'show_in_rest' => false, // Not exposed in the REST API.
		)
	);
}
add_action( 'init', 'harbor_register_post_types' );
````


<p>The first argument is the <strong>post type key</strong>: lowercase, at most 20 characters, and used in templates (<code>single-trainer.php</code>) and queries (<code>'post_type' =&gt; 'trainer'</code>). Never change it once content exists, because existing rows keep the old key.</p>

<ul>
<li><code>labels</code>: the texts in the admin menu and screens, translatable with the <code>harbor</code> text domain. Missing labels fall back to defaults such as "Add New Post", so give at least the ones above.</li>
<li><code>public</code>: a shortcut that sets several other settings at once (front-end URLs, admin UI, search, menus). For testimonials and enquiries, <code>public</code> is false and <code>show_ui</code> is set back to true, so staff can edit them but there are no pages on the site.</li>
<li><code>has_archive</code>: true or a slug. With <code>'trainers'</code>, the archive lives at <code>/trainers/</code> and uses <code>archive-trainer.php</code>.</li>
<li><code>rewrite</code>: the slug of single URLs (<code>/trainers/maya-lopez/</code>). <code>with_front</code> false ignores any prefix set in the permalink structure.</li>
<li><code>supports</code>: the editing features. None of these types includes <code>editor</code>: their content comes from fields in Phase 1, so the edit screen shows only the title, the featured image and, later, your fields.</li>
<li><code>show_in_rest</code>: makes the post type available in the WordPress REST API. It is also needed for the block editor (only for types that support <code>editor</code>). Enquiries stay out of it because they hold personal data.</li>
</ul>

## 3 The taxonomy, flushing permalinks, and why code

<p>A <strong>taxonomy</strong> is a way to group posts, like categories and tags. Harbor's <code>class_type</code> groups classes into Yoga, Strength and Cardio. Add this below the post types in the same file:</p>

wp-content/themes/harbor/inc/post-types.php


````php
/**
 * Register the class_type taxonomy.
 */
function harbor_register_taxonomies() {
	register_taxonomy(
		'class_type',
		array( 'fitness_class' ),
		array(
			'labels'            => array(
				'name'          => __( 'Class types', 'harbor' ),
				'singular_name' => __( 'Class type', 'harbor' ),
				'add_new_item'  => __( 'Add New Class Type', 'harbor' ),
			),
			'hierarchical'      => false,
			'public'            => true,
			'show_admin_column' => true,
			'show_in_rest'      => true,
			'rewrite'           => array( 'slug' => 'class-type', 'with_front' => false ),
		)
	);
}
add_action( 'init', 'harbor_register_taxonomies' );
````


<p><code>'class_type'</code> is the taxonomy key; the second argument lists the post types it applies to. <code>hierarchical</code> false makes it work like tags (no parent terms), as the spec requires. <code>show_admin_column</code> adds a "Class types" column to the Classes list in the admin.</p>

<p><strong>Flushing permalinks.</strong> WordPress keeps its URL rules (rewrite rules) saved in <code>wp_options</code>. New post types add new rules, but the saved list is not rebuilt automatically. After you add or change a post type or taxonomy, go to <strong>Settings &rsaquo; Permalinks</strong> and click <strong>Save Changes</strong> once. That rebuilds the rules. Never put <code>flush_rewrite_rules()</code> in code that runs on every request: rebuilding the rules is slow, and the WordPress documentation warns against it. (A theme distributed to others can flush once on the <code>after_switch_theme</code> hook.)</p>

<p><strong>Why code and not a plugin like CPT UI?</strong> The registration lives in a file: it is in version control, it moves with the theme from local to live without clicking through screens, a reviewer can read it, and the post type keys in your templates are defined in the same project. ACF, ACF PRO and SCF also have screens to register post types and taxonomies; they are fine for prototypes, and the course compares UI and code approaches for field groups in Lesson 9. One honest trade-off: post types in a theme disappear (not the data, only the registration) when you switch themes. Many teams put them in a small site plugin for that reason. The course keeps them in <code>inc/post-types.php</code> so that everything is in one folder.</p>

## Build it on Harbor Fitness

<ol>
<li>Open <code>wp-content/themes/harbor/inc/post-types.php</code> (it already exists and is loaded by <code>functions.php</code>). Below the <code>ABSPATH</code> check, type <code>harbor_register_post_types()</code> from Learn 2.</li>
<li>Add <code>harbor_register_taxonomies()</code> from Learn 3 below it. Save and reload the admin: the menu now shows Trainers, Classes, Events, Testimonials and Enquiries. If the admin is blank, read <code>debug.log</code>.</li>
<li>Go to <strong>Settings &rsaquo; Permalinks</strong> and click <strong>Save Changes</strong> without changing anything.</li>
<li>Go to <strong>Classes &rsaquo; Class types</strong> and add three terms: Yoga, Strength, Cardio.</li>
<li>Add sample content: three trainers under <strong>Trainers &rsaquo; Add New Trainer</strong> (title = trainer name, with a featured image), three classes (one per class type, with an excerpt and a featured image), two events, three testimonials, and one test enquiry titled "Test enquiry".</li>
<li>Visit <code>/trainers/</code>, <code>/classes/</code> and <code>/events/</code>. Each archive lists its posts through <code>index.php</code> and your card part (the footer snippet says <code>index.php</code>). Open one trainer: its URL is <code>/trainers/&lt;name&gt;/</code>.</li>
<li>Check that testimonials and enquiries have no public pages: in the Testimonials list there is no "View" link.</li>
<li>Open the database tool and run <code>SELECT ID, post_title, post_type, post_status FROM wp_posts WHERE post_type IN ( 'trainer', 'fitness_class', 'event' );</code>. Find your sample content. Then look at <code>wp_postmeta</code> for one trainer: you see <code>_thumbnail_id</code>, the featured image.</li>
</ol>

<p><strong>On your own:</strong> create <code>archive-trainer.php</code> by copying <code>index.php</code>, add a heading "Our trainers" above the Loop, and confirm with the footer snippet that <code>/trainers/</code> now uses it. Then add a <code>pre_get_posts</code> rule (following Lesson 4) that orders the trainer archive by title A to Z, using <code>$query-&gt;is_post_type_archive( 'trainer' )</code>.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Register custom post types for gym trainers and for the weekly schedule items of fitness classes in my theme. Trainers need an archive at /trainers/.</p>

AI answer


````php
<?php
function register_my_cpts() {
	register_post_type( 'Trainers', array(
		'label'    => 'Trainers',
		'public'   => true,
		'supports' => array( 'title', 'editor', 'thumbnail' ),
	) );

	register_post_type( 'fitness_class_schedule_item', array(
		'label'  => 'Schedule items',
		'public' => true,
	) );

	flush_rewrite_rules();
}
add_action( 'wp_loaded', 'register_my_cpts' );
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Wrong key for Harbor.</strong> <code>'Trainers'</code> is plural and capitalised. WordPress sanitises the key to <code>trainers</code>, which does not match the course key <code>trainer</code>, so <code>single-trainer.php</code>, queries and (later) ACF location rules would not match.</li>
<li><strong>Key longer than 20 characters.</strong> <code>fitness_class_schedule_item</code> has 27 characters. <code>register_post_type()</code> refuses it (it returns a <code>WP_Error</code>), so the post type silently does not exist. In Harbor the schedule is a repeater field on the class (Phase 2), not a post type.</li>
<li><strong><code>flush_rewrite_rules()</code> on every request.</strong> This rebuilds the URL rules on every page load, which is slow. Save Settings &rsaquo; Permalinks once instead.</li>
<li><strong>No archive and no slug.</strong> Without <code>has_archive</code>, <code>/trainers/</code> returns a 404 even though the prompt asked for it. There is also no <code>rewrite</code> slug, no <code>show_in_rest</code> and only a single <code>label</code>, so admin screens show generic texts.</li>
<li><strong>Wrong hook and no prefix.</strong> The documentation says to register post types on <code>init</code>; <code>wp_loaded</code> runs after it, so code hooked to <code>init</code> (including other plugins) cannot see these types. The function name <code>register_my_cpts</code> has no theme prefix and can clash with other code.</li>
</ol>

<p><strong>Fixed version:</strong> </p>
corrected (inc/post-types.php)

````php
<?php
function harbor_register_post_types() {
	register_post_type(
		'trainer',
		array(
			'labels'       => array(
				'name'          => __( 'Trainers', 'harbor' ),
				'singular_name' => __( 'Trainer', 'harbor' ),
			),
			'public'       => true,
			'has_archive'  => 'trainers',
			'rewrite'      => array( 'slug' => 'trainers', 'with_front' => false ),
			'supports'     => array( 'title', 'thumbnail', 'revisions' ),
			'show_in_rest' => true,
		)
	);
}
add_action( 'init', 'harbor_register_post_types' );
// Then: Settings > Permalinks > Save Changes, once.
````

</details>

## Common mistakes

<ul>
<li><b>Forgetting to save permalinks.</b> The new archive and single URLs return 404 until the rewrite rules are rebuilt. This is the most common "my CPT does not work" problem.</li>
<li><b>Renaming a post type key after adding content.</b> The existing rows still have the old <code>post_type</code> value and vanish from the admin. Choose keys once, from the spec.</li>
<li><b>Using a reserved or clashing key.</b> Keys such as <code>post</code>, <code>page</code>, <code>attachment</code> or <code>action</code> are taken by WordPress. Check the reserved terms list in the documentation before choosing a new key.</li>
<li><b>Editing the database by hand.</b> Changing <code>post_type</code> or meta values in the database tool skips caches and hooks. Read there; change through the admin or PHP.</li>
</ul>

## Self-check

<details><summary>Where is the value of a trainer's role stored once you add ACF in Lesson 6?</summary>
In <code>wp_postmeta</code>: a row with the trainer's ID as <code>post_id</code>, <code>trainer_role</code> as <code>meta_key</code> and the text as <code>meta_value</code>, plus a row <code>_trainer_role</code> holding the field key <code>field_harbor_trainer_role</code>.
</details>

<details><summary>You switch to another theme. What happens to your trainers?</summary>
The rows stay in <code>wp_posts</code> and <code>wp_postmeta</code>, but the <code>trainer</code> post type is no longer registered, so WordPress hides them from the admin and the site. Switching back to Harbor shows them again.
</details>

<details><summary>What do <code>public</code> false and <code>show_ui</code> true give you for testimonials?</summary>
No single pages, archive or search results on the front end, but a normal admin menu and edit screen for staff. Testimonials are shown on other pages through queries, not on their own URLs.
</details>

<details><summary>Why not call <code>flush_rewrite_rules()</code> in <code>harbor_register_post_types()</code>?</summary>
That function runs on every request. Flushing rebuilds and saves the full set of rewrite rules each time, which is slow. The rules only need rebuilding when a post type or taxonomy changes: save Settings &rsaquo; Permalinks once.
</details>

<details><summary>Which template file renders <code>/classes/</code> with the files you have now, and which file would you add to customise it?</summary>
Today <code>index.php</code>, because there is no <code>archive-fitness_class.php</code> or <code>archive.php</code>. To customise it, add <code>archive-fitness_class.php</code>: the name uses the post type key, not the <code>classes</code> slug.
</details>

## Tasks

<ul>
<li>
<code>inc/post-types.php</code> registers <code>trainer</code>, <code>fitness_class</code>, <code>event</code>, <code>testimonial</code>, <code>enquiry</code> and the <code>class_type</code> taxonomy on <code>init</code>.
</li>
<li>
<code>/trainers/</code>, <code>/classes/</code> and <code>/events/</code> load without a 404, and testimonials and enquiries have no public pages.
</li>
<li>
Sample content exists for every post type, and the three class types are assigned to classes.
</li>
<li>
You found your trainers in <code>wp_posts</code> and a <code>_thumbnail_id</code> row in <code>wp_postmeta</code>.
</li>
<li>
<code>archive-trainer.php</code> exists and lists trainers in A to Z order.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can explain what <code>public</code>, <code>has_archive</code>, <code>rewrite</code>, <code>supports</code> and <code>show_in_rest</code> do, and you can show where a post and its meta live in the database.</p></blockquote>

I finished Lesson 5
