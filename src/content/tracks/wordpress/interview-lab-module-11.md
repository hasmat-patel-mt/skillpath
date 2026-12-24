---
title: "Interview lab: module 11"
description: "Questions companies ask about module 11, with model answers."
order: 56
section: "Interview labs"
minutes: 16
level: "Intermediate"
---

<p>For security, performance, REST and deployment, interviewers test judgement under pressure more than memorised function names: can you stay calm during an incident, explain a trade-off, and ship safely. As a front-end veteran, lean on what you already know (HTTP caching, Lighthouse, Git, accessibility) and show you have added the server-side layer.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
Explain the difference between sanitising, validating and escaping, and where nonces and capability checks fit in. How would you explain this to a front-end team?</summary>

<p><strong>Model answer:</strong> Validation asks "is this input acceptable?" and rejects it if not. Sanitising cleans input on the way in, for example <code>sanitize_text_field()</code> or <code>absint()</code>. Escaping happens on output, as late as possible, and depends on context: <code>esc_html()</code> for text, <code>esc_attr()</code> for attributes, <code>esc_url()</code> for URLs, <code>wp_kses_post()</code> when limited HTML is allowed. Escaping is what prevents XSS, because you never trust data coming out of the database either. A nonce answers "did this request come from a form or link my site generated?", which defends against CSRF. A capability check, such as <code>current_user_can( 'edit_posts' )</code>, answers "is this user allowed to do this?". You need both on any state-changing action, because a nonce alone does not prove authorisation. To a front-end team I would say: escaping is like using <code>textContent</code> instead of <code>innerHTML</code>, applied at render time every time.</p>

<p><strong>Likely follow-up:</strong> Is a nonce a security token you can rely on for authorisation? No. It is tied to the user and a time window to guard against forged requests, but it is not a permission check.</p>

<p><strong>Red flag:</strong> Saying "I sanitise everything on input so output is safe", or treating a nonce as a replacement for capability checks.</p>
</details>

<details>
<summary>
Mid
How do you prevent SQL injection in WordPress, and when would you use <code>$wpdb</code> directly instead of <code>WP_Query</code>?</summary>

<p><strong>Model answer:</strong> My first choice is always the high-level APIs: <code>WP_Query</code>, <code>get_posts()</code>, <code>get_option()</code>, <code>update_post_meta()</code>. They handle escaping for me. I only go to <code>$wpdb</code> for custom tables or queries the APIs cannot express efficiently. Then any variable goes through <code>$wpdb->prepare()</code> with placeholders such as <code>%s</code>, <code>%d</code> and <code>%f</code>, never by string concatenation. For a variable-length <code>IN()</code> list I build the placeholder string from the array length first. The helper methods <code>$wpdb->insert()</code>, <code>update()</code> and <code>delete()</code> also escape values for me. I also use <code>$wpdb->esc_like()</code> before passing a search term into a <code>LIKE</code> clause.</p>

<p><strong>Likely follow-up:</strong> Is table-name interpolation safe? Only if it comes from <code>$wpdb->prefix</code> or a hard-coded value, never from user input, because placeholders cannot stand in for identifiers.</p>

<p><strong>Red flag:</strong> Building SQL with string concatenation and "cleaning" it with <code>addslashes()</code>, or reaching for raw SQL when <code>WP_Query</code> would do.</p>
</details>

<details>
<summary>
Mid
What is the difference between page caching, object caching and browser caching, and which ones help a logged-in or dynamic page?</summary>

<p><strong>Model answer:</strong> Page caching stores the finished HTML for a URL, either at the server, a plugin or a CDN, so PHP and MySQL are skipped entirely. It is the biggest win for anonymous visitors, but it is usually bypassed for logged-in users, carts and personalised pages. Object caching stores the results of expensive queries or computations in memory. WordPress has a per-request object cache built in. With a persistent backend such as Redis or Memcached, installed through a drop-in <code>object-cache.php</code>, it survives across requests and reduces database load, which helps dynamic and logged-in pages. Browser caching is controlled by HTTP headers like <code>Cache-Control</code> and fingerprinted asset URLs, and is the layer front-end developers already know. Transients are another tool: they use the object cache when one is present and fall back to the options table otherwise.</p>

<p><strong>Likely follow-up:</strong> How do you invalidate? Purge on publish and update hooks, use versioned asset URLs, and be careful to exclude cookies and pages that vary per user.</p>

<p><strong>Red flag:</strong> Installing three caching plugins at once, or not knowing that page caches serve stale content until purged.</p>
</details>

<details>
<summary>
Junior
What would you put in Git for a WordPress project, and what would you leave out?</summary>

<p><strong>Model answer:</strong> I track the code we own: the custom theme or child theme, custom plugins or a mu-plugins folder, build configuration, and often a <code>composer.json</code> or a plugin manifest if dependencies are managed that way. I leave out WordPress core unless the team manages it deliberately, the <code>uploads</code> folder, caches, <code>node_modules</code>, and above all <code>wp-config.php</code> and any secrets, which belong in environment variables or a server-side file. Third-party plugins are either installed through Composer or documented, so builds are reproducible. Content and settings live in the database, so I do not pretend Git covers them; that needs a separate sync process or a documented deployment step. A <code>.gitignore</code> reviewed in the first week of a project saves a lot of pain.</p>

<p><strong>Likely follow-up:</strong> How do you move a new page or setting from staging to production? Recreate it by script or WP-CLI where possible, or do a targeted content push, never overwrite the live database.</p>

<p><strong>Red flag:</strong> Committing <code>wp-config.php</code> with database credentials, or the whole <code>wp-content/uploads</code> directory.</p>
</details>



### Real-world scenarios



<details>
<summary>
Senior
A client calls: their site is redirecting visitors to a spam page and Google is flagging it as hacked. What are your first steps?</summary>

<p><strong>Model answer:</strong> First contain: put the site in maintenance mode or block public traffic at the host or CDN, and take a full snapshot of files and database for forensics before changing anything. Then find the entry point instead of just cleaning symptoms: check the host's access and error logs, recently modified files, rogue admin users, unfamiliar plugins, and suspicious <code>.htaccess</code>, <code>wp-config.php</code> and <code>mu-plugins</code> content. Compare core, plugin and theme files to clean copies, for example with <code>wp core verify-checksums</code> and <code>wp plugin verify-checksums --all</code>, then reinstall them from trusted sources. Rotate every credential: WordPress users, database, SFTP and hosting, and the salts in <code>wp-config.php</code>. Patch the vulnerability that let them in, remove abandoned plugins, restore from a clean backup if cleaning is not trustworthy, then request a review in Search Console. Finally I write up root cause and add monitoring, two-factor authentication and tested backups.</p>

<p><strong>Likely follow-up:</strong> Why not just restore last night's backup? It might already contain the backdoor, and without patching the hole you get reinfected.</p>

<p><strong>Red flag:</strong> "I install a security plugin and run a scan", with no containment, root-cause analysis or credential rotation.</p>
</details>

<details>
<summary>
Mid
After a migration to a new domain, images and widgets vanished and some Elementor or theme settings reverted. The previous developer ran a find-and-replace on the SQL dump. What went wrong, and how do you fix it?</summary>

<p><strong>Model answer:</strong> Many options and meta values are stored as PHP serialised strings that record each string's length, for example <code>s:25:"https://old.example.com";</code>. A plain text replace changes the URL length without updating the number, so <code>unserialize()</code> fails and WordPress treats the value as corrupt. The correct tool is one that understands serialisation. <code>wp search-replace 'https://old.example.com' 'https://new.example.com' --skip-columns=guid --dry-run</code> previews the changes, and removing <code>--dry-run</code> applies them. WP-CLI unserialises, replaces and re-serialises values for me, and <code>--precise</code> forces the slower PHP-based method when needed. I restore the broken database from a backup first rather than layering fixes over damage, and I leave the <code>guid</code> column alone. For Elementor content I would also use Elementor's own Replace URL tool and regenerate its CSS, since it keeps data in post meta; check the exact steps for the installed version.</p>

<p><strong>Likely follow-up:</strong> What about multisite? Add the network and table flags, such as <code>--network</code> or <code>--all-tables-with-prefix</code>, and always dry-run first.</p>

<p><strong>Red flag:</strong> Running a raw SQL <code>REPLACE()</code> or editing the dump in a text editor, with no backup and no dry run.</p>
</details>

<details>
<summary>
Mid
A marketing page built with Elementor has a slider at the top, and PageSpeed Insights shows a poor LCP on mobile. What do you investigate and change?</summary>

<p><strong>Model answer:</strong> First, confirm with field data (Search Console or the CrUX section of PageSpeed Insights) and use lab tools to see which element is the LCP element, and what the time splits into: server response, resource load delay, resource load time and render delay. Sliders are a frequent culprit because the first slide image is often lazy-loaded, loaded by JavaScript after init, or served at a desktop size to mobile. My fixes: make the hero a single static image if the design allows, serve a correctly sized responsive image with <code>srcset</code> and modern formats such as WebP or AVIF, do not lazy-load the LCP image, and add <code>fetchpriority="high"</code>. A preload can help when the image is discovered late. I also reduce render-blocking CSS and JavaScript, check TTFB and page caching, and avoid layout shift by setting width and height. Good is 2.5 seconds or less at the 75th percentile.</p>

<p><strong>Likely follow-up:</strong> What if the client insists on keeping the slider? Keep it but load only the first slide eagerly with priority, defer the rest, and show them before-and-after numbers.</p>

<p><strong>Red flag:</strong> Installing an "optimisation" plugin, ticking every box, and never looking at what the LCP element actually is.</p>
</details>

<details>
<summary>
Senior
Your team lead wants to deploy a release to a busy production site without downtime, and also be able to roll back in minutes. How do you design it?</summary>

<p><strong>Model answer:</strong> Code and data have different lifecycles, so I separate them. Code flows through Git: feature branches, review, merge to a release branch, and a CI pipeline that runs linting, tests and builds assets. Deployment is atomic: upload to a new release directory and switch a symlink, or use the host's deployment tooling, so visitors never see half-copied files. Before release I take a fresh backup of the live database and files. Database changes are scripted and backward compatible where possible, so the old code still runs against the new schema; I do not overwrite the production database with staging. After the switch I flush caches, run a smoke test of key pages, forms and checkout or login, and watch error logs and uptime alerts. Rollback means switching the symlink back or redeploying the previous tag, and restoring data only if a migration was destructive. I define the rollback trigger before deploying.</p>

<p><strong>Likely follow-up:</strong> What if the release included a database migration that cannot be undone? Make it additive first, deploy code that tolerates both shapes, and remove old columns in a later release.</p>

<p><strong>Red flag:</strong> Dragging files over FTP on a Friday afternoon with no backup and no rollback plan.</p>
</details>

<details>
<summary>
Mid
You maintain 40 client sites. A vulnerability notice says a popular plugin has a serious flaw that is being exploited, and the fix is a new version. What do you do?</summary>

<p><strong>Model answer:</strong> I triage first: which sites actually have the plugin active, which versions, and whether the flaw needs authentication. WP-CLI makes that fast, for example <code>wp plugin list</code> across sites by script. Then I patch in priority order, exposed and high-traffic sites first, ideally updating on staging for a quick smoke test unless the severity makes waiting riskier, and taking a backup before each update. Where there is no fixed release yet, I deactivate or remove the plugin, or apply a firewall rule, and tell the client plainly what is temporarily disabled. After patching I check the logs and file integrity for signs the site was already hit, because updating does not remove an existing backdoor. I record the outcome per site and communicate to clients in plain language. Longer term, I keep an inventory, enable security alerts and reduce plugin sprawl.</p>

<p><strong>Likely follow-up:</strong> Should you turn on automatic updates? For minor and security releases of well-maintained plugins, yes, with backups and monitoring; for complex sites I prefer controlled updates.</p>

<p><strong>Red flag:</strong> Waiting for the next monthly maintenance window, or hitting "Update all" in production with no backup.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Review this form handler and rewrite it securely.</summary>

<p><strong>Model answer:</strong> The original (not shown) took <code>$_POST['name']</code> and <code>$_POST['id']</code>, concatenated them into a query, updated a row, and echoed the name back. Problems: no nonce (CSRF), no capability check, no sanitisation, SQL built by concatenation, and unescaped output (XSS). A safer version verifies the nonce, checks the capability, sanitises, uses <code>$wpdb->update()</code> or <code>prepare()</code>, and escapes late. Note <code>wp_unslash()</code> before sanitising because WordPress adds slashes to request data.</p>
wp-content/plugins/my-plugin/includes/handler.php


````php
add_action( 'admin_post_myplugin_save', 'myplugin_handle_save' );

function myplugin_handle_save() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'my-plugin' ), 403 );
	}

	check_admin_referer( 'myplugin_save', 'myplugin_nonce' );

	$id   = isset( $_POST['id'] ) ? absint( $_POST['id'] ) : 0;
	$name = isset( $_POST['name'] )
		? sanitize_text_field( wp_unslash( $_POST['name'] ) )
		: '';

	global $wpdb;
	$wpdb->update(
		$wpdb->prefix . 'myplugin_items',
		array( 'name' => $name ),
		array( 'id' => $id ),
		array( '%s' ),
		array( '%d' )
	);

	wp_safe_redirect( add_query_arg( 'saved', '1', wp_get_referer() ) );
	exit;
}

// In the template: echo '<p>' . esc_html( $name ) . '</p>';
````



<p><strong>Likely follow-up:</strong> The form is in the front end for logged-out users; what changes? Use <code>admin_post_nopriv_</code>, a nonce, and rate limiting or a captcha; a capability check no longer applies, so validate strictly.</p>

<p><strong>Red flag:</strong> Adding only <code>esc_html()</code> on output and calling it secure, or forgetting <code>exit</code> after a redirect.</p>
</details>

<details>
<summary>
Senior
Register a custom REST endpoint that returns the latest published events (a custom post type) and lets editors create one, with proper permissions and argument handling.</summary>

<p><strong>Model answer:</strong> I register routes on <code>rest_api_init</code> under a versioned namespace. Reading published events is public, so its <code>permission_callback</code> is <code>__return_true</code>, stated explicitly because omitting it triggers a notice. Creating needs authentication, so the callback uses <code>current_user_can( 'edit_posts' )</code>. Cookie-authenticated requests from the browser also need the REST nonce (<code>X-WP-Nonce</code>), which core handles. Each argument gets validation and sanitisation, and I return <code>WP_REST_Response</code> or <code>WP_Error</code> with a status code.</p>
wp-content/plugins/my-plugin/includes/rest.php


````php
add_action( 'rest_api_init', function () {
	register_rest_route( 'myplugin/v1', '/events', array(
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'myplugin_get_events',
			'permission_callback' => '__return_true',
			'args'                => array(
				'per_page' => array(
					'default'           => 5,
					'sanitize_callback' => 'absint',
					'validate_callback' => function ( $value ) {
						return is_numeric( $value ) && (int) $value >= 1 && (int) $value <= 50;
					},
				),
			),
		),
		array(
			'methods'             => WP_REST_Server::CREATABLE,
			'callback'            => 'myplugin_create_event',
			'permission_callback' => function () {
				return current_user_can( 'edit_posts' );
			},
			'args'                => array(
				'title' => array(
					'required'          => true,
					'sanitize_callback' => 'sanitize_text_field',
				),
			),
		),
	) );
} );

function myplugin_get_events( WP_REST_Request $request ) {
	$posts = get_posts( array(
		'post_type'      => 'event',
		'post_status'    => 'publish',
		'posts_per_page' => $request['per_page'],
	) );

	$data = array_map( function ( $post ) {
		return array(
			'id'    => $post->ID,
			'title' => get_the_title( $post ),
			'link'  => get_permalink( $post ),
		);
	}, $posts );

	return rest_ensure_response( $data );
}

function myplugin_create_event( WP_REST_Request $request ) {
	$id = wp_insert_post( array(
		'post_type'   => 'event',
		'post_status' => 'draft',
		'post_title'  => $request['title'],
	), true );

	if ( is_wp_error( $id ) ) {
		return $id;
	}
	return new WP_REST_Response( array( 'id' => $id ), 201 );
}
````



<p><strong>Likely follow-up:</strong> Why not just use the built-in <code>/wp/v2/events</code> route? If the post type has <code>show_in_rest</code> enabled, often that is enough; a custom route is for a tailored response shape or custom logic.</p>

<p><strong>Red flag:</strong> Using <code>'permission_callback' =&gt; '__return_true'</code> on a write route, or returning raw database rows.</p>
</details>

<details>
<summary>
Mid
Query Monitor shows a contact-form plugin loading its CSS and JavaScript on every page, and a slider script on pages that have no slider. Write the code to load them only where needed.</summary>

<p><strong>Model answer:</strong> I identify the script and style handles in Query Monitor's scripts and styles panels, then control them from my own theme or plugin. For assets I own, I enqueue conditionally. For third-party assets, I dequeue them late on <code>wp_enqueue_scripts</code> (a high priority number) on pages where they are not used. I check each result by loading key pages, because dequeuing a dependency can break a feature. If the plugin offers a setting to load assets only when its form is present, I prefer that. The same approach applies to a front-end build: load code per template and use <code>defer</code> where safe. The handles below are examples; confirm the real ones for the installed plugin.</p>
wp-content/themes/my-theme/functions.php


````php
add_action( 'wp_enqueue_scripts', 'mytheme_conditional_assets', 100 );

function mytheme_conditional_assets() {
	// Contact form assets only on the contact page.
	if ( ! is_page( 'contact' ) ) {
		wp_dequeue_script( 'contact-form-7' );
		wp_dequeue_style( 'contact-form-7' );
	}

	// Own slider script only on the front page.
	if ( is_front_page() ) {
		wp_enqueue_script(
			'mytheme-slider',
			get_theme_file_uri( 'assets/js/slider.js' ),
			array(),
			wp_get_theme()->get( 'Version' ),
			array( 'in_footer' => true, 'strategy' => 'defer' )
		);
	}
}
````



<p><strong>Likely follow-up:</strong> What if the form is placed with a shortcode in a random post? Detect it with <code>has_shortcode()</code> on the post content, or enqueue inside the shortcode callback.</p>

<p><strong>Red flag:</strong> Dequeuing handles blindly across the whole site without testing, or hard-coding script tags in <code>header.php</code>.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://developer.wordpress.org/apis/security/">WordPress Developer Resources: Security APIs</a></li>
<li><a href="https://developer.wordpress.org/rest-api/extending-the-rest-api/adding-custom-endpoints/">WordPress REST API Handbook: Adding Custom Endpoints</a></li>
<li><a href="https://developer.wordpress.org/cli/commands/search-replace/">WP-CLI: wp search-replace</a></li>
<li><a href="https://developer.wordpress.org/advanced-administration/security/hardening/">WordPress Advanced Administration: Hardening WordPress</a></li>
<li><a href="https://web.dev/articles/lcp">web.dev: Largest Contentful Paint</a></li>
<li><a href="https://pantheon.io/learning-center/wordpress/staging-to-production">Pantheon: WordPress Staging to Production Workflow</a></li>
</ul></p>
