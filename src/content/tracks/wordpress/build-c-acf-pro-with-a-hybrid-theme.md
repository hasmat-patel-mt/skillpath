---
title: "Build C: ACF Pro with a hybrid theme"
description: "Use PHP templates for structure and ACF Pro for structured, typed content: field groups in version control, an options page, and Flexible Content."
order: 44
section: "Module 12: Same brief, three builds"
minutes: 10
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Architecture</b> Theme structure, field groups, acf-json.

<em>Hour 2 · Guided</em> <b>Fields &amp; shell</b> Theme, field groups, options page, header/footer.

<em>Hour 3 · Build alone</em> <b>Sections &amp; pages</b> Flexible sections, archive, single, contact form.

<em>Hour 4 · Review</em> <b>Escape &amp; test</b> Security pass, acceptance list, log time.

## Senior HTML developer fast-track

<p>Lesson 44 is the whole of <strong>Day 28</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Markup for sections.</p>

<strong>Spend your time on</strong> 

<p>Building the version a senior developer is expected to ship: clean templates, acf-json, options page, secure form.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Hand-coded site</td><td>Custom theme with ACF-driven sections</td></tr><tr><td>Build pipeline</td><td>Vite/Sass + enqueue</td></tr><tr><td>Client-editable content</td><td>Flexible Content or ACF blocks</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Ship Build C with no inline styles, escaped output everywhere, and a documented content model.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=acf+custom+wordpress+theme+project+tutorial">ACF custom theme project</a></li><li><a href="https://www.youtube.com/results?search_query=acf+blocks+project+tutorial">ACF blocks project</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+theme+development+best+practices">WordPress theme best practices</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Choosing "hybrid" and setting up

<p>A <strong>classic</strong> theme builds pages with PHP template files. A <strong>hybrid</strong> theme is a classic theme that also ships a <code>theme.json</code>, so the editor and front end share your design tokens (Module 9). For Build C use a classic theme with a <code>theme.json</code> that reuses the exact token file from Build A (you can copy the <code>settings</code> block). That keeps the colours, sizes, and spacing identical, and it means content editors still get a consistent block editor for any free-form text.</p>

<p>Set up the <code>capstone-c</code> local site, activate the shared <em>Brightside Content</em> plugin, install <strong>ACF Pro</strong> (commercial; Flexible Content, Repeater, and Options pages are Pro features), and enter the same sample content.</p>


````text
brightside-acf/
├─ style.css                theme header
├─ theme.json               same tokens as Build A (settings + styles)
├─ functions.php            loads files from inc/ only
├─ header.php  footer.php
├─ front-page.php           Home: loops the "sections" Flexible Content field
├─ archive-service.php      Services list
├─ single-service.php
├─ page-contact.php         Contact page (slug "contact")
├─ index.php                required fallback
├─ acf-json/                ★ field groups saved as JSON → committed to Git
├─ inc/
│  ├─ setup.php             theme supports, menus, enqueue
│  ├─ acf.php               JSON paths + options page
│  └─ forms.php             admin-post contact handler
├─ template-parts/
│  ├─ sections/             hero.php  services-teaser.php  testimonials.php  cta-band.php
│  ├─ card-service.php
│  └─ contact-form.php
└─ assets/css/main.css
````


## 2 Field groups in acf-json

<p>ACF can save every field group as a JSON file when a folder named <code>acf-json</code> exists in your active theme, and it can load groups from there. That makes field groups version-controllable and portable. Make the paths explicit so nobody has to guess:</p>

inc/acf.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Save field groups into the theme's acf-json folder.
add_filter(
	'acf/settings/save_json',
	function ( $path ) {
		return get_stylesheet_directory() . '/acf-json';
	}
);

// Load field groups from the same folder.
add_filter(
	'acf/settings/load_json',
	function ( $paths ) {
		$paths[] = get_stylesheet_directory() . '/acf-json';
		return $paths;
	}
);

// Options page (Pro): one place for contact details.
add_action(
	'acf/init',
	function () {
		if ( ! function_exists( 'acf_add_options_page' ) ) {
			return;
		}
		acf_add_options_page(
			array(
				'page_title' => __( 'Site details', 'brightside-acf' ),
				'menu_title' => __( 'Site details', 'brightside-acf' ),
				'menu_slug'  => 'site-details',
				'capability' => 'edit_posts',
				'redirect'   => false,
			)
		);
	}
);
````


<p>Because the filters add the folder to the load paths, a teammate who pulls your repo sees a <strong>Sync available</strong> notice in <strong>ACF → Field Groups</strong> and can import the groups with one click. Field groups become code you can review, not clicks you must remember.</p>

<p>Build these three field groups in the ACF UI (then confirm JSON files appear in <code>acf-json/</code>):</p>

<table>
<thead><tr><th>Group</th><th>Location rule</th><th>Fields (name · type)</th></tr></thead>
<tbody>
<tr><td><strong>Service details</strong> </td><td>Post type is equal to Service</td><td><code>price_from</code> · Text; <code>cta_label</code> · Text; <code>features</code> · Repeater (<strong>Pro</strong>) with sub-field <code>feature</code> · Text</td></tr>
<tr><td><strong>Testimonial details</strong> </td><td>Post type is equal to Testimonial</td><td><code>quote</code> · Text Area; <code>author_role</code> · Text</td></tr>
<tr><td><strong>Site details</strong> </td><td>Options Page is equal to Site details</td><td><code>phone</code> · Text; <code>email</code> · Email; <code>address</code> · Text Area; <code>hours</code> · Text Area; <code>services_intro</code> · Text Area</td></tr>
<tr><td><strong>Home sections</strong> </td><td>Page Type is equal to Front Page</td><td><code>sections</code> · Flexible Content (<strong>Pro</strong>), layouts listed below</td></tr>
</tbody>
</table>

<p>Note how <code>services_intro</code> solves the Lesson 42 problem: the Services archive intro text now has a clean editing home on the options page. Compare that with the other two builds.</p>

## 3 Flexible Content for the Home sections

<p><strong>Flexible Content</strong> (Pro) lets an editor stack named layouts in any order. It is the classic ACF way to build flexible landing pages without a page builder. Create a field <code>sections</code> with these layouts. The <em>layout name</em> becomes the template file name, so choose carefully:</p>

<table>
<thead><tr><th>Layout name</th><th>Sub-fields</th></tr></thead>
<tbody>
<tr><td><code>hero</code></td><td><code>heading</code> (Text), <code>subheading</code> (Text), <code>button</code> (Link), <code>image</code> (Image, return Image ID)</td></tr>
<tr><td><code>services_teaser</code></td><td><code>heading</code> (Text), <code>count</code> (Number, default 3)</td></tr>
<tr><td><code>testimonials</code></td><td><code>heading</code> (Text), <code>count</code> (Number, default 2)</td></tr>
<tr><td><code>cta_band</code></td><td><code>heading</code> (Text), <code>button</code> (Link)</td></tr>
</tbody>
</table>

<p>The Home template loops the layouts and hands each one to a template part. The layout name is checked against a file that exists before loading, so a typo cannot include an arbitrary path:</p>

front-page.php


````php
<?php
get_header();
?>
<main id="main">
	<?php
	if ( have_rows( 'sections' ) ) {
		while ( have_rows( 'sections' ) ) {
			the_row();
			$layout = sanitize_key( get_row_layout() );
			$part   = 'template-parts/sections/' . str_replace( '_', '-', $layout );
			if ( locate_template( $part . '.php' ) ) {
				get_template_part( $part );
			}
		}
	}
	?>
</main>
<?php
get_footer();
````


template-parts/sections/hero.php


````php
<?php
$heading    = get_sub_field( 'heading' );
$subheading = get_sub_field( 'subheading' );
$button     = get_sub_field( 'button' );   // Link field: array with url, title, target.
$image_id   = get_sub_field( 'image' );    // Image field set to return the ID.
?>
<section class="section section--hero">
	<div class="wrap">
		<?php if ( $heading ) : ?>
			<h1><?php echo esc_html( $heading ); ?></h1>
		<?php endif; ?>
		<?php if ( $subheading ) : ?>
			<p class="lead"><?php echo esc_html( $subheading ); ?></p>
		<?php endif; ?>
		<?php if ( $button && ! empty( $button['url'] ) ) : ?>
			<a class="button" href="<?php echo esc_url( $button['url'] ); ?>"><?php echo esc_html( $button['title'] ); ?></a>
		<?php endif; ?>
		<?php
		if ( $image_id ) {
			echo wp_get_attachment_image( (int) $image_id, 'large', false, array( 'loading' => 'eager' ) );
		}
		?>
	</div>
</section>
````


<p><code>wp_get_attachment_image()</code> returns safe, complete image markup (with <code>srcset</code> and dimensions), so it is printed directly; text fields get <code>esc_html()</code>, URLs <code>esc_url()</code>. The teaser section runs a normal <code>WP_Query</code> for the <code>service</code> CPT, using <code>posts_per_page</code> from the <code>count</code> field (cast with <code>absint()</code>) and <code>menu_order</code> ordering, then loops calling <code>template-parts/card-service.php</code>; restore with <code>wp_reset_postdata()</code>.</p>

<blockquote>

<p><strong>ACF Blocks alternative (Pro)</strong> Instead of Flexible Content, you can register each section as an ACF Block with a <code>block.json</code> and a PHP render template, so editors insert sections in the normal block editor (Module 9). Choose Flexible Content for a fixed Home layout controlled in one field; choose ACF Blocks when sections must be used inside any post or page. Whichever you choose, say why in your report.</p></blockquote>

## 4 Options page values, archive, and single

<p>Read options page values with the <code>'option'</code> post ID. The footer and the Contact page now share one source:</p>

footer.php (contact block)


````php
<?php
$phone = get_field( 'phone', 'option' );
$email = get_field( 'email', 'option' );
?>
<address class="contact-details">
	<?php if ( $phone ) : ?>
		<p><a href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $phone ) ); ?>"><?php echo esc_html( $phone ); ?></a></p>
	<?php endif; ?>
	<?php if ( $email ) : ?>
		<p><a href="<?php echo esc_url( 'mailto:' . $email ); ?>"><?php echo esc_html( $email ); ?></a></p>
	<?php endif; ?>
	<?php echo wp_kses_post( wpautop( (string) get_field( 'address', 'option' ) ) ); ?>
</address>
````


archive-service.php


````php
<?php get_header(); ?>
<main id="main">
	<div class="wrap">
		<h1><?php post_type_archive_title(); ?></h1>
		<?php
		$intro = get_field( 'services_intro', 'option' );
		if ( $intro ) {
			echo wp_kses_post( wpautop( $intro ) );
		}
		?>
		<div class="card-grid">
			<?php
			while ( have_posts() ) {
				the_post();
				get_template_part( 'template-parts/card-service' );
			}
			the_posts_pagination();
			?>
		</div>
	</div>
</main>
<?php get_footer();
````


<p>The main archive query already runs, so the template needs no new <code>WP_Query</code>. To order services by <em>Menu order</em>, add a <code>pre_get_posts</code> function in <code>inc/setup.php</code> that, for the main query on the <code>service</code> archive on the front end, sets <code>orderby</code> to <code>menu_order</code> and <code>order</code> to <code>ASC</code>.</p>

<p><code>single-service.php</code> prints the title, the featured image, <code>the_content()</code>, the <code>price_from</code> field, and the <code>features</code> repeater as a list (loop with <code>have_rows( 'features' )</code> and <code>get_sub_field( 'feature' )</code>, each escaped with <code>esc_html()</code>), then the CTA button with <code>cta_label</code>.</p>

## 5 The contact form with admin-post

<p>Custom form handling is the "full control" option from Module 10. It needs care: a nonce, a honeypot, validation, sanitising, and a safe redirect. The form partial:</p>

template-parts/contact-form.php


````php
<?php
$status = isset( $_GET['status'] ) ? sanitize_key( wp_unslash( $_GET['status'] ) ) : '';
?>
<?php if ( 'sent' === $status ) : ?>
	<p class="notice notice--ok" role="status"><?php esc_html_e( 'Thanks, we will reply within one working day.', 'brightside-acf' ); ?></p>
<?php elseif ( 'error' === $status ) : ?>
	<p class="notice notice--error" role="alert"><?php esc_html_e( 'Please check your name, a valid email, and a message.', 'brightside-acf' ); ?></p>
<?php endif; ?>

<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
	<input type="hidden" name="action" value="brightside_contact">
	<?php wp_nonce_field( 'brightside_contact', 'brightside_nonce' ); ?>
	<p><label for="bs-name"><?php esc_html_e( 'Name', 'brightside-acf' ); ?></label>
	<input id="bs-name" name="bs_name" type="text" required></p>
	<p><label for="bs-email"><?php esc_html_e( 'Email', 'brightside-acf' ); ?></label>
	<input id="bs-email" name="bs_email" type="email" required></p>
	<p><label for="bs-message"><?php esc_html_e( 'Message', 'brightside-acf' ); ?></label>
	<textarea id="bs-message" name="bs_message" rows="6" required></textarea></p>
	<p class="hp" aria-hidden="true"><label>Leave blank <input name="bs_website" type="text" tabindex="-1" autocomplete="off"></label></p>
	<button type="submit" class="button"><?php esc_html_e( 'Send message', 'brightside-acf' ); ?></button>
</form>
````


<p>Hide <code>.hp</code> off-screen in CSS (not with <code>display:none</code>, which some bots skip). The handler:</p>

inc/forms.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function brightside_handle_contact() {
	$nonce = isset( $_POST['brightside_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['brightside_nonce'] ) ) : '';
	if ( ! wp_verify_nonce( $nonce, 'brightside_contact' ) ) {
		wp_die( esc_html__( 'Security check failed.', 'brightside-acf' ), '', array( 'response' => 403 ) );
	}

	$back = wp_get_referer();
	if ( ! $back ) {
		$back = home_url( '/contact/' );
	}

	// Honeypot: bots fill it, people do not. Pretend success.
	if ( ! empty( $_POST['bs_website'] ) ) {
		wp_safe_redirect( add_query_arg( 'status', 'sent', $back ) );
		exit;
	}

	$name    = isset( $_POST['bs_name'] ) ? sanitize_text_field( wp_unslash( $_POST['bs_name'] ) ) : '';
	$email   = isset( $_POST['bs_email'] ) ? sanitize_email( wp_unslash( $_POST['bs_email'] ) ) : '';
	$message = isset( $_POST['bs_message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['bs_message'] ) ) : '';

	if ( '' === $name || ! is_email( $email ) || '' === $message ) {
		wp_safe_redirect( add_query_arg( 'status', 'error', $back ) );
		exit;
	}

	$to = get_field( 'email', 'option' );
	if ( ! is_email( $to ) ) {
		$to = get_option( 'admin_email' );
	}

	$body = sprintf( "Name: %s\nEmail: %s\n\n%s", $name, $email, $message );
	$sent = wp_mail(
		$to,
		/* translators: %s: sender name. */
		sprintf( __( 'New enquiry from %s', 'brightside-acf' ), $name ),
		$body,
		array( 'Reply-To: ' . $email )
	);

	wp_safe_redirect( add_query_arg( 'status', $sent ? 'sent' : 'error', $back ) );
	exit;
}
add_action( 'admin_post_nopriv_brightside_contact', 'brightside_handle_contact' );
add_action( 'admin_post_brightside_contact', 'brightside_handle_contact' );
````


<p>Two hooks, because <code>admin_post_nopriv_*</code> serves logged-out visitors and <code>admin_post_*</code> serves logged-in ones. If you prefer less code, Contact Form 7 is a valid choice for this build, but you then lose the "everything in the repo" advantage; whichever you pick, record it.</p>

<blockquote>

<p><strong>Store the right thing</strong> This handler only emails. If mail delivery fails on the host, the enquiry is lost. A professional build also saves each enquiry (for example as a private CPT) or uses an SMTP service. That is a "Further work" note for the report, not a hidden gap.</p></blockquote>

## 6 Acceptance criteria and time-box schedule

<ul>
<li>Field groups exist as JSON files in <code>acf-json/</code> and a fresh clone shows <strong>Sync available</strong> (or loads them) with no manual rebuilding.</li>
<li>Home is assembled from the <code>sections</code> Flexible Content field; an editor can reorder or remove a section without code.</li>
<li>Phone, email, address, hours, and the Services intro come from the Options page; changing a value updates the footer and the Contact page.</li>
<li><code>/services/</code> uses <code>archive-service.php</code> in menu order; single services show the repeater features and price.</li>
<li>Every output is escaped, every input is sanitised, and the form uses a nonce and honeypot; test an empty, invalid, and valid submission.</li>
<li>Design uses only the tokens in <code>theme.json</code> (and CSS variables made from them), with no stray hex codes.</li>
<li>No PHP warnings in <code>debug.log</code>; committed in <code>build-c-acf/</code>; time log updated.</li>
</ul>

<table>
<thead><tr><th>Time</th><th>Task</th><th>Output</th></tr></thead>
<tbody>
<tr><td>0:00–0:30</td><td>Site, ACF Pro, shared plugin, content; theme skeleton and <code>theme.json</code> from Build A</td><td>Theme active</td></tr>
<tr><td>0:30–1:15</td><td>Field groups, <code>acf-json</code>, options page; confirm JSON saved</td><td>Fields editable</td></tr>
<tr><td>1:15–1:45</td><td><code>header.php</code>, <code>footer.php</code>, base CSS</td><td>Site chrome</td></tr>
<tr><td>1:45–2:40</td><td>Section template parts, <code>front-page.php</code>, cards, archive, single</td><td>Home and Services render</td></tr>
<tr><td>2:40–3:20</td><td>Contact page, form and handler, test cases</td><td>Form passes tests</td></tr>
<tr><td>3:20–3:45</td><td>Escaping and security review, mobile and accessibility pass</td><td>Acceptance list ticked</td></tr>
<tr><td>3:45–4:00</td><td>Commit, time log, notes on surprises</td><td>Done</td></tr>
</tbody>
</table>

## Hands-on tasks

<ul>
<li>
Create the hybrid theme with <code>theme.json</code> tokens copied from Build A, and set up <code>capstone-c</code> with ACF Pro and the shared plugin.
</li>
<li>
Build the four field groups and the options page, and confirm JSON files appear in <code>acf-json/</code> and commit them.
</li>
<li>
Create Flexible Content section templates and render Home from the <code>sections</code> field.
</li>
<li>
Build the archive, single, and Contact templates, including the admin-post form with nonce, honeypot, and validation.
</li>
<li>
Run the acceptance list, review every output for escaping, and log real minutes.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Leaving field groups only in the database.</b> Without <code>acf-json</code> committed, a clone of the repo has templates that read fields that do not exist.</li>
<li><b>Echoing ACF values unescaped.</b> Field values are user input. Always use <code>esc_html()</code>, <code>esc_url()</code>, <code>esc_attr()</code>, or <code>wp_kses_post()</code> as appropriate.</li>
<li><b>Forgetting the nonce check or the second hook.</b> Without <code>wp_verify_nonce()</code> the form is open to forged requests, and without both <code>admin_post</code> hooks it works only for logged-in or only for logged-out visitors.</li>
</ul>

## Self-check

<details><summary>What does acf-json give you that the database alone does not?</summary>
Field groups saved as files can be committed, reviewed, and synced to other environments, so templates and the fields they read always travel together.
</details>

<details><summary>Which parts of this build need ACF Pro?</summary>
Flexible Content, Repeater, Options pages, and ACF Blocks are Pro features. Basic field groups and simple field types are available in the free plugin.
</details>

<details><summary>Why are there two admin_post hooks?</summary>
<code>admin_post_nopriv_{action}</code> handles logged-out visitors, and <code>admin_post_{action}</code> handles logged-in users. A public form needs both.
</details>

Mark Lesson 44 complete
