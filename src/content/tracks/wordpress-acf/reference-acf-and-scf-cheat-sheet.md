---
title: "Reference: ACF and SCF Cheat Sheet"
description: "The functions, return values and patterns you use every day, with Harbor Fitness names. Everything here works the same in ACF PRO and SCF; rows marked PRO or SCF need one of them."
order: 36
section: "Reference"
minutes: 5
level: "Intermediate"
---

## Template functions

<table>
<thead><tr><th>Function</th><th>Does</th><th>Note</th></tr></thead>
<tbody>
<tr><td><code>get_field( 'name' )</code></td><td>Returns the value for the current post</td><td>Unescaped: escape it when you print it</td></tr>
<tr><td><code>get_field( 'name', $post_id )</code></td><td>Returns the value for another post</td><td>Use <code>'option'</code> for options pages, <code>'term_5'</code> for a term, <code>'user_3'</code> for a user</td></tr>
<tr><td><code>the_field( 'name' )</code></td><td>Prints the value</td><td>Escapes with <code>wp_kses</code> since ACF 6.2.7; the course still prefers <code>get_field()</code> plus your own escaping, so you choose the right function</td></tr>
<tr><td><code>get_field_object( 'name' )</code></td><td>Returns the field settings plus value</td><td>Useful for choice labels and field labels</td></tr>
<tr><td><code>have_rows()</code>, <code>the_row()</code>, <code>get_sub_field()</code></td><td>Loop a Repeater, Flexible Content or Group</td><td>
PRO or SCF
for Repeater and Flexible Content</td></tr>
<tr><td><code>get_row_layout()</code></td><td>The current Flexible Content layout name</td><td>
PRO or SCF
</td></tr>
<tr><td><code>update_field( 'name', $value, $post_id )</code></td><td>Saves a value from code</td><td>Use the field key on posts that have never been saved through ACF</td></tr>
<tr><td><code>acf_add_local_field_group( array( ... ) )</code></td><td>Registers a field group in PHP</td><td>On <code>acf/init</code> (what the ACF docs show) or <code>acf/include_fields</code> (fired by the engine while it loads fields; both exist in the SCF source)</td></tr>
<tr><td><code>acf_add_options_page( array( ... ) )</code></td><td>Adds an options page</td><td>
PRO or SCF
, on <code>acf/init</code></td></tr>
<tr><td><code>acf_form_head()</code>, <code>acf_form()</code></td><td>Front-end form that saves fields</td><td><code>acf_form_head()</code> before <code>get_header()</code></td></tr>
</tbody>
</table>

the pattern for every field



````php
$role = get_field( 'trainer_role' );
if ( $role ) {
	echo '<p class="trainer-role">' . esc_html( $role ) . '</p>';
}
````



## What each field returns

<table>
<thead><tr><th>Field (Harbor example)</th><th>Returns</th><th>Print it with</th></tr></thead>
<tbody>
<tr><td>Text <code>trainer_role</code></td><td>string</td><td><code>esc_html()</code></td></tr>
<tr><td>Textarea <code>trainer_bio</code></td><td>string (new lines as set in "New lines")</td><td><code>esc_html()</code>, or <code>wp_kses_post( wpautop( ... ) )</code></td></tr>
<tr><td>WYSIWYG <code>ti_text</code></td><td>HTML string</td><td><code>wp_kses_post()</code></td></tr>
<tr><td>Number <code>class_duration</code></td><td>string or number</td><td><code>absint()</code> or <code>esc_html()</code></td></tr>
<tr><td>URL <code>trainer_instagram</code></td><td>string</td><td><code>esc_url()</code> in <code>href</code></td></tr>
<tr><td>Email <code>site_email</code></td><td>string</td><td><code>esc_url( 'mailto:' . antispambot( $email ) )</code>, text with <code>esc_html( antispambot( $email ) )</code></td></tr>
<tr><td>Image <code>trainer_photo</code> (return format ID)</td><td>attachment ID</td><td><code>wp_get_attachment_image( $id, 'medium' )</code></td></tr>
<tr><td>Link <code>event_link</code> (return format array)</td><td><code>array( 'url', 'title', 'target' )</code></td><td><code>esc_url( $link['url'] )</code>, <code>esc_html( $link['title'] )</code>, <code>esc_attr( $link['target'] )</code></td></tr>
<tr><td>Select <code>class_level</code></td><td>value, label, or array of both (return format)</td><td><code>esc_html()</code></td></tr>
<tr><td>Checkbox <code>trainer_specialties</code></td><td>array of values</td><td>loop, <code>esc_html()</code> each</td></tr>
<tr><td>True / false <code>trainer_featured</code></td><td>boolean</td><td>use in <code>if</code></td></tr>
<tr><td>Relationship <code>class_trainers</code> (return IDs)</td><td>array of post IDs</td><td><code>get_the_title( $id )</code>, <code>get_permalink( $id )</code>, escaped</td></tr>
<tr><td>Post object <code>testimonial_post</code> (return ID)</td><td>post ID</td><td><code>get_field( 'testimonial_quote', $id )</code></td></tr>
<tr><td>Taxonomy <code>cg_type</code> (return ID)</td><td>term ID</td><td><code>get_term( $id )</code> or a <code>tax_query</code></td></tr>
<tr><td>Date picker <code>event_date</code></td><td>string in the return format</td><td><code>esc_html()</code>; it is <strong>saved</strong> as <code>Ymd</code> whatever the return format</td></tr>
<tr><td>Time picker <code>schedule_start</code></td><td>string, for example <code>18:30</code></td><td><code>esc_html()</code></td></tr>
<tr><td>Group <code>site_announcement</code></td><td>array of sub field values</td><td>read keys: <code>$group['text']</code></td></tr>
<tr><td>Repeater <code>class_schedule</code>
PRO or SCF
</td><td>array of rows (or loop with <code>have_rows()</code>)</td><td>loop, escape each sub field</td></tr>
<tr><td>Gallery
PRO or SCF
</td><td>array (images or IDs, by return format)</td><td>loop, <code>wp_get_attachment_image()</code></td></tr>
</tbody>
</table>

## Escaping: which function where

<table>
<thead><tr><th>You are printing</th><th>Use</th></tr></thead>
<tbody>
<tr><td>Text between tags</td><td><code>esc_html()</code></td></tr>
<tr><td>An attribute value (<code>class</code>, <code>alt</code>, <code>data-*</code>, <code>target</code>)</td><td><code>esc_attr()</code></td></tr>
<tr><td>A URL in <code>href</code> or <code>src</code></td><td><code>esc_url()</code></td></tr>
<tr><td>Trusted rich text (WYSIWYG)</td><td><code>wp_kses_post()</code></td></tr>
<tr><td>A whole number</td><td><code>absint()</code> or <code>(int)</code></td></tr>
<tr><td>Data for JavaScript</td><td><code>wp_json_encode()</code>, or <code>wp_add_inline_script()</code></td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Rule</strong> Sanitize when you save (input), escape when you print (output). Escape as late as possible, at the <code>echo</code>.</p></blockquote>

## Repeater and flexible content PRO or SCF

repeater: class_schedule



````php
if ( have_rows( 'class_schedule' ) ) {
	echo '<ul class="schedule">';
	while ( have_rows( 'class_schedule' ) ) {
		the_row();
		$day   = get_sub_field( 'schedule_day' );
		$start = get_sub_field( 'schedule_start' );
		printf(
			'<li>%s %s</li>',
			esc_html( $day ),
			esc_html( $start )
		);
	}
	echo '</ul>';
}
````



flexible content: page_sections



````php
$allowed = array( 'hero', 'text_image', 'class_grid',
	'testimonials', 'cta', 'faq' );

while ( have_rows( 'page_sections' ) ) {
	the_row();
	$layout = get_row_layout();
	if ( in_array( $layout, $allowed, true ) ) {
		get_template_part( 'template-parts/sections/' . $layout );
	}
}
````



## Options pages PRO or SCF

inc/acf-setup.php



````php
add_action( 'acf/init', function () {
	if ( function_exists( 'acf_add_options_page' ) ) {
		acf_add_options_page( array(
			'page_title' => 'Theme Settings',
			'menu_slug'  => 'theme-general-settings',
			'capability' => 'manage_options',
		) );
	}
} );

// anywhere in a template
$phone = get_field( 'site_phone', 'option' );
````



## ACF blocks PRO or SCF

blocks/hero/block.json



````json
{
	"apiVersion": 3,
	"name": "harbor/hero",
	"title": "Hero",
	"category": "theme",
	"icon": "cover-image",
	"acf": {
		"mode": "preview",
		"renderTemplate": "render.php"
	}
}
````



register every block folder



````php
add_action( 'init', function () {
	foreach ( glob( get_theme_file_path( 'blocks/*/block.json' ) ) as $file ) {
		register_block_type( dirname( $file ) );
	}
} );
````



<p>In <code>render.php</code>, <code>$block</code> holds the block settings and <code>$is_preview</code> is true in the editor. Field values from <code>get_field()</code> inside a block template come from that block. Check the <code>apiVersion</code> your ACF or SCF version supports in its block documentation.</p>

## Hooks

<table>
<thead><tr><th>Hook</th><th>Use it to</th><th>Harbor example</th></tr></thead>
<tbody>
<tr><td><code>acf/init</code></td><td>Run setup that needs the engine loaded</td><td>Options page</td></tr>
<tr><td><code>acf/include_fields</code> or <code>acf/init</code></td><td>Register field groups in PHP</td><td><code>acf_add_local_field_group()</code></td></tr>
<tr><td><code>acf/load_field/name=...</code></td><td>Change a field's settings before it shows</td><td>Fill <code>schedule_room</code> choices</td></tr>
<tr><td><code>acf/validate_value/name=...</code></td><td>Reject a value with a message</td><td>Phone format for <code>site_phone</code></td></tr>
<tr><td><code>acf/save_post</code> (priority 20)</td><td>Act after values are saved</td><td>Set a testimonial's title; email staff about an enquiry</td></tr>
<tr><td><code>acf/settings/save_json</code>, <code>acf/settings/load_json</code></td><td>Change where Local JSON is saved or loaded</td><td>Only if <code>acf-json</code> is not in the theme root</td></tr>
</tbody>
</table>

## Queries by field value

upcoming events (event_date is stored as Ymd)



````php
$events = new WP_Query( array(
	'post_type'      => 'event',
	'posts_per_page' => 10,
	'meta_key'       => 'event_date',
	'orderby'        => 'meta_value',
	'order'          => 'ASC',
	'meta_query'     => array(
		array(
			'key'     => 'event_date',
			'value'   => wp_date( 'Ymd' ),
			'compare' => '>=',
		),
	),
) );
// ... loop ...
wp_reset_postdata();
````



<blockquote>

<p><strong>Slow queries</strong> Queries on repeater sub fields or on relationship values (stored serialized) are awkward and slow on large sites. Model data you need to filter on as single fields or taxonomies.</p></blockquote>

## Where values are stored

<table>
<thead><tr><th>Saved on</th><th>Table</th><th>Example rows</th></tr></thead>
<tbody>
<tr><td>A post</td><td><code>wp_postmeta</code></td><td><code>trainer_role</code> = value, <code>_trainer_role</code> = <code>field_harbor_trainer_role</code></td></tr>
<tr><td>A repeater</td><td><code>wp_postmeta</code></td><td><code>class_schedule</code> = row count, <code>class_schedule_0_schedule_day</code> = value</td></tr>
<tr><td>An options page</td><td><code>wp_options</code></td><td><code>options_site_phone</code></td></tr>
<tr><td>A term or user</td><td><code>wp_termmeta</code>, <code>wp_usermeta</code></td><td>same pattern</td></tr>
<tr><td>An ACF block</td><td><code>wp_posts.post_content</code></td><td>in the block comment, by default</td></tr>
</tbody>
</table>

## Official docs

<a href="https://www.advancedcustomfields.com/resources/">ACF resources
Functions, field types, hooks, blocks.
</a>
ACF PRO vs SCF
Feature by feature, verified 16 Oct 2026.

<a href="https://wordpress.org/plugins/secure-custom-fields/">Secure Custom Fields
The SCF plugin page on WordPress.org.
</a>
<a href="https://developer.wordpress.org/apis/security/escaping/">Escaping data
WordPress developer docs.
</a>
<a href="https://developer.wordpress.org/reference/classes/wp_query/">WP_Query
Every query argument.
</a>
