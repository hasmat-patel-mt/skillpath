---
title: "Security and performance"
description: "Understand the threats, apply the WordPress safety rules, harden the server side, then measure and speed up real pages."
order: 39
section: "Module 11: Security, performance, REST, and deployment"
minutes: 15
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Threats &amp; rules</b> Read subtopics 1–3 and the escaping functions.

<em>Hour 2 · Guided</em> <b>Fix a vulnerable snippet</b> Patch the nonce, capability, and escaping gaps.

<em>Hour 3 · Build alone</em> <b>Measure &amp; speed up</b> Run Lighthouse and Query Monitor on your best site.

<em>Hour 4 · Review</em> <b>Hardening list</b> Write a prioritised list of 10 fixes.

## Senior HTML developer fast-track

<p>Lesson 39 shares <strong>Day 24</strong> of the 30-day plan with Lesson 40. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Lighthouse, Core Web Vitals, image formats and lazy loading. You already know these.</p>

<strong>Spend your time on</strong> 

<p>WordPress-specific security (capabilities, $wpdb-&gt;prepare, escaping) and the caching layers (page, object, CDN).</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>CSP and security headers</td><td>Server config or a security plugin</td></tr><tr><td>Input sanitation on the API</td><td>sanitize_callback on REST args</td></tr><tr><td>CDN and cache headers</td><td>Page cache plugin + object cache</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Run a security checklist on a plugin you did not write and record every weakness you find.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+security+best+practices+developers">WordPress security best practices</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+core+web+vitals+optimization">Core Web Vitals for WordPress</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+hardening+wp-config+file+permissions">Hardening WordPress</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 A basic threat model for WordPress

<p>A <em>threat model</em> just means: who can send data to my site, what can that data do, and what is the worst case? Almost every WordPress compromise comes from a small set of problems:</p>

<table>
<thead><tr><th>Threat</th><th>What happens</th><th>Typical WordPress cause</th><th>Main defence</th></tr></thead>
<tbody>
<tr><td><strong>XSS</strong> (cross-site scripting)</td><td>Attacker's JavaScript runs in a visitor's or admin's browser.</td><td>Printing user-supplied or database values without escaping.</td><td>Escape on output: <code>esc_html()</code>, <code>esc_attr()</code>, <code>esc_url()</code>, <code>wp_kses_post()</code>.</td></tr>
<tr><td><strong>CSRF</strong> (cross-site request forgery)</td><td>A logged-in user is tricked into sending a request they did not intend (delete, change settings).</td><td>Form or AJAX handler that acts without checking where the request came from.</td><td>Nonces: <code>wp_nonce_field()</code>, <code>wp_verify_nonce()</code>, <code>check_admin_referer()</code>.</td></tr>
<tr><td><strong>SQL injection</strong> </td><td>Input becomes part of an SQL query and changes its meaning.</td><td>Building queries by string concatenation with <code>$wpdb</code>.</td><td><code>$wpdb-&gt;prepare()</code>, or use <code>WP_Query</code>/API functions that prepare for you.</td></tr>
<tr><td><strong>Privilege escalation</strong> </td><td>A low-privilege user does something only an editor or admin should.</td><td>Handlers that check login but not capability; trusting a role field from the request.</td><td>Check capabilities server-side with <code>current_user_can()</code>.</td></tr>
<tr><td><strong>Unsafe file upload</strong> </td><td>A script (for example PHP) is uploaded and then executed.</td><td>Custom upload handlers that skip type checks.</td><td>Use <code>wp_handle_upload()</code>, restrict MIME types, never execute code from <code>uploads/</code>.</td></tr>
<tr><td><strong>Brute force</strong> </td><td>Bots guess passwords on <code>wp-login.php</code>.</td><td>Weak passwords, unlimited login attempts.</td><td>Strong unique passwords, 2FA, attempt limiting.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Where real sites are really breached</strong> Most compromises come from outdated or abandoned plugins and themes, stolen or reused admin passwords, and nulled (pirated) premium plugins. Your own custom code matters, but so does the dull work of keeping everything updated and removing what you do not use.</p></blockquote>

## 2 The rule set: sanitise, validate, escape, nonce, capability

<p>WordPress security in your own code is five habits. Memorise the order the data travels:</p>


````text
Request in  →  1. Capability  →  2. Nonce  →  3. Validate  →  4. Sanitise  →  save / query
Data out      ←  5. Escape late, for the exact context (HTML, attribute, URL, JS)
````


<ul>
<li><strong>Validate</strong>: is it an allowed value at all? (an integer in range, one of a fixed list, a real email). Reject if not.</li>
<li><strong>Sanitise</strong>: clean what you accept (<code>sanitize_text_field()</code>, <code>sanitize_email()</code>, <code>absint()</code>, <code>wp_kses_post()</code> for limited HTML).</li>
<li><strong>Escape</strong>: at the moment you print, because the safe form depends on where it goes. Never assume the database value is safe.</li>
</ul>

<p>A complete, correct admin-post form handler that uses all five:</p>

wp-content/plugins/site-notes/site-notes.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// The form (printed inside an admin page callback).
function site_notes_render_form() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'You do not have permission to view this page.', 'site-notes' ) );
	}
	$current = get_option( 'site_notes_text', '' );
	?>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<input type="hidden" name="action" value="site_notes_save">
		<?php wp_nonce_field( 'site_notes_save', 'site_notes_nonce' ); ?>
		<label for="site-notes-text"><?php esc_html_e( 'Note', 'site-notes' ); ?></label>
		<input id="site-notes-text" type="text" name="note" value="<?php echo esc_attr( $current ); ?>">
		<?php submit_button( __( 'Save note', 'site-notes' ) ); ?>
	</form>
	<?php
}

// The handler.
function site_notes_handle_save() {
	// 1. Capability.
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'site-notes' ), '', array( 'response' => 403 ) );
	}
	// 2. Nonce (dies with an error if missing or wrong).
	check_admin_referer( 'site_notes_save', 'site_notes_nonce' );

	// 3 + 4. Validate presence and type, then sanitise.
	$raw  = isset( $_POST['note'] ) ? wp_unslash( $_POST['note'] ) : '';
	$note = sanitize_text_field( $raw );
	if ( strlen( $note ) > 200 ) {
		$note = substr( $note, 0, 200 );
	}

	update_option( 'site_notes_text', $note );
	wp_safe_redirect( add_query_arg( 'saved', '1', wp_get_referer() ) );
	exit;
}
add_action( 'admin_post_site_notes_save', 'site_notes_handle_save' );
````


<p>Notes: the <code>admin_post_{action}</code> hook only fires for logged-in users; <code>wp_unslash()</code> removes the slashes WordPress adds to request data before you sanitise; <code>wp_safe_redirect()</code> only redirects to allowed hosts.</p>

## 3 Escaping, SQL, capabilities, and file uploads in practice

<p><strong>Pick the escape function by context:</strong> </p>

<table>
<thead><tr><th>Where the value goes</th><th>Use</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Text between tags</td><td><code>esc_html()</code></td><td><code>&lt;h2&gt;&lt;?php echo esc_html( $title ); ?&gt;&lt;/h2&gt;</code></td></tr>
<tr><td>Inside an attribute</td><td><code>esc_attr()</code></td><td><code>&lt;input value="&lt;?php echo esc_attr( $v ); ?&gt;"&gt;</code></td></tr>
<tr><td>A link or image URL</td><td><code>esc_url()</code></td><td><code>&lt;a href="&lt;?php echo esc_url( $url ); ?&gt;"&gt;</code></td></tr>
<tr><td>Rich content you allow (post-like HTML)</td><td><code>wp_kses_post()</code></td><td><code>echo wp_kses_post( $body );</code></td></tr>
<tr><td>Data passed into JavaScript</td><td><code>wp_json_encode()</code> / <code>wp_add_inline_script()</code> / <code>esc_js()</code> for inline handlers</td><td>Prefer passing data with <code>wp_localize_script()</code> or <code>wp_add_inline_script()</code>.</td></tr>
<tr><td>Translatable text</td><td><code>esc_html__()</code>, <code>esc_html_e()</code>, <code>esc_attr__()</code></td><td><code>esc_html_e( 'Read more', 'my-theme' );</code></td></tr>
</tbody>
</table>

<p><strong>SQL:</strong> use WordPress APIs (<code>WP_Query</code>, <code>get_posts()</code>, <code>get_option()</code>) when you can. When you must write SQL, always <code>$wpdb-&gt;prepare()</code> with placeholders: <code>%s</code> string, <code>%d</code> integer, <code>%f</code> float.</p>

example: safe custom query


````php
global $wpdb;

$min_id = isset( $_GET['min'] ) ? absint( $_GET['min'] ) : 0; // validate/cast to a non-negative int.
$status = 'publish';

$rows = $wpdb->get_results(
	$wpdb->prepare(
		"SELECT ID, post_title FROM {$wpdb->posts} WHERE post_status = %s AND ID > %d LIMIT 20",
		$status,
		$min_id
	)
);

foreach ( $rows as $row ) {
	echo '<li>' . esc_html( $row->post_title ) . '</li>';
}
````


<p><strong>Capabilities, not roles:</strong> check what a user can <em>do</em>, not what they are called. For an action on one post, pass the ID so per-post rules apply.</p>

example: capability checks


````php
// Site-wide capability.
if ( ! current_user_can( 'manage_options' ) ) {
	return;
}

// Per-object capability (respects ownership and post type).
$post_id = isset( $_POST['post_id'] ) ? absint( $_POST['post_id'] ) : 0;
if ( ! current_user_can( 'edit_post', $post_id ) ) {
	wp_die( esc_html__( 'You cannot edit this post.', 'my-plugin' ), '', array( 'response' => 403 ) );
}
````


<p><strong>File uploads:</strong> do not move files with <code>move_uploaded_file()</code> yourself. Use <code>wp_handle_upload()</code> (or the media functions such as <code>media_handle_upload()</code>), which checks the extension and MIME type against the allowed list (<code>get_allowed_mime_types()</code>). Keep that list as short as you can with the <code>upload_mimes</code> filter, never allow <code>.php</code>, and remember SVG uploads can contain script: allow them only for trusted roles with a sanitising plugin or process.</p>

<blockquote>

<p><strong>Never trust a hidden field</strong> A request like <code>role=administrator</code> or <code>user_id=1</code> comes from the browser and can be edited by anyone. Decide who the user is from the session (<code>get_current_user_id()</code>), never from posted data.</p></blockquote>

## 4 Hardening: roles, files, updates, login, headers, backups

<p><strong>Roles and least privilege.</strong> WordPress ships with Administrator, Editor, Author, Contributor, and Subscriber (plus Super Admin on multisite). Give each person the lowest role that lets them do their job; keep administrators to a minimum; do not share accounts; remove accounts when people leave. For a client who only edits pages, Editor is usually enough.</p>

<p><strong>File permissions.</strong> The WordPress hardening guidance is: directories <code>755</code>, files <code>644</code>, and <code>wp-config.php</code> stricter (<code>440</code> or <code>400</code> where your host setup allows it; <code>600</code>/<code>640</code> are also common). The web server user must still be able to read the file. Exact values depend on who owns the files and which user PHP runs as, so test after changing; never use <code>777</code>.</p>

terminal (Linux/macOS host, run from the site root, after taking a backup)


````text
find . -type d -exec chmod 755 {} \;
find . -type f -exec chmod 644 {} \;
chmod 440 wp-config.php   # or 400 / 600 / 640 depending on your host
````


<p><strong>Disable the file editor.</strong> The dashboard theme and plugin code editors turn a stolen admin login into code execution. Switch them off in <code>wp-config.php</code>:</p>

wp-config.php


````text
define( 'DISALLOW_FILE_EDIT', true );   // removes Theme/Plugin File Editor only.
// define( 'DISALLOW_FILE_MODS', true ); // also blocks installing/updating from the dashboard: use only if you deploy by other means.
````


<p><strong>Updates.</strong> Keep core, plugins, and themes updated; remove inactive plugins and themes you do not use; avoid abandoned plugins (check the last-updated date and support activity on WordPress.org); never use nulled premium plugins. Minor core security releases install automatically by default.</p>

<p><strong>Login hardening.</strong> Use unique strong passwords (a password manager), turn on two-factor authentication with a reputable plugin (the community-maintained <em>Two Factor</em> plugin is one option), and limit login attempts using a security plugin or your host's firewall. Avoid risky tricks such as renaming core folders or editing core files; they break updates and add little. If you do not use the legacy XML-RPC API, you can block it, but check that nothing you use (for example some mobile apps) depends on it first.</p>

<p><strong>Security headers</strong> are set at the web server or CDN, not in WordPress core. Common ones: <code>X-Content-Type-Options: nosniff</code>, <code>Referrer-Policy</code>, <code>Strict-Transport-Security</code> (only once HTTPS works everywhere), clickjacking protection via <code>X-Frame-Options</code> or CSP <code>frame-ancestors</code>, and optionally <code>Permissions-Policy</code>. A full <code>Content-Security-Policy</code> is valuable but fiddly on WordPress because of inline scripts; introduce it gradually in report-only mode.</p>

<p><strong>Backups: the 3-2-1 idea.</strong> Keep <em>3</em> copies of your data, on <em>2</em> different kinds of storage, with <em>1</em> copy off-site. Back up both the database and <code>wp-content</code> (especially <code>uploads</code>). A backup you have never restored is only a hope: schedule a test restore onto a staging site.</p>

## 5 Performance: measure first, then fix the biggest thing

<p>Never guess. Measure, change one thing, measure again.</p>

<ul>
<li><strong>Lighthouse</strong> (Chrome DevTools → Lighthouse tab, or run it from PageSpeed Insights) gives scores and a list of opportunities. Its numbers are <em>lab data</em> from one simulated run, so they vary between runs.</li>
<li><strong>PageSpeed Insights</strong> also shows <em>field data</em> (real users, when your site has enough traffic) beside the lab run.</li>
<li><strong>Query Monitor</strong> (plugin) shows slow queries, queries by plugin/theme, HTTP requests, hooks, and PHP errors for the page you are viewing: the best tool for server-side slowness.</li>
</ul>

<p><strong>Core Web Vitals</strong> are three user-experience measurements. A page is judged "good" when the 75th percentile of real visits meets each target:</p>

<table>
<thead><tr><th>Metric</th><th>Measures</th><th>Good</th><th>Common WordPress fixes</th></tr></thead>
<tbody>
<tr><td><strong>LCP</strong> Largest Contentful Paint</td><td>How long until the largest visible element (often the hero image or heading) renders.</td><td>2.5 s or less</td><td>Fast server/page cache, right-sized hero image, do not lazy-load the hero, preload key font/image, reduce render-blocking CSS/JS.</td></tr>
<tr><td><strong>INP</strong> Interaction to Next Paint</td><td>How quickly the page responds visually after clicks, taps, and key presses (replaced FID in March 2024).</td><td>200 ms or less</td><td>Less JavaScript, remove heavy sliders/page-builder scripts, defer third-party tags.</td></tr>
<tr><td><strong>CLS</strong> Cumulative Layout Shift</td><td>How much visible content jumps around while loading.</td><td>0.1 or less</td><td>Set <code>width</code>/<code>height</code> on images and embeds, reserve space for ads and banners, avoid late-injected content above the fold.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Order of attack</strong> 1) Hosting and page caching (server response time). 2) Images (usually the largest bytes). 3) Render-blocking and unused CSS/JS. 4) Fonts. 5) Database and object caching for logged-in or dynamic pages.</p></blockquote>

## 6 Performance fixes: caching, images, fonts, assets, database, CDN

<p><strong>Page cache vs object cache.</strong> A <em>page cache</em> stores the finished HTML so PHP and MySQL are skipped for anonymous visitors; it gives the biggest win and comes from your host or a caching plugin. An <em>object cache</em> keeps the results of database queries and options in memory during and between requests; it needs a persistent backend (such as Redis or Memcached) and a drop-in (<code>wp-content/object-cache.php</code>). It helps most for logged-in users, admin, shops, and query-heavy pages. Without a persistent backend, WordPress still caches objects, but only for the current request.</p>

<p><strong>Images.</strong> Images are usually the heaviest part of a page.</p>

<ul>
<li>Upload images at roughly the largest size they will display (not a 6000 px camera original) and compress them. WordPress can generate and serve <strong>WebP</strong> and, since 6.5, <strong>AVIF</strong> (if the server's image library supports it); these formats are smaller than JPEG at similar quality.</li>
<li>WordPress adds <code>srcset</code> and <code>sizes</code> automatically to images inserted from the media library, so the browser picks a suitable file. Use <code>wp_get_attachment_image()</code> in templates to get this for free instead of hard-coding the URL.</li>
<li>Always include <code>width</code> and <code>height</code> (WordPress does for library images) so the browser can reserve space and avoid layout shift.</li>
<li>Below-the-fold images should be lazy-loaded (<code>loading="lazy"</code>, added by core for images). The main hero/LCP image must <em>not</em> be lazy-loaded; core tries to avoid that for the first content image, but check your own templates. You can mark it with <code>fetchpriority="high"</code>.</li>
</ul>

example: a hero image done right in a template


````php
<?php
echo wp_get_attachment_image(
	$image_id,
	'large',
	false,
	array(
		'loading'       => 'eager',
		'fetchpriority' => 'high',
		'sizes'         => '(min-width: 1100px) 1100px, 100vw',
	)
);
````


<p><strong>Fonts.</strong> Use as few families and weights as you need; self-host them (WOFF2) instead of calling a third-party font service when you can; add <code>font-display: swap</code> so text shows immediately; and preload only the one or two files used above the fold.</p>

<p><strong>Render-blocking and conditional loading.</strong> CSS in the <code>&lt;head&gt;</code> blocks painting; scripts without <code>defer</code> block parsing. Load assets only where they are needed, and defer scripts where safe:</p>

functions.php


````php
function my_theme_assets() {
	wp_enqueue_style( 'my-theme', get_stylesheet_uri(), array(), wp_get_theme()->get( 'Version' ) );

	// Only load the map script on the contact page.
	if ( is_page( 'contact' ) ) {
		wp_enqueue_script(
			'my-theme-map',
			get_theme_file_uri( 'assets/js/map.js' ),
			array(),
			wp_get_theme()->get( 'Version' ),
			array(
				'in_footer' => true,
				'strategy'  => 'defer', // supported since WordPress 6.3.
			)
		);
	}
}
add_action( 'wp_enqueue_scripts', 'my_theme_assets' );
````


<p><strong>Database housekeeping.</strong> Post revisions can pile up (limit them with <code>define( 'WP_POST_REVISIONS', 10 );</code> in <code>wp-config.php</code>); expired transients and orphaned plugin data can linger; autoloaded options are read on every request, so a few huge autoloaded options slow everything. Always back up before bulk deletes. WP-CLI (Lesson 40) can delete expired transients with <code>wp transient delete --expired</code>.</p>

<p><strong>CDN basics.</strong> A content delivery network serves static files (images, CSS, JS, fonts) from servers close to the visitor, and some can also cache full pages and add a firewall. It helps most when visitors are far from your host. Remember to purge or version the cache when you deploy.</p>

## Hands-on tasks

<ul>
<li>
Copy the <code>site-notes</code> handler into a local plugin; confirm it saves for an admin, and that a request with a missing nonce is refused.
</li>
<li>
Take one of your own earlier templates and go through it adding the correct <code>esc_*</code> function to every <code>echo</code>; write down how many you fixed.
</li>
<li>
Add <code>DISALLOW_FILE_EDIT</code> to a local <code>wp-config.php</code> and confirm the Theme File Editor menu item disappears.
</li>
<li>
Install Query Monitor locally; run Lighthouse on your best site's home page; record the performance score, LCP, INP/TBT, and CLS.
</li>
<li>
Write a prioritised list of 10 security and performance fixes for that site, each with the evidence (a metric, a Query Monitor finding, or a code line).
</li>
</ul>

## Common mistakes

<ul>
<li><b>Sanitising instead of escaping.</b> Cleaning input on the way in does not make later output safe. Always escape at the point of printing, for the exact context.</li>
<li><b>Checking login but not capability.</b> <code>is_user_logged_in()</code> only proves someone has an account; a Subscriber is logged in too. Use <code>current_user_can()</code>.</li>
<li><b>Optimising blind.</b> Installing three cache and "speed" plugins at once without measuring often makes things slower or breaks layouts. Change one thing at a time and re-test.</li>
</ul>

## Self-check

<details><summary>What is the difference between a nonce check and a capability check?</summary>
A capability check asks "is this user allowed to do this?" (authorisation). A nonce check asks "did this request really come from a form or link my site produced for this user?" (CSRF protection). You need both for state-changing actions.
</details>

<details><summary>Why use <code>$wpdb-&gt;prepare()</code> if I already sanitised the value?</summary>
Sanitising is not a guarantee for every SQL context. <code>prepare()</code> places values into the query safely using placeholders, which is the dependable defence against SQL injection and also makes intent clear to reviewers.
</details>

<details><summary>Why can a high Lighthouse score still mean a slow real-world site?</summary>
Lighthouse is a single lab run on simulated conditions. Real visitors have different devices, networks, and logged-in states. Field data (real-user metrics such as those in PageSpeed Insights) shows what users actually experience.
</details>

Mark Lesson 39 complete
