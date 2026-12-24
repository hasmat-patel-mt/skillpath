---
title: "Interview lab: module 10"
description: "Questions companies ask about module 10, with model answers."
order: 55
section: "Interview labs"
minutes: 16
level: "Intermediate"
---

<p>Interviewers use forms to test whether you treat every request as hostile: nonces, capabilities, sanitising and escaping, plus the unglamorous parts such as mail delivery and spam. As a career-changer, lean on your front-end experience for the UX side, then show you know the server must never trust anything the browser sends.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
What is the difference between sanitising, validating and escaping data in WordPress? You have written client-side validation for years, so where does that fit?</summary>

<p><strong>Model answer:</strong> Validating asks "is this acceptable?" and gives a yes or no, for example <code>is_email()</code>. If it fails, I reject the request and show an error. Sanitising cleans a value into a safe shape before I store or use it, for example <code>sanitize_text_field()</code> or <code>sanitize_email()</code>. Escaping happens at output and depends on context: <code>esc_html()</code> in element text, <code>esc_attr()</code> in attributes, <code>esc_url()</code> in links, <code>wp_kses_post()</code> when limited HTML is allowed. Client-side validation is a usability feature only, because anyone can bypass it with a script or curl. So the server repeats validation and sanitises every field, and I escape late, right where I print.</p>

<p><strong>Likely follow-up:</strong> Why escape on output if you already sanitised on input? Because the same stored value may land in different contexts (HTML, attribute, JS), and data can reach the database by other routes.</p>

<p><strong>Red flag:</strong> Saying HTML5 <code>required</code> and <code>pattern</code> attributes are enough, or treating sanitising and escaping as the same thing.</p>
</details>

<details>
<summary>
Junior
What is a nonce in WordPress, what does it protect against, and what does it not protect against?</summary>

<p><strong>Model answer:</strong> A nonce is a short-lived token tied to a user and an action, used to help prevent CSRF, where another site tricks a logged-in user's browser into submitting a request. I add it to a form with <code>wp_nonce_field()</code> and verify it with <code>wp_verify_nonce()</code> or <code>check_admin_referer()</code>. The official guidance is clear that a nonce is not authentication or authorisation, so I still need <code>current_user_can()</code> for protected actions, and I should treat the token as possibly leaked. WordPress nonces are not strictly single-use either, and they are valid for roughly 12 to 24 hours by default. For logged-out visitors everyone shares the same user ID 0, so a nonce adds much less protection there.</p>

<p><strong>Likely follow-up:</strong> How would you explain it to a front-end team? It is like a CSRF token in a framework: a hidden field the server issues and checks, which a malicious third-party page cannot read.</p>

<p><strong>Red flag:</strong> "The nonce proves the user is allowed to do this" or "it makes the form spam-proof".</p>
</details>

<details>
<summary>
Mid
When would you choose Contact Form 7, Gravity Forms, WPForms or a page-builder form, and when would you write custom code instead?</summary>

<p><strong>Model answer:</strong> I decide on requirements, maintenance and who edits the form. Contact Form 7 is free and light, good for simple contact forms, but anything beyond that tends to need add-ons. Gravity Forms is premium and developer-friendly, with conditional logic, multi-step forms, payments and add-ons, and hooks to extend it, so it suits agency work with changing requirements. WPForms has a polished visual builder and suits non-technical editors; check which features sit in paid tiers. Builder forms, such as Elementor Pro's form widget, are convenient when the site already uses that builder but tie you to it. I go custom (or <code>acf_form()</code> for editing post data on the front end) when the form is tightly coupled to business logic or a custom data model, since I then own security and upkeep. Whatever I pick, I check spam protection, email delivery, entry storage, export and GDPR handling.</p>

<p><strong>Likely follow-up:</strong> What is the hidden cost of custom code? Validation, spam control, mail logs, accessibility, and ongoing maintenance that a mature plugin already covers.</p>

<p><strong>Red flag:</strong> Always writing custom code (or always a plugin) with no reasoning about the client's team, budget or licensing.</p>
</details>

<details>
<summary>
Mid
What are SPF, DKIM and DMARC, and why does <code>wp_mail()</code> alone often lead to spam-foldered messages?</summary>

<p><strong>Model answer:</strong> By default <code>wp_mail()</code> hands the message to PHP mail on the web host, so the message usually carries no DKIM signature and comes from a shared server whose IP reputation I do not control. SPF is a DNS record listing which servers may send for my domain. DKIM adds a cryptographic signature the receiver checks against a public key in DNS. DMARC tells receivers what to do when SPF or DKIM fail to align with the visible From domain (none, quarantine or reject) and where to send reports. The usual fix is to send through a transactional provider over authenticated SMTP or an API, using an SMTP plugin or a small <code>phpmailer_init</code> hook, and publish the records the provider gives me. I also keep the From address on my own domain.</p>

<p><strong>Likely follow-up:</strong> Is "sent" in the mail log proof of delivery? No, it only means the provider accepted it; I test real inboxes and read the authentication headers.</p>

<p><strong>Red flag:</strong> Setting the From address to the visitor's email, which breaks alignment and is a common cause of rejection.</p>
</details>



### Real-world scenarios



<details>
<summary>
Mid
A client says contact form emails arrive in spam or never arrive at all. Walk me through your diagnosis.</summary>

<p><strong>Model answer:</strong> First I separate "the form failed" from "the mail failed": is the submission stored or logged, and does <code>wp_mail()</code> return false? Then I check how mail is sent. If it is plain PHP mail, I move to a transactional provider via SMTP or API and use a log plugin to see what was handed over. Next I check DNS: SPF includes the provider, DKIM is published and passing, and a DMARC record exists. I make sure the From address uses the site's domain and put the visitor's address in Reply-To instead. I also check that the host is not blocking the SMTP port. Finally I send to a few real mailboxes and read the headers for SPF, DKIM and DMARC results. I change one thing at a time so I know what fixed it.</p>

<p><strong>Likely follow-up:</strong> What if the mail is fine but the client's own mailbox filters it? Ask their IT team to allow-list the sending domain, and keep a stored copy of every entry as a safety net.</p>

<p><strong>Red flag:</strong> Installing three SMTP plugins at once, or telling the client "check your spam folder" with no investigation.</p>
</details>

<details>
<summary>
Mid
A bot is flooding a public form with hundreds of submissions a day. What do you do, and what are the trade-offs?</summary>

<p><strong>Model answer:</strong> I layer defences, cheapest first. A honeypot field hidden from humans catches naive bots with no user friction, but must stay out of the accessibility tree and be ignored by autofill. A time-based check (rejecting submissions made in under a second or two) also helps. Then a challenge such as Cloudflare Turnstile or reCAPTCHA, verified server-side by posting the token to the provider, since a client-side widget alone proves nothing. I add rate limiting at the server or CDN, and optionally a WAF rule. The trade-offs are accessibility, privacy (third-party scripts and consent) and false positives, so I prefer low-friction options first. I also log blocked attempts rather than silently dropping them, so I can tune.</p>

<p><strong>Likely follow-up:</strong> Why is a nonce not a spam defence? A bot can load the page, read the token and submit it like a browser would.</p>

<p><strong>Red flag:</strong> Putting a CAPTCHA widget on the page but never verifying the response on the server.</p>
</details>

<details>
<summary>
Senior
A client wants every submission stored, searchable in the admin, exportable to CSV, and handled sensibly for GDPR. How do you build it?</summary>

<p><strong>Model answer:</strong> If a premium plugin such as Gravity Forms or WPForms Pro is already approved, its entries feature may cover most of this, so I check that first. For a custom build I register a private custom post type (<code>public</code> false, shown in the admin with <code>show_ui</code>, capabilities limited to admins) and save each submission with <code>wp_insert_post()</code>, keeping fields as sanitised post meta. I add admin list columns, and a CSV export that checks capabilities and a nonce, streams the file and neutralises values beginning with <code>=</code>, <code>+</code>, <code>-</code> or <code>@</code> to avoid spreadsheet formula injection. For GDPR at a high level: collect only what is needed, show a clear consent checkbox and link to the privacy policy where consent is the legal basis, store the consent timestamp, define a retention period with a scheduled cleanup, and hook into WordPress's personal data export and erase tools. I would flag that final legal decisions belong to the client's counsel.</p>

<p><strong>Likely follow-up:</strong> Where would you use ACF? <code>acf_form()</code> (with <code>acf_form_head()</code> before output) suits front-end editing of post fields, but for public intake I prefer my own handler.</p>

<p><strong>Red flag:</strong> Storing entries in a public post type, or keeping personal data forever with no policy.</p>
</details>

<details>
<summary>
Senior
You are reviewing a form that lets visitors upload a CV. What security issues do you look for?</summary>

<p><strong>Model answer:</strong> I assume the filename, MIME type and contents are all attacker-controlled. I check that the upload goes through <code>wp_handle_upload()</code> with an explicit allow-list in <code>mimes</code> (for example PDF and DOCX only), not the full default set, and that file size is capped on both PHP and application level. I make sure the request has a nonce, and that I do not trust the client-provided type, since <code>wp_handle_upload()</code> and <code>wp_check_filetype_and_ext()</code> check type against the content where they can. I never allow executable types, and I watch for double extensions. For images I can also confirm with a content check. Files should not be executable in the uploads path, ideally stored privately for sensitive documents, and served through a controlled download rather than a guessable URL. If virus scanning is required, I add it as an extra step. I also rate limit, since uploads are expensive.</p>

<p><strong>Likely follow-up:</strong> Why not just check the extension? Names are trivially spoofed; the content and a strict allow-list matter.</p>

<p><strong>Red flag:</strong> Using <code>move_uploaded_file()</code> straight into the uploads folder with the original filename.</p>
</details>

<details>
<summary>
Senior
Users on a cached landing page report "The link you followed has expired" when submitting a form. What is happening and how do you fix it?</summary>

<p><strong>Model answer:</strong> The nonce in the cached HTML is older than its lifetime (about 12 to 24 hours by default), or it was generated for a different user or session, so verification fails. This is a classic page-cache problem. Options: exclude the form page from full-page caching; load the form (or just a fresh nonce) through a small REST or AJAX request after page load; or, for public forms, accept that the nonce adds little value for guests and rely on honeypot, Turnstile and rate limiting instead. I would not blindly raise <code>nonce_life</code>, because that weakens protection for logged-in actions. I also show a friendly error and keep the user's input so they do not lose their message. Front-end people will recognise this as a stale CSRF token on a statically cached page.</p>

<p><strong>Likely follow-up:</strong> What about users who log in or out in another tab? Nonces are tied to the session, so those also fail; refresh the token.</p>

<p><strong>Red flag:</strong> Removing nonce verification entirely on an action that changes data for logged-in users.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Write a custom form handler using <code>admin-post.php</code> that checks a nonce, sanitises input, saves an entry to a custom post type and sends a notification.</summary>

<p><strong>Model answer:</strong> The form posts to <code>admin-post.php</code> with a hidden <code>action</code> field. I register both <code>admin_post_nopriv_</code> and <code>admin_post_</code> hooks so logged-in and logged-out users work. The handler verifies the nonce, validates, sanitises, saves, mails and redirects (post-redirect-get). Nonce failure stops execution with <code>wp_die()</code>. The CPT <code>enquiry</code> is assumed to be registered as non-public.</p>
wp-content/themes/my-theme/inc/enquiry-form.php


````php
<?php
// In the template: the form.
function mytheme_enquiry_form() {
	?>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<input type="hidden" name="action" value="mytheme_enquiry">
		<?php wp_nonce_field( 'mytheme_enquiry', 'mytheme_nonce' ); ?>
		<label for="enq-name">Name</label>
		<input id="enq-name" name="name" required>
		<label for="enq-email">Email</label>
		<input id="enq-email" type="email" name="email" required>
		<label for="enq-msg">Message</label>
		<textarea id="enq-msg" name="message" required></textarea>
		<button type="submit">Send</button>
	</form>
	<?php
}

function mytheme_handle_enquiry() {
	if ( ! isset( $_POST['mytheme_nonce'] )
		|| ! wp_verify_nonce( sanitize_key( wp_unslash( $_POST['mytheme_nonce'] ) ), 'mytheme_enquiry' ) ) {
		wp_die( esc_html__( 'Security check failed.', 'mytheme' ), '', array( 'response' => 403 ) );
	}

	$name    = isset( $_POST['name'] ) ? sanitize_text_field( wp_unslash( $_POST['name'] ) ) : '';
	$email   = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
	$message = isset( $_POST['message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['message'] ) ) : '';

	if ( '' === $name || ! is_email( $email ) || '' === $message ) {
		wp_safe_redirect( add_query_arg( 'enquiry', 'invalid', wp_get_referer() ? wp_get_referer() : home_url( '/' ) ) );
		exit;
	}

	wp_insert_post(
		array(
			'post_type'    => 'enquiry',
			'post_status'  => 'private',
			'post_title'   => $name,
			'post_content' => $message,
			'meta_input'   => array( '_enquiry_email' => $email ),
		)
	);

	wp_mail(
		get_option( 'admin_email' ),
		'New enquiry from ' . $name,
		$message,
		array( 'Reply-To: ' . $name . ' <' . $email . '>' )
	);

	wp_safe_redirect( add_query_arg( 'enquiry', 'sent', home_url( '/contact/' ) ) );
	exit;
}
add_action( 'admin_post_nopriv_mytheme_enquiry', 'mytheme_handle_enquiry' );
add_action( 'admin_post_mytheme_enquiry', 'mytheme_handle_enquiry' );
````



<p><strong>Likely follow-up:</strong> Why not put the visitor's address in From? It breaks SPF and DMARC alignment; use Reply-To.</p>

<p><strong>Red flag:</strong> Reading <code>$_POST</code> directly into <code>wp_insert_post()</code> or a SQL string, or forgetting the <code>nopriv</code> hook so logged-out users get an error.</p>
</details>

<details>
<summary>
Senior
Add a safe file upload to that handler using <code>wp_handle_upload()</code>, allowing only PDFs up to 2 MB.</summary>

<p><strong>Model answer:</strong> The form needs <code>enctype="multipart/form-data"</code> and a file input. In the handler, after the nonce check, I check for upload errors and size myself, then call <code>wp_handle_upload()</code> with a restricted <code>mimes</code> list. I set <code>test_form</code> to false because my <code>action</code> value is my own, not <code>wp_handle_upload</code>. I check the result for an <code>error</code> key and keep the returned file path or URL as post meta (or create an attachment if I want it in the media library). The function lives in <code>wp-admin/includes/file.php</code>, so I load it on the front end.</p>
wp-content/themes/my-theme/inc/enquiry-upload.php


````php
<?php
function mytheme_upload_cv() {
	if ( empty( $_FILES['cv'] ) || UPLOAD_ERR_OK !== $_FILES['cv']['error'] ) {
		return new WP_Error( 'no_file', __( 'Please choose a file.', 'mytheme' ) );
	}

	if ( $_FILES['cv']['size'] > 2 * MB_IN_BYTES ) {
		return new WP_Error( 'too_big', __( 'File is larger than 2 MB.', 'mytheme' ) );
	}

	if ( ! function_exists( 'wp_handle_upload' ) ) {
		require_once ABSPATH . 'wp-admin/includes/file.php';
	}

	$result = wp_handle_upload(
		$_FILES['cv'],
		array(
			'test_form' => false,
			'mimes'     => array( 'pdf' => 'application/pdf' ),
		)
	);

	if ( isset( $result['error'] ) ) {
		return new WP_Error( 'upload_failed', $result['error'] );
	}

	return $result; // Array with 'file', 'url' and 'type'.
}
````



<p><strong>Likely follow-up:</strong> Where would you store sensitive CVs? Outside the public uploads path or behind an authenticated download, since uploads URLs are guessable.</p>

<p><strong>Red flag:</strong> Trusting <code>$_FILES['cv']['type']</code> from the browser, or allowing all types and relying on a front-end <code>accept</code> attribute.</p>
</details>

<details>
<summary>
Senior
Show how you would verify a Cloudflare Turnstile token on the server before processing the form.</summary>

<p><strong>Model answer:</strong> The widget adds a token field (named <code>cf-turnstile-response</code>) to the form. That token means nothing until the server posts it, with the secret key, to Cloudflare's siteverify endpoint and reads the JSON reply. I keep the secret out of the theme code (a constant in <code>wp-config.php</code> or an environment variable), use <code>wp_remote_post()</code> with a timeout, and fail closed on network errors. reCAPTCHA works the same way with its own endpoint. I call this check right after the nonce check and before any expensive work.</p>
wp-content/themes/my-theme/inc/turnstile.php


````php
<?php
function mytheme_turnstile_ok() {
	if ( ! defined( 'MYTHEME_TURNSTILE_SECRET' ) || empty( $_POST['cf-turnstile-response'] ) ) {
		return false;
	}

	$response = wp_remote_post(
		'https://challenges.cloudflare.com/turnstile/v0/siteverify',
		array(
			'timeout' => 5,
			'body'    => array(
				'secret'   => MYTHEME_TURNSTILE_SECRET,
				'response' => sanitize_text_field( wp_unslash( $_POST['cf-turnstile-response'] ) ),
				'remoteip' => isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '',
			),
		)
	);

	if ( is_wp_error( $response ) || 200 !== wp_remote_retrieve_response_code( $response ) ) {
		return false;
	}

	$data = json_decode( wp_remote_retrieve_body( $response ), true );

	return ! empty( $data['success'] );
}
````



<p><strong>Likely follow-up:</strong> What about privacy? A third-party challenge loads external scripts, so I mention it in the privacy policy and consider consent requirements with the client.</p>

<p><strong>Red flag:</strong> Hard-coding the secret key in a public repository, or failing open so that a Cloudflare timeout lets every bot through.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://developer.wordpress.org/apis/security/nonces/">Nonces - WordPress Developer Resources</a></li>
<li><a href="https://developer.wordpress.org/reference/functions/wp_handle_upload/">wp_handle_upload() - WordPress Developer Resources</a></li>
<li><a href="https://developer.wordpress.org/reference/hooks/admin_post_action/">admin_post_{$action} - WordPress Developer Resources</a></li>
<li><a href="https://www.advancedcustomfields.com/resources/acf_form/">acf_form() - ACF documentation</a></li>
<li><a href="https://learn.rtcamp.com/courses/coding-conventions/l/standards-and-practices/t/security-best-practices/">Security Best Practices - rtCamp Learn</a></li>
</ul></p>
