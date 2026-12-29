---
title: "Front-end forms and security"
description: "Let visitors send class enquiries that land in the admin, and close the doors a public form opens."
order: 22
section: "Phase 4: Production skills"
minutes: 15
level: "Advanced"
---

<em>40 min &middot; Learn</em> <b>acf_form and its limits</b> What ACF secures for you and what it does not.

<em>50 min &middot; Guided</em> <b>Build the enquiry page</b> Template, field group, email, rate limit.

<em>30 min &middot; Alone</em> <b>Harden and test</b> Try to break your own form.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Sanitize versus escape.

<strong>You know this from HTML, CSS and JS</strong>

<p>You have built forms with <code>required</code> and <code>type="email"</code>. That validation is a convenience for the visitor and no protection at all: anyone can send any data straight to the server without your form. This lesson is about the checks the server must repeat. The markup, labels and error messages are yours to get right.</p>

<strong>You know this from Elementor</strong>

<p>With the Elementor Pro Form widget you add fields, then choose "Actions After Submit" such as <strong>Email</strong> and <strong>Collect Submissions</strong>, and you can add a Honeypot field or reCAPTCHA against spam. <code>acf_form()</code> is similar, with one big difference: each submission becomes a real post (an <code>enquiry</code>) with ACF fields, so staff review it in the normal admin list and you control every step in code. The email and the anti-spam rules are yours to write.</p>

## Learn

## 1 acf\_form\_head() and acf\_form()

<p><code>acf_form()</code> prints a form for a field group. <code>acf_form_head()</code> processes, validates and saves the submitted data, then redirects. It must run <strong>before any HTML is output</strong>, so it goes above <code>get_header()</code>. Both functions are part of the free ACF plugin's code and of SCF.</p>

<p>Before you write the template, create the field group <code>group_harbor_enquiry</code> (location: post type is enquiry) with <code>enquiry_name</code> (text, required), <code>enquiry_email</code> (email, required), <code>enquiry_class</code> (post object, post type fitness_class, return format Post ID) and <code>enquiry_message</code> (textarea, required).</p>

wp-content/themes/harbor/page-template/enquiry.php


````php
<?php
/**
 * Template Name: Enquiry
 *
 * @package Harbor
 */

if ( function_exists( 'acf_form_head' ) ) {
	acf_form_head();
}

get_header();
?>
<div class="wrap">
	<?php
	while ( have_posts() ) :
		the_post();
		?>
		<h1><?php the_title(); ?></h1>
		<?php the_content(); ?>
	<?php endwhile; ?>

	<?php if ( isset( $_GET['sent'] ) ) : // phpcs:ignore WordPress.Security.NonceVerification.Recommended ?>
		<p class="form-thanks"><?php esc_html_e( 'Thank you. Our team will reply within two working days.', 'harbor' ); ?></p>
	<?php elseif ( function_exists( 'acf_form' ) ) : ?>
		<?php
		acf_form(
			array(
				'post_id'         => 'new_post',
				'new_post'        => array(
					'post_type'   => 'enquiry',
					'post_status' => 'pending',
				),
				'field_groups'    => array( 'group_harbor_enquiry' ),
				'submit_value'    => __( 'Send enquiry', 'harbor' ),
				'return'          => add_query_arg( 'sent', '1', get_permalink( get_queried_object_id() ) ),
				'updated_message' => false,
				'uploader'        => 'basic',
				'honeypot'        => true,
			)
		);
		?>
	<?php else : ?>
		<p><?php esc_html_e( 'The enquiry form is not available right now. Please call us.', 'harbor' ); ?></p>
	<?php endif; ?>
</div>
<?php
get_footer();
````


<p><strong>What this prints.</strong> The "Class enquiry" page with its title, one paragraph of page content and the four enquiry fields; <code>acf_form()</code> prints its own markup, so the form here is a plain stand-in for the layout and cannot send anything. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<h1>Class enquiry</h1>
	<p>Tell us which class you are interested in and we will get back to you.</p>

	<!-- Stand-in for the form that acf_form() prints -->
	<form class="enquiry-form">
		<p>
			<label for="enquiry-name">Name *</label>
			<input type="text" id="enquiry-name" required>
		</p>
		<p>
			<label for="enquiry-email">Email *</label>
			<input type="email" id="enquiry-email" required>
		</p>
		<p>
			<label for="enquiry-class">Class</label>
			<select id="enquiry-class">
				<option value="">Select</option>
				<option value="21">Morning Yoga</option>
				<option value="22">Strength Basics</option>
				<option value="23">Spin 45</option>
			</select>
		</p>
		<p>
			<label for="enquiry-message">Message *</label>
			<textarea id="enquiry-message" rows="5" required></textarea>
		</p>
		<button type="button">Send enquiry</button>
	</form>
</div>
````



````text
h1 {
	margin: 32px 0 12px;
	font-size: clamp(1.8rem, 4vw, 2.6rem);
	line-height: 1.1;
}

.enquiry-form {
	max-width: 560px;
	padding-bottom: 32px;
}

.enquiry-form p {
	margin: 0 0 16px;
}

.enquiry-form label {
	display: block;
	margin-bottom: 4px;
	font-weight: 700;
}

.enquiry-form input,
.enquiry-form select,
.enquiry-form textarea {
	width: 100%;
	padding: 10px 12px;
	border: 1px solid #b8c2cc;
	border-radius: 8px;
	font: inherit;
}

.enquiry-form button {
	padding: 10px 18px;
	border: 0;
	border-radius: 8px;
	background: var(--brand);
	color: #fff;
	font: inherit;
	font-weight: 700;
	cursor: pointer;
}
````


<ul>
<li><code>Template Name: Enquiry</code> makes the template selectable in the page editor (Page &rsaquo; Template).</li>
<li><code>acf_form_head()</code> first: on a submission it saves and redirects. A redirect sends an HTTP header, which is impossible once HTML has started.</li>
<li><code>isset( $_GET['sent'] )</code> only checks that the parameter exists. Nothing from the URL is printed, so there is nothing to escape. The comment tells the code checker this read is intentional.</li>
<li><code>'post_id' =&gt; 'new_post'</code> plus <code>'new_post'</code>: every submission creates a new <code>enquiry</code> post. It is fixed in the code; the visitor cannot change it.</li>
<li><code>'post_status' =&gt; 'pending'</code>: enquiries wait for review. The <code>enquiry</code> post type is not public anyway, but "pending" makes the workflow clear.</li>
<li><code>'field_groups'</code> limits the form to the enquiry fields.</li>
<li><code>'return'</code>: after saving, ACF redirects here. <code>add_query_arg()</code> builds the URL with <code>?sent=1</code>.</li>
<li><code>'uploader' =&gt; 'basic'</code>: a plain browser file input instead of the WordPress media library, which visitors who are not logged in should not see. It only matters if you add a file field later.</li>
<li><code>'honeypot' =&gt; true</code> is the default. It adds a hidden field that people never fill in; simple bots do, and ACF rejects those submissions.</li>
</ul>

## 2 What acf\_form handles, and what you must add

<table>
<thead><tr><th>Concern</th><th>Who handles it</th></tr></thead>
<tbody>
<tr><td>Nonce (a one-time token proving the form came from your site)</td><td>ACF. Its form code checks the <code>acf_form</code> nonce before saving. If you build a form without ACF, you add <code>wp_nonce_field()</code> and <code>wp_verify_nonce()</code> yourself. A nonce expires (after 12 to 24 hours), so the enquiry page must be excluded from any page cache or CDN HTML cache. Otherwise visitors get an old form whose submission is rejected.</td></tr>
<tr><td>Field validation (required, email format, your <code>validate_value</code> rules)</td><td>ACF, using your field settings and hooks.</td></tr>
<tr><td>Basic HTML cleaning of submitted values</td><td>ACF, through the <code>kses</code> setting (default on): it runs <code>wp_kses_post()</code> on input. Never set <code>'kses' =&gt; false</code> on a public form.</td></tr>
<tr><td>Simple bots</td><td>ACF's honeypot (default on).</td></tr>
<tr><td>Flooding (one person sending hundreds of enquiries)</td><td><strong>You</strong>: rate limiting.</td></tr>
<tr><td>Who may edit which post</td><td><strong>You</strong>. ACF checks that the form settings were not tampered with, but not whether the current user may edit that post. If a form edits an existing post, check <code>current_user_can( 'edit_post', $id )</code> before calling <code>acf_form()</code>.</td></tr>
<tr><td>Where <code>post_id</code> comes from</td><td><strong>You</strong>. Never <code>'post_id' =&gt; $_GET['id']</code>: anyone could change the number and edit another post's fields.</td></tr>
<tr><td>Notifications, emails</td><td><strong>You</strong>, in <code>acf/save_post</code>.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>The [acf] shortcode</strong> The <code>[acf field="..."]</code> shortcode can print any field of any post to anyone who can publish content, if they know the field name. The ACF docs state that from ACF 6.3.0 the shortcode is disabled by default for new installs, and recommend keeping it disabled if you do not use it. On older or upgraded sites, check before you assume. Harbor never uses it.</p></blockquote>

## 3 Email to staff and a simple rate limit

wp-content/themes/harbor/inc/acf-hooks.php (add below)


````php
/**
 * Transient key for the visitor's enquiry counter.
 *
 * @return string
 */
function harbor_enquiry_rate_key() {
	$ip = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	return 'harbor_enquiry_' . md5( $ip );
}

/**
 * Block a visitor after 3 enquiries in one hour.
 */
function harbor_enquiry_rate_limit() {
	if ( empty( $_POST['_acf_form'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Missing
		return; // Not a front-end acf_form submission.
	}
	if ( (int) get_transient( harbor_enquiry_rate_key() ) >= 3 ) {
		acf_add_validation_error( '', __( 'You have sent several enquiries already. Please try again in an hour or call us.', 'harbor' ) );
	}
}
add_action( 'acf/validate_save_post', 'harbor_enquiry_rate_limit' );

/**
 * After a front-end enquiry is saved: title, staff email, counter.
 *
 * @param int|string $post_id Saved post ID.
 */
function harbor_enquiry_after_save( $post_id ) {
	if ( is_admin() || 'enquiry' !== get_post_type( $post_id ) ) {
		return;
	}

	$name     = sanitize_text_field( (string) get_field( 'enquiry_name', $post_id ) );
	$email    = sanitize_email( (string) get_field( 'enquiry_email', $post_id ) );
	$message  = sanitize_textarea_field( (string) get_field( 'enquiry_message', $post_id ) );
	$class_id = (int) get_field( 'enquiry_class', $post_id );
	$class    = $class_id ? wp_strip_all_tags( get_post_field( 'post_title', $class_id ) ) : __( 'Not chosen', 'harbor' );

	// 1. A readable title in Enquiries > All Enquiries.
	remove_action( 'acf/save_post', 'harbor_enquiry_after_save', 20 );
	wp_update_post(
		array(
			'ID'         => $post_id,
			'post_title' => $name . ' - ' . wp_date( 'Y-m-d H:i' ),
		)
	);
	add_action( 'acf/save_post', 'harbor_enquiry_after_save', 20 );

	// 2. Email the staff.
	$to = function_exists( 'get_field' ) ? get_field( 'site_email', 'option' ) : '';
	if ( ! is_email( $to ) ) {
		$to = get_option( 'admin_email' );
	}
	/* translators: %s: name of the person who sent the enquiry. */
	$subject = sprintf( __( 'New class enquiry from %s', 'harbor' ), $name );
	$body    = sprintf(
		"Name: %s\nEmail: %s\nClass: %s\n\n%s\n\nReview: %s",
		$name,
		$email,
		$class,
		$message,
		admin_url( 'post.php?post=' . (int) $post_id . '&action=edit' )
	);
	$headers = array();
	if ( is_email( $email ) ) {
		$headers[] = 'Reply-To: ' . $email;
	}
	wp_mail( $to, $subject, $body, $headers );

	// 3. Count this enquiry for the rate limit.
	$key = harbor_enquiry_rate_key();
	set_transient( $key, (int) get_transient( $key ) + 1, HOUR_IN_SECONDS );
}
add_action( 'acf/save_post', 'harbor_enquiry_after_save', 20 );
````


<ul>
<li><code>acf/validate_save_post</code> is an ACF action that runs while the whole submission is validated. <code>acf_add_validation_error( '', $message )</code> adds an error not tied to one field, and ACF refuses to save.</li>
<li><code>$_POST['_acf_form']</code> is the hidden, encrypted settings field that <code>acf_form()</code> adds. Its presence means "this came from a front-end ACF form", so admin saves are never rate limited. If you later add a second front-end form, decide whether it shares this limit.</li>
<li>The IP address is hashed with <code>md5()</code> so the transient name does not store it in plain text. Behind a proxy or CDN, <code>REMOTE_ADDR</code> can be the proxy's address for every visitor, so three enquiries from anyone would block the form for everyone. Before launch, submit from two different networks. If they share a counter, ask the host how the real visitor IP is passed on (most set <code>REMOTE_ADDR</code> correctly) or raise the limit. Never read the <code>X-Forwarded-For</code> header yourself without that check: visitors can fake it.</li>
<li><code>is_admin()</code> stops the email when staff edit an enquiry in the admin. <code>acf_form_head()</code> runs on the front end, where <code>is_admin()</code> is false.</li>
<li><code>sanitize_text_field()</code> removes line breaks and tags. That matters for the subject and the <code>Reply-To</code> header: a line break in a header could let someone add their own headers ("header injection"). <code>sanitize_email()</code> does the same job for the address.</li>
<li>The email is plain text, so it needs sanitizing, not HTML escaping. If you send HTML email, escape every value with <code>esc_html()</code> as on a web page.</li>
<li>The counter is increased only after a successful save, so a failed validation does not count.</li>
</ul>

## 4 Sanitize on input, escape on output

<p><strong>Sanitizing</strong> cleans data when it comes in (before saving or using it). <strong>Escaping</strong> makes data safe for the exact place you print it (HTML text, an attribute, a URL), at the last moment. You need both: sanitizing protects the database and emails, escaping protects the page, even if bad data got in some other way.</p>

<table>
<thead><tr><th>Data</th><th>Sanitize on input</th><th>Escape on output</th></tr></thead>
<tbody>
<tr><td>One line of text (name)</td><td><code>sanitize_text_field()</code></td><td><code>esc_html()</code></td></tr>
<tr><td>Multi-line text (message)</td><td><code>sanitize_textarea_field()</code></td><td><code>nl2br( esc_html( $text ) )</code></td></tr>
<tr><td>Email address</td><td><code>sanitize_email()</code>, then <code>is_email()</code></td><td><code>esc_html()</code> as text; <code>esc_url( 'mailto:' . $email )</code> in a link</td></tr>
<tr><td>URL</td><td><code>esc_url_raw()</code></td><td><code>esc_url()</code></td></tr>
<tr><td>HTML from an editor (WYSIWYG)</td><td><code>wp_kses_post()</code></td><td><code>wp_kses_post()</code></td></tr>
<tr><td>A value inside an HTML attribute</td><td>depends on the data</td><td><code>esc_attr()</code></td></tr>
<tr><td>A whole number (ID, count)</td><td><code>absint()</code> or <code>(int)</code></td><td>safe once it is an integer</td></tr>
<tr><td>A key from a fixed list (day, room)</td><td><code>sanitize_key()</code>, then check it is in the list</td><td><code>esc_html()</code> / <code>esc_attr()</code></td></tr>
<tr><td>Data passed to JavaScript</td><td>as above</td><td><code>wp_json_encode()</code></td></tr>
</tbody>
</table>

## Build it on Harbor Fitness

<ol>
<li>In <strong>ACF &rsaquo; Field Groups &rsaquo; Add New</strong>, create "Enquiry" with the four fields listed in section 1. Set the field group key to <code>group_harbor_enquiry</code> and the field keys to <code>field_harbor_enquiry_name</code> and so on (in the JSON file or when you create it, as in Lesson 9). Location: Post Type is equal to Enquiry. Save and confirm <code>acf-json/group_harbor_enquiry.json</code> exists.</li>
<li>Create <code>wp-content/themes/harbor/page-template/enquiry.php</code> with the code from section 1.</li>
<li>In <strong>Pages &rsaquo; Add New</strong>, create "Class enquiry", choose Template &rsaquo; <strong>Enquiry</strong> and publish. Visit it: the form shows four fields and a "Send enquiry" button.</li>
<li>Submit the form empty: the required fields show errors. Submit a real enquiry: you land on the same page with <code>?sent=1</code> and the thank-you text.</li>
<li>Open <strong>Enquiries</strong> in the admin. The new enquiry is there with status Pending.</li>
<li>Add the rate-limit and after-save functions from section 3 to <code>inc/acf-hooks.php</code>. Install a mail-logging plugin (for example WP Mail Logging) or use your local tool's mail catcher, since local sites usually cannot send real email.</li>
<li>Send an enquiry. The admin list shows a title like "Priya S. - 2026-10-15 14:02" and the mail log shows the email to the site email (or admin email) with a Reply-To header.</li>
<li>Send three more enquiries quickly. The fourth is refused with your rate-limit message. To reset while testing, delete transients with a plugin such as Transients Manager, or wait an hour.</li>
<li>Open your browser's developer tools, find the hidden honeypot input in the form, type something into it and submit. ACF rejects the submission.</li>
</ol>

<p><strong>On your own:</strong> add a column "Class" to <strong>Enquiries &rsaquo; All Enquiries</strong> with the <code>manage_enquiry_posts_columns</code> filter and the <code>manage_enquiry_posts_custom_column</code> action, printing the class title with <code>esc_html()</code>. Then write down, in your own words, three ways someone could abuse a public form and which line of your code stops each one.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Make a page template with an ACF front-end form that creates an "enquiry" post using field group group_harbor_enquiry, and emails the admin when it is submitted.</p>

AI answer


````php
<?php
/* Template Name: Enquiry */
get_header();
acf_form_head();

acf_form( array(
	'post_id'      => isset( $_GET['id'] ) ? $_GET['id'] : 'new_post',
	'new_post'     => array(
		'post_type'   => 'enquiry',
		'post_status' => 'publish',
	),
	'field_groups' => array( 'group_harbor_enquiry' ),
	'kses'         => false,
) );

if ( isset( $_POST['acf'] ) ) {
	mail(
		get_option( 'admin_email' ),
		'New enquiry',
		print_r( $_POST['acf'], true ),
		'From: ' . $_POST['acf']['field_harbor_enquiry_email']
	);
}

get_footer();
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>acf_form_head() after get_header().</strong> HTML has already been sent, so the redirect after saving cannot happen ("headers already sent" warning) and ACF's scripts may load too late. It must come first.</li>
<li><strong>post_id taken from the URL.</strong> Anyone can open <code>?id=1</code> and the form loads and saves the fields of post 1. Hardcode <code>'new_post'</code>. Forms that edit existing posts need a capability check.</li>
<li><strong>kses switched off.</strong> <code>'kses' =&gt; false</code> lets visitors save scripts and arbitrary HTML into the database. Keep the default.</li>
<li><strong>Raw $_POST in mail().</strong> The email runs on every POST, even when validation fails or the honeypot catches a bot. The visitor's value goes unsanitized into the <code>From</code> header (header injection), the body dumps raw arrays, and PHP's <code>mail()</code> skips WordPress's mail settings. Use <code>wp_mail()</code> in <code>acf/save_post</code> at priority 20 with sanitized values and a <code>Reply-To</code> header.</li>
<li><strong>Status publish.</strong> Spam and test submissions go straight to published. Use <code>'pending'</code> so staff review them, and add a rate limit.</li>
</ol>

<p><strong>Fixed version:</strong> the template from section 1 plus <code>harbor_enquiry_after_save()</code> from section 3. The form part:</p>
corrected: page-template/enquiry.php (key lines)

````php
<?php
/**
 * Template Name: Enquiry
 *
 * @package Harbor
 */

if ( function_exists( 'acf_form_head' ) ) {
	acf_form_head();
}
get_header();

acf_form(
	array(
		'post_id'      => 'new_post',
		'new_post'     => array(
			'post_type'   => 'enquiry',
			'post_status' => 'pending',
		),
		'field_groups' => array( 'group_harbor_enquiry' ),
		'submit_value' => __( 'Send enquiry', 'harbor' ),
		'return'       => add_query_arg( 'sent', '1', get_permalink( get_queried_object_id() ) ),
	)
);

get_footer();
````

</details>

## Common mistakes

<ul>
<li><b>Calling acf_form_head() too late.</b> Anything before it that prints HTML (even a blank line before <code>&lt;?php</code>) breaks the redirect.</li>
<li><b>Trusting the honeypot alone.</b> It stops simple bots only. A rate limit, pending status and staff review are the next layers.</li>
<li><b>Sending email from the template.</b> The template runs on every page view and before validation. Send it from <code>acf/save_post</code>, where you know the data was saved.</li>
<li><b>Escaping on input instead of output.</b> Saving <code>esc_html( $name )</code> into the database double-encodes later (<code>&amp;amp;</code>). Sanitize when saving, escape when printing.</li>
</ul>

## Self-check

<details><summary>What is the difference between sanitizing and escaping?</summary>
Sanitizing cleans incoming data before you store or use it (for example <code>sanitize_text_field()</code> removes tags and line breaks). Escaping makes a value safe for the exact output context at the moment you print it (<code>esc_html()</code>, <code>esc_attr()</code>, <code>esc_url()</code>). You do both because you cannot be sure every value in the database came through your sanitizing.
</details>

<details><summary>Name two things acf_form() protects you from and two you must handle yourself.</summary>
ACF checks a nonce and validates fields (including a honeypot and kses cleaning). You must handle flooding (rate limits), where <code>post_id</code> comes from, permission checks when editing existing posts, and notifications.
</details>

<details><summary>Why sanitize the visitor's email before putting it in the Reply-To header?</summary>
Email headers are separated by line breaks. A value containing a line break could add extra headers, for example extra recipients. <code>sanitize_email()</code> strips characters that do not belong in an address, and <code>is_email()</code> confirms it is valid before you use it.
</details>

<details><summary>Why does the after-save function check is_admin()?</summary>
Staff open and update enquiries in the admin. Without the check, every admin update would send another staff email and rename the post again.
</details>

## Tasks

<ul>
<li>
Create <code>group_harbor_enquiry</code> and <code>page-template/enquiry.php</code>; a submitted enquiry appears as Pending in the admin.
</li>
<li>
Send a staff email from <code>acf/save_post</code> with sanitized values, visible in a mail log.
</li>
<li>
Add the rate limit and see the fourth enquiry in an hour refused.
</li>
<li>
Test the honeypot by filling the hidden field in the browser's developer tools.
</li>
<li>
Explain the sanitize/escape table to someone (or write it from memory).
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> A visitor can send an enquiry that staff see as Pending and receive by email, spam layers (honeypot, rate limit, pending status) are in place, and you can say which line handles each risk and why <code>post_id</code> must never come from the URL.</p></blockquote>

I finished Lesson 22
