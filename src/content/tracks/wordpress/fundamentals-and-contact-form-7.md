---
title: "Fundamentals and Contact Form 7"
description: "Learn how a form really works, the security vocabulary, and the most widely used form plugin."
order: 36
section: "Module 10: Forms from plugin to custom code"
minutes: 14
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Form theory</b> Anatomy, GET/POST, sanitise vs validate vs escape, nonces.

<em>Hour 2 · Guided</em> <b>Install CF7</b> Build the contact form and mail templates together.

<em>Hour 3 · Build alone</em> <b>Style and protect</b> Style it, add spam protection, install Flamingo.

<em>Hour 4 · Review</em> <b>Break it</b> Test errors, bad email, and deliverability. Write notes.

## Senior HTML developer fast-track

<p>Lesson 36 shares <strong>Day 22</strong> of the 30-day plan with Lesson 37. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>HTML form markup, labels, input types, client-side validation attributes, accessible errors. You are the expert here.</p>

<strong>Spend your time on</strong> 

<p>Everything on the server: nonces, sanitising, validating, escaping, capability checks, spam protection.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>required / pattern attributes</td><td>Server validation is mandatory; client validation is only UX</td></tr><tr><td>CSRF token</td><td>wp_nonce_field() and wp_verify_nonce()</td></tr><tr><td>Input masks</td><td>sanitize_text_field(), sanitize_email()</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Build the same contact form three ways (CF7, a plugin-free handler and a builder form) and compare spam resistance.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=contact+form+7+tutorial">Contact Form 7 tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+nonce+explained">WordPress nonces explained</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+sanitize+validate+escape+data">Sanitize, validate, escape</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Anatomy of an accessible HTML form

<p>A form is a set of controls inside a <code>&lt;form&gt;</code> element. When the visitor submits, the browser sends each control's <code>name</code> and value to the URL in <code>action</code>. A control without a <code>name</code> is <strong>not sent at all</strong>, which is the most common beginner surprise.</p>

plain HTML (the shape every form follows)


````html
<form method="post" action="/thank-you/" novalidate>
	<p>
		<label for="f-name">Your name</label>
		<input type="text" id="f-name" name="name" autocomplete="name" required
			aria-describedby="f-name-error">
		<span id="f-name-error" class="error" hidden>Please enter your name.</span>
	</p>
	<p>
		<label for="f-email">Email address</label>
		<input type="email" id="f-email" name="email" autocomplete="email" required>
	</p>
	<fieldset>
		<legend>How should we reply?</legend>
		<label><input type="radio" name="reply" value="email" checked> By email</label>
		<label><input type="radio" name="reply" value="phone"> By phone</label>
	</fieldset>
	<button type="submit">Send message</button>
</form>
````


<table>
<thead><tr><th>Piece</th><th>What it does</th><th>Rule of thumb</th></tr></thead>
<tbody>
<tr><td><code>&lt;label for="id"&gt;</code></td><td>Names the control for screen readers and enlarges the click target.</td><td>Every control needs a visible label. A <code>placeholder</code> is not a label (it disappears while typing).</td></tr>
<tr><td><code>name</code></td><td>The key PHP receives (<code>$_POST['email']</code>).</td><td>Lower-case, no spaces. Use a prefix in plugins to avoid clashes with WordPress's own query variables (never name a field <code>name</code> or <code>year</code> on a form that posts to a front-end URL).</td></tr>
<tr><td><code>type</code></td><td><code>email</code>, <code>tel</code>, <code>url</code>, <code>number</code>, <code>date</code>, <code>file</code>… gives the right mobile keyboard and built-in checks.</td><td>Use the most specific type. It is a convenience, never security.</td></tr>
<tr><td><code>autocomplete</code></td><td>Tells the browser which saved value to offer (<code>name</code>, <code>email</code>, <code>tel</code>, <code>organization</code>, <code>postal-code</code>…).</td><td>Required for good accessibility (WCAG 1.3.5) and faster completion.</td></tr>
<tr><td><code>required</code></td><td>Browser blocks empty submit and screen readers announce it.</td><td>Also state it in the label text; do not rely on a red asterisk alone.</td></tr>
<tr><td><code>aria-describedby</code></td><td>Links a control to its hint or error text.</td><td>Point it at the error element's <code>id</code>; set <code>aria-invalid="true"</code> while it is wrong.</td></tr>
<tr><td><code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code></td><td>Groups related radios or checkboxes under one question.</td><td>Mandatory for radio and checkbox groups.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Accessible errors</strong> After a failed submit, show a summary at the top (<code>role="alert"</code> so it is announced), list each problem as a link to its field, and put the specific message next to the field. Never communicate an error by colour alone. Move keyboard focus to the summary or the first invalid field.</p></blockquote>

## 2 GET vs POST, and client vs server validation

<p><strong>GET</strong> puts the values in the URL (<code>?s=shoes</code>). Use it for searches and filters: the result can be bookmarked and shared. Never use it for passwords, personal data, or anything that changes data.</p>

<p><strong>POST</strong> puts the values in the request body. Use it for contact forms, logins, and anything that creates or changes data. Add <code>enctype="multipart/form-data"</code> when the form contains a file input.</p>

<p><strong>Client-side validation</strong> (HTML attributes, JavaScript) gives instant feedback. <strong>Server-side validation</strong> (PHP) is the only validation you can trust, because anyone can skip your page and send a raw request:</p>

terminal: bypassing every browser check


````text
curl -X POST https://example.test/wp-admin/admin-post.php \
  -d "action=mydev_contact" -d "email=not-an-email" -d "message="
````


<blockquote>

<p><strong>Rule</strong> Client validation is for the visitor's comfort. Server validation is for your security. You always need both; the server check is never optional.</p></blockquote>

## 3 Sanitise, validate, escape: three different jobs

<p>Beginners blur these together. They happen at different moments and solve different problems:</p>

<table>
<thead><tr><th>Job</th><th>When</th><th>Question it answers</th><th>WordPress tools</th></tr></thead>
<tbody>
<tr><td><strong>Validate</strong> </td><td>On input</td><td>“Is this value acceptable?” Reject or ask again if not.</td><td><code>is_email()</code>, <code>absint()</code> plus a range check, <code>in_array( $v, $allowed, true )</code>, <code>strlen</code>/<code>mb_strlen</code></td></tr>
<tr><td><strong>Sanitise</strong> </td><td>On input, before storing or using</td><td>“Clean this value so it is safe to handle.”</td><td><code>sanitize_text_field()</code>, <code>sanitize_email()</code>, <code>sanitize_textarea_field()</code>, <code>sanitize_key()</code>, <code>esc_url_raw()</code></td></tr>
<tr><td><strong>Escape</strong> </td><td>On output, as late as possible</td><td>“Make this safe for the place I am printing it.”</td><td><code>esc_html()</code>, <code>esc_attr()</code>, <code>esc_url()</code>, <code>esc_textarea()</code>, <code>wp_kses_post()</code></td></tr>
<tr><td>Prepare</td><td>Before a custom SQL query</td><td>“Keep values from changing the query.”</td><td><code>$wpdb-&gt;prepare()</code>. <code>wp_insert_post()</code> and <code>update_post_meta()</code> already do this for you.</td></tr>
</tbody>
</table>

the correct order, in one place


````php
// 1. Read raw input and remove WordPress's added slashes.
$raw_email = isset( $_POST['mydev_email'] ) ? wp_unslash( $_POST['mydev_email'] ) : '';

// 2. Sanitise.
$email = sanitize_email( $raw_email );

// 3. Validate.
if ( ! is_email( $email ) ) {
	$errors['email'] = __( 'Please enter a valid email address.', 'mydev-forms' );
}

// 4. Escape on output (later, in the template).
echo '<p>' . esc_html( $email ) . '</p>';
````


<p>Two details that trip people up: WordPress adds slashes to <code>$_POST</code>, <code>$_GET</code>, and <code>$_COOKIE</code>, so call <code>wp_unslash()</code> before sanitising. And sanitising is <em>not</em> a substitute for escaping: <code>sanitize_text_field()</code> is for cleaning input, and you still escape every value when you print it.</p>

## 4 Nonces, capabilities, and honeypots: what each really protects

<p>A <strong>nonce</strong> (“number used once”) in WordPress is a short hash tied to an <em>action name</em>, the <em>current user</em>, and the <em>time</em>. WordPress accepts it for roughly 12 to 24 hours. Despite the name it is <strong>not truly one-time</strong>, and the honest summary is:</p>

<ul>
<li><strong>It is CSRF protection.</strong> It proves the request came from a form your site generated for this user, so another website cannot trick a logged-in admin's browser into submitting an action.</li>
<li><strong>It is not authentication or authorisation.</strong> It does not say who may do something. That is a <em>capability check</em>, <code>current_user_can( 'edit_posts' )</code>.</li>
<li><strong>For logged-out visitors it is weak.</strong> The user ID is 0 for everyone, so every anonymous visitor gets an equivalent nonce. It still blocks blind cross-site posts, but it does not stop bots that load your page first. Spam needs a honeypot, rate limiting, or a challenge.</li>
<li><strong>Page caching can break it.</strong> If a cached page contains an old nonce, the form fails with “link expired” a day later. Exclude form pages from full-page cache or load the nonce with a small request.</li>
</ul>

creating and verifying a nonce


````php
// In the form markup: prints two hidden fields (nonce + referer).
wp_nonce_field( 'mydev_contact', 'mydev_nonce' );

// In the handler:
$nonce = isset( $_POST['mydev_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['mydev_nonce'] ) ) : '';
if ( ! wp_verify_nonce( $nonce, 'mydev_contact' ) ) {
	wp_die( esc_html__( 'Security check failed.', 'mydev-forms' ), '', array( 'response' => 403 ) );
}

// For actions that need a permission, ALSO check the capability:
if ( ! current_user_can( 'manage_options' ) ) {
	wp_die( esc_html__( 'You are not allowed to do this.', 'mydev-forms' ), '', array( 'response' => 403 ) );
}
````


<p>A <strong>honeypot</strong> is a field humans never see but bots fill in. Hide it with CSS (not <code>type="hidden"</code>, which bots skip), give it <code>tabindex="-1"</code>, <code>autocomplete="off"</code>, and a label that tells screen-reader users to leave it empty. If it arrives with a value, discard the submission.</p>

<blockquote>

<p><strong>Not optional</strong> Nonces protect logged-in actions from CSRF, sanitising protects your database and logic from hostile input, and escaping protects your visitors from stored scripts. Skipping any one of them is how WordPress sites get compromised. Treat all three as part of “working”, not as extras.</p></blockquote>

## 5 Contact Form 7: install, build, place

<p><strong>Contact Form 7</strong> (CF7) is a free plugin: you write the form as a text template using <em>form tags</em>, then define the email in the <strong>Mail</strong> tab using <em>mail tags</em>. Install it from Plugins → Add New (search “Contact Form 7”), activate it, and open the new <strong>Contact</strong> menu. A sample “Contact form 1” already exists.</p>

Contact → Contact Forms → Form tab


````html
<label for="cf-name">Your name (required)
	[text* your-name id:cf-name autocomplete:name]</label>

<label for="cf-email">Your email (required)
	[email* your-email id:cf-email autocomplete:email]</label>

<label for="cf-subject">Subject
	[text your-subject id:cf-subject]</label>

<label for="cf-message">Your message (required)
	[textarea* your-message id:cf-message]</label>

[acceptance consent] I agree to the privacy policy. [/acceptance]

[submit "Send message"]
````


<ul>
<li>A <strong>star</strong> after the tag type (<code>text*</code>) makes the field required.</li>
<li>The first word after the type (<code>your-name</code>) is the field's <strong>name</strong>. You reuse it as a mail tag, <code>[your-name]</code>.</li>
<li>Options use <code>option:value</code> syntax: <code>id:</code>, <code>class:</code>, <code>autocomplete:</code>. Other tags include <code>[tel]</code>, <code>[select]</code>, <code>[checkbox]</code>, <code>[radio]</code>, and <code>[file]</code>.</li>
</ul>

<p>Now the <strong>Mail</strong> tab. These fields decide who gets the message and whether it arrives:</p>

Contact → Contact Forms → Mail tab


````text
To:                 you@yourcompany.example
From:               [_site_title] <wordpress@yourdomain.example>
Subject:            [_site_title] "[your-subject]"
Additional headers: Reply-To: [your-name] <[your-email]>

Message body:
From: [your-name] <[your-email]>
Subject: [your-subject]

Message:
[your-message]

--
Sent from [_site_title] ([_site_url]) · IP [_remote_ip]
````


<p><code>[_site_title]</code>, <code>[_site_url]</code>, and <code>[_remote_ip]</code> are <em>special mail tags</em> that CF7 fills in. The <strong>From</strong> address should be on <em>your own domain</em> (see deliverability below), and the visitor's address goes in <code>Reply-To</code> so that pressing “Reply” answers the visitor. You can switch on <strong>Mail (2)</strong> below as an auto-reply to <code>[your-email]</code>.</p>

<p>Place the form with the shortcode CF7 gives you at the top of the form's edit screen, which looks like <code>[contact-form-7 id="a1b2c3d" title="Contact form 1"]</code> (the <code>id</code> value differs per site and per CF7 version). Paste it into a Shortcode block on a page.</p>

<blockquote>

<p><strong>Safe testing</strong> In the form's <strong>Additional Settings</strong> tab, <code>skip_mail: on</code> runs validation without sending real email, and <code>demo_mode: on</code> pretends to send. Remove them before launch.</p></blockquote>

## 6 CF7 styling, hooks, spam protection, Flamingo, and deliverability

<p><strong>Styling.</strong> CF7 ships almost no design. Target its classes from your theme CSS: <code>.wpcf7-form</code>, <code>.wpcf7-form-control</code> (every input), <code>.wpcf7-not-valid-tip</code> (field error), <code>.wpcf7-response-output</code> (the result message), and <code>.wpcf7-spinner</code>. The Messages tab lets you rewrite every error and success sentence.</p>

theme CSS


````text
.wpcf7-form-control:not([type="submit"]) { width: 100%; padding: .6rem .75rem; border: 1px solid #8a94a6; border-radius: 6px; }
.wpcf7-form-control:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }
.wpcf7-not-valid-tip { margin-top: .25rem; color: #b42318; font-size: .9rem; }
.wpcf7-response-output { margin: 1rem 0 0; padding: .75rem 1rem; border-radius: 6px; }
````


<p><strong>Hooks.</strong> CF7 exposes actions you can use from a plugin or <code>functions.php</code>. <code>wpcf7_before_send_mail</code> runs after validation passes and before the email is sent; it receives the form object, an <code>$abort</code> flag passed <em>by reference</em>, and the submission object. <code>wpcf7_mail_sent</code> runs after a successful send.</p>

plugin or theme: log submissions from one form


````php
add_action( 'wpcf7_before_send_mail', 'mydev_cf7_log_lead', 10, 3 );

function mydev_cf7_log_lead( $contact_form, &$abort, $submission ) {
	// Only act on the form you mean. Compare by title (or ID) of your own form.
	if ( 'Contact form 1' !== $contact_form->title() ) {
		return;
	}

	$data  = $submission->get_posted_data(); // Array keyed by field name.
	$email = isset( $data['your-email'] ) ? sanitize_email( $data['your-email'] ) : '';

	if ( is_email( $email ) ) {
		error_log( 'CF7 lead from ' . $email ); // Goes to debug.log when WP_DEBUG_LOG is on.
	}
	// Setting $abort = true would stop the email from being sent.
}
````


<blockquote>

<p><strong>Verify against your version</strong> Hook signatures can change between CF7 releases. Check <a href="https://contactform7.com/docs/">contactform7.com/docs</a> before relying on one in client work.</p></blockquote>

<p><strong>Spam protection.</strong> CF7 has an <strong>Integration</strong> screen (Contact → Integration) where you can connect <strong>reCAPTCHA v3</strong> with keys from Google, and, in recent versions, <strong>Cloudflare Turnstile</strong> (if you do not see it, update the plugin). It also supports <strong>Akismet</strong> checks when Akismet is active (via options such as <code>akismet:author_email</code> on the relevant tags) and a built-in disallowed-words list taken from Settings → Discussion. Add a rate limit and a short honeypot on top for important forms.</p>

<p><strong>Flamingo.</strong> CF7 sends email and then forgets the message. If the email is lost, so is the lead. The companion plugin <strong>Flamingo</strong> (same authors) stores every submission in the dashboard (an <em>Inbound Messages</em> list plus an address book), so you have a copy even when mail fails.</p>

<p><strong>Deliverability, the problem you will meet on every project.</strong> By default WordPress sends mail through the web server using PHP, from an address like <code>wordpress@yourdomain</code>. Mail providers (Gmail, Outlook) distrust that: the server is not authorised to send for the domain, there is no signature, and the message lands in spam or is silently dropped. The fix is to send through a real mail service and publish DNS records. You will do exactly that on Lesson 37.</p>

<blockquote>

<p><strong>Common trap</strong> Setting <code>From</code> to the visitor's email in the Mail tab. The message pretends to come from a domain you do not control, fails authentication checks, and gets rejected. Keep <code>From</code> on your domain and use <code>Reply-To</code> for the visitor.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Hand-write an HTML contact form (name, email, radio group, textarea) with labels, <code>name</code>, <code>autocomplete</code>, and <code>required</code>; test it with the keyboard only.
</li>
<li>
Install and activate Contact Form 7, build the form from this lesson, and place it on a Contact page with the shortcode.
</li>
<li>
Configure the Mail tab (From on your domain, Reply-To header, special mail tags) and rewrite three messages in the Messages tab.
</li>
<li>
Style the form with theme CSS (focus ring, error colour, full-width fields) and enable reCAPTCHA v3 or Turnstile on the Integration screen using a test key.
</li>
<li>
Install Flamingo, submit a test message, find it under Flamingo → Inbound Messages, then write the <code>wpcf7_before_send_mail</code> logging hook and read the line in <code>debug.log</code>.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Trusting browser validation.</b> The <code>required</code> and <code>type="email"</code> attributes can be skipped with one <code>curl</code> command. Always re-check on the server.</li>
<li><b>Treating a nonce as a login.</b> A valid nonce does not mean the user may perform the action. Check <code>current_user_can()</code> as well, and remember anonymous nonces are shared.</li>
<li><b>Sending “From: visitor@gmail.com”.</b> Spoofing the sender is the quickest route to the spam folder. From = your domain, Reply-To = visitor.</li>
</ul>

## Self-check

<details><summary>What is the difference between sanitising, validating, and escaping?</summary>
Validating decides whether a value is acceptable (reject if not). Sanitising cleans a value you are going to store or use. Escaping makes a value safe for a specific output context (HTML, attribute, URL) and is done as late as possible, right when printing.
</details>

<details><summary>Does a nonce prove the visitor is allowed to perform an action?</summary>
No. It only shows the request came from a form your site generated for that user, which defends against CSRF. Permission is a separate capability check. For logged-out visitors every nonce is effectively the same, so it is weak protection against bots.
</details>

<details><summary>Why does a CF7 email sometimes never arrive, and what is the fix?</summary>
The site sends through the server's default mail system from an unauthenticated address, so receivers treat it as suspicious. Send through an SMTP service or a transactional email provider, keep From on your own domain, and publish SPF, DKIM, and DMARC records. Flamingo keeps a copy of entries meanwhile.
</details>

Mark Lesson 36 complete
