---
title: "Guide: Production Project Guide"
description: "Most client sites are the same six pages: Home, About, a list of work (case studies, projects or services) with a details page for each, a blog with its details page, and a contact form. The site templates guide builds the header, footer, sections, blog and global call to action. This page adds what is missing for a complete production project: the case studies post type with listing and details, the contact page with Contact Form 7 or Gravity Forms, and a page-by-page map you can reuse on every project."
order: 29
section: "Guides"
minutes: 23
level: "Intermediate"
---

## How to use this guide

<p>Do the parts in order. Part 1 adds a post type and its templates; Part 2 adds the Form section and the contact page; Part 3 is the map of the whole project, with the build order for the next one. The "Latest posts" section used by the Home page (recent 3 by default, or 3 picked by the editor) is built in Part 4 of the site templates guide, next to the other layouts.</p>

<blockquote>

<p><strong>Tested status</strong> Like the rest of the course, the code follows the WordPress, ACF and plugin documentation but was not run on a WordPress site while writing this guide. Build each part on your local Harbor site and test it; the "Build it" steps say what to check.</p></blockquote>

## Case studies: listing and details

<p>A custom post type with its own fields, an archive with an industry filter, and a details page with facts, results, gallery and a testimonial: the 'multiple items' page every project has (case studies, projects, services, products).</p>

<strong>You know this from Elementor</strong>

<p>In Elementor Pro you would register the post type with a plugin, then build a Loop Item for the cards and a Single template with dynamic tags. Here the post type is six lines of PHP (Lesson 5), the card is a template part, and the two templates are files WordPress picks by name: <code>archive-case_study.php</code> and <code>single-case_study.php</code>.</p>



### Step 1: post type and taxonomy



wp-content/themes/harbor/inc/post-types.php (add)



````php
<?php
// inc/post-types.php (add, inside the function hooked to init from Lesson 5)

register_post_type(
	'case_study',
	array(
		'labels'       => array(
			'name'          => __( 'Case studies', 'harbor' ),
			'singular_name' => __( 'Case study', 'harbor' ),
			'add_new_item'  => __( 'Add case study', 'harbor' ),
			'edit_item'     => __( 'Edit case study', 'harbor' ),
		),
		'public'       => true,
		'has_archive'  => 'case-studies',          // /case-studies/
		'rewrite'      => array( 'slug' => 'case-studies', 'with_front' => false ),
		'menu_icon'    => 'dashicons-portfolio',
		'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'revisions' ),
		'show_in_rest' => true,
	)
);

register_taxonomy(
	'case_industry',
	array( 'case_study' ),
	array(
		'labels'       => array(
			'name'          => __( 'Industries', 'harbor' ),
			'singular_name' => __( 'Industry', 'harbor' ),
		),
		'hierarchical' => false,
		'public'       => true,
		'rewrite'      => array( 'slug' => 'industry' ),
		'show_in_rest' => true,
	)
);
````



<p>Save <strong>Settings &rsaquo; Permalinks</strong> once after adding them. The alternative in the house style is <strong>ACF &rsaquo; Post Types &rsaquo; Add New</strong> (the same settings, stored by ACF in <code>acf-json/</code>); code is used here so the post type does not depend on the fields plugin.</p>


### Step 2: the field group, in ACF



<table>
<thead><tr><th>Field</th><th>Type and settings</th><th>Engine</th></tr></thead>
<tbody>
<tr><td><code>cs_client</code></td><td>Text, required</td><td>free</td></tr>
<tr><td><code>cs_year</code></td><td>Number, min 2000, max 2100</td><td>free</td></tr>
<tr><td><code>cs_website</code></td><td>URL</td><td>free</td></tr>
<tr><td><code>cs_services</code></td><td>Checkbox: <code>design : Design</code>, <code>development : Development</code>, <code>seo : SEO</code>, <code>content : Content</code>; Return: Value</td><td>free</td></tr>
<tr><td><code>cs_summary</code></td><td>Text Area, 2 rows, No formatting (shown in the hero)</td><td>free</td></tr>
<tr><td><code>cs_results</code></td><td>Repeater, Layout: Table, max 4: <code>result_value</code> Text ("+42%"), <code>result_label</code> Text ("more enquiries")</td><td>PRO or SCF</td></tr>
<tr><td><code>cs_gallery</code></td><td>Gallery, Return: Image ID, max 9</td><td>PRO or SCF</td></tr>
<tr><td><code>cs_testimonial</code></td><td>Post Object: Testimonial, Return: Post ID, Allow null</td><td>free</td></tr>
<tr><td colspan="3">Group <strong>Case study</strong>, location: Post Type is equal to case_study. Also add <code>case_studies_intro</code> (Text Area) to <strong>Theme Settings</strong> for the listing page's subtitle.</td></tr>
</tbody>
</table>



### Step 3: card, listing, details



wp-content/themes/harbor/template-parts/card-case_study.php



````php
<?php
/**
 * Case study card. Args: heading (h2 or h3).
 *
 * @package Harbor
 */

$heading = ( isset( $args['heading'] ) && 'h3' === $args['heading'] ) ? 'h3' : 'h2';

$cs_client   = get_field( 'cs_client' );
$cs_industry = get_the_terms( get_the_ID(), 'case_industry' );
?>
<article <?php post_class( 'card card--case-study h-100' ); ?>>
	<?php if ( has_post_thumbnail() ) : ?>
		<a class="card__media d-block" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
			<?php the_post_thumbnail( 'harbor-card', array( 'class' => 'img-fluid w-100 d-block' ) ); ?>
		</a>
	<?php endif; ?>
	<div class="card__body p-3">
		<p class="card__meta mb-1">
			<?php if ( $cs_client ) : ?>
				<span><?php echo esc_html( $cs_client ); ?></span>
			<?php endif; ?>
			<?php if ( is_array( $cs_industry ) ) : ?>
				<span>&middot; <?php echo esc_html( $cs_industry[0]->name ); ?></span>
			<?php endif; ?>
		</p>
		<<?php echo tag_escape( $heading ); ?> class="card__title h5 mb-2">
			<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
		</<?php echo tag_escape( $heading ); ?>>
		<?php if ( has_excerpt() ) : ?>
			<p class="card__excerpt mb-0"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 20 ) ); ?></p>
		<?php endif; ?>
	</div>
</article>
````



wp-content/themes/harbor/archive-case_study.php



````php
<?php
/**
 * Case studies listing: /case-studies/ and /industry/{term}/.
 * Both URLs use this file (taxonomy-case_industry.php would be more specific; not needed here).
 *
 * @package Harbor
 */

get_header();

$harbor_title    = is_tax( 'case_industry' ) ? single_term_title( '', false ) : get_post_type_object( 'case_study' )->labels->name;
$harbor_subtitle = is_tax( 'case_industry' ) ? term_description() : ( function_exists( 'get_field' ) ? get_field( 'case_studies_intro', 'option' ) : '' );

get_template_part(
	'template-parts/page-hero',
	null,
	array(
		'title'    => $harbor_title,
		'subtitle' => wp_strip_all_tags( $harbor_subtitle ),
	)
);
?>
<div class="container-xxl py-5">

	<?php
	// Industry filter: links, not JavaScript, so every filtered list has its own URL.
	$harbor_terms = get_terms( array( 'taxonomy' => 'case_industry', 'hide_empty' => true ) );
	if ( is_array( $harbor_terms ) && count( $harbor_terms ) > 1 ) :
		?>
		<nav class="category-filter mb-4" aria-label="<?php esc_attr_e( 'Industries', 'harbor' ); ?>">
			<ul class="list-inline mb-0">
				<li class="list-inline-item"><a href="<?php echo esc_url( get_post_type_archive_link( 'case_study' ) ); ?>"<?php echo is_tax() ? '' : ' aria-current="page"'; ?>><?php esc_html_e( 'All', 'harbor' ); ?></a></li>
				<?php foreach ( $harbor_terms as $harbor_term ) : ?>
					<li class="list-inline-item"><a href="<?php echo esc_url( get_term_link( $harbor_term ) ); ?>"<?php echo ( is_tax( 'case_industry', $harbor_term->term_id ) ) ? ' aria-current="page"' : ''; ?>><?php echo esc_html( $harbor_term->name ); ?></a></li>
				<?php endforeach; ?>
			</ul>
		</nav>
	<?php endif; ?>

	<?php if ( have_posts() ) : ?>
		<div class="row g-4">
			<?php
			while ( have_posts() ) :
				the_post();
				?>
				<div class="col-12 col-md-6 col-lg-4">
					<?php get_template_part( 'template-parts/card', 'case_study' ); ?>
				</div>
			<?php endwhile; ?>
		</div>
		<?php the_posts_pagination( array( 'mid_size' => 1 ) ); ?>
	<?php else : ?>
		<p><?php esc_html_e( 'No case studies yet.', 'harbor' ); ?></p>
	<?php endif; ?>

</div>
<?php
get_footer();
````



wp-content/themes/harbor/single-case_study.php



````php
<?php
/**
 * Case study details.
 *
 * Fields (group "Case study", location: post type is case_study):
 *   cs_client text, cs_year number, cs_website url, cs_services checkbox,
 *   cs_summary textarea, cs_results repeater (result_value, result_label),
 *   cs_gallery gallery (Image ID), cs_testimonial post object (testimonial, Post ID)
 *
 * @package Harbor
 */

get_header();

while ( have_posts() ) :
	the_post();

	$cs_client      = get_field( 'cs_client' );
	$cs_year        = get_field( 'cs_year' );
	$cs_website     = get_field( 'cs_website' );
	$cs_services    = get_field( 'cs_services' );   // array of values, or false
	$cs_summary     = get_field( 'cs_summary' );
	$cs_gallery     = get_field( 'cs_gallery' );    // array of IDs, or false
	$cs_testimonial = get_field( 'cs_testimonial' ); // Post ID, or false
	$cs_industries  = get_the_terms( get_the_ID(), 'case_industry' );

	get_template_part(
		'template-parts/page-hero',
		null,
		array(
			'title'    => get_the_title(),
			'subtitle' => $cs_summary,
			'image_id' => get_post_thumbnail_id(),
		)
	);
	?>
	<article <?php post_class( 'single-case-study' ); ?>>
		<div class="container-xxl py-5">
			<div class="row g-5">

				<!-- Facts column -->
				<aside class="col-12 col-lg-4">
					<dl class="case-facts">
						<?php if ( $cs_client ) : ?>
							<dt><?php esc_html_e( 'Client', 'harbor' ); ?></dt><dd><?php echo esc_html( $cs_client ); ?></dd>
						<?php endif; ?>
						<?php if ( is_array( $cs_industries ) ) : ?>
							<dt><?php esc_html_e( 'Industry', 'harbor' ); ?></dt>
							<dd><?php echo esc_html( implode( ', ', wp_list_pluck( $cs_industries, 'name' ) ) ); ?></dd>
						<?php endif; ?>
						<?php if ( $cs_year ) : ?>
							<dt><?php esc_html_e( 'Year', 'harbor' ); ?></dt><dd><?php echo esc_html( $cs_year ); ?></dd>
						<?php endif; ?>
						<?php if ( is_array( $cs_services ) && $cs_services ) : ?>
							<dt><?php esc_html_e( 'Services', 'harbor' ); ?></dt>
							<dd><?php echo esc_html( implode( ', ', $cs_services ) ); ?></dd>
						<?php endif; ?>
						<?php if ( $cs_website ) : ?>
							<dt><?php esc_html_e( 'Website', 'harbor' ); ?></dt>
							<dd><a href="<?php echo esc_url( $cs_website ); ?>" target="_blank" rel="noopener noreferrer"><?php echo esc_html( wp_parse_url( $cs_website, PHP_URL_HOST ) ); ?></a></dd>
						<?php endif; ?>
					</dl>

					<?php if ( have_rows( 'cs_results' ) ) : ?>
						<ul class="list-unstyled case-results">
							<?php
							while ( have_rows( 'cs_results' ) ) :
								the_row();
								$result_value = get_sub_field( 'result_value' );
								$result_label = get_sub_field( 'result_label' );
								if ( ! $result_value || ! $result_label ) {
									continue;
								}
								?>
								<li class="mb-3">
									<strong class="d-block text-36"><?php echo esc_html( $result_value ); ?></strong>
									<span><?php echo esc_html( $result_label ); ?></span>
								</li>
							<?php endwhile; ?>
						</ul>
					<?php endif; ?>
				</aside>

				<!-- Story -->
				<div class="col-12 col-lg-8">
					<div class="entry-content">
						<?php the_content(); ?>
					</div>

					<?php if ( is_array( $cs_gallery ) && $cs_gallery ) : ?>
						<div class="row g-3 mt-4">
							<?php foreach ( $cs_gallery as $image_id ) : ?>
								<div class="col-6 col-md-4">
									<?php echo wp_get_attachment_image( $image_id, 'harbor-card', false, array( 'class' => 'img-fluid w-100 d-block rounded-3' ) ); ?>
								</div>
							<?php endforeach; ?>
						</div>
					<?php endif; ?>

					<?php
					if ( $cs_testimonial && 'publish' === get_post_status( $cs_testimonial ) ) :
						$quote = get_field( 'testimonial_quote', $cs_testimonial );
						$name  = get_field( 'testimonial_name', $cs_testimonial );
						if ( $quote ) :
							?>
							<figure class="testimonial p-4 mt-5 rounded-3">
								<blockquote class="mb-2"><p class="mb-0"><?php echo esc_html( $quote ); ?></p></blockquote>
								<?php if ( $name ) : ?>
									<figcaption class="fw-bold"><?php echo esc_html( $name ); ?></figcaption>
								<?php endif; ?>
							</figure>
						<?php endif; ?>
					<?php endif; ?>
				</div>

			</div>
		</div>
	</article>

	<div class="container-xxl">
		<?php
		the_post_navigation(
			array(
				'prev_text' => '<span class="nav-label">' . esc_html__( 'Previous case study', 'harbor' ) . '</span> %title',
				'next_text' => '<span class="nav-label">' . esc_html__( 'Next case study', 'harbor' ) . '</span> %title',
			)
		);
		?>
	</div>
	<?php
endwhile;

get_footer();
````





### Line by line



<ul>
<li><code>has_archive =&gt; 'case-studies'</code> gives the listing its URL; the taxonomy gives each industry a URL of its own, and the filter is plain links, so every filtered list can be bookmarked and indexed.</li>
<li><code>get_the_terms()</code> returns an array, <code>false</code>, or a <code>WP_Error</code>: the <code>is_array()</code> checks cover all three.</li>
<li>The checkbox field returns an array of values (<code>design</code>); to print the labels instead, set its Return Format to Label.</li>
<li>The gallery returns IDs because the field is set to Image ID; <code>wp_get_attachment_image()</code> adds alt text and <code>srcset</code>.</li>
<li>The facts are a <code>&lt;dl&gt;</code>: a list of terms and values is what it is, and screen readers read it as such.</li>
<li>The Latest posts section (site templates guide, Part 4) can show case studies on the home page: set its post type to Case studies; the card part is picked by post type.</li>
</ul>


### Build it



<ol>
<li>Add the post type and taxonomy, save Permalinks, create the field group, add <code>case_studies_intro</code> to Theme Settings.</li>
<li>Create the three files and <code>harbor-card</code> images (the starter theme registers the size).</li>
<li>Add six case studies in three industries, with featured images, results and galleries; leave one without a testimonial and one without a website.</li>
<li>Open <code>/case-studies/</code>: filter links, cards, pagination at 7+ items. Click an industry: the hero shows its name and description.</li>
<li>Open a case study: facts, results, story, gallery, testimonial, previous and next; the global call to action from the footer.</li>
<li>On the home page add a <strong>Latest posts</strong> section set to Case studies, selected mode, and pick three.</li>
</ol>

<p><strong>On your own:</strong> add a <code>cs_featured</code> True/False and show featured case studies first on the listing with <code>pre_get_posts</code> and <code>meta_key</code> ordering (Lesson 20), without a second query.</p>


### Check the AI



<p>Write single-case_study.php showing the client, the first gallery image, the results repeater, the industry and a link to the client's site.</p>

AI answer



````php
<?php
// single-case_study.php
query_posts( 'post_type=case_study&posts_per_page=1&p=' . $_GET['id'] );
the_post();
?>
<h1><?php echo get_field( 'cs_client' ); ?> - <?php the_title(); ?></h1>
<img src="<?php echo get_field( 'cs_gallery' )[0]['url']; ?>">
<?php foreach ( get_field( 'cs_results' ) as $r ) { echo '<b>' . $r['result_value'] . '</b> ' . $r['result_label']; } ?>
<p>Industry: <?php echo get_the_terms( get_the_ID(), 'case_industry' )[0]->name; ?></p>
<a href="<?php echo get_field( 'cs_website' ); ?>" target="_blank">Visit site</a>
````



<details><summary>Show the problems (7)</summary>

<ol>
<li><strong><code>query_posts()</code> with <code>$_GET['id']</code></strong>: replaces the main query from an unsanitised URL parameter; the single template already has its post.</li>
<li><strong>No <code>get_header()</code> or <code>get_footer()</code></strong>, and nothing escaped.</li>
<li><strong><code>get_field( 'cs_gallery' )[0]['url']</code></strong>: assumes an array of arrays; with Image ID return it is an ID, and with an empty gallery it is <code>false</code>: a fatal error.</li>
<li><strong><code>foreach</code> on the repeater</strong> without a check: <code>false</code> when empty; and nothing escaped.</li>
<li><strong><code>get_the_terms()[0]</code></strong> on a post with no industry: <code>false[0]</code>, a warning; on an error, a fatal error.</li>
<li><strong><code>target="_blank"</code> without <code>rel</code></strong>, and the URL unescaped.</li>
<li><strong>Client name inside the <code>h1</code></strong>: the title is the title; the client belongs in the facts list.</li>
</ol>

<p>The corrected version is <code>single-case_study.php</code> above.</p>
</details>

<ul>
<li>
<code>/case-studies/</code> lists case studies with an industry filter and pagination; industry URLs work.
</li>
<li>
The details page shows facts, results, gallery and testimonial only when they have content.
</li>
<li>
A case study with no industry, no website and no testimonial renders without warnings (WP_DEBUG on).
</li>
<li>
The home page shows three selected case studies through the Latest posts section.
</li>
</ul>

## Contact page with Contact Form 7 or Gravity Forms

<p>The form most projects ship: a form plugin placed by shortcode in a section, next to the contact details from Theme Settings, with spam protection, reliable email and stored submissions.</p>

<strong>You know this from Elementor</strong>

<p>Elementor Pro has a Form widget. On a classic theme the form comes from a plugin and is placed with a <strong>shortcode</strong>: <strong>Contact Form 7</strong> (free, the standard stack's default) or <strong>Gravity Forms</strong> (paid, more features: conditional logic, multi-page, entries). Lesson 22's <code>acf_form()</code> is for forms that create posts (enquiries staff review); a contact form that sends an email is a plugin's job.</p>



### Contact Form 7 or Gravity Forms



<table>
<thead><tr><th></th><th>Contact Form 7</th><th>Gravity Forms</th></tr></thead>
<tbody>
<tr><td>Cost</td><td>Free (WordPress.org)</td><td>Paid licence, vendor download</td></tr>
<tr><td>Shortcode</td><td><code>[contact-form-7 id="..." title="Contact"]</code></td><td><code>[gravityform id="1" title="false" ajax="true"]</code></td></tr>
<tr><td>Build the form</td><td>Text template with tags (<code>[text* your-name]</code>)</td><td>Drag-and-drop builder, conditional logic, multi-page</td></tr>
<tr><td>Stored submissions</td><td>Add the Flamingo plugin (same author)</td><td>Built in (Entries)</td></tr>
<tr><td>Spam</td><td>Its integrations screen (reCAPTCHA, and others: check the current list); plus Akismet or a honeypot add-on</td><td>Built-in honeypot and anti-spam options; reCAPTCHA add-on</td></tr>
<tr><td>Email delivery</td><td>Both need WP Mail SMTP (standard stack): PHP <code>mail()</code> is unreliable</td><td>Same</td></tr>
<tr><td>Styling</td><td>Plain markup; style it in <code>app.css</code> (below)</td><td>Its own CSS, or theme-side styling through its classes and filters</td></tr>
<tr><td>Choose it when</td><td>A contact or enquiry form, no budget</td><td>Quotes, bookings, multi-step forms, a client who will manage entries in the admin</td></tr>
</tbody>
</table>



### Step 1: the Form section (layout form)



<p>In ACF, add a layout <strong>Form</strong> to <strong>Page sections</strong>: <code>form_heading</code> Text, <code>form_text</code> Text Area (No formatting), <code>form_shortcode</code> Text (instructions: "paste the form's shortcode"), and the Section settings clone. Add <code>'form'</code> to the allowlist.</p>

wp-content/themes/harbor/template-parts/sections/form.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: Form  (layout "form")  - Contact Form 7 or Gravity Forms by shortcode
|--------------------------------------------------------------------------
*/

$heading_tag = ! empty( $args['heading_tag'] ) ? $args['heading_tag'] : 'h2';

$form_heading   = get_sub_field( 'form_heading' );
$form_text      = get_sub_field( 'form_text' );
$form_shortcode = trim( (string) get_sub_field( 'form_shortcode' ) );  // for example [contact-form-7 id="a1b2c3d" title="Contact"]

// Only the two form plugins' shortcodes may run from this field: an editor cannot run arbitrary shortcodes.
if ( ! preg_match( '/^\[(contact-form-7|gravityform)\s[^\]]*\]$/', $form_shortcode ) ) {
	return;
}
?>
<section<?php harbor_section_atts( 'form-section' ); ?>>
	<div class="container-xxl">
		<div class="row g-5">

			<div class="col-12 col-lg-5">
				<?php if ( $form_heading ) : ?>
					<<?php echo tag_escape( $heading_tag ); ?> class="text-36 mb-3"><?php echo esc_html( $form_heading ); ?></<?php echo tag_escape( $heading_tag ); ?>>
				<?php endif; ?>
				<?php if ( $form_text ) : ?>
					<p><?php echo esc_html( $form_text ); ?></p>
				<?php endif; ?>
				<?php get_template_part( 'template-parts/contact-details' ); ?>
			</div>

			<div class="col-12 col-lg-7">
				<?php echo do_shortcode( $form_shortcode ); // the plugin escapes its own output ?>
			</div>

		</div>
	</div>
</section>
````



wp-content/themes/harbor/template-parts/contact-details.php



````php
<?php
/**
 * Contact details from Theme Settings: phone, email, address, social links.
 * Used by the Form section and the footer.
 *
 * @package Harbor
 */

$phone   = harbor_option( 'site_phone' );
$email   = harbor_option( 'site_email' );
$address = harbor_option( 'site_address' );

if ( ! $phone && ! $email && ! $address ) {
	return;
}
?>
<ul class="list-unstyled contact-details mb-0">
	<?php if ( $phone ) : ?>
		<li><a href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $phone ) ); ?>"><?php echo esc_html( $phone ); ?></a></li>
	<?php endif; ?>
	<?php if ( $email && is_email( $email ) ) : ?>
		<li><a href="<?php echo esc_url( 'mailto:' . antispambot( $email ) ); ?>"><?php echo esc_html( antispambot( $email ) ); ?></a></li>
	<?php endif; ?>
	<?php if ( $address ) : ?>
		<li><address class="mb-0"><?php echo nl2br( esc_html( $address ) ); ?></address></li>
	<?php endif; ?>
</ul>
````



<p>The <code>preg_match()</code> is the important line: a text field that is passed to <code>do_shortcode()</code> would let any editor run any shortcode on the site; this one accepts only the two form plugins' shortcodes.</p>


### Step 2: Contact Form 7, production settings



<ol>
<li>Install Contact Form 7, WP Mail SMTP and Flamingo (the plugin pages have the commands). Configure SMTP with the client's provider and send the test email.</li>
<li><strong>Contact &rsaquo; Add New</strong>: fields name, email, phone (optional), message; mark required ones with <code>*</code>. In <strong>Mail</strong>: To = the client's inbox, From = an address on the site's domain (the SMTP account), Reply-To = <code>[your-email]</code>, Subject with the site name.</li>
<li><strong>Messages</strong> tab: plain, friendly texts. <strong>Integration</strong>: enable a spam check the plugin supports and set its keys; Flamingo stores every submission under <strong>Flamingo &rsaquo; Inbound Messages</strong>.</li>
<li>Copy the shortcode into the Form section of the Contact page.</li>
<li>Style it in <code>app.css</code>:</li>
</ol>

wp-content/themes/harbor/assets/css/app.css (add)



````text
/* Contact Form 7 inside the Form section: Bootstrap-like controls without touching the plugin */
.form-section .wpcf7 input:not([type="submit"]):not([type="checkbox"]),
.form-section .wpcf7 textarea,
.form-section .wpcf7 select { width: 100%; padding: 10px 12px; border: 1px solid #ccd5df; border-radius: 8px; font: inherit; }
.form-section .wpcf7 label { display: block; margin-bottom: 12px; font-weight: 600; }
.form-section .wpcf7 input[type="submit"] { padding: 10px 18px; border: 0; border-radius: 8px; background: var(--brand); color: #fff; font-weight: 700; }
.form-section .wpcf7-not-valid-tip { display: block; margin-top: 4px; color: #b3261e; font-size: .9rem; }
.form-section .wpcf7-response-output { margin: 16px 0 0; padding: 10px 12px; border: 1px solid #ccd5df; border-radius: 8px; }
````





### Step 3: the Contact page



<ol>
<li>Create the page "Contact" (normal page: the page hero holds the <code>h1</code>).</li>
<li>Sections: <strong>Form</strong> (heading "Get in touch", the shortcode), then <strong>Text and image</strong> with the address and a photo. A map: <code>wp_kses_post()</code> strips iframes, so an embedded Google Map needs its own small section with the embed URL in a URL field and the iframe written in the template, not pasted by an editor.</li>
<li>Set the page's call to action to "Nothing": a contact page should not ask for contact.</li>
<li>Test: submit with errors (required fields), submit for real, confirm the email arrives and Flamingo has it, check the phone width.</li>
</ol>


### Gravity Forms instead



<p>Install the vendor zip and enter the licence (never in Git). Build the form, enable the honeypot in the form settings, set the notification's From to a domain address, and paste <code>[gravityform id="1" title="false" ajax="true"]</code> into the same Form section. The section's allowlist already accepts it.</p>


### Check the AI



<p>Make a form section that runs the shortcode from an ACF field, and a contact section where the form id comes from the URL so marketing can A/B test, with Facebook Lead tracking on submit.</p>

AI answer



````php
<?php
// sections/form.php
$shortcode = get_sub_field( 'form_shortcode' );
echo do_shortcode( $shortcode );
// sections/contact.php: show the form chosen in the URL so marketing can A/B test
echo do_shortcode( '[contact-form-7 id="' . $_GET['form'] . '"]' );
?>
<script>
document.querySelector('form').addEventListener('submit', function () { fbq('track', 'Lead'); });
</script>
````



<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Any shortcode runs</strong>: an editor who types <code>[some_admin_shortcode]</code> runs it on the public site. Allowlist the form shortcodes.</li>
<li><strong><code>$_GET['form']</code> into a shortcode</strong>: unsanitised input decides what renders; and a form id in the URL is not how A/B tests are done (use two pages or the plugin's own tools).</li>
<li><strong>Inline <code>&lt;script&gt;</code> in a template</strong>: blocked by a strict content security policy, duplicated on every use, and <code>fbq</code> may not exist (an error). Tracking belongs in the consent-managed tracking plugin and fires on the form's success event, not on submit.</li>
<li><strong><code>document.querySelector('form')</code></strong> picks the first form on the page, which may be the search form in the header.</li>
<li><strong>No empty check</strong>: an empty field prints nothing, silently, and nobody knows the form is missing.</li>
</ol>

<p>The corrected version is <code>form.php</code> above; tracking goes through the consent plugin (senior track plugin pages).</p>
</details>

<ul>
<li>
The Contact page shows the Form section with Contact Form 7 (or Gravity Forms) next to the contact details from Theme Settings.
</li>
<li>
A shortcode that is not a form shortcode in the field renders nothing.
</li>
<li>
A real submission arrives by email through SMTP and is stored (Flamingo or Entries).
</li>
<li>
Required-field errors show in place; the form works at phone width.
</li>
</ul>

## The standard project, page by page

<p>Home, About, Case studies, Blog, Contact: which template, which sections, which fields and which plugin, so you can build the next client site from this list.</p>

<strong>You know this from Elementor</strong>

<p>This is the page list you already plan for every client. The difference: each page is now a known template plus known sections, and a new site is mostly content entry.</p>

<table>
<thead><tr><th>Page</th><th>Template</th><th>Sections and fields</th><th>Plugins</th><th>Where</th></tr></thead>
<tbody>
<tr><td><strong>Home</strong> </td><td><code>front-page.php</code> (sections are the page; first section is the h1)</td><td>Hero &middot; Text and image (why us) &middot; Latest posts set to Case studies, selected &middot; Testimonials &middot; Latest posts set to Blog, recent &middot; FAQ &middot; Global call to action</td><td>ACF PRO or SCF</td><td>Templates guide, Parts 4 to 6</td></tr>
<tr><td><strong>About</strong> </td><td><code>page.php</code> (page hero with subtitle and image, content, sections)</td><td>Content from the editor, then: Text and image (story) &middot; Class grid or a team grid &middot; Testimonials &middot; Global call to action from the footer</td><td>ACF PRO or SCF</td><td>Templates guide, Parts 4 and 7</td></tr>
<tr><td><strong>Case studies</strong> (listing)</td><td><code>archive-case_study.php</code></td><td>Industry filter, cards, pagination; subtitle from Theme Settings</td><td>ACF PRO or SCF (gallery, results)</td><td>Part 1 here</td></tr>
<tr><td><strong>Case study</strong> (details)</td><td><code>single-case_study.php</code></td><td>Facts, results, story, gallery, testimonial, previous and next; the global call to action</td><td></td><td>Part 1 here</td></tr>
<tr><td><strong>Blog</strong> (listing)</td><td><code>home.php</code> (the Posts page) and <code>archive.php</code></td><td>Page hero, category filter, featured first post, cards, pagination</td><td></td><td>Templates guide, Part 8</td></tr>
<tr><td><strong>Blog post</strong> (details)</td><td><code>single.php</code></td><td>Header, image, content, tags, author, previous and next, related posts, comments; subtitle and hand-picked related posts from fields</td><td></td><td>Templates guide, Part 9</td></tr>
<tr><td><strong>Contact</strong> </td><td><code>page.php</code></td><td>Form section (shortcode) with contact details &middot; Text and image (address, map) &middot; call to action set to Nothing</td><td>Contact Form 7 + WP Mail SMTP + Flamingo, or Gravity Forms</td><td>Part 2 here</td></tr>
<tr><td>Every page</td><td><code>header.php</code>, <code>footer.php</code></td><td>Logo, menus, header button, announcement bar; footer columns from Theme Settings; global call to action</td><td></td><td>Templates guide, Parts 2, 3 and 5</td></tr>
<tr><td>Landing or campaign pages</td><td><code>page-template/landing.php</code></td><td>Any sections; the first is the h1; the call to action placed as a section</td><td></td><td>Templates guide, Part 6</td></tr>
</tbody>
</table>



### Build order for a new project



<ol>
<li>Install the standard stack for the project (senior track plugin pages) and one fields engine; put the design's colours and fonts in <code>app.css</code>.</li>
<li>Import or sync the field groups from the last project (<code>acf-json/</code>): Theme Settings, Page sections, Page hero, Post, Case study, Page call to action. Rename only what the design renames.</li>
<li>Post types and taxonomies in <code>inc/post-types.php</code>; permalinks saved.</li>
<li>Header and footer; Theme Settings filled.</li>
<li>Sections: copy <code>template-parts/sections/</code> and adjust the markup to the design; add new layouts only for what the design needs.</li>
<li>Pages in the order above; content entry; the global call to action.</li>
<li>The final checklist, then hand-over (Lesson 26).</li>
</ol>

<blockquote>

<p><strong>What you reuse, what you redo</strong> Reuse: the field groups, the loop, the helpers, the card and hero parts, the form section, the post type code. Redo per project: the section markup and CSS (the design), the Theme Settings content, the menus. That split is why the second project takes a fraction of the first.</p></blockquote>

<ul>
<li>
Every page in the table exists on Harbor Fitness and uses the template named.
</li>
<li>
The home page uses the Latest posts section twice: case studies (selected) and blog posts (recent).
</li>
<li>
The About page combines editor content with sections under it.
</li>
<li>
You can list, without notes, which files to copy to a new project and which to rewrite.
</li>
</ul>

## Final checklist for the production project

<table>
<thead><tr><th>Check</th><th>How</th></tr></thead>
<tbody>
<tr><td>All six pages</td><td>Home, About, Case studies (listing and one case study), Blog (listing and one post), Contact: open each on desktop and phone</td></tr>
<tr><td>Content entry only</td><td>A second person can add a case study, a blog post and a home-page section without touching code</td></tr>
<tr><td>Forms</td><td>A real submission: email received through SMTP, stored in Flamingo or Entries, spam check active</td></tr>
<tr><td>Empty states</td><td>A case study with no gallery, no results and no testimonial; a listing with one industry; a Latest posts section with no picks</td></tr>
<tr><td>Escaping and warnings</td><td>WP_DEBUG on: no notices on any of the six pages</td></tr>
<tr><td>Hand-over</td><td>The page-by-page table filled in for this project, in the hand-over document (Lesson 26)</td></tr>
</tbody>
</table>

<p><strong>Explain it out loud (no notes, no AI):</strong> why the case studies listing needs no custom query; why the form shortcode field is allowlisted; what the Latest posts section does when the editor picks a draft post; which files you copy to the next project.</p>

## Sources

<a href="https://developer.wordpress.org/reference/functions/register_post_type/">register_post_type()
has_archive, rewrite, supports, show_in_rest.
</a>
<a href="https://developer.wordpress.org/reference/functions/register_taxonomy/">register_taxonomy()
Taxonomies for a post type.
</a>
<a href="https://developer.wordpress.org/reference/functions/get_the_terms/">get_the_terms()
Returns array, false or WP_Error.
</a>
<a href="https://developer.wordpress.org/reference/classes/wp_query/#post-page-parameters">WP_Query post__in and orderby
Keeping the editor's order.
</a>
<a href="https://contactform7.com/docs/">Contact Form 7 docs
Form tags, mail, integrations, Flamingo.
</a>
<a href="https://docs.gravityforms.com/">Gravity Forms docs
Shortcode, honeypot, notifications.
</a>
<a href="https://www.advancedcustomfields.com/resources/gallery/">ACF Gallery field
Return formats.
</a>
