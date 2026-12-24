---
title: "Mini-project: contact, quote with upload, and ACF front-end form"
description: "Finish three working forms, test email and spam handling, and meet written acceptance criteria."
order: 38
section: "Module 10: Forms from plugin to custom code"
minutes: 17
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>ACF forms + uploads</b> Read acf_form() and the upload checks.

<em>Hour 2 · Guided</em> <b>ACF testimonial form</b> Build it step by step with moderation.

<em>Hour 3 · Build alone</em> <b>Quote form</b> Add the file upload form without copying.

<em>Hour 4 · Review</em> <b>Test everything</b> Run the test table and acceptance criteria.

## Senior HTML developer fast-track

<p>Lesson 38 is the whole of <strong>Day 23</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Upload field markup and styling.</p>

<strong>Spend your time on</strong> 

<p>ACF front-end forms, validated file uploads with wp_handle_upload, moderation (pending status) and abuse prevention.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>multipart form upload</td><td>wp_handle_upload with mime and size limits</td></tr><tr><td>User-generated content</td><td>Create posts as 'pending' for review</td></tr><tr><td>Honeypot / captcha</td><td>Honeypot + Turnstile or reCAPTCHA integration</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Try to break your own upload form: wrong MIME types, oversized files, double submits.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=acf_form+front+end+post+tutorial">ACF front-end form</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+file+upload+form+wp_handle_upload">File upload in WordPress forms</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+frontend+post+submission+form">Front-end post submission</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll build

## 1 The brief and the finished structure

<p>A small services company needs three forms: a <strong>contact form</strong> (built Lesson 37), a <strong>quote request</strong> that accepts one PDF or image, and a <strong>testimonial submission</strong> form where customers write a review that an editor approves before it appears. Today you finish the last two and test all three.</p>


````text
wp-content/
├─ plugins/mydev-forms/
│  ├─ mydev-forms.php          plugin header, CPTs, requires (+ testimonial CPT today)
│  └─ includes/
│     ├─ helpers.php           redirect, form state, rate limit (Lesson 37)
│     ├─ contact.php           contact form + handler (Lesson 37)
│     ├─ smtp.php              phpmailer_init from wp-config constants (Lesson 37)
│     ├─ quote.php             NEW: quote form, upload checks, handler
│     └─ testimonial.php       NEW: moderation email for the ACF form
├─ themes/your-theme/
│  └─ page-submit-testimonial.php   NEW: calls acf_form_head() + acf_form()
└─ uploads/mydev-quotes/YYYY/MM/    quote attachments land here
````


## 2 ACF front-end forms: acf\_form\_head() and acf\_form()

<p>ACF can show a field group on the <em>front end</em> and save the values for you, including creating a brand-new post. Two functions do the work:</p>

<ul>
<li><code>acf_form_head()</code> processes the submission and must run <strong>before any HTML is output</strong>, so call it in your page template above <code>get_header()</code>. (ACF's documentation also covers other ways to call it early; if your theme is a block theme, check the current <a href="https://www.advancedcustomfields.com/resources/acf_form/">acf_form() documentation</a>, or use a classic PHP template as in Module 9's hybrid approach.)</li>
<li><code>acf_form( $args )</code> prints the form where you call it, inside the page.</li>
</ul>

<table>
<thead><tr><th>Argument</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><code>post_id</code></td><td>Which post to edit, or <code>'new_post'</code> to create one on submit.</td></tr>
<tr><td><code>new_post</code></td><td>Array of data for the new post: <code>post_type</code>, <code>post_status</code>, and other <code>wp_insert_post()</code> arguments.</td></tr>
<tr><td><code>field_groups</code></td><td>Array of field group IDs (or keys) to show. Keys such as <code>group_64abc...</code> are easier to keep consistent across environments.</td></tr>
<tr><td><code>fields</code></td><td>Alternative: array of individual field keys or names to show.</td></tr>
<tr><td><code>post_title</code> / <code>post_content</code></td><td><code>true</code> adds a title or content editor field to the form.</td></tr>
<tr><td><code>submit_value</code></td><td>Text on the submit button.</td></tr>
<tr><td><code>updated_message</code></td><td>Message shown after saving (HTML allowed; <code>false</code> hides it).</td></tr>
<tr><td><code>return</code></td><td>URL to redirect to after saving. The placeholder <code>%post_url%</code> is replaced by the saved post's URL. Without it, the visitor returns to the same page.</td></tr>
<tr><td><code>uploader</code></td><td><code>'wp'</code> uses the WordPress media modal; <code>'basic'</code> uses a plain file input. See the callout below.</td></tr>
<tr><td><code>honeypot</code></td><td>Built-in spam trap, on by default.</td></tr>
<tr><td><code>kses</code></td><td>Runs submitted values through the WordPress post-content filter, on by default.</td></tr>
<tr><td><code>form</code>, <code>id</code>, <code>form_attributes</code></td><td>Control the surrounding <code>&lt;form&gt;</code> element and its attributes.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Uploader choice</strong> Use <code>'basic'</code> for public forms. The <code>'wp'</code> media modal exposes the media library and needs a signed-in user with permission to upload, which is wrong for anonymous visitors. Uploaded files still become Media Library attachments in either mode, so keep file fields rare on public forms.</p></blockquote>

<p>Step by step. First register a post type (in the plugin) and make an ACF field group for it in <strong>ACF → Field Groups</strong>: <em>Testimonial details</em> with a Text field <code>author_role</code> and a Number field <code>rating</code> (min 1, max 5), location rule “Post Type is equal to Testimonial”.</p>

mydev-forms/mydev-forms.php (add)


````php
add_action( 'init', 'mydev_register_testimonial_cpt' );
function mydev_register_testimonial_cpt() {
	register_post_type(
		'mydev_testimonial',
		array(
			'labels'       => array(
				'name'          => __( 'Testimonials', 'mydev-forms' ),
				'singular_name' => __( 'Testimonial', 'mydev-forms' ),
			),
			'public'       => true,
			'has_archive'  => true,
			'menu_icon'    => 'dashicons-format-quote',
			'supports'     => array( 'title', 'editor' ),
			'show_in_rest' => true,
		)
	);
}
````


<p>Then create a page titled <strong>Submit a testimonial</strong> (slug <code>submit-testimonial</code>) and a theme template named after the slug, which WordPress picks automatically:</p>

themes/your-theme/page-submit-testimonial.php


````php
<?php
/**
 * Template for the page with slug "submit-testimonial".
 */

// Must come BEFORE get_header(): it handles the submission and may redirect.
acf_form_head();

get_header();
?>

<main id="primary" class="site-main">
	<h1><?php esc_html_e( 'Share your experience', 'mydev-forms' ); ?></h1>

	<?php
	acf_form(
		array(
			'post_id'         => 'new_post',
			'new_post'        => array(
				'post_type'   => 'mydev_testimonial',
				'post_status' => 'pending', // An editor must approve it.
			),
			'field_groups'    => array( 'group_REPLACE_WITH_YOUR_GROUP_KEY' ),
			'post_title'      => true,
			'post_content'    => true,
			'submit_value'    => __( 'Send testimonial', 'mydev-forms' ),
			'updated_message' => false, // We redirect instead.
			'return'          => home_url( '/thank-you/' ),
			'uploader'        => 'basic',
		)
	);
	?>
</main>

<?php get_footer(); ?>
````


<p>Replace the group key with the real one (shown on the field group's edit screen or in the JSON export), create a plain page called <strong>Thank you</strong>, submit the form while logged out, and confirm a <em>Pending</em> testimonial appears under <strong>Testimonials</strong> in the dashboard.</p>

## 3 Security and moderation for user-submitted posts

<p>A form that creates posts is a form that strangers can write into your database. Defend in layers:</p>

<ul>
<li><strong>Status:</strong> <code>post_status =&gt; 'pending'</code> means nothing is public until a person with the right capability publishes it. Never create <code>publish</code> posts from an anonymous form.</li>
<li><strong>Capability:</strong> if only members should submit, require sign-in: <code>if ( ! is_user_logged_in() ) { wp_safe_redirect( wp_login_url( get_permalink() ) ); exit; }</code> above <code>acf_form_head()</code>, and consider <code>current_user_can( 'read' )</code> or a custom role check. Do not give submitters editing rights just so a form works.</li>
<li><strong>Limit what is saved:</strong> show only the field groups you list; do not let the form edit arbitrary posts (<code>post_id</code> is fixed to <code>'new_post'</code>).</li>
<li><strong>Spam:</strong> ACF's honeypot is on by default; add a CAPTCHA/Turnstile or Akismet for public forms and watch the Pending list.</li>
<li><strong>Output:</strong> when you later display a testimonial, escape it like any other content: <code>esc_html( get_field( 'author_role' ) )</code>, and <code>the_content()</code> for the body.</li>
</ul>

<p>You also want to know when a submission arrives. The <code>acf/save_post</code> action runs after ACF saves; this sends the editor an email for new front-end testimonials:</p>

mydev-forms/includes/testimonial.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'acf/save_post', 'mydev_notify_new_testimonial', 20 );

function mydev_notify_new_testimonial( $post_id ) {
	// Only front-end saves of our post type, still waiting for review.
	if ( is_admin() || 'mydev_testimonial' !== get_post_type( $post_id ) || 'pending' !== get_post_status( $post_id ) ) {
		return;
	}

	$subject = sprintf( 'New testimonial awaiting review: %s', get_the_title( $post_id ) );
	$body    = "A new testimonial was submitted.\n\nReview it here:\n" . admin_url( 'post.php?post=' . (int) $post_id . '&action=edit' ) . "\n";

	wp_mail( get_option( 'admin_email' ), $subject, $body );
}
````


<p><code>acf/save_post</code> can fire more than once (a post is created, then fields are saved), so keep the handler quick and guard on status as above. If you need a one-per-post guarantee, save a flag with <code>update_post_meta( $post_id, '_mydev_notified', 1 )</code> and check it first.</p>

## 4 The quote request with a validated file upload

<p>This reuses everything from Lesson 37 (<code>admin-post.php</code>, nonce, honeypot, helpers) and adds a file. A file upload is the riskiest field you can offer, so validate it three ways: <strong>did the upload succeed</strong>, <strong>is it small enough</strong>, and <strong>is its real type allowed</strong>. The form needs <code>enctype="multipart/form-data"</code>:</p>

mydev-forms/includes/quote.php (part 1: form)


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function mydev_quote_budgets() {
	return array(
		'under-1k' => __( 'Under 1,000', 'mydev-forms' ),
		'1k-5k'    => __( '1,000 to 5,000', 'mydev-forms' ),
		'over-5k'  => __( 'Over 5,000', 'mydev-forms' ),
	);
}

// Real file types we accept. Extension => MIME type. No SVG, HTML, or PHP.
function mydev_quote_allowed_mimes() {
	return array(
		'pdf'      => 'application/pdf',
		'jpg|jpeg' => 'image/jpeg',
		'png'      => 'image/png',
	);
}

add_shortcode( 'mydev_quote_form', 'mydev_quote_form_shortcode' );
function mydev_quote_form_shortcode() {
	$state  = mydev_get_form_state();
	$errors = $state['errors'];
	$old    = $state['old'];

	ob_start();

	if ( 'sent' === $state['status'] ) {
		echo '<p class="mydev-success" role="status">' . esc_html__( 'Thank you. We will send your quote soon.', 'mydev-forms' ) . '</p>';
	}
	if ( $errors ) {
		echo '<div class="mydev-errors" role="alert"><ul>';
		foreach ( $errors as $field => $message ) {
			echo '<li><a href="#mydev-q-' . esc_attr( $field ) . '">' . esc_html( $message ) . '</a></li>';
		}
		echo '</ul></div>';
	}
	?>
	<form class="mydev-form" method="post" enctype="multipart/form-data" novalidate
		action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<input type="hidden" name="action" value="mydev_quote">
		<?php wp_nonce_field( 'mydev_quote', 'mydev_nonce' ); ?>

		<p><label for="mydev-q-name"><?php esc_html_e( 'Your name', 'mydev-forms' ); ?></label>
			<input type="text" id="mydev-q-name" name="mydev_name" autocomplete="name" required
				value="<?php echo esc_attr( isset( $old['name'] ) ? $old['name'] : '' ); ?>"></p>

		<p><label for="mydev-q-email"><?php esc_html_e( 'Email address', 'mydev-forms' ); ?></label>
			<input type="email" id="mydev-q-email" name="mydev_email" autocomplete="email" required
				value="<?php echo esc_attr( isset( $old['email'] ) ? $old['email'] : '' ); ?>"></p>

		<p><label for="mydev-q-budget"><?php esc_html_e( 'Budget', 'mydev-forms' ); ?></label>
			<select id="mydev-q-budget" name="mydev_budget" required>
				<option value=""><?php esc_html_e( 'Choose one', 'mydev-forms' ); ?></option>
				<?php foreach ( mydev_quote_budgets() as $value => $label ) : ?>
					<option value="<?php echo esc_attr( $value ); ?>" <?php selected( isset( $old['budget'] ) ? $old['budget'] : '', $value ); ?>><?php echo esc_html( $label ); ?></option>
				<?php endforeach; ?>
			</select></p>

		<p><label for="mydev-q-details"><?php esc_html_e( 'Project details', 'mydev-forms' ); ?></label>
			<textarea id="mydev-q-details" name="mydev_details" rows="6" required><?php echo esc_textarea( isset( $old['details'] ) ? $old['details'] : '' ); ?></textarea></p>

		<p><label for="mydev-q-file"><?php esc_html_e( 'Brief or reference (optional, PDF, JPG or PNG, up to 5 MB)', 'mydev-forms' ); ?></label>
			<input type="file" id="mydev-q-file" name="mydev_file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"></p>

		<div aria-hidden="true" style="position:absolute;left:-9999px;">
			<label for="mydev-q-website"><?php esc_html_e( 'Leave this field empty', 'mydev-forms' ); ?></label>
			<input type="text" id="mydev-q-website" name="mydev_website" tabindex="-1" autocomplete="off">
		</div>

		<p><button type="submit"><?php esc_html_e( 'Request a quote', 'mydev-forms' ); ?></button></p>
	</form>
	<?php
	return ob_get_clean();
}
````


<p>The <code>accept</code> attribute only filters the file picker; the server must check again. Now the upload checks and the handler. Note the order: validate everything, and only then move the file, so a failed form never leaves an orphan file on disk.</p>

mydev-forms/includes/quote.php (part 2: upload + handler)


````php
/**
 * Check an entry from $_FILES. Returns true or a WP_Error. Does NOT move the file.
 */
function mydev_check_upload( $file ) {
	$max_bytes = 5 * MB_IN_BYTES;

	if ( ! isset( $file['error'], $file['size'], $file['tmp_name'], $file['name'] ) || UPLOAD_ERR_OK !== (int) $file['error'] ) {
		return new WP_Error( 'upload', __( 'The file could not be uploaded. It may be larger than the server allows.', 'mydev-forms' ) );
	}
	if ( (int) $file['size'] > $max_bytes ) {
		return new WP_Error( 'size', __( 'The file is larger than 5 MB.', 'mydev-forms' ) );
	}
	if ( ! is_uploaded_file( $file['tmp_name'] ) ) {
		return new WP_Error( 'upload', __( 'Invalid upload.', 'mydev-forms' ) );
	}

	// Looks at the real file contents, not only the name the visitor chose.
	$check = wp_check_filetype_and_ext( $file['tmp_name'], sanitize_file_name( $file['name'] ), mydev_quote_allowed_mimes() );
	if ( empty( $check['ext'] ) || empty( $check['type'] ) ) {
		return new WP_Error( 'type', __( 'Only PDF, JPG, or PNG files are allowed.', 'mydev-forms' ) );
	}
	return true;
}

// Store quote files in uploads/mydev-quotes/YYYY/MM instead of the main uploads folder.
function mydev_quote_upload_dir( $dirs ) {
	$dirs['subdir'] = '/mydev-quotes' . $dirs['subdir'];
	$dirs['path']   = $dirs['basedir'] . $dirs['subdir'];
	$dirs['url']    = $dirs['baseurl'] . $dirs['subdir'];
	return $dirs;
}

add_action( 'admin_post_nopriv_mydev_quote', 'mydev_handle_quote' );
add_action( 'admin_post_mydev_quote', 'mydev_handle_quote' );

function mydev_handle_quote() {
	$back = mydev_back_url();

	$nonce = isset( $_POST['mydev_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['mydev_nonce'] ) ) : '';
	if ( ! wp_verify_nonce( $nonce, 'mydev_quote' ) ) {
		wp_die( esc_html__( 'Security check failed. Please go back, reload the page, and try again.', 'mydev-forms' ), '', array( 'response' => 403 ) );
	}
	if ( ! empty( $_POST['mydev_website'] ) ) {
		mydev_redirect( $back, 'sent' ); // Bot: pretend success.
	}
	if ( mydev_is_rate_limited( 'quote', 3 ) ) {
		mydev_redirect( $back, 'error', array( 'form' => __( 'Too many requests. Please try again later.', 'mydev-forms' ) ) );
	}

	$name    = isset( $_POST['mydev_name'] ) ? sanitize_text_field( wp_unslash( $_POST['mydev_name'] ) ) : '';
	$email   = isset( $_POST['mydev_email'] ) ? sanitize_email( wp_unslash( $_POST['mydev_email'] ) ) : '';
	$budget  = isset( $_POST['mydev_budget'] ) ? sanitize_key( wp_unslash( $_POST['mydev_budget'] ) ) : '';
	$details = isset( $_POST['mydev_details'] ) ? sanitize_textarea_field( wp_unslash( $_POST['mydev_details'] ) ) : '';

	$errors = array();
	if ( '' === $name || mb_strlen( $name ) > 100 ) {
		$errors['name'] = __( 'Please enter your name.', 'mydev-forms' );
	}
	if ( ! is_email( $email ) ) {
		$errors['email'] = __( 'Please enter a valid email address.', 'mydev-forms' );
	}
	if ( ! array_key_exists( $budget, mydev_quote_budgets() ) ) { // Whitelist, never trust a select.
		$errors['budget'] = __( 'Please choose a budget.', 'mydev-forms' );
	}
	if ( mb_strlen( $details ) < 20 || mb_strlen( $details ) > 5000 ) {
		$errors['details'] = __( 'Please describe the project (20 to 5000 characters).', 'mydev-forms' );
	}

	$file       = null;
	$has_upload = isset( $_FILES['mydev_file']['error'] ) && UPLOAD_ERR_NO_FILE !== (int) $_FILES['mydev_file']['error'];
	if ( $has_upload ) {
		$file  = $_FILES['mydev_file']; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- checked in mydev_check_upload().
		$check = mydev_check_upload( $file );
		if ( is_wp_error( $check ) ) {
			$errors['file'] = $check->get_error_message();
		}
	}

	if ( $errors ) {
		mydev_redirect( $back, 'error', $errors, array( 'name' => $name, 'email' => $email, 'budget' => $budget, 'details' => $details ) );
	}

	// Everything valid: now move the file.
	$attachments = array();
	$file_path   = '';
	if ( $has_upload ) {
		require_once ABSPATH . 'wp-admin/includes/file.php'; // Not loaded on the front end by default.

		add_filter( 'upload_dir', 'mydev_quote_upload_dir' );
		$moved = wp_handle_upload(
			$file,
			array(
				'test_form' => false, // We are not using WordPress's own form action check.
				'mimes'     => mydev_quote_allowed_mimes(),
			)
		);
		remove_filter( 'upload_dir', 'mydev_quote_upload_dir' );

		if ( isset( $moved['error'] ) ) {
			mydev_redirect( $back, 'error', array( 'file' => $moved['error'] ), array( 'name' => $name, 'email' => $email, 'budget' => $budget, 'details' => $details ) );
		}
		$file_path     = $moved['file'];
		$attachments[] = $file_path;
	}

	$budgets = mydev_quote_budgets();
	$post_id = wp_insert_post(
		array(
			'post_type'    => 'mydev_enquiry',
			'post_status'  => 'private',
			'post_title'   => sprintf( 'Quote: %s', $name ),
			'post_content' => $details,
			'meta_input'   => array(
				'_mydev_email'  => $email,
				'_mydev_budget' => $budget,
				'_mydev_file'   => $file_path,
			),
		),
		true
	);
	if ( is_wp_error( $post_id ) ) {
		error_log( 'MyDev Forms: could not save quote: ' . $post_id->get_error_message() );
	}

	$headers = array( 'Content-Type: text/plain; charset=UTF-8', 'Reply-To: ' . $name . ' <' . $email . '>' );
	$body    = "Name: {$name}\nEmail: {$email}\nBudget: {$budgets[ $budget ]}\n\n{$details}\n";
	if ( ! wp_mail( get_option( 'admin_email' ), sprintf( 'New quote request from %s', $name ), $body, $headers, $attachments ) ) {
		error_log( 'MyDev Forms: wp_mail() returned false for a quote request.' );
	}

	mydev_redirect( $back, 'sent' );
}
````


<ul>
<li><code>wp_check_filetype_and_ext()</code> compares the real contents to the allowed list, so renaming <code>shell.php</code> to <code>shell.pdf</code> fails.</li>
<li>Limits happen at two levels: your 5 MB check and the server's <code>upload_max_filesize</code> / <code>post_max_size</code> in PHP. If a file exceeds the PHP limit, the whole POST can arrive empty and fail the nonce check; set the PHP limits above your own and show the limit next to the field.</li>
<li><code>wp_handle_upload()</code> returns an array with <code>file</code> (path), <code>url</code>, and <code>type</code> on success, or an <code>error</code> key. It also gives the file a safe, unique name.</li>
<li><code>wp_mail()</code>'s fifth argument is a list of absolute file paths to attach. Large attachments can be refused by receiving servers; for big files, email a dashboard link instead.</li>
</ul>

<blockquote>

<p><strong>Uploads are public by default</strong> Files in <code>wp-content/uploads</code> are served directly by the web server. Visitors cannot list the folder, but anyone with the URL can fetch the file. For confidential documents block direct access to <code>uploads/mydev-quotes/</code> with a server rule (Apache <code>.htaccess</code> or Nginx location) and serve files only through an authenticated download handler. Never allow executable types (PHP, HTML, SVG) in a public upload.</p></blockquote>

## 5 Test delivery and spam on every form

<p>A form is not finished until you have tried to break it. Work through this table for each of the three forms and record the result.</p>

<table>
<thead><tr><th>Test</th><th>Expected result</th></tr></thead>
<tbody>
<tr><td>Valid submission</td><td>Success message with <code>role="status"</code>; entry saved; email in the mail catcher with correct Reply-To.</td></tr>
<tr><td>Empty or invalid fields</td><td>Error summary announced, fields marked invalid, entered values kept, nothing sent.</td></tr>
<tr><td>Message with <code>&lt;script&gt;alert(1)&lt;/script&gt;</code></td><td>Stored as harmless text, and displays as text, not executed, in the dashboard.</td></tr>
<tr><td>Honeypot filled in (edit with DevTools)</td><td>Looks like success to the bot; nothing saved or sent.</td></tr>
<tr><td>Nonce removed or altered</td><td>403 “Security check failed” and nothing saved.</td></tr>
<tr><td>Six submits within an hour</td><td>The limit message appears once the limit is reached.</td></tr>
<tr><td>Upload: <code>.exe</code>, renamed <code>.php</code> as <code>.pdf</code>, 8 MB PDF</td><td>All three rejected with a clear message; no file written to <code>mydev-quotes/</code>.</td></tr>
<tr><td>ACF testimonial while logged out</td><td>Redirect to Thank you; post created as Pending; editor email sent; not visible on the front end.</td></tr>
<tr><td>Keyboard only</td><td>Every field, the file input, and the submit button are reachable and operable without a mouse.</td></tr>
<tr><td>Real inbox test (after SMTP is configured)</td><td>Message reaches a real Gmail and Outlook inbox, not spam. Inspect the message's “Show original” or headers for SPF, DKIM, and DMARC pass.</td></tr>
</tbody>
</table>

## 6 Acceptance criteria and stretch goals

<p><strong>Acceptance criteria.</strong> You are done when all of these are true:</p>

<ul>
<li>All three forms (contact, quote, testimonial) work on a real page and pass the test table above.</li>
<li>Every handler verifies a nonce, sanitises every input with the right function, validates on the server, and escapes all output.</li>
<li>Contact and quote entries appear in <strong>Enquiries</strong> and in the mail catcher; the quote's attachment is stored under <code>uploads/mydev-quotes/</code>.</li>
<li>Only PDF, JPG, and PNG up to 5 MB are accepted; a disguised file is rejected.</li>
<li>Testimonials submitted through ACF are <em>Pending</em>, trigger a notification, and appear publicly only after approval.</li>
<li>Errors and successes are announced to screen readers and fields have labels and <code>autocomplete</code> where relevant.</li>
<li>SMTP credentials are in <code>wp-config.php</code> constants and are not in any committed file.</li>
<li>You can explain in two sentences each why the form tool you chose fits the brief (custom vs CF7 vs a builder).</li>
</ul>

<p><strong>Stretch goals.</strong> </p>

<ul>
<li>Add Cloudflare Turnstile or reCAPTCHA to the custom contact form (verify the token server-side with <code>wp_remote_post()</code> and a secret key kept in <code>wp-config.php</code>).</li>
<li>Rebuild the contact form with Contact Form 7 and Flamingo and compare the amount of code, control, and maintenance.</li>
<li>Add a meta box to the Enquiry post type showing the stored email, budget, and a protected download link for the file.</li>
<li>Send the visitor an auto-reply, then check SPF, DKIM, and DMARC alignment for it.</li>
<li>Add an “Approve” notification: when a testimonial changes from <code>pending</code> to <code>publish</code> (hook <code>transition_post_status</code>), email the author.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Create the testimonial CPT, the ACF field group, and the <code>page-submit-testimonial.php</code> template; a logged-out submission creates a Pending post.
</li>
<li>
Add the <code>acf/save_post</code> notification and confirm the email arrives in the mail catcher.
</li>
<li>
Build the quote form and handler yourself first (shortcode, nonce, sanitising, validation), then add the file upload with size and type checks.
</li>
<li>
Run the full test table on all three forms and write down pass or fail for each row, fixing any failure.
</li>
<li>
Check every acceptance criterion, then write a short “form tool decision” note for a client brief of your choice.
</li>
</ul>

## Common mistakes

<ul>
<li><b><code>acf_form_head()</code> after output.</b> Calling it after <code>get_header()</code> gives “headers already sent” errors or a form that does not save. It must come first.</li>
<li><b>Trusting the file extension or the <code>accept</code> attribute.</b> Both are chosen by the visitor. Check real content with <code>wp_check_filetype_and_ext()</code> and allow only a short list of types.</li>
<li><b>Publishing user posts immediately.</b> Setting <code>post_status</code> to <code>publish</code> on a public form invites spam and malicious content. Use <code>pending</code> and review.</li>
</ul>

## Self-check

<details><summary>Where must acf_form_head() be called and why?</summary>
Before any HTML output, normally above get_header() in the template. It processes the submitted data and may redirect, which cannot happen once output has started.
</details>

<details><summary>Why validate the file with wp_check_filetype_and_ext() rather than the extension?</summary>
The name and browser-reported type are controlled by the visitor. The function checks the real contents against your allowed types, so a renamed script is rejected.
</details>

<details><summary>Why does the quote handler validate everything before calling wp_handle_upload()?</summary>
Moving the file first means every failed form leaves an orphan file on the server. Validating first and moving last keeps the uploads folder clean.
</details>

Mark Lesson 38 complete
