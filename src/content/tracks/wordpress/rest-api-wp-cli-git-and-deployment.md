---
title: "REST API, WP-CLI, Git, and deployment"
description: "Talk to WordPress over HTTP, automate it from the terminal, version your code, and move changes to production safely."
order: 40
section: "Module 11: Security, performance, REST, and deployment"
minutes: 14
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>REST &amp; WP-CLI</b> Read subtopics 1–4 and try the examples.

<em>Hour 2 · Guided</em> <b>Route + Git repo</b> Register a route; start a repo with a .gitignore.

<em>Hour 3 · Build alone</em> <b>Deploy to staging</b> Push your theme and pull it onto staging.

<em>Hour 4 · Review</em> <b>Go-live checklist</b> Fill in the table for your own project.

## Senior HTML developer fast-track

<p>Lesson 40 shares <strong>Day 24</strong> of the 30-day plan with Lesson 39. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Git branching and CI basics.</p>

<strong>Spend your time on</strong> 

<p>WP-CLI, what to track in Git for WordPress, safe database moves (serialized data) and a rollback plan.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>CI/CD pipeline</td><td>Git deploy via SSH, rsync or GitHub Actions</td></tr><tr><td>npm scripts</td><td>WP-CLI commands (search-replace, db export, plugin list)</td></tr><tr><td>Environment config</td><td>WP_ENVIRONMENT_TYPE and wp-config per environment</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Script a full local to staging deploy including database search-replace with --dry-run first.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wp-cli+tutorial">WP-CLI tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+git+workflow+staging+production">WordPress Git workflow</a></li><li><a href="https://www.youtube.com/results?search_query=deploy+wordpress+github+actions">Deploy WordPress with GitHub Actions</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 The REST API: reading and authentication

<p>WordPress exposes its content as JSON over HTTP. The base URL is <code>/wp-json/</code> and the core routes live under the <code>wp/v2</code> namespace. Open these in a browser on your local site:</p>


````text
/wp-json/                                 index: lists namespaces and routes
/wp-json/wp/v2/posts                       latest published posts
/wp-json/wp/v2/posts/42                    one post by ID
/wp-json/wp/v2/posts?per_page=3&search=hello  query parameters filter results
/wp-json/wp/v2/pages  /wp-json/wp/v2/media  /wp-json/wp/v2/users  other core resources
````


<p><strong>Methods map to actions:</strong> <code>GET</code> reads, <code>POST</code> creates (or updates), <code>PUT/PATCH</code> updates, <code>DELETE</code> deletes. Reading public content needs no login; writing always does. If pretty permalinks are off, use <code>/?rest_route=/wp/v2/posts</code>.</p>

<p><strong>Authentication has two common forms:</strong> </p>

<ul>
<li><strong>Cookie + nonce</strong>: for JavaScript running <em>on the same site</em> while the user is logged in. The browser sends the login cookie, and you must also send a nonce created with the action <code>wp_rest</code> in the <code>X-WP-Nonce</code> header (or <code>_wpnonce</code> parameter). Without it, WordPress treats the request as anonymous, which protects against CSRF.</li>
<li><strong>Application Passwords</strong> (built into core since 5.6): for <em>external</em> scripts and apps. Create one in Users → Profile; the client sends it with HTTP Basic Auth (username plus the application password). Use it over HTTPS only, give each app its own password so you can revoke it, and remember it carries that user's capabilities.</li>
</ul>

example: passing the nonce to your script


````php
function my_theme_rest_script() {
	wp_enqueue_script( 'my-theme-app', get_theme_file_uri( 'assets/js/app.js' ), array(), '1.0.0', true );
	wp_localize_script(
		'my-theme-app',
		'MyThemeApi',
		array(
			'root'  => esc_url_raw( rest_url() ),
			'nonce' => wp_create_nonce( 'wp_rest' ),
		)
	);
}
add_action( 'wp_enqueue_scripts', 'my_theme_rest_script' );
````


assets/js/app.js


````text
fetch( MyThemeApi.root + 'wp/v2/posts?per_page=3' )
	.then( ( response ) => response.json() )
	.then( ( posts ) => {
		const list = document.querySelector( '#latest' );
		posts.forEach( ( post ) => {
			const li = document.createElement( 'li' );
			li.textContent = post.title.rendered; // textContent, not innerHTML: avoids XSS.
			list.appendChild( li );
		} );
	} );

// A write request needs the nonce header (cookie auth).
fetch( MyThemeApi.root + 'wp/v2/posts', {
	method: 'POST',
	headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': MyThemeApi.nonce },
	body: JSON.stringify( { title: 'From JS', status: 'draft' } ),
} );
````


## 2 Registering a custom route

<p>Register routes on the <code>rest_api_init</code> hook with <code>register_rest_route( $namespace, $route, $args )</code>. Use your own namespace with a version (<code>my-plugin/v1</code>). The three things you must always define are the HTTP <code>methods</code>, a <code>callback</code>, and a <strong><code>permission_callback</code></strong>. Since WordPress 5.5, omitting <code>permission_callback</code> triggers a notice; for a genuinely public route say so explicitly with <code>'__return_true'</code>. Validate and sanitise every parameter in <code>args</code>.</p>

wp-content/plugins/site-api/site-api.php


````php
<?php
/**
 * Plugin Name: Site API
 * Description: Small REST routes for this site.
 * Version:     1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'rest_api_init', 'site_api_register_routes' );

function site_api_register_routes() {
	// Public read route.
	register_rest_route(
		'site-api/v1',
		'/latest',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'site_api_latest',
			'permission_callback' => '__return_true', // intentionally public.
			'args'                => array(
				'count' => array(
					'type'              => 'integer',
					'default'           => 3,
					'minimum'           => 1,
					'maximum'           => 10,
					'sanitize_callback' => 'absint',
					'validate_callback' => 'rest_validate_request_arg',
				),
			),
		)
	);

	// Protected write route.
	register_rest_route(
		'site-api/v1',
		'/note',
		array(
			'methods'             => WP_REST_Server::CREATABLE,
			'callback'            => 'site_api_save_note',
			'permission_callback' => function () {
				return current_user_can( 'manage_options' );
			},
			'args'                => array(
				'note' => array(
					'type'              => 'string',
					'required'          => true,
					'sanitize_callback' => 'sanitize_text_field',
				),
			),
		)
	);
}

function site_api_latest( WP_REST_Request $request ) {
	$posts = get_posts(
		array(
			'numberposts' => $request->get_param( 'count' ),
			'post_status' => 'publish',
		)
	);

	$data = array();
	foreach ( $posts as $post ) {
		$data[] = array(
			'id'    => $post->ID,
			'title' => get_the_title( $post ),
			'link'  => get_permalink( $post ),
		);
	}
	return rest_ensure_response( $data );
}

function site_api_save_note( WP_REST_Request $request ) {
	update_option( 'site_api_note', $request->get_param( 'note' ) );
	return new WP_REST_Response( array( 'saved' => true ), 201 );
}
````


<p>Test with <code>/wp-json/site-api/v1/latest?count=2</code>. Return errors with <code>new WP_Error( 'code', 'Message', array( 'status' =&gt; 400 ) )</code> so clients get a proper HTTP status. Remember: <code>permission_callback</code> decides <em>who</em> may call; <code>args</code> validation decides <em>what</em> they may send.</p>

<blockquote>

<p><strong>Public by accident</strong> Returning <code>true</code> or <code>'__return_true'</code> from <code>permission_callback</code> on a route that writes or exposes private data is an open door. Only read-only routes for public data should ever be public.</p></blockquote>

## 3 Custom fields in REST, and headless awareness

<p>Custom post types, taxonomies, and meta appear in REST only when you opt in.</p>

<ul>
<li><strong>Custom post type:</strong> set <code>'show_in_rest' =&gt; true</code> in <code>register_post_type()</code> (this is also required for the block editor on that type). Optionally set <code>rest_base</code>.</li>
<li><strong>Meta:</strong> register it with <code>register_post_meta()</code> and <code>'show_in_rest' =&gt; true</code>; it then appears under the <code>meta</code> key.</li>
<li><strong>Computed values:</strong> <code>register_rest_field()</code> adds a field whose value comes from a callback (a note: it is the older, simpler tool; for new route-level needs a custom route is often clearer).</li>
<li><strong>ACF:</strong> field groups have a setting to expose their fields in the REST API (check the field group settings in your ACF version). Only expose what a client genuinely needs.</li>
</ul>

example: meta and a computed field in REST


````php
add_action( 'init', function () {
	register_post_meta(
		'post',
		'subtitle',
		array(
			'type'              => 'string',
			'single'            => true,
			'show_in_rest'      => true,
			'sanitize_callback' => 'sanitize_text_field',
			'auth_callback'     => function () {
				return current_user_can( 'edit_posts' );
			},
		)
	);
} );

add_action( 'rest_api_init', function () {
	register_rest_field(
		'post',
		'reading_minutes',
		array(
			'get_callback' => function ( $post_array ) {
				$words = str_word_count( wp_strip_all_tags( $post_array['content']['rendered'] ?? '' ) );
				return max( 1, (int) ceil( $words / 200 ) );
			},
			'schema'       => array(
				'type'        => 'integer',
				'description' => 'Estimated reading time in minutes.',
				'context'     => array( 'view' ),
			),
		)
	);
} );
````


<blockquote>

<p><strong>Headless awareness</strong>"Headless WordPress" means using WordPress only as the content backend and building the front end separately (for example with a JavaScript framework) that reads the REST API (or GraphQL via a plugin). It is a valid architecture, but you lose theme-based features, previews and many plugins' front-end output, and you take on a second application to host. This course stays with traditional and block themes; just know the option exists.</p></blockquote>

## 4 WP-CLI: WordPress from the command line

<p>WP-CLI is the official command-line tool for WordPress. It is faster than clicking, scriptable, and essential for deployments. In Local, use <strong>Open site shell</strong> and <code>wp</code> is ready. On a server you install it by following the handbook's installation page (a PHP archive named <code>wp-cli.phar</code> made executable and placed on your PATH as <code>wp</code>). Run commands from the WordPress root, or pass <code>--path=/path/to/site</code>.</p>

<table>
<thead><tr><th>Task</th><th>Command</th></tr></thead>
<tbody>
<tr><td>Show WordPress version</td><td><code>wp core version</code></td></tr>
<tr><td>Check core files against official checksums</td><td><code>wp core verify-checksums</code></td></tr>
<tr><td>List plugins and their status</td><td><code>wp plugin list</code></td></tr>
<tr><td>Install and activate a plugin</td><td><code>wp plugin install query-monitor --activate</code></td></tr>
<tr><td>Update all plugins</td><td><code>wp plugin update --all</code></td></tr>
<tr><td>Create a user</td><td><code>wp user create alex alex@example.com --role=editor</code></td></tr>
<tr><td>List administrators (audit)</td><td><code>wp user list --role=administrator</code></td></tr>
<tr><td>Read an option</td><td><code>wp option get siteurl</code></td></tr>
<tr><td>Preview a URL change (no writes)</td><td><code>wp search-replace 'http://old.test' 'https://new.example' --dry-run</code></td></tr>
<tr><td>Export / import the database</td><td><code>wp db export backup.sql</code> / <code>wp db import backup.sql</code></td></tr>
<tr><td>Flush object cache</td><td><code>wp cache flush</code></td></tr>
<tr><td>Regenerate permalinks</td><td><code>wp rewrite flush</code></td></tr>
<tr><td>Delete expired transients</td><td><code>wp transient delete --expired</code></td></tr>
<tr><td>Toggle maintenance mode</td><td><code>wp maintenance-mode activate</code> / <code>wp maintenance-mode deactivate</code></td></tr>
<tr><td>Generate boilerplate code</td><td><code>wp scaffold plugin my-plugin</code>, <code>wp scaffold post-type</code>, <code>wp scaffold block</code></td></tr>
</tbody>
</table>

<p>Use <code>wp help &lt;command&gt;</code> to see every option. Always run <code>search-replace</code> with <code>--dry-run</code> first, and take a <code>wp db export</code> before any write.</p>

## 5 Git for WordPress: what to track

<p>Git records every change to your code so you can see history, work on features separately, and roll back. The key question for WordPress is <em>what belongs in the repository</em>. Track the code you write; leave out what is generated, downloaded, or secret.</p>


````text
Repository (track)
├─ wp-content/themes/my-theme/        your theme
├─ wp-content/plugins/site-core/      your custom plugin(s)
├─ wp-content/mu-plugins/             your site-specific must-use code
└─ .gitignore, README.md

Do NOT track
├─ wp-config.php                      secrets: DB password, salts
├─ wp-content/uploads/                content, not code (move separately)
├─ WordPress core (wp-admin, wp-includes, root *.php)
├─ third-party plugins & themes       (unless you manage them with Composer)
└─ caches, logs, node_modules, .env, *.sql backups
````


.gitignore (placed in the site root)


````text
# WordPress core and config
/wp-admin/
/wp-includes/
/wp-*.php
/index.php
/xmlrpc.php
/wp-config.php
/.htaccess

# Content that is not your code
/wp-content/uploads/
/wp-content/upgrade/
/wp-content/cache/
/wp-content/debug.log
/wp-content/plugins/*
/wp-content/themes/*

# ...except the code you own
!/wp-content/plugins/site-core/
!/wp-content/themes/my-theme/
!/wp-content/mu-plugins/

# Tooling and secrets
node_modules/
.env
*.sql
.DS_Store
````


<p>Alternative: make <code>wp-content/themes/my-theme</code> its own repository. That is simpler to deploy for a single theme and common on agency projects. Pick one approach per project and document it.</p>

<p><strong>Branching basics.</strong> Keep <code>main</code> deployable. Create a branch for each piece of work, commit small with clear messages, then merge back (usually through a pull request that someone reviews).</p>

terminal


````text
git init
git add .
git commit -m "Initial theme"
git branch -M main

git switch -c feature/footer-links     # new branch
# ...edit, test...
git add wp-content/themes/my-theme
git commit -m "Add footer link columns"
git switch main
git merge feature/footer-links         # or merge via a pull request
git log --oneline -5
````


## 6 Environments and deployment

<p>A repeatable flow uses three environments so mistakes are caught before customers see them:</p>


````text
Local (your machine)  →  Staging (private copy of production)  →  Production (live)
   code: Git commit        test code + data here        deploy only what passed staging
   code travels via Git; content (database, uploads) normally travels the other way: production → staging → local
````


<p><strong>Environment config.</strong> Set <code>WP_ENVIRONMENT_TYPE</code> (allowed values: <code>local</code>, <code>development</code>, <code>staging</code>, <code>production</code>) in each environment's <code>wp-config.php</code> or as a server environment variable, then read it with <code>wp_get_environment_type()</code>. Use it to switch off tracking or email on staging, or to show a "STAGING" admin notice. Keep secrets such as database credentials different per environment and out of Git.</p>

wp-config.php on staging


````text
define( 'WP_ENVIRONMENT_TYPE', 'staging' );
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );
````


<p><strong>Moving a database safely.</strong> Content normally flows from production down to staging and local, not the other way, because live sites keep receiving orders, comments and users. Steps:</p>

<ol>
<li>Export from the source: <code>wp db export source.sql</code>.</li>
<li>Import on the target: <code>wp db import source.sql</code>.</li>
<li>Replace URLs: <code>wp search-replace 'https://example.com' 'https://staging.example.com' --dry-run</code>, then run it again without <code>--dry-run</code>. WordPress stores serialised data (for example in options and widgets) where each string has its length recorded; a plain SQL find-and-replace corrupts it, while <code>wp search-replace</code> is serialisation-aware.</li>
<li>Copy <code>wp-content/uploads</code> separately (rsync, SFTP, or host tools), then <code>wp cache flush</code> and <code>wp rewrite flush</code>.</li>
<li>Make staging private (password protection or a "discourage search engines" setting) so it is not indexed.</li>
</ol>

<p><strong>Deployment methods</strong> (choose by project size and host access):</p>

<ul>
<li><strong>Git pull over SSH:</strong> the server has a checkout of the repository; deploying means <code>git pull</code> (ideally of a tagged release) on the server. Simple; needs SSH and Git on the host.</li>
<li><strong>rsync or SFTP of built files:</strong> copy only the theme/plugin folders to the server (<code>rsync</code> sends only changes). Good when the server should hold no Git data.</li>
<li><strong>CI/CD (for example GitHub Actions):</strong> when you push or tag in Git, an automated workflow runs checks (linting, tests, asset build) and then uploads the result to the server. It makes deployment repeatable and removes manual steps.</li>
<li><strong>Managed-host tools:</strong> many hosts have their own staging-to-live push buttons; useful, but still keep your code in Git.</li>
</ul>

<p><strong>Maintenance mode and rollback.</strong> For a deployment that briefly breaks the site (database changes), switch on maintenance mode so visitors see a <code>503</code> page rather than an error; <code>wp maintenance-mode activate</code> does this. Before every production deploy: take a full backup (database + files), note the current Git commit or tag, and write down the rollback steps (check out the previous tag; restore the database backup if the deploy changed data). Know them before you need them.</p>

<table>
<thead><tr><th>Go-live checklist</th><th>Done when</th></tr></thead>
<tbody>
<tr><td>Backup and rollback plan</td><td>Fresh database + files backup exists; previous Git tag noted; restore tested on staging.</td></tr>
<tr><td>Environment config</td><td><code>WP_ENVIRONMENT_TYPE</code> is <code>production</code>; <code>WP_DEBUG_DISPLAY</code> is off; salts and credentials are unique to production.</td></tr>
<tr><td>URLs and HTTPS</td><td>Site and WordPress addresses use <code>https</code>; <code>search-replace</code> done; no mixed-content warnings.</td></tr>
<tr><td>Search visibility</td><td>"Discourage search engines" is OFF; <code>robots.txt</code> and sitemap look right.</td></tr>
<tr><td>Security</td><td><code>DISALLOW_FILE_EDIT</code> set, plugins updated, unused plugins removed, 2FA on admin accounts, file permissions checked.</td></tr>
<tr><td>Performance</td><td>Page cache on, images optimised, Lighthouse run on key pages, CDN configured (if used).</td></tr>
<tr><td>Functionality</td><td>Forms deliver email, permalinks work, 404 page works, key user journeys tested on a phone.</td></tr>
<tr><td>Monitoring</td><td>Uptime check set; error log location known; backup schedule running.</td></tr>
</tbody>
</table>

## Hands-on tasks

<ul>
<li>
Open <code>/wp-json/wp/v2/posts</code> locally; then register the <code>site-api/v1/latest</code> route and call it with <code>?count=2</code> and <code>?count=50</code> (the second should be rejected).
</li>
<li>
From a logged-in browser console, send a write request to your protected route with and without the <code>X-WP-Nonce</code> header; note the different responses.
</li>
<li>
In the site shell run <code>wp core version</code>, <code>wp plugin list</code>, <code>wp db export</code>, and a <code>wp search-replace --dry-run</code>; paste the output into your notes.
</li>
<li>
Turn your theme into a Git repository with a sensible <code>.gitignore</code>, make two commits on a feature branch, and merge to <code>main</code>.
</li>
<li>
Create a staging site (a second Local site or a host staging), deploy the theme via Git or rsync, set <code>WP_ENVIRONMENT_TYPE</code> to <code>staging</code>, and confirm the theme is active.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Missing or lazy <code>permission_callback</code>.</b> A write route that returns <code>true</code> lets anyone on the internet call it. Always check a capability.</li>
<li><b>Committing <code>wp-config.php</code> or the database dump.</b> This leaks passwords and personal data; if it happens, rotate the credentials, not just delete the file.</li>
<li><b>Replacing URLs with raw SQL.</b> A plain <code>REPLACE()</code> breaks serialised data and silently corrupts widgets and options. Use <code>wp search-replace</code> (dry run first).</li>
</ul>

## Self-check

<details><summary>When do you use cookie + nonce and when an Application Password?</summary>
Cookie + nonce is for scripts running on your own site in a logged-in browser session. Application Passwords are for external clients (scripts, apps, other servers) that authenticate with Basic Auth over HTTPS.
</details>

<details><summary>Why does content move production to staging while code moves staging to production?</summary>
Code is written and tested in lower environments, so the tested version is promoted. Content (orders, comments, new posts) is created live, so copying it downward gives realistic test data without overwriting live changes.
</details>

<details><summary>What belongs in a WordPress repository and what does not?</summary>
Your own theme, custom plugins, and mu-plugins belong. Core, uploads, wp-config.php, caches, logs, secrets, database dumps, and (usually) third-party plugins do not.
</details>

Mark Lesson 40 complete
