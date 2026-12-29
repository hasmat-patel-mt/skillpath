---
title: "Builder forms and custom code"
description: "Know what the paid form plugins offer, then build a plugin-free form with validation, storage, and email."
order: 37
section: "Module 10: Forms from plugin to custom code"
minutes: 26
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Compare + architecture</b> Form tools, then the admin-post flow.

<em>Hour 2 · Guided</em> <b>Build the handler</b> Plugin skeleton, form, nonce, validation.

<em>Hour 3 · Build alone</em> <b>Store + send</b> Private CPT, wp_mail, SMTP, mail catcher.

<em>Hour 4 · Review</em> <b>Attack it</b> Try bad input, spam, and repeated posts.

## Senior HTML developer fast-track

<p>Lesson 37 shares <strong>Day 22</strong> of the 30-day plan with Lesson 36. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Form markup and styling.</p>

<strong>Spend your time on</strong> 

<p>admin-post.php handlers, wp_mail and real SMTP, saving entries to a CPT, and email deliverability (SPF, DKIM, DMARC).</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>POST to /submit</td><td>admin-post.php with admin_post_nopriv_{action}</td></tr><tr><td>Email service (SES/SendGrid)</td><td>SMTP plugin or phpmailer_init with constants</td></tr><tr><td>Database insert</td><td>wp_insert_post() into a private CPT</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Send a test email, inspect headers, and fix a deliberate SPF/DKIM failure in a staging domain if you have one.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+admin-post.php+form+tutorial">admin-post.php form handling</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+smtp+setup+wp_mail+tutorial">WP Mail SMTP setup</a></li><li><a href="https://www.youtube.com/results?search_query=gravity+forms+vs+wpforms">Gravity Forms vs WPForms</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 The form tool landscape

<p>There is no single best form tool. The right one depends on who edits the form, what happens after submit, and budget. Feature sets and pricing change often, so confirm current details on each vendor's site before quoting a client.</p>

<table>
<thead><tr><th>Tool</th><th>Cost model (verify)</th><th>Good for</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td><strong>Contact Form 7</strong> </td><td>Free</td><td>Simple contact forms, developers who like markup control, lowest overhead.</td><td>No visual builder, no entries stored without Flamingo, and conditional logic or payments need extra plugins.</td></tr>
<tr><td><strong>Gravity Forms</strong> </td><td>Paid only (no free version); higher tiers add more add-ons</td><td>Complex multi-step forms, conditional logic, entry management, a large developer hook API, many integrations.</td><td>Licence per site count and yearly renewal for updates.</td></tr>
<tr><td><strong>WPForms</strong> </td><td>Free “Lite” plus paid tiers; most advanced features are paid</td><td>Non-technical editors, drag-and-drop building, templates.</td><td>Entries, conditional logic, and payment integrations are tied to paid tiers. Check what Lite includes before promising a client.</td></tr>
<tr><td><strong>Elementor Form</strong> </td><td><strong>Pro only</strong> (the Form widget is part of Elementor Pro)</td><td>Forms that must match an Elementor design exactly, with built-in “Actions After Submit” (email, redirect, webhook, and integrations).</td><td>Locked to Elementor. If the site stops using it, the forms go too.</td></tr>
<tr><td><strong>Spectra form block</strong> </td><td>Spectra's block plugin has a form block; confirm which features are free in your installed version</td><td>Simple forms inside the block editor with no extra plugin.</td><td>Fewer integrations and entry features than dedicated form plugins. Check storage, spam, and email options before use.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Decision shortcut</strong> One simple contact form: Contact Form 7 or a plugin-free form. Client edits forms often or needs entries and conditional logic: Gravity Forms or WPForms. Pixel-perfect Elementor site that already has Pro: the Elementor Form. Custom data in your own post types, or a developer-owned product: custom code.</p></blockquote>

## 2 Features you will be asked for

<p>Whatever the tool, the same five ideas appear in every brief. Know what each means and where it can fail:</p>

<table>
<thead><tr><th>Feature</th><th>What it means</th><th>Typical gotcha</th></tr></thead>
<tbody>
<tr><td>Conditional logic</td><td>Show or hide a field depending on another answer (“Other: please specify”).</td><td>Hidden required fields must not block submit. Make sure the revealed field is reachable by keyboard and announced.</td></tr>
<tr><td>Notifications</td><td>Emails sent after submit: one to staff, an optional auto-reply to the visitor.</td><td>Use the same From and Reply-To rules as CF7. Two emails double the deliverability risk.</td></tr>
<tr><td>Entries</td><td>Submissions saved in the database and viewable in the dashboard.</td><td>They contain personal data. Plan retention and who can see them (privacy law).</td></tr>
<tr><td>Webhooks</td><td>The form POSTs its data to a URL (CRM, Zapier-style tool, your own endpoint) after submit.</td><td>Failures are often silent. Use a plugin that logs requests, and never put secrets in client-side code.</td></tr>
<tr><td>Payments</td><td>Collect money through a payment add-on or gateway integration (Stripe, PayPal, and others, depending on the tool).</td><td>Usually a paid add-on. Never handle card numbers in your own code; use the gateway's hosted fields.</td></tr>
</tbody>
</table>

## 3 A plugin-free form: how admin-post.php works

<p>Building one by hand teaches what every plugin does internally. WordPress provides a ready-made endpoint, <code>wp-admin/admin-post.php</code>, for exactly this: forms that post data to be handled by your PHP. You POST to it with a hidden field called <code>action</code>, and WordPress fires a matching hook.</p>


````text
Visitor fills in the form on /contact/
   │  POST  → /wp-admin/admin-post.php   (hidden field: action=mydev_contact)
   ▼
WordPress fires the hook for that action name
   ├─ logged-out visitor → admin_post_nopriv_mydev_contact
   └─ logged-in user     → admin_post_mydev_contact
   ▼
Your handler function
   1. verify nonce          (CSRF)
   2. honeypot + rate limit (spam)
   3. sanitise + validate   (input)
   4. errors?  → store in a transient, redirect back with a token
   5. ok?      → save private CPT, wp_mail(), redirect with ?mydev_status=sent
   ▼
wp_safe_redirect() → exit → /contact/?mydev_status=sent (Post/Redirect/Get: a refresh never re-posts)
````


<ul>
<li>You register <strong>both</strong> hooks. <code>admin_post_nopriv_{action}</code> is for visitors who are not logged in, and <code>admin_post_{action}</code> is for those who are. A public form needs both or logged-in testers see a blank page.</li>
<li>The <code>action</code> value is a name you choose. Prefix it to avoid collisions with other plugins.</li>
<li>Despite living in <code>wp-admin/</code>, <code>admin-post.php</code> is meant for front-end forms too. It does not grant anyone admin rights.</li>
<li>Post/Redirect/Get: always redirect after handling a POST, so refreshing the page does not resubmit the form.</li>
</ul>

<p>The plugin starts like this. We register a <strong>private custom post type</strong> to store entries (visible only in the dashboard) and a shortcode to display the form:</p>

wp-content/plugins/mydev-forms/mydev-forms.php


````php
<?php
/**
 * Plugin Name: MyDev Forms
 * Description: Plugin-free contact and quote forms using admin-post.php.
 * Version:     0.1.0
 * Text Domain: mydev-forms
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'MYDEV_FORMS_PATH', plugin_dir_path( __FILE__ ) );

require_once MYDEV_FORMS_PATH . 'includes/helpers.php';
require_once MYDEV_FORMS_PATH . 'includes/contact.php';
// Lesson 38 adds: includes/quote.php

add_action( 'init', 'mydev_register_enquiry_cpt' );
function mydev_register_enquiry_cpt() {
	register_post_type(
		'mydev_enquiry',
		array(
			'labels'          => array(
				'name'          => __( 'Enquiries', 'mydev-forms' ),
				'singular_name' => __( 'Enquiry', 'mydev-forms' ),
			),
			'public'          => false, // No front-end URLs, not in search.
			'show_ui'         => true,  // Visible in the dashboard.
			'menu_icon'       => 'dashicons-email-alt',
			'supports'        => array( 'title', 'editor' ),
			'capability_type' => 'post',
			'map_meta_cap'    => true,
			'capabilities'    => array( 'create_posts' => 'do_not_allow' ), // Staff cannot add fake ones.
		)
	);
}
````


## 4 The form markup and shared helpers

<p>First the helpers used by every form in this module: build a redirect that carries either a status or a token pointing at saved errors, plus a rate limiter. The token is a random UUID; the errors and the visitor's earlier answers live in a short-lived transient, so they never appear in the URL.</p>

mydev-forms/includes/helpers.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Redirect back to the form page with a status, and optionally saved errors + old values.
 */
function mydev_redirect( $back, $status, $errors = array(), $old = array() ) {
	$args = array( 'mydev_status' => $status );

	if ( $errors ) {
		$token = wp_generate_uuid4();
		set_transient( 'mydev_form_' . $token, array( 'errors' => $errors, 'old' => $old ), 5 * MINUTE_IN_SECONDS );
		$args['mydev_token'] = $token;
	}

	wp_safe_redirect( add_query_arg( $args, $back ) );
	exit;
}

/**
 * Page we came from, without our own query args. Falls back to the home page.
 */
function mydev_back_url() {
	$back = wp_get_referer();
	if ( ! $back ) {
		$back = home_url( '/' );
	}
	return remove_query_arg( array( 'mydev_status', 'mydev_token' ), $back );
}

/**
 * Read status + saved errors/old values for the form shown on this page load.
 */
function mydev_get_form_state() {
	$state = array( 'status' => '', 'errors' => array(), 'old' => array() );

	// Read-only display data from our own redirect; nothing is changed here.
	if ( isset( $_GET['mydev_status'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$state['status'] = sanitize_key( wp_unslash( $_GET['mydev_status'] ) ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
	}
	if ( isset( $_GET['mydev_token'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$token = sanitize_key( wp_unslash( $_GET['mydev_token'] ) ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$saved = get_transient( 'mydev_form_' . $token );
		if ( is_array( $saved ) ) {
			$state['errors'] = (array) $saved['errors'];
			$state['old']    = (array) $saved['old'];
			delete_transient( 'mydev_form_' . $token );
		}
	}
	return $state;
}

/**
 * Very simple rate limit: max 5 successful-or-failed posts per IP per hour.
 * Behind a proxy or CDN REMOTE_ADDR may be the proxy; configure your server to restore the real IP.
 */
function mydev_is_rate_limited( $bucket = 'contact', $max = 5 ) {
	$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$key = 'mydev_rl_' . $bucket . '_' . md5( $ip );
	$hit = (int) get_transient( $key );

	if ( $hit >= $max ) {
		return true;
	}
	set_transient( $key, $hit + 1, HOUR_IN_SECONDS );
	return false;
}
````


<p>Now the shortcode that prints the form. Notice every value that comes back from the request is escaped on output, and every field has a label, an <code>autocomplete</code> token, and an error hook for assistive technology:</p>

mydev-forms/includes/contact.php (part 1: the form)


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_shortcode( 'mydev_contact_form', 'mydev_contact_form_shortcode' );

function mydev_contact_form_shortcode() {
	$state  = mydev_get_form_state();
	$errors = $state['errors'];
	$old    = $state['old'];

	ob_start();

	if ( 'sent' === $state['status'] ) {
		echo '<p class="mydev-success" role="status">' . esc_html__( 'Thank you. Your message has been sent.', 'mydev-forms' ) . '</p>';
	}

	if ( $errors ) {
		echo '<div class="mydev-errors" role="alert" tabindex="-1" id="mydev-contact-errors"><p>'
			. esc_html__( 'Please fix the following:', 'mydev-forms' ) . '</p><ul>';
		foreach ( $errors as $field => $message ) {
			echo '<li><a href="#mydev-' . esc_attr( $field ) . '">' . esc_html( $message ) . '</a></li>';
		}
		echo '</ul></div>';
	}
	?>
	<form class="mydev-form" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" novalidate>
		<input type="hidden" name="action" value="mydev_contact">
		<?php wp_nonce_field( 'mydev_contact', 'mydev_nonce' ); ?>

		<p>
			<label for="mydev-name"><?php esc_html_e( 'Your name', 'mydev-forms' ); ?></label>
			<input type="text" id="mydev-name" name="mydev_name" autocomplete="name" required
				value="<?php echo esc_attr( isset( $old['name'] ) ? $old['name'] : '' ); ?>"
				<?php echo isset( $errors['name'] ) ? 'aria-invalid="true"' : ''; ?>>
		</p>
		<p>
			<label for="mydev-email"><?php esc_html_e( 'Email address', 'mydev-forms' ); ?></label>
			<input type="email" id="mydev-email" name="mydev_email" autocomplete="email" required
				value="<?php echo esc_attr( isset( $old['email'] ) ? $old['email'] : '' ); ?>"
				<?php echo isset( $errors['email'] ) ? 'aria-invalid="true"' : ''; ?>>
		</p>
		<p>
			<label for="mydev-message"><?php esc_html_e( 'Message', 'mydev-forms' ); ?></label>
			<textarea id="mydev-message" name="mydev_message" rows="6" required
				<?php echo isset( $errors['message'] ) ? 'aria-invalid="true"' : ''; ?>><?php echo esc_textarea( isset( $old['message'] ) ? $old['message'] : '' ); ?></textarea>
		</p>

		<?php /* Honeypot: hidden with CSS, ignored by humans. */ ?>
		<div class="mydev-hp" aria-hidden="true" style="position:absolute;left:-9999px;">
			<label for="mydev-website"><?php esc_html_e( 'Leave this field empty', 'mydev-forms' ); ?></label>
			<input type="text" id="mydev-website" name="mydev_website" tabindex="-1" autocomplete="off">
		</div>

		<p><button type="submit"><?php esc_html_e( 'Send message', 'mydev-forms' ); ?></button></p>
	</form>
	<?php
	return ob_get_clean();
}
````


<p>The error summary uses <code>role="alert"</code> so screen readers announce it on page load, and each message links to its field (the field <code>id</code>s start with <code>mydev-</code>, matching the <code>href</code>). The success message uses <code>role="status"</code>, the polite live region. Place <code>[mydev_contact_form]</code> in a Shortcode block.</p>

## 5 The handler: verify, sanitise, validate, store, send

<p>This is the heart of the form. Read it in the order the code runs. Every branch ends in a redirect, never in printed output.</p>

mydev-forms/includes/contact.php (part 2: the handler)


````php
add_action( 'admin_post_nopriv_mydev_contact', 'mydev_handle_contact' );
add_action( 'admin_post_mydev_contact', 'mydev_handle_contact' );

function mydev_handle_contact() {
	$back = mydev_back_url();

	// 1. CSRF: the nonce must be present and valid.
	$nonce = isset( $_POST['mydev_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['mydev_nonce'] ) ) : '';
	if ( ! wp_verify_nonce( $nonce, 'mydev_contact' ) ) {
		wp_die( esc_html__( 'Security check failed. Please go back, reload the page, and try again.', 'mydev-forms' ), '', array( 'response' => 403 ) );
	}

	// 2. Honeypot: bots fill it in. Pretend success, do nothing.
	if ( ! empty( $_POST['mydev_website'] ) ) {
		mydev_redirect( $back, 'sent' );
	}

	// 3. Rate limit.
	if ( mydev_is_rate_limited( 'contact', 5 ) ) {
		mydev_redirect( $back, 'error', array( 'form' => __( 'Too many messages from your connection. Please try again later.', 'mydev-forms' ) ) );
	}

	// 4. Sanitise (after wp_unslash).
	$name    = isset( $_POST['mydev_name'] ) ? sanitize_text_field( wp_unslash( $_POST['mydev_name'] ) ) : '';
	$email   = isset( $_POST['mydev_email'] ) ? sanitize_email( wp_unslash( $_POST['mydev_email'] ) ) : '';
	$message = isset( $_POST['mydev_message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['mydev_message'] ) ) : '';

	// 5. Validate. Keep the old (already sanitised) values to refill the form.
	$errors = array();
	if ( '' === $name || mb_strlen( $name ) > 100 ) {
		$errors['name'] = __( 'Please enter your name (up to 100 characters).', 'mydev-forms' );
	}
	if ( ! is_email( $email ) ) {
		$errors['email'] = __( 'Please enter a valid email address.', 'mydev-forms' );
	}
	if ( mb_strlen( $message ) < 10 || mb_strlen( $message ) > 5000 ) {
		$errors['message'] = __( 'Please write a message between 10 and 5000 characters.', 'mydev-forms' );
	}

	if ( $errors ) {
		mydev_redirect(
			$back,
			'error',
			$errors,
			array( 'name' => $name, 'email' => $email, 'message' => $message )
		);
	}

	// 6. Store the entry as a private post.
	$post_id = wp_insert_post(
		array(
			'post_type'    => 'mydev_enquiry',
			'post_status'  => 'private',
			'post_title'   => $name,
			'post_content' => $message,
			'meta_input'   => array( '_mydev_email' => $email ),
		),
		true
	);
	if ( is_wp_error( $post_id ) ) {
		error_log( 'MyDev Forms: could not save entry: ' . $post_id->get_error_message() );
	}

	// 7. Email the site owner. Reply-To is the visitor; From stays the site default.
	$site_name = wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES );
	$subject   = sprintf( '[%s] New message from %s', $site_name, $name );
	$body      = "Name: {$name}\nEmail: {$email}\n\n{$message}\n";
	$headers   = array(
		'Content-Type: text/plain; charset=UTF-8',
		'Reply-To: ' . $name . ' <' . $email . '>',
	);

	$sent = wp_mail( get_option( 'admin_email' ), $subject, $body, $headers );
	if ( ! $sent ) {
		error_log( 'MyDev Forms: wp_mail() returned false for a contact message.' );
	}

	// 8. Success: redirect (Post/Redirect/Get).
	mydev_redirect( $back, 'sent' );
}
````


<ul>
<li><code>sanitize_text_field()</code> strips tags and removes line breaks, which also blocks <strong>header injection</strong> (a visitor sneaking <code>\nBcc: spam@...</code> into the name, then into a header). <code>sanitize_textarea_field()</code> does the same but keeps line breaks, so it is right for the message body.</li>
<li>Plain text email means no HTML escaping is needed in the body. If you send HTML mail, escape every value with <code>esc_html()</code>.</li>
<li>The entry is saved <em>before</em> the email is sent. If mail fails, you still have the lead in <strong>Enquiries</strong>.</li>
<li><code>wp_safe_redirect()</code> only allows redirects to your own host; inside <code>mydev_redirect()</code> it is paired with <code>exit</code>, which stops the script so nothing else runs.</li>
</ul>

<blockquote>

<p><strong>Honest limits</strong> A honeypot catches simple bots only, and an IP-based transient limit can be bypassed with many addresses. For a high-value form add a challenge (Turnstile or reCAPTCHA) or a server-side filter. Layers are the point.</p></blockquote>

## 6 Making email arrive: SMTP, DNS, and local testing

<p><code>wp_mail()</code> hands the message to PHPMailer. By default PHPMailer uses the server's local mail function, which is why messages fail authentication. Two fixes work together: <strong>send through an authenticated SMTP service</strong>, and <strong>publish DNS records</strong> that tell receivers your mail is genuine.</p>

<p><strong>Option A (recommended for client sites):</strong> install an SMTP/transactional-email plugin and follow its setup for your provider. <strong>Option B</strong> is a small amount of code using the <code>phpmailer_init</code> action, with credentials read from constants you define in <code>wp-config.php</code>:</p>

wp-config.php (never committed to a public repository)


````text
define( 'MYDEV_SMTP_HOST', 'smtp.mailprovider.example' );
define( 'MYDEV_SMTP_PORT', 587 );
define( 'MYDEV_SMTP_USER', 'your-smtp-username' );
define( 'MYDEV_SMTP_PASS', 'your-smtp-password-or-api-key' );
define( 'MYDEV_SMTP_FROM', 'no-reply@yourdomain.example' );
````


mydev-forms/includes/smtp.php (require it from the main file)


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'phpmailer_init', 'mydev_configure_smtp' );
function mydev_configure_smtp( $phpmailer ) {
	if ( ! defined( 'MYDEV_SMTP_HOST' ) ) {
		return; // Not configured: leave WordPress defaults alone.
	}

	$phpmailer->isSMTP();
	$phpmailer->Host = MYDEV_SMTP_HOST;
	$phpmailer->Port = defined( 'MYDEV_SMTP_PORT' ) ? (int) MYDEV_SMTP_PORT : 587;

	if ( defined( 'MYDEV_SMTP_USER' ) && defined( 'MYDEV_SMTP_PASS' ) ) {
		$phpmailer->SMTPAuth   = true;
		$phpmailer->Username   = MYDEV_SMTP_USER;
		$phpmailer->Password   = MYDEV_SMTP_PASS;
		$phpmailer->SMTPSecure = 587 === (int) $phpmailer->Port ? 'tls' : 'ssl'; // 465 uses ssl.
	}
}

// The From address must belong to a domain your SMTP provider has verified.
add_filter( 'wp_mail_from', function ( $from ) {
	return defined( 'MYDEV_SMTP_FROM' ) ? MYDEV_SMTP_FROM : $from;
} );
````


<p>The constants keep secrets out of version control: <code>wp-config.php</code> is normally excluded from Git and differs per environment. WordPress also fires the <code>wp_mail_failed</code> action with a <code>WP_Error</code> when sending fails, which is useful for logging.</p>

<p><strong>DNS records, briefly.</strong> These three are text records that you add at your domain's DNS host, using values given by your mail provider:</p>

<table>
<thead><tr><th>Record</th><th>In plain words</th></tr></thead>
<tbody>
<tr><td><strong>SPF</strong> </td><td>A list of servers allowed to send mail for your domain. Receivers check the sending server against it.</td></tr>
<tr><td><strong>DKIM</strong> </td><td>A cryptographic signature added to each message. A public key in DNS lets receivers confirm the message was not altered and truly came from your provider.</td></tr>
<tr><td><strong>DMARC</strong> </td><td>A policy that says what receivers should do when SPF/DKIM fail (nothing, quarantine, reject) and where to send reports. Start with a monitoring policy, then tighten it.</td></tr>
</tbody>
</table>

<p><strong>Testing locally without sending real mail.</strong> Use a mail catcher: it accepts every message on a local SMTP port and shows it in a web page. Local (LocalWP) includes a built-in mail catcher on recent versions (MailHog on older releases, Mailpit on newer ones; look for it in the site's tools or utilities area, as the exact label depends on your version). If you prefer a standalone tool, <strong>Mailpit</strong> listens for SMTP on port <code>1025</code> and shows messages at <code>http://localhost:8025</code> by default. Point your SMTP constants at <code>localhost</code> and <code>1025</code> (no username or password) and every test email appears in the browser.</p>

<blockquote>

<p><strong>Deliverability checklist</strong> Send through SMTP; From on your domain; Reply-To for the visitor; SPF, DKIM, and DMARC published; test with a real Gmail and Outlook inbox; keep a copy of entries (Flamingo or a CPT) so a mail problem never loses a lead.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Write a one-page comparison of Contact Form 7, Gravity Forms, WPForms, Elementor Form, and the Spectra form for three imaginary briefs, and justify each pick. Check each vendor's site for current pricing.
</li>
<li>
Create the <code>mydev-forms</code> plugin with the CPT, helpers, and contact shortcode; activate it and place <code>[mydev_contact_form]</code> on a page.
</li>
<li>
Write the <code>admin_post</code> handler yourself (hint first, copy second); confirm a valid submit creates a private Enquiry and redirects with a status message.
</li>
<li>
Send test mail to a mail catcher (Local's built-in or Mailpit) using the <code>phpmailer_init</code> code; check the Reply-To header in the catcher.
</li>
<li>
Attack your form: empty fields, a 10,000-character message, a name containing a newline, a filled honeypot, a deleted nonce, and six rapid submits. Record the result of each.
</li>
</ul>

## Debug it

Find the cause before you open the answer.

**What you see:** People called O’Brien are saved as O\’Brien.

````php
$name = sanitize_text_field( $_POST['your_name'] ?? '' );
echo $name;
````

<details><summary>Show the fix</summary>

WordPress adds slashes to the values in `$_POST`. Remove them with `wp_unslash` before you sanitise. Escape the value when you print it in a page.

````php
$name = sanitize_text_field( wp_unslash( $_POST['your_name'] ?? '' ) );
echo $name;
````

</details>

**What you see:** The shortcode’s text appears above the paragraph it was written in.

````php
add_shortcode( 'hours', 'acme_hours' );
function acme_hours() {
	echo 'Open 9 to 6.';
}
````

<details><summary>Show the fix</summary>

WordPress builds the content as text first. `echo` sends output immediately, before that text is printed.

````php
add_shortcode( 'hours', 'acme_hours' );
function acme_hours() {
	return 'Open 9 to 6.'; // a shortcode returns its output
}
````

</details>

## Common mistakes

<ul>
<li><b>Only registering one hook.</b> Without <code>admin_post_nopriv_{action}</code> visitors get a blank page; without <code>admin_post_{action}</code> logged-in testers do. Register both.</li>
<li><b>Echoing values without escaping.</b> Printing <code>$_POST['x']</code> back into the page (even to “refill” a field) is a cross-site scripting hole. Sanitise on the way in, <code>esc_attr()</code> on the way out.</li>
<li><b>Committing SMTP passwords.</b> Credentials in a theme file or repository leak. Keep them in <code>wp-config.php</code> constants or environment variables that are excluded from Git.</li>
</ul>

## Self-check

<details><summary>Why redirect after processing a POST instead of printing a thank-you directly?</summary>
Post/Redirect/Get: if the handler printed a page, refreshing it would resubmit the form and create a duplicate. A redirect turns the result page into a normal GET request that is safe to reload.
</details>

<details><summary>Why use Reply-To for the visitor's address instead of From?</summary>
The From domain must be one you control and have authenticated with SPF and DKIM. A visitor's address on another domain fails those checks. Reply-To lets you press Reply to answer the visitor without spoofing the sender.
</details>

<details><summary>When would you choose Gravity Forms over custom code?</summary>
When non-developers must build or change forms often, or the brief needs entries management, conditional logic, multi-step flows, and integrations that would take longer to build and maintain than the licence costs. Custom code wins when the data belongs in your own post types or the form is a core part of a product.
</details>

Mark Lesson 37 complete
