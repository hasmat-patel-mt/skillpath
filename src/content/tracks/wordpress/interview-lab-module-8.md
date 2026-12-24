---
title: "Interview lab: module 8"
description: "Questions companies ask about module 8, with model answers."
order: 53
section: "Interview labs"
minutes: 15
level: "Intermediate"
---

<p>At this level interviewers are testing whether you can structure a theme so a team can live in it, and whether you know where queries and endpoints go wrong under load or attack. As a career-changer, lean on your front-end background (build tooling, asset loading, progressive enhancement) and show you have learned the WordPress-specific rules: escape, sanitise, authorise, and measure before optimising.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
When would you use an ACF options page, and how do you read its values in a template?</summary>

<p><strong>Model answer:</strong> An options page holds site-wide content that does not belong to a single post, such as a header phone number, footer columns, social links or a global banner. I register it in code on the <code>acf/init</code> action with <code>acf_add_options_page()</code>, usually inside a <code>function_exists()</code> check, and attach a field group to it through the location rules. In templates I read values with <code>get_field( 'field_name', 'option' )</code>; the second argument is what points ACF at the options page instead of the current post. The values are stored in the <code>wp_options</code> table, so they are global and shared by anything mapped to that page. The visual UI for creating options pages is an ACF PRO feature in recent versions, so I check which edition the client owns. I would not use it for content that is really per-page, because editors then lose the context of seeing it in the page they are editing.</p>

<p><strong>Likely follow-up:</strong> Does it hurt performance? Mostly no, but fields are options rows, so avoid turning on autoload for large option sets that load on every request.</p>

<p><strong>Red flag:</strong> Hard-coding the footer address in the template, or forgetting the <code>'option'</code> argument and wondering why the field returns nothing.</p>
</details>

<details>
<summary>
Mid
What is ACF Local JSON, and why would a team turn it on?</summary>

<p><strong>Model answer:</strong> Local JSON makes ACF write field group definitions (and, in recent versions, post types, taxonomies and options pages) to JSON files in an <code>acf-json</code> folder in the theme. ACF reads those files on load, which reduces database work and, more importantly, puts field definitions under version control. That means a field change is a normal commit that can be reviewed in a pull request and deployed with the code. The folder must be writable on the environment where someone edits fields, and I add an empty <code>index.php</code> to it to stop directory listing. I can change save and load locations with the <code>acf/settings/save_json</code> and <code>acf/settings/load_json</code> filters, for example to put field groups in a plugin or a shared folder.</p>

<p><strong>Likely follow-up:</strong> How do the files get into the database on another environment? ACF shows a Sync tab for items whose JSON is newer than the database record, and you import them from there.</p>

<p><strong>Red flag:</strong> Treating the database as the only source of truth and exporting PHP or JSON by hand to email to colleagues.</p>
</details>

<details>
<summary>
Junior
How should a theme load CSS and JavaScript, and how do you avoid loading everything on every page?</summary>

<p><strong>Model answer:</strong> Assets are registered and enqueued from a function hooked to <code>wp_enqueue_scripts</code> using <code>wp_enqueue_style()</code> and <code>wp_enqueue_script()</code>, never hard-coded in <code>header.php</code>. Dependencies are declared in the <code>$deps</code> array so WordPress orders them, and a version string (often the file modification time or a build hash) busts caches when the file changes. In current versions the script arguments accept <code>in_footer</code> and a <code>strategy</code> of <code>defer</code> or <code>async</code>. For conditional loading I wrap the enqueue in conditional tags such as <code>is_singular( 'event' )</code> or <code>is_page_template()</code>, so a slider script only loads where a slider exists. This is the same discipline as code splitting on the front end, applied at the template level.</p>

<p><strong>Likely follow-up:</strong> Why not enqueue in <code>init</code>? It is the wrong hook for front-end assets, and the conditional tags will not behave reliably there.</p>

<p><strong>Red flag:</strong> Pasting a CDN jQuery tag into the header, or enqueueing the same library under two different handles.</p>
</details>

<details>
<summary>
Mid
What does <code>pre_get_posts</code> do, and why is it usually better than running a second <code>WP_Query</code> on an archive?</summary>

<p><strong>Model answer:</strong> It fires after the query object is built but before it runs, passing the <code>WP_Query</code> by reference, so I can change the main query with <code>$query->set()</code>. For an archive, changing the main query keeps pagination, the canonical template choice, <code>have_posts()</code> and the found-posts count all consistent, and it avoids a second database query. The callback must be guarded: <code>! is_admin()</code> so I do not alter admin lists, and <code>$query-&gt;is_main_query()</code> on the passed object so I do not touch sidebars or widgets. I also check the specific archive, for example <code>$query-&gt;is_post_type_archive( 'event' )</code>, because many conditional tags that depend on the global query are not reliable at that point.</p>

<p><strong>Likely follow-up:</strong> When would you still use a new <code>WP_Query</code>? For secondary loops such as a related-posts block that is separate from the page's main content.</p>

<p><strong>Red flag:</strong> Using <code>query_posts()</code>, or skipping the <code>is_main_query()</code> check so every query on the site changes.</p>
</details>



### Real-world scenarios



<details>
<summary>
Senior
A property archive takes several seconds to load. It filters by six ACF fields with a <code>meta_query</code>. How do you investigate and fix it?</summary>

<p><strong>Model answer:</strong> First I measure, using Query Monitor to see the slow queries and, if needed, <code>EXPLAIN</code> on the SQL. Each <code>meta_query</code> clause typically adds another join on <code>wp_postmeta</code>, and that table is a key/value store with no index suited to value comparisons, so cost grows quickly with clauses and rows. Core contributors have said that meta is not designed as a general-purpose filtering engine. My fixes in order of effort: remove unnecessary clauses; move low-cardinality filters such as property type or city into taxonomies, which index and cache better; add <code>'no_found_rows' =&gt; true</code> if there is no pagination and <code>'fields' =&gt; 'ids'</code> where full objects are not needed; cache the result with a transient or object cache keyed on the filter combination and invalidated on save. If numeric range filters such as price are essential and the data is large, I would discuss a custom indexed table or an external search service with the team, since that is a bigger architectural commitment.</p>

<p><strong>Likely follow-up:</strong> Why taxonomies over meta? Term relationships are designed for grouping and filtering many posts, and the term counts and caches are built in.</p>

<p><strong>Red flag:</strong> "Add more caching" without measuring, or putting <code>posts_per_page =&gt; -1</code> to filter in PHP afterwards.</p>
</details>

<details>
<summary>
Mid
Two developers edited the same ACF field group on different branches, and staging now differs from production. How do you sort it out and stop it recurring?</summary>

<p><strong>Model answer:</strong> I treat the JSON files in git as the source of truth. I compare the two branches' <code>acf-json</code> files, merge them like any code (the files are readable, so conflicts can be resolved by hand), and keep the JSON's <code>modified</code> timestamp in mind, because ACF's sync compares it with the database record, so an older file will not overwrite a newer database change. After the merge I deploy, then use the Sync tab on each environment to import changes. To prevent a repeat, I agree a rule that field changes are made locally, committed in small pull requests, and never edited directly on production. On production I can stop editing entirely by keeping the groups loaded from JSON and restricting who can access the field group admin screens.</p>

<p><strong>Likely follow-up:</strong> What if production data was edited in the database? Export that group's JSON from production first, then decide which version wins before syncing.</p>

<p><strong>Red flag:</strong> Re-creating fields by hand on production to "match" staging, which risks changing field keys and orphaning saved data.</p>
</details>

<details>
<summary>
Senior
A contact-style AJAX endpoint is being hammered by bots. Your lead asks whether to keep <code>admin-ajax.php</code> or move to the REST API. What do you recommend?</summary>

<p><strong>Model answer:</strong> Neither transport is secure by itself, so I would first fix the controls. For logged-in actions I check a nonce and a capability with <code>current_user_can()</code>; nonces help against CSRF but are not authorisation, and for logged-out users core gives every guest the same nonce, so it is no bot defence. For a public form I add server-side validation, a honeypot or a challenge service, and rate limiting, ideally at the edge (CDN or web server) so PHP is not even started. On transport, a REST route registered with <code>register_rest_route()</code> gives me a namespaced URL, a mandatory <code>permission_callback</code>, per-argument validation and sanitising, proper HTTP status codes and cleaner caching rules. <code>admin-ajax.php</code> loads the admin bootstrap, runs everything through one URL and is harder to rate-limit separately. For new work I would pick REST, and keep admin-ajax only in legacy code I am not ready to migrate.</p>

<p><strong>Likely follow-up:</strong> Can you cache a REST response? GET routes can be, with correct headers; POST submissions should not be.</p>

<p><strong>Red flag:</strong> "The nonce stops bots" or using <code>__return_true</code> as the permission callback on a route that writes data.</p>
</details>

<details>
<summary>
Senior
You inherit a theme with a 3,000-line <code>functions.php</code>, assets in the theme root and jQuery plugins pasted in. How would you restructure it, and how would you explain the new layout to a front-end team?</summary>

<p><strong>Model answer:</strong> I would not rewrite in one go. I would split <code>functions.php</code> by responsibility into an <code>inc/</code> folder, for example <code>inc/setup.php</code> (theme supports, menus), <code>inc/assets.php</code> (enqueue), <code>inc/post-types.php</code>, <code>inc/acf.php</code> and <code>inc/ajax.php</code>, loaded by a short list of <code>require_once</code> lines. Repeated markup moves to <code>template-parts/</code> and is loaded with <code>get_template_part()</code>, which I describe to a front-end team as "partials or components with arguments". Source Sass and JavaScript live in <code>assets/src</code>, a build tool such as Vite compiles to <code>assets/dist</code>, and PHP enqueues only the built files, using the build manifest for hashed filenames. Business logic that must survive a theme switch, such as custom post types, belongs in a plugin rather than the theme. I would move in small, tested steps, one concern per commit, checking pages visually each time.</p>

<p><strong>Likely follow-up:</strong> Where do you stop splitting? When files are small and named by purpose; a folder per function is just noise.</p>

<p><strong>Red flag:</strong> Committing <code>node_modules</code> or minified files you cannot rebuild, or leaving two competing copies of the same library.</p>
</details>

<details>
<summary>
Mid
A client wants a job listing with filters for region, sector and contract type, updating without page reloads. How do you build it so it still works if JavaScript fails?</summary>

<p><strong>Model answer:</strong> I would start with plain HTML: a <code>GET</code> form with selects or checkboxes whose names match query variables, so submitting it loads a normal URL such as <code>/jobs/?region=north&amp;sector=it</code>. On the server I read those values in <code>pre_get_posts</code>, sanitise them, and build a <code>tax_query</code> with <code>'relation' =&gt; 'AND'</code> across the three taxonomies. That already gives shareable, crawlable, back-button-friendly URLs. Then I enhance: JavaScript intercepts the form, calls a REST route or fetches the same URL and swaps in the results container, and updates history with the new URL. This is progressive enhancement, the same principle I used for years on the front end, and it means a script failure leaves a working page. I also keep taxonomy filtering in terms, not meta, for performance.</p>

<p><strong>Likely follow-up:</strong> How do you handle pagination in the AJAX version? Return the page number and total pages with the response and keep the URL in sync.</p>

<p><strong>Red flag:</strong> A page that is empty without JavaScript and an AJAX handler that trusts raw <code>$_POST</code> values.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Register a REST route that returns published events for a given region slug, with a validated argument and a correct permission callback.</summary>

<p><strong>Model answer:</strong> It is a public, read-only route, so <code>__return_true</code> is appropriate and should be written deliberately; omitting the callback triggers a notice in current versions. I declare the argument with a sanitise callback and a validate callback, return data instead of echoing, and avoid pagination counts I do not need.</p>
inc/rest.php


````php
add_action( 'rest_api_init', function () {
	register_rest_route(
		'theme/v1',
		'/events',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'theme_rest_get_events',
			'permission_callback' => '__return_true', // Public read-only data.
			'args'                => array(
				'region' => array(
					'required'          => true,
					'sanitize_callback' => 'sanitize_title',
					'validate_callback' => function ( $value ) {
						return is_string( $value ) && '' !== $value;
					},
				),
			),
		)
	);
} );

function theme_rest_get_events( WP_REST_Request $request ) {
	$query = new WP_Query(
		array(
			'post_type'     => 'event',
			'post_status'   => 'publish',
			'posts_per_page' => 10,
			'no_found_rows' => true,
			'tax_query'     => array(
				array(
					'taxonomy' => 'region',
					'field'    => 'slug',
					'terms'    => $request['region'],
				),
			),
		)
	);

	$items = array();
	foreach ( $query->posts as $post ) {
		$items[] = array(
			'id'    => $post->ID,
			'title' => get_the_title( $post ),
			'link'  => get_permalink( $post ),
		);
	}

	return rest_ensure_response( $items );
}
````



<p><strong>Likely follow-up:</strong> What changes if the route creates or edits posts? Replace the callback with <code>current_user_can( 'edit_post', $id )</code> or a suitable capability, and require authentication.</p>

<p><strong>Red flag:</strong> Using <code>echo</code> with <code>wp_send_json()</code> inside a REST callback, or reading <code>$_GET</code> directly instead of the request object.</p>
</details>

<details>
<summary>
Mid
Using <code>pre_get_posts</code>, make the <code>event</code> archive show only upcoming events in the chosen category, ordered by an ACF date, with working pagination.</summary>

<p><strong>Model answer:</strong> I guard the callback, then set the meta query, ordering and tax query on the main query. I avoid setting <code>offset</code> because it breaks pagination. The ACF date field should be stored as <code>Ymd</code> (the default return for the date picker storage) so string comparison works and I can use a <code>DATE</code> or <code>NUMERIC</code> type.</p>
inc/queries.php


````php
add_action( 'pre_get_posts', 'theme_event_archive_query' );

function theme_event_archive_query( WP_Query $query ) {
	if ( is_admin() || ! $query->is_main_query() || ! $query->is_post_type_archive( 'event' ) ) {
		return;
	}

	$query->set( 'posts_per_page', 12 );
	$query->set( 'meta_key', 'event_date' );
	$query->set( 'orderby', 'meta_value_num' );
	$query->set( 'order', 'ASC' );
	$query->set(
		'meta_query',
		array(
			array(
				'key'     => 'event_date',
				'value'   => current_time( 'Ymd' ),
				'compare' => '>=',
				'type'    => 'NUMERIC',
			),
		)
	);

	// Optional filter from the URL, for example /events/?topic=music.
	if ( ! empty( $_GET['topic'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$query->set(
			'tax_query',
			array(
				array(
					'taxonomy' => 'event_topic',
					'field'    => 'slug',
					'terms'    => sanitize_title( wp_unslash( $_GET['topic'] ) ), // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				),
			)
		);
	}
}
````



<p><strong>Likely follow-up:</strong> Pagination links are wrong; why? The template should use the main loop and <code>the_posts_pagination()</code>; a separate custom query would need its own <code>max_num_pages</code>.</p>

<p><strong>Red flag:</strong> Dropping unsanitised <code>$_GET</code> straight into the query, or no guard so the admin list is altered too.</p>
</details>

<details>
<summary>
Senior
Write the PHP for a logged-in "save favourite" admin-ajax action, with the nonce passed to JavaScript, and explain every security step.</summary>

<p><strong>Model answer:</strong> The script handle gets a nonce through <code>wp_localize_script()</code> (a small data object is also fine through <code>wp_add_inline_script()</code>). The handler runs on <code>wp_ajax_save_favourite</code> only, so logged-out users never reach it. It verifies the nonce with <code>check_ajax_referer()</code>, checks capability, sanitises the ID, does the work, and answers with <code>wp_send_json_success()</code> or <code>wp_send_json_error()</code>, which ends the request. The nonce action is specific and I never treat the nonce as a replacement for a permission check.</p>
inc/ajax.php


````php
add_action( 'wp_enqueue_scripts', function () {
	if ( ! is_user_logged_in() ) {
		return;
	}
	wp_enqueue_script( 'theme-favourites', get_theme_file_uri( 'assets/dist/favourites.js' ), array(), '1.0.0', array( 'in_footer' => true ) );
	wp_localize_script(
		'theme-favourites',
		'themeFav',
		array(
			'ajaxUrl' => admin_url( 'admin-ajax.php' ),
			'nonce'   => wp_create_nonce( 'save_favourite' ),
		)
	);
} );

add_action( 'wp_ajax_save_favourite', 'theme_ajax_save_favourite' );

function theme_ajax_save_favourite() {
	check_ajax_referer( 'save_favourite', 'nonce' );

	$post_id = isset( $_POST['post_id'] ) ? absint( $_POST['post_id'] ) : 0;

	if ( ! $post_id || 'publish' !== get_post_status( $post_id ) || ! current_user_can( 'read' ) ) {
		wp_send_json_error( array( 'message' => 'Not allowed.' ), 403 );
	}

	$favs   = (array) get_user_meta( get_current_user_id(), 'favourite_posts', true );
	$favs[] = $post_id;
	update_user_meta( get_current_user_id(), 'favourite_posts', array_values( array_unique( array_map( 'absint', $favs ) ) ) );

	wp_send_json_success( array( 'count' => count( $favs ) ) );
}
````



<p><strong>Likely follow-up:</strong> What if the page is full-page cached? A cached nonce can expire, so fetch it fresh or serve it from a non-cached request.</p>

<p><strong>Red flag:</strong> Registering the <code>nopriv</code> variant "to make it work", or relying on the nonce alone with no capability or ownership check.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://developer.wordpress.org/rest-api/extending-the-rest-api/adding-custom-endpoints/">REST API Handbook: Adding Custom Endpoints</a></li>
<li><a href="https://www.advancedcustomfields.com/resources/local-json/">ACF: Local JSON</a></li>
<li><a href="https://www.advancedcustomfields.com/resources/options-page/">ACF: Options Page</a></li>
<li><a href="https://developer.wordpress.org/reference/hooks/pre_get_posts/">WordPress Code Reference: pre_get_posts</a></li>
<li><a href="https://developer.wordpress.org/apis/security/nonces/">Common APIs Handbook: Nonces</a></li>
<li><a href="https://developer.wordpress.org/plugins/javascript/ajax/">Plugin Handbook: AJAX</a></li>
<li><a href="https://developer.wordpress.org/themes/basics/including-css-javascript/">Theme Handbook: Including CSS and JavaScript</a></li>
</ul></p>
