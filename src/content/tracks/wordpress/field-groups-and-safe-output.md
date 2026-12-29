---
title: "Field groups and safe output"
description: "Install ACF Pro, build field groups, and learn how to print every field type without opening a security hole."
order: 25
section: "Module 7: ACF fundamentals in PHP templates"
minutes: 17
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Fields &amp; escaping</b> Read return formats and the escaping table.

<em>Hour 2 · Guided</em> <b>First field group</b> Build it, then print each field.

<em>Hour 3 · Build alone</em> <b>Content model + group</b> Fill the worksheet, build a Team Member group.

<em>Hour 4 · Review</em> <b>Inspect the database</b> Find the value and hidden key rows.

## Senior HTML developer fast-track

<p>Lesson 25 shares <strong>Day 15</strong> of the 30-day plan with Lesson 26. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Form-field UI and labels.</p>

<strong>Spend your time on</strong> 

<p>Modelling content before building: field groups, location rules, return formats, and escaping each type correctly.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>JSON schema for a component</td><td>ACF field group</td></tr><tr><td>data-* attributes</td><td>ACF fields stored as post meta</td></tr><tr><td>Typed props</td><td>Return format: array, ID or URL</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Write a content model for a real past client site (entities, fields, relationships) before touching ACF.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=advanced+custom+fields+tutorial">ACF tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=acf+get_field+the_field+explained">get_field vs the_field</a></li><li><a href="https://www.youtube.com/results?search_query=acf+pro+field+types+tutorial">ACF Pro field types</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Install ACF Pro and meet the admin

<p>ACF Pro is a commercial plugin. You download the plugin <code>.zip</code> from your account on the ACF website, then use <strong>Plugins → Add New → Upload Plugin</strong> and activate it. A <strong>licence key</strong> is needed to receive updates; enter it on the ACF <strong>Updates</strong> screen (under the ACF menu, which older versions labelled <em>Custom Fields</em>). The plugin keeps working without a key, but you will not get updates, so treat a missing key as a task to finish before launch.</p>

<ul>
<li>Keep your licence key out of public Git repositories. ACF also supports defining the key in <code>wp-config.php</code> with the <code>ACF_PRO_LICENSE</code> constant, which is useful for deployments (check the ACF docs for the current wording).</li>
<li>The free ACF plugin covers basic field types. <strong>Pro only:</strong> Repeater, Flexible Content, Gallery, Clone, Options Pages, and ACF Blocks.</li>
<li>ACF 6.1+ adds <strong>Post Types</strong> and <strong>Taxonomies</strong> screens (you use them on Lesson 26).</li>
</ul>

<blockquote>

<p><strong>Licence</strong> Never commit the <code>.zip</code> or the key to a public repository. Plugin files and secrets do not belong in a theme folder either.</p></blockquote>

## 2 Field groups and location rules

<p>A <strong>field group</strong> is a set of fields shown together on one edit screen. Create one with <strong>ACF → Field Groups → Add New</strong>. Each field has a <strong>Field Label</strong> (what editors see), a <strong>Field Name</strong> (what you type in PHP, lowercase with underscores), and a <strong>Field Type</strong>. The <strong>Location Rules</strong> box decides where the group appears:</p>

<table>
<thead><tr><th>Rule</th><th>Example</th><th>Use it for</th></tr></thead>
<tbody>
<tr><td>Post Type is equal to</td><td>Service</td><td>Fields for every post of one type.</td></tr>
<tr><td>Page Template is equal to</td><td>Landing</td><td>Fields that exist only for pages using one template.</td></tr>
<tr><td>Page is equal to</td><td>Home</td><td>A one-off page with unique fields.</td></tr>
<tr><td>Post Taxonomy / Taxonomy Term</td><td>Service Category</td><td>Fields for posts in a term, or for terms themselves.</td></tr>
<tr><td>Options Page (Pro)</td><td>Site Settings</td><td>Global fields (Module 8).</td></tr>
</tbody>
</table>

<p>Rules can be combined: groups of <em>AND</em> conditions, with several groups joined by <em>OR</em>. Choose a location as narrow as possible, otherwise editors see irrelevant fields.</p>

## 3 Core field types and their return formats

<p>The <strong>Return Format</strong> setting controls what <code>get_field()</code> gives back. Choosing it carefully means less code and fewer mistakes later. Always check the format in the field settings before you write output code.</p>

<table>
<thead><tr><th>Field type</th><th>Return formats</th><th>PHP receives</th></tr></thead>
<tbody>
<tr><td>Text, Textarea, URL, Email</td><td>none</td><td>A string.</td></tr>
<tr><td>WYSIWYG Editor</td><td>none</td><td>HTML string (ACF formats it for display).</td></tr>
<tr><td>Image, File</td><td>Array / URL / ID</td><td>Array with keys such as <code>ID</code>, <code>url</code>, <code>alt</code>, <code>sizes</code>; or a string URL; or an integer ID.</td></tr>
<tr><td>Gallery (Pro)</td><td>Array / URL / ID</td><td>An array of items, each in the chosen format.</td></tr>
<tr><td>Link</td><td>Link Array / Link URL</td><td>Array with <code>url</code>, <code>title</code>, <code>target</code>; or a URL string.</td></tr>
<tr><td>Select, Radio, Checkbox</td><td>Value / Label / Both (Array)</td><td>A string; checkbox and multi-select give an array.</td></tr>
<tr><td>True / False</td><td>none</td><td>A boolean.</td></tr>
<tr><td>Post Object, Relationship</td><td>Post Object / Post ID</td><td><code>WP_Post</code> object(s) or integer ID(s).</td></tr>
<tr><td>Taxonomy</td><td>Term Object / Term ID</td><td>Term object(s) or ID(s).</td></tr>
<tr><td>Date Picker</td><td>a PHP date format</td><td>A string in the format you chose in the field settings.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Rule of thumb</strong> For images prefer <strong>Image ID</strong> and print with <code>wp_get_attachment_image()</code>: it builds the <code>srcset</code>, <code>sizes</code>, and alt text for you. Use <strong>Link Array</strong> for buttons so editors control the label and the target.</p></blockquote>

## 4 get\_field vs the\_field, and where the value comes from

<p><code>get_field( 'name' )</code> <strong>returns</strong> the value so you can check it, escape it, and wrap it in HTML. <code>the_field( 'name' )</code> <strong>echoes</strong> it directly, which skips your chance to escape or test it. Prefer <code>get_field()</code> everywhere in this path. ACF's own escaping behaviour for echoed values has changed across 6.x releases, so never rely on it: escape for the context yourself.</p>

Selecting where to read from


````php
// Current post (inside the loop, or on a singular template).
$title = get_field( 'hero_title' );

// A specific post by ID.
$title = get_field( 'hero_title', 42 );

// A global Options Page field (Pro, covered in Module 8).
$phone = get_field( 'phone', 'option' );

// Other objects use a prefixed ID string.
$bio = get_field( 'bio', 'user_5' );
$colour = get_field( 'colour', 'term_12' );
````


<p>Behind the scenes ACF stores values in the normal meta tables (see Module 1). For a post, each field creates <strong>two</strong> <code>wp_postmeta</code> rows:</p>


````text
wp_postmeta  post_id=42
 ├─ meta_key=hero_title    meta_value="We build websites"     ← the value you read with get_field()
 └─ meta_key=_hero_title   meta_value="field_65f1a2b3c4d5e"  ← hidden reference to the field definition (its key)
````


<p>The hidden row, which starts with an underscore, points at the field's unique <strong>field key</strong> (<code>field_...</code>). That key is how ACF knows the type and return format. If you rename a field in the UI but old rows remain, the reference can break and you will see raw or empty values, which is why you plan names before you start.</p>

## 5 Escaping each type correctly

<p><strong>Escape late, escape for the context.</strong> Data from a field was typed by an editor, and editors can make mistakes (or have accounts that get compromised). Always escape on output with the function that matches where the value lands.</p>

<table>
<thead><tr><th>Value type</th><th>Output with</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Plain text, number, select value</td><td><code>esc_html()</code></td><td>Between tags: turns <code>&lt;</code> into text.</td></tr>
<tr><td>Value inside an attribute (<code>class</code>, <code>data-*</code>, <code>alt</code>)</td><td><code>esc_attr()</code></td><td>Prevents breaking out of the quotes.</td></tr>
<tr><td>URL (<code>href</code>, <code>src</code>)</td><td><code>esc_url()</code></td><td>Rejects <code>javascript:</code> URLs and fixes encoding.</td></tr>
<tr><td>WYSIWYG / rich HTML</td><td><code>wp_kses_post()</code></td><td>Keeps the tags allowed in posts, strips scripts.</td></tr>
<tr><td>Image from an ID</td><td><code>wp_get_attachment_image()</code></td><td>WordPress builds and escapes the <code>&lt;img&gt;</code> tag.</td></tr>
<tr><td>Translatable literal strings</td><td><code>esc_html__()</code> / <code>esc_html_e()</code></td><td>Escape and translate in one call.</td></tr>
</tbody>
</table>

template-parts/example-fields.php


````php
<?php
// Text and textarea.
$heading = get_field( 'heading' );
if ( $heading ) {
	echo '<h2>' . esc_html( $heading ) . '</h2>';
}

// Plain-text textarea: keep line breaks safely.
$summary = get_field( 'summary' );
if ( $summary ) {
	echo '<p>' . nl2br( esc_html( $summary ) ) . '</p>';
}

// WYSIWYG: rich HTML, filtered.
$body = get_field( 'body' );
if ( $body ) {
	echo '<div class="prose">' . wp_kses_post( $body ) . '</div>';
}

// Image field, return format = Image ID.
$image_id = get_field( 'photo' );
if ( $image_id ) {
	echo wp_get_attachment_image( $image_id, 'large', false, array( 'class' => 'photo' ) );
}

// Image field, return format = Image Array (alt text is in the array).
$image = get_field( 'photo_array' );
if ( $image ) {
	echo wp_get_attachment_image( $image['ID'], 'large' );
}

// URL field.
$site = get_field( 'website' );
if ( $site ) {
	echo '<a href="' . esc_url( $site ) . '" rel="noopener">' . esc_html__( 'Website', 'acf-theme' ) . '</a>';
}

// File field, return format = File Array.
$file = get_field( 'brochure' );
if ( $file ) {
	echo '<a href="' . esc_url( $file['url'] ) . '" download>' . esc_html( $file['title'] ) . '</a>';
}
````


<p>If you set the Textarea field's <strong>New Lines</strong> option to automatically add paragraphs or line breaks, ACF returns HTML, so output it with <code>wp_kses_post()</code> instead of <code>esc_html()</code>. Check what the field returns first.</p>

## 6 Links, choices, relationships, dates, and gallery

template-parts/example-fields-2.php


````php
<?php
// Link field (Link Array): url, title, target.
$link = get_field( 'cta' );
if ( $link && ! empty( $link['url'] ) ) {
	$target = ( ! empty( $link['target'] ) && '_blank' === $link['target'] ) ? '_blank' : '_self';
	$rel    = '_blank' === $target ? ' rel="noopener noreferrer"' : '';
	printf(
		'<a class="btn" href="%s" target="%s"%s>%s</a>',
		esc_url( $link['url'] ),
		esc_attr( $target ),
		$rel, // Built from fixed strings above, so safe.
		esc_html( $link['title'] )
	);
}

// True / false returns a boolean.
if ( get_field( 'is_featured' ) ) {
	echo '<span class="badge">' . esc_html__( 'Featured', 'acf-theme' ) . '</span>';
}

// Select with return format Value: map to a known list, never print raw into a class.
$allowed = array( 'light', 'dark' );
$theme   = get_field( 'theme' );
$theme   = in_array( $theme, $allowed, true ) ? $theme : 'light';
echo '<section class="block block--' . esc_attr( $theme ) . '">';

// Checkbox returns an array (or false when nothing is ticked).
$days = get_field( 'open_days' );
if ( $days && is_array( $days ) ) {
	echo '<ul>';
	foreach ( $days as $day ) {
		echo '<li>' . esc_html( $day ) . '</li>';
	}
	echo '</ul>';
}

// Relationship / Post Object, return format = Post Object.
$related = get_field( 'related_services' );
if ( $related ) {
	echo '<ul>';
	foreach ( $related as $related_post ) {
		echo '<li><a href="' . esc_url( get_permalink( $related_post ) ) . '">'
			. esc_html( get_the_title( $related_post ) ) . '</a></li>';
	}
	echo '</ul>';
}

// Taxonomy field, return format = Term Object.
$terms = get_field( 'topics' );
if ( $terms ) {
	foreach ( $terms as $term ) {
		$url = get_term_link( $term );
		if ( ! is_wp_error( $url ) ) {
			echo '<a href="' . esc_url( $url ) . '">' . esc_html( $term->name ) . '</a> ';
		}
	}
}

// Date Picker: set Return Format to e.g. Y-m-d in the field, then reformat.
$date_raw = get_field( 'event_date' ); // e.g. "2026-11-20"
$date     = $date_raw ? date_create_immutable( $date_raw, wp_timezone() ) : false;
if ( $date ) {
	echo '<time datetime="' . esc_attr( $date->format( 'Y-m-d' ) ) . '">'
		. esc_html( wp_date( get_option( 'date_format' ), $date->getTimestamp() ) ) . '</time>';
}

// Gallery (Pro), return format = Image ID (array of IDs).
$gallery = get_field( 'gallery' );
if ( $gallery ) {
	echo '<div class="gallery">';
	foreach ( $gallery as $image_id ) {
		echo wp_get_attachment_image( $image_id, 'medium' );
	}
	echo '</div>';
}
````


<blockquote>

<p><strong>target="_blank"</strong> Links that open in a new tab should carry <code>rel="noopener"</code> (modern browsers imply it, but being explicit is harmless). The link array gives you <code>target</code> as an empty string or <code>_blank</code>.</p></blockquote>

## 7 Empty values and conditional logic

<p>An empty field is normal: new posts, optional fields, and deleted images all produce empty values. Depending on the type, <code>get_field()</code> returns <code>''</code>, <code>null</code>, <code>false</code>, or an empty array. A plain <code>if ( $value )</code> check is the safe default for strings, arrays, and IDs. Wrap <strong>both the wrapper markup and the value</strong> inside the check so you never print empty <code>&lt;h2&gt;&lt;/h2&gt;</code> tags or broken links.</p>

<blockquote>

<p><strong>Watch out</strong> A text field containing <code>0</code> is falsy in PHP. For numeric fields where zero is valid, test with <code>'' !== $value &amp;&amp; null !== $value</code> instead.</p></blockquote>

<p>In the field group editor, <strong>Conditional Logic</strong> shows or hides a field depending on another field in the same group (for example: show <em>Video URL</em> only when <em>Type</em> equals <em>Video</em>). It only affects the editor screen. Hidden fields can still hold old values, so check in PHP which mode is active rather than assuming a hidden field is empty.</p>

## 8 Model your content on paper first

<p>Before you click <strong>Add Field</strong>, fill in a worksheet. It forces decisions about field names, types, and return formats while changing them is free. Here is one for a <em>Service</em>:</p>

<table>
<thead><tr><th>Label</th><th>Name</th><th>Type</th><th>Required?</th><th>Return</th><th>Where printed</th></tr></thead>
<tbody>
<tr><td>Short summary</td><td><code>summary</code></td><td>Textarea (no formatting)</td><td>Yes</td><td>string</td><td>Service card</td></tr>
<tr><td>Icon</td><td><code>icon</code></td><td>Image</td><td>No</td><td>ID</td><td>Service card</td></tr>
<tr><td>Starting price</td><td><code>price_from</code></td><td>Number</td><td>No</td><td>number</td><td>Single service</td></tr>
<tr><td>Features</td><td><code>features</code></td><td>Repeater (Lesson 27)</td><td>No</td><td>rows</td><td>Single service</td></tr>
<tr><td>Brochure</td><td><code>brochure</code></td><td>File</td><td>No</td><td>array</td><td>Single service</td></tr>
<tr><td>Contact link</td><td><code>cta</code></td><td>Link</td><td>No</td><td>array</td><td>Single service</td></tr>
</tbody>
</table>

<p>Good names are lowercase, descriptive, and stable: <code>hero_title</code>, not <code>Text 1</code>. Put <em>what an editor knows</em> in the label and <em>what a developer needs</em> in the name. Add instructions to each field so editors know what size an image should be.</p>

## Hands-on tasks

<ul>
<li>
Install and activate ACF Pro, enter the licence key (or note where it is stored), and open ACF → Field Groups.
</li>
<li>
Fill in the content-model worksheet for a Team Member (name, role, photo, bio, email, profile links) before creating any field.
</li>
<li>
Create a field group from your worksheet on a Page template (<code>template-fields-test.php</code>) covering text, textarea, WYSIWYG, image (ID), link, select, true/false, and gallery.
</li>
<li>
Print every field in the template with the correct escaping function and an empty check; test with every field blank and then filled.
</li>
<li>
In the database (Adminer), find your post's <code>wp_postmeta</code> rows and identify the value row and the hidden <code>_field</code> row for one field.
</li>
</ul>

## Debug it

Find the cause before you open the answer.

**What you see:** A title with quotation marks in it breaks the link’s tooltip.

````php
$title = 'The "Harbor" room';
echo '<a href="/room" title="' . $title . '">View</a>';
````

<details><summary>Show the fix</summary>

The first quotation mark ends the attribute. `esc_attr` turns it into `&quot;`, and also stops someone adding attributes of their own.

````php
$title = 'The "Harbor" room';
echo '<a href="/room" title="' . esc_attr( $title ) . '">View</a>';
````

</details>

## Common mistakes

<ul>
<li><b>Echoing raw field values.</b> <code>echo get_field( 'x' )</code> is a stored-XSS risk. Always escape for the context.</li>
<li><b>Assuming the return format.</b> Treating an image array as an ID (or the reverse) gives warnings or <code>Array</code> printed on the page. Check the field settings.</li>
<li><b>Printing wrappers around empty values.</b> You end up with empty headings, empty buttons, and broken <code>href=""</code> links. Test first, then print everything.</li>
</ul>

## Self-check

<details><summary>Why prefer get_field() over the_field()?</summary>
<code>get_field()</code> returns the value, so you can test it for emptiness, escape it for the right context, and wrap it in markup. <code>the_field()</code> echoes immediately.
</details>

<details><summary>Which function escapes a URL, and which handles a WYSIWYG field?</summary>
<code>esc_url()</code> for URLs; <code>wp_kses_post()</code> for rich HTML from a WYSIWYG field (plain text uses <code>esc_html()</code>).
</details>

<details><summary>How does ACF store a field value for a post?</summary>
In <code>wp_postmeta</code>: one row with the field name and value, plus a hidden row with an underscore prefix that holds the field key (<code>field_...</code>) pointing to the field definition.
</details>

Mark Lesson 25 complete
