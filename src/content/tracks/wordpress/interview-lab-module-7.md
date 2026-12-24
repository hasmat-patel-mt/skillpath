---
title: "Interview lab: module 7"
description: "Questions companies ask about module 7, with model answers."
order: 52
section: "Interview labs"
minutes: 16
level: "Intermediate"
---

<p>Interviewers use ACF to test whether you can model content sensibly, read field data safely in PHP, and keep editors from breaking layouts. As a career-changer, lean on your front-end background: talk about components, data shape and markup output, then show you understand escaping and empty states on the PHP side.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
What is an ACF field group, and how do location rules decide where its fields appear?</summary>

<p><strong>Model answer:</strong> A field group is a named set of custom fields that ACF shows together on an edit screen. Location rules are the conditions that decide where that group appears, for example post type equals <code>service</code>, page template equals a specific template, a taxonomy term, a user form or an options page. Rules are grouped: conditions inside one group are AND, and separate groups are OR. I keep each group focused on one content type and avoid rules that are so clever nobody can predict where the fields show up. In a team I also save the groups as Local JSON so the definitions live in version control rather than only in a database.</p>

<p><strong>Likely follow-up:</strong> What if the same fields are needed on two post types? Add a second rule group (OR), or use a Clone field so there is one source of truth.</p>

<p><strong>Red flag:</strong> Thinking a field group is tied to a template file, or that the rules change how data is stored.</p>
</details>

<details>
<summary>
Junior
What is the difference between <code>get_field()</code> and <code>the_field()</code>, and which would you use in a theme?</summary>

<p><strong>Model answer:</strong> <code>get_field()</code> returns the value so I can check it, transform it and escape it. <code>the_field()</code> echoes it straight away, so I cannot test for emptiness first or choose the right escaping for the context. In recent ACF versions (6.2.5 onward) ACF added output filtering to the shortcode and to <code>the_field()</code>, which makes it safer by default, but it still does not know whether I am inside an attribute, a URL or HTML content. My habit is <code>get_field()</code>, an empty check, then the right escaping function such as <code>esc_html()</code>, <code>esc_url()</code> or <code>wp_kses_post()</code>. The ACF docs also describe an <code>$escape_html</code> argument on <code>get_field()</code> in recent versions, but I would still escape for context.</p>

<p><strong>Likely follow-up:</strong> What does the second argument do? It is the post ID: the current post by default, or a specific ID, <code>'option'</code>, <code>'user_2'</code> or <code>'term_5'</code> style targets.</p>

<p><strong>Red flag:</strong> Saying <code>the_field()</code> is always fine because ACF escapes everything, or echoing <code>get_field()</code> raw into attributes.</p>
</details>

<details>
<summary>
Mid
How does ACF store data in the database, and what is the field key reference for?</summary>

<p><strong>Model answer:</strong> ACF stores values in core meta tables: <code>wp_postmeta</code> for posts, plus user, term and options storage for those targets. For each field there are two rows. One is named after the field name and holds the value, for example <code>hero_title</code>. The other is the same name with a leading underscore, <code>_hero_title</code>, and holds the field key such as <code>field_abc123</code>. That reference tells ACF which field definition to use when formatting the value, which is how it knows to turn a stored attachment ID into an image array or object. A repeater stores the row count in the parent meta and each sub field as a prefixed row-index meta key, which is why large repeaters create many rows. Because the data is plain postmeta, <code>get_post_meta()</code> still works but returns the raw, unformatted value.</p>

<p><strong>Likely follow-up:</strong> What happens if you delete the field group? The values stay in postmeta but ACF no longer formats or shows them; you would read them with <code>get_post_meta()</code>.</p>

<p><strong>Red flag:</strong> Believing ACF has its own custom tables, or not knowing the field key row exists.</p>
</details>

<details>
<summary>
Mid
You have 8 years of HTML and CSS behind you. How would you explain return formats (image array, ID, URL) to a front-end team?</summary>

<p><strong>Model answer:</strong> I would compare it to choosing the shape of an API response. An image field always stores an attachment ID, but the return format controls what <code>get_field()</code> hands to the template: the ID, a URL, or an array with URL, alt, width and height. The ID is usually best because I can ask WordPress for a responsive <code>img</code> with <code>wp_get_attachment_image()</code>, which adds <code>srcset</code>, <code>sizes</code> and dimensions that protect layout shift and performance. The URL is simple but loses alt text and responsive sizes. Link fields return an array with <code>url</code>, <code>title</code> and <code>target</code>, so a front-end developer should treat it like a small object. I document the return format per field so the markup team knows what shape to expect, and I never change it on a live field without checking every template that reads it.</p>

<p><strong>Likely follow-up:</strong> Why avoid changing the return format later? Templates written for an array will break if the value becomes an ID.</p>

<p><strong>Red flag:</strong> Always using URL return and hard-coding <code>img</code> tags with no alt text or dimensions.</p>
</details>



### Real-world scenarios



<details>
<summary>
Mid
A client says the site shows a PHP notice on a few pages after an editor left an optional field blank. How do you find and fix it?</summary>

<p><strong>Model answer:</strong> An empty ACF value is typically an empty string, <code>null</code> or <code>false</code>, and an image or link field returns <code>false</code> or an empty value when nothing is chosen. The notice usually comes from treating that as an array, for example <code>$image['url']</code> on <code>false</code>. I reproduce it on a page with the blank field, check <code>debug.log</code> to find the template and line, then wrap the output in a check so the markup is only printed when there is something to show. That includes the wrapper element, otherwise I leave an empty heading or an empty styled box. Then I audit sibling templates for the same pattern, since one missing check often means many. I also ask whether the field should be required in the field group, because the best fix is sometimes at the editor level.</p>

<p><strong>Likely follow-up:</strong> Is <code>empty()</code> always right? No: the string <code>"0"</code> and the number 0 count as empty, so for numeric fields I compare against <code>''</code> or <code>null</code> deliberately.</p>

<p><strong>Red flag:</strong> Hiding the notice with the <code>@</code> operator or lowering error reporting instead of fixing the template.</p>
</details>

<details>
<summary>
Senior
A page with a large repeater, say 200 rows, loads slowly. What do you look at?</summary>

<p><strong>Model answer:</strong> First I measure, with Query Monitor, to see how many meta queries run and whether the time goes to PHP, the database or images. A repeater creates several meta rows per row, so reading it is not free, and each sub field of image or relationship type can trigger extra lookups. I question the model: if rows are really independent entities such as team members or locations, they should probably be a custom post type queried with <code>WP_Query</code> and paginated, with ACF fields on each post. If it must stay a repeater, I show only what is needed, paginate on the front end, avoid calling image functions that do uncached lookups in a loop, and cache the rendered output with a transient or object cache where appropriate. In the admin, ACF 6 offers pagination for repeater rows, which helps the editor screen but does not change front-end template reads.</p>

<p><strong>Likely follow-up:</strong> When is a repeater still right? Small, ordered, page-specific lists such as a handful of FAQs or feature bullets.</p>

<p><strong>Red flag:</strong> Jumping to a caching plugin without asking why 200 structured items live inside one post.</p>
</details>

<details>
<summary>
Senior
A client wants to build new page layouts without calling a developer. Repeater, Flexible Content, ACF blocks or the block editor?</summary>

<p><strong>Model answer:</strong> I would start from how much freedom they really need. A Repeater suits lists where every row has the same fields. Flexible Content suits a page built from different section types in a chosen order, with a controlled set of layouts such as hero, text with image and testimonials, each backed by a template part. It keeps design control with the developer, but editors only see forms rather than a visual preview. ACF blocks (a feature of ACF PRO) place the same components inside the block editor with a preview, and native blocks or patterns may be better if the site is moving that way. For a marketing site with strict branding I would usually choose either Flexible Content or ACF blocks over giving them free-form layout power, and I would document the layouts in a short editor guide. The trade-off is that each new layout still needs a developer, so I agree upfront on the initial set.</p>

<p><strong>Likely follow-up:</strong> How do you explain this to a front-end team? Each layout is a component with a documented prop list: its sub fields.</p>

<p><strong>Red flag:</strong> Offering an unlimited layout builder with no thought for design consistency, performance or who maintains it.</p>
</details>

<details>
<summary>
Senior
You are asked to model a site with services, team members and testimonials before anyone builds anything. How do you approach it?</summary>

<p><strong>Model answer:</strong> I start from content and relationships on paper, not from fields. Services, team members and testimonials each have their own list and detail pages, so each becomes a custom post type, with a taxonomy where filtering is needed, for example a service category. Testimonials can reference a service and a team member through a Relationship or Post Object field, so content is entered once and reused. Page-specific bits such as a homepage hero belong in a field group on the page itself. Then I decide archive and single templates, URL slugs, which fields editors must fill and which are optional, and what happens in the template when they are empty. I sign this off with the client before building because changing the model after content is entered means migrating data.</p>

<p><strong>Likely follow-up:</strong> Why not a repeater of team members on the About page? You lose a single page per person, a reusable query and independent editing.</p>

<p><strong>Red flag:</strong> Opening the ACF screen and creating fields before understanding the content and its relationships.</p>
</details>

<details>
<summary>
Mid
After a migration to a new server, the ACF field groups are gone and templates show nothing. What happened and how do you recover?</summary>

<p><strong>Model answer:</strong> Field group definitions live in the database as ACF posts, or in Local JSON files, and the values live in postmeta. If only the posts and meta were moved, or a partial export was imported, the definitions can be missing while the values remain. First I check whether the theme has an <code>acf-json</code> folder: if it does, the Field Groups screen should offer a sync action to import them. If not, I look for an ACF export file or restore the missing tables from the old database or a backup. I also check that the import did a proper search-replace including serialised data, because broken serialisation makes values look empty. Afterwards I turn on Local JSON and commit it so the definitions are no longer only in one database.</p>

<p><strong>Likely follow-up:</strong> Why does the front end show nothing? ACF can no longer format values for fields it does not know about, and templates then get empty results.</p>

<p><strong>Red flag:</strong> Recreating groups by hand from memory instead of searching for JSON, exports or backups first.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Write the template code to output a hero section from ACF fields: a text title, a link, an image and a WYSIWYG intro, safely and with empty checks.</summary>

<p><strong>Model answer:</strong> I read each value with <code>get_field()</code>, exit early for empty parts, and escape for each context: <code>esc_html()</code> for plain text, <code>esc_url()</code> and <code>esc_attr()</code> for the link, <code>wp_get_attachment_image()</code> for the image (it escapes its own output), and <code>wp_kses_post()</code> for WYSIWYG HTML. I assume the image returns an ID and the link returns an array. I would mention that these return formats must be set that way in the field group.</p>
template-parts/hero.php


````php
<?php
$title = get_field( 'hero_title' );
$link  = get_field( 'hero_link' );     // Link field, array return.
$image = get_field( 'hero_image' );    // Image field, ID return.
$intro = get_field( 'hero_intro' );    // WYSIWYG field.

if ( ! $title && ! $intro ) {
	return;
}
?>
<section class="hero">
	<?php if ( $title ) : ?>
		<h1><?php echo esc_html( $title ); ?></h1>
	<?php endif; ?>

	<?php if ( $intro ) : ?>
		<div class="hero__intro"><?php echo wp_kses_post( $intro ); ?></div>
	<?php endif; ?>

	<?php if ( $image ) : ?>
		<?php echo wp_get_attachment_image( (int) $image, 'large', false, array( 'class' => 'hero__img' ) ); ?>
	<?php endif; ?>

	<?php if ( ! empty( $link['url'] ) ) : ?>
		<a class="button" href="<?php echo esc_url( $link['url'] ); ?>"
			<?php echo ! empty( $link['target'] ) ? 'target="' . esc_attr( $link['target'] ) . '" rel="noopener"' : ''; ?>>
			<?php echo esc_html( $link['title'] ?? __( 'Learn more', 'mytheme' ) ); ?>
		</a>
	<?php endif; ?>
</section>
````



<p><strong>Likely follow-up:</strong> Why <code>wp_kses_post()</code> for WYSIWYG and not <code>esc_html()</code>? The field contains intended HTML such as paragraphs and links; <code>esc_html()</code> would print the tags as text.</p>

<p><strong>Red flag:</strong> <code>echo get_field( 'x' );</code> for everything, or using <code>the_field()</code> inside an <code>href</code> attribute.</p>
</details>

<details>
<summary>
Mid
Register a <code>service</code> custom post type with a taxonomy, an archive and REST support, and name the template files you would create.</summary>

<p><strong>Model answer:</strong> I register on the <code>init</code> hook, set <code>public</code>, <code>has_archive</code> and <code>show_in_rest</code> (which also enables the block editor), and register the taxonomy against the post type. I use a text domain for labels and never flush rewrite rules on every request, only on activation or by visiting Settings, Permalinks once. In a real project I would put this in a small plugin so the content model survives a theme change. Template files per the hierarchy are <code>archive-service.php</code>, <code>single-service.php</code> and <code>taxonomy-service_category.php</code>, falling back to <code>archive.php</code>, <code>single.php</code> and <code>taxonomy.php</code>. ACF UI can create the same registration from the admin, and both approaches end up calling the same core functions.</p>
wp-content/plugins/site-content/site-content.php


````php
<?php
add_action( 'init', 'site_register_service_content' );

function site_register_service_content() {
	register_post_type(
		'service',
		array(
			'labels'       => array(
				'name'          => __( 'Services', 'site-content' ),
				'singular_name' => __( 'Service', 'site-content' ),
			),
			'public'       => true,
			'has_archive'  => true,
			'show_in_rest' => true,
			'rewrite'      => array( 'slug' => 'services' ),
			'menu_icon'    => 'dashicons-hammer',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
		)
	);

	register_taxonomy(
		'service_category',
		array( 'service' ),
		array(
			'labels'       => array( 'name' => __( 'Service categories', 'site-content' ) ),
			'hierarchical' => true,
			'show_in_rest' => true,
			'rewrite'      => array( 'slug' => 'service-category' ),
		)
	);
}

register_activation_hook( __FILE__, function () {
	site_register_service_content();
	flush_rewrite_rules();
} );
````



<p><strong>Likely follow-up:</strong> Why a plugin and not <code>functions.php</code>? Content types and their URLs should outlive a redesign, whereas themes are replaceable.</p>

<p><strong>Red flag:</strong> Calling <code>flush_rewrite_rules()</code> on every page load, or registering before <code>init</code>.</p>
</details>

<details>
<summary>
Senior
Build a Flexible Content page builder loader: one field, several layouts, each rendered by its own template part, with a safe fallback for unknown layouts.</summary>

<p><strong>Model answer:</strong> I loop with <code>have_rows()</code>, read the layout name with <code>get_row_layout()</code>, and load <code>template-parts/blocks/{layout}.php</code> through <code>get_template_part()</code>. Inside each part I use <code>get_sub_field()</code>, because the row context is already set by <code>the_row()</code>. The layout name comes from ACF, but I still check it against an allow-list and sanitise it, so a stale or edited layout name can never load an unexpected file. Unknown layouts are skipped, and I log them in debug mode. This keeps the flexible field as the data and the template parts as small components that a front-end developer can style independently.</p>
page-templates/page-sections.php


````php
<?php
$allowed = array( 'hero', 'text_image', 'testimonials', 'cta' );

if ( have_rows( 'sections' ) ) :
	while ( have_rows( 'sections' ) ) :
		the_row();

		$layout = sanitize_key( get_row_layout() );

		if ( in_array( $layout, $allowed, true ) ) {
			get_template_part( 'template-parts/sections/' . $layout );
		} elseif ( defined( 'WP_DEBUG' ) && WP_DEBUG ) {
			error_log( 'Unknown ACF layout: ' . $layout );
		}
	endwhile;
endif;
````


template-parts/sections/cta.php


````php
<?php
$heading = get_sub_field( 'heading' );
$link    = get_sub_field( 'link' );

if ( ! $heading || empty( $link['url'] ) ) {
	return;
}
?>
<section class="cta">
	<h2><?php echo esc_html( $heading ); ?></h2>
	<a class="button" href="<?php echo esc_url( $link['url'] ); ?>">
		<?php echo esc_html( $link['title'] ?? '' ); ?>
	</a>
</section>
````



<p><strong>Likely follow-up:</strong> How do you reuse the same section across pages? Keep the sections in template parts and, if needed, clone the same field group so layouts stay identical.</p>

<p><strong>Red flag:</strong> One huge <code>if/elseif</code> chain with all markup in the page template, so nothing is reusable or testable.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://climbtheladder.com/advanced-custom-fields-interview-questions/">20 Advanced Custom Fields Interview Questions and Answers (Climb the Ladder)</a></li>
<li><a href="https://thewpminute.com/a-big-change-is-coming-to-advanced-custom-fields-are-you-prepared/">A big change is coming to Advanced Custom Fields: are you prepared? (The WP Minute)</a></li>
<li><a href="https://www.advancedcustomfields.com/resources/get_field/">ACF documentation: get_field()</a></li>
<li><a href="https://developer.wordpress.org/reference/functions/register_post_type/">WordPress Developer Resources: register_post_type()</a></li>
<li><a href="https://www.advancedcustomfields.com/resources/flexible-content/">ACF documentation: Flexible Content field</a></li>
<li><a href="https://www.advancedcustomfields.com/resources/local-json/">ACF documentation: Local JSON</a></li>
<li><a href="https://www.advancedcustomfields.com/resources/repeater/">ACF documentation: Repeater field</a></li>
</ul>
</p>
