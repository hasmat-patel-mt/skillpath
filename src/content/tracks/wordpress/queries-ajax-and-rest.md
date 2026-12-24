---
title: "Queries, AJAX, and REST"
description: "Ask the database precise questions, then update the page without reloading it."
order: 31
section: "Module 8: Options, architecture, and queries"
minutes: 13
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>WP_Query</b> Subtopics 1–4: meta, tax, paging, performance.

<em>Hour 2 · Guided</em> <b>REST route</b> Register a route, call it with fetch().

<em>Hour 3 · Build alone</em> <b>AJAX handler</b> Same feature with admin-ajax and a nonce.

<em>Hour 4 · Review</em> <b>Compare</b> Write when you would pick REST vs admin-ajax.

## Senior HTML developer fast-track

<p>Lesson 31 shares <strong>Day 19</strong> of the 30-day plan with Lesson 32. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>fetch(), JSON and event handling in the browser.</p>

<strong>Spend your time on</strong> 

<p>Server side: nonces, REST route permissions, sanitising args, WP_Query performance and no_found_rows.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>fetch('/api/items')</td><td>REST route registered with register_rest_route()</td></tr><tr><td>Query string filters</td><td>WP_Query args: tax_query, meta_query</td></tr><tr><td>CSRF token</td><td>Nonce sent in X-WP-Nonce header</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Add rate limiting or caching to the endpoint and prove the improvement with Query Monitor numbers.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wp_query+meta_query+tutorial">meta_query tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+rest+api+custom+endpoint+tutorial">Custom REST endpoint</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+ajax+load+more+tutorial">AJAX load more</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 WP\_Query and meta\_query

<p><code>WP_Query</code> turns an array of arguments into SQL and gives you posts. Use it for any <em>secondary</em> list (related projects, a homepage grid). Every custom loop follows the same shape, and you must reset afterwards so global post data is restored.</p>

inc/queries.php


````php
$folio_query = new WP_Query(
	array(
		'post_type'      => 'project',
		'posts_per_page' => 6,
		'post_status'    => 'publish',
		'meta_query'     => array(
			array(
				'key'     => 'year',
				'value'   => 2020,
				'compare' => '>=',
				'type'    => 'NUMERIC',
			),
		),
	)
);

if ( $folio_query->have_posts() ) {
	while ( $folio_query->have_posts() ) {
		$folio_query->the_post();
		get_template_part( 'template-parts/project/card' );
	}
	wp_reset_postdata();
}
````


<p><strong><code>meta_query</code></strong> filters by custom fields. Each clause has <code>key</code>, <code>value</code>, <code>compare</code>, and <code>type</code>.</p>

<table>
<thead><tr><th>compare</th><th>Meaning</th><th>Notes</th></tr></thead>
<tbody>
<tr><td><code>=</code>, <code>!=</code></td><td>Equal / not equal</td><td>The default compare is <code>=</code>.</td></tr>
<tr><td><code>&gt;</code>, <code>&gt;=</code>, <code>&lt;</code>, <code>&lt;=</code></td><td>Greater / less</td><td>Add <code>'type' =&gt; 'NUMERIC'</code> (or <code>DATE</code>) for numbers and dates; otherwise MySQL compares strings and <code>'9'</code> is greater than <code>'10'</code>.</td></tr>
<tr><td><code>IN</code>, <code>NOT IN</code></td><td>Value is one of an array</td><td><code>'value' =&gt; array( 2022, 2023 )</code></td></tr>
<tr><td><code>BETWEEN</code>, <code>NOT BETWEEN</code></td><td>Range</td><td><code>'value' =&gt; array( 2020, 2024 )</code> with a NUMERIC type.</td></tr>
<tr><td><code>LIKE</code>, <code>NOT LIKE</code></td><td>Contains text</td><td>Slow on large tables; no index can help a leading wildcard.</td></tr>
<tr><td><code>EXISTS</code>, <code>NOT EXISTS</code></td><td>Meta row exists / does not</td><td>Do <em>not</em> pass a <code>value</code>. An empty field may still “exist” as an empty string.</td></tr>
</tbody>
</table>

<p>Combine clauses with <code>'relation' =&gt; 'AND'</code> (default) or <code>'OR'</code> at the top of the array. ACF note: a True/False field saves <code>1</code> or <code>0</code>, so <code>array( 'key' =&gt; 'featured', 'value' =&gt; '1' )</code> finds featured items.</p>

inc/queries.php


````text
'meta_query' => array(
	'relation' => 'AND',
	array(
		'key'     => 'featured',
		'value'   => '1',
	),
	array(
		'key'     => 'project_url',
		'compare' => 'EXISTS',
	),
),
````


## 2 tax\_query and ordering

<p><code>tax_query</code> filters by taxonomy terms and is generally faster than a meta query because taxonomy relationships are built for this. Prefer a taxonomy for anything people will filter by (category, type, tag).</p>

inc/queries.php


````text
'tax_query' => array(
	'relation' => 'AND',
	array(
		'taxonomy' => 'project_type',
		'field'    => 'slug',
		'terms'    => array( 'web', 'branding' ),
		'operator' => 'IN',   // Any of these terms.
	),
	array(
		'taxonomy' => 'project_type',
		'field'    => 'slug',
		'terms'    => array( 'archived' ),
		'operator' => 'NOT IN',
	),
),
````


<ul>
<li><code>operator</code> can be <code>IN</code> (default), <code>NOT IN</code>, <code>AND</code> (must have all terms), <code>EXISTS</code>, or <code>NOT EXISTS</code>.</li>
<li><code>relation</code> between tax clauses is <code>AND</code> or <code>OR</code>.</li>
</ul>

<p><strong>Ordering.</strong> To sort by an ACF number field, give <code>meta_key</code> and <code>orderby =&gt; 'meta_value_num'</code> (numbers) or <code>'meta_value'</code> (text). Posts missing that meta are excluded, because ordering joins the meta table. For several sort keys use <em>named meta clauses</em>:</p>

inc/queries.php


````text
array(
	'post_type'  => 'project',
	'meta_query' => array(
		'year_clause' => array(
			'key'     => 'year',
			'compare' => 'EXISTS',
			'type'    => 'NUMERIC',
		),
	),
	'orderby'    => array(
		'year_clause' => 'DESC',
		'title'       => 'ASC',
	),
);
````


## 3 Pagination and pre\_get\_posts

<p>Pagination uses three values: <code>paged</code> (which page was requested), <code>found_posts</code> (total matches), and <code>max_num_pages</code> (total pages). On a custom query read <code>paged</code> from the URL; on a static front page the query variable is <code>page</code> instead.</p>

template (custom query)


````php
$folio_paged = max( 1, (int) get_query_var( 'paged' ), (int) get_query_var( 'page' ) );

$folio_query = new WP_Query(
	array(
		'post_type'      => 'project',
		'posts_per_page' => 6,
		'paged'          => $folio_paged,
	)
);

// ... loop ...

echo wp_kses_post(
	paginate_links(
		array(
			'total'   => $folio_query->max_num_pages,
			'current' => $folio_paged,
		)
	)
);
wp_reset_postdata();
````


<p><strong>Prefer <code>pre_get_posts</code> for the main query.</strong> On archive pages WordPress has <em>already</em> run a query. Replacing it with a new <code>WP_Query</code> doubles the work and breaks pagination. Change the main query instead, but only when the right conditions hold:</p>

inc/queries.php


````php
/**
 * Adjust the Project archive main query.
 *
 * @param WP_Query $query The query being built.
 */
function folio_project_archive_query( $query ) {
	if ( is_admin() || ! $query->is_main_query() ) {
		return;
	}

	if ( $query->is_post_type_archive( 'project' ) || $query->is_tax( 'project_type' ) ) {
		$query->set( 'posts_per_page', 6 );
		$query->set( 'orderby', 'date' );
		$query->set( 'order', 'DESC' );
	}
}
add_action( 'pre_get_posts', 'folio_project_archive_query' );
````


<blockquote>

<p><strong>Always guard pre_get_posts</strong> The hook fires for <em>every</em> query, including admin lists, menus, and widgets. Without <code>is_admin()</code> and <code>is_main_query()</code> checks you can change queries you never meant to touch and break the dashboard.</p></blockquote>

## 4 Relationship fields and query performance

<p>An ACF <em>Relationship</em> or <em>Post Object</em> field stores post IDs. What <code>get_field()</code> returns depends on the field's <strong>Return Format</strong>: post objects or IDs (choose IDs when you only need to query). To find posts that <em>contain</em> a given related ID in a multi-value field, ACF stores the values serialized, so match the quoted ID:</p>

inc/queries.php


````php
// Projects whose "related_services" relationship field includes service #42.
$folio_query = new WP_Query(
	array(
		'post_type'  => 'project',
		'meta_query' => array(
			array(
				'key'     => 'related_services',
				'value'   => '"' . absint( $service_id ) . '"',
				'compare' => 'LIKE',
			),
		),
	)
);
````


<p>To list the related items of one project, use the field value directly instead of a query:</p>

template-parts/project/related.php


````php
$folio_ids = get_field( 'related_services' ); // IDs if Return Format = Post ID.

if ( $folio_ids ) {
	foreach ( (array) $folio_ids as $folio_id ) {
		echo '<li><a href="' . esc_url( get_permalink( $folio_id ) ) . '">'
			. esc_html( get_the_title( $folio_id ) ) . '</a></li>';
	}
}
````


<p><strong>Performance cautions</strong> </p>

<ul>
<li><strong>Meta queries are the slowest query type.</strong> Post meta is stored as rows in <code>wp_postmeta</code>, and filtering joins that large table. Use taxonomies for filter facets, and keep meta queries to a few clauses.</li>
<li><strong>Avoid <code>posts_per_page =&gt; -1</code></strong> on content that can grow. Always page or cap results.</li>
<li><strong>Skip counts you do not need:</strong> <code>'no_found_rows' =&gt; true</code> avoids the extra count query when you do not paginate.</li>
<li><strong>Ask for less:</strong> <code>'fields' =&gt; 'ids'</code> returns only IDs; <code>'update_post_meta_cache' =&gt; false</code> and <code>'update_post_term_cache' =&gt; false</code> skip cache priming when you will not read meta or terms.</li>
<li><strong>Do not run a query inside a loop</strong> (N+1). Query once, then loop.</li>
<li>Measure with the <em>Query Monitor</em> plugin before optimising.</li>
</ul>

## 5 A filter endpoint with the REST API

<p>The WordPress REST API lets JavaScript request data over HTTP without reloading. Register your own route with <code>register_rest_route()</code> on <code>rest_api_init</code>. Two rules are not optional: provide a <code>permission_callback</code> (WordPress warns if it is missing), and <strong>validate and sanitise every argument</strong> via <code>args</code>.</p>

inc/rest.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register GET /wp-json/folio/v1/projects
 */
function folio_register_rest_routes() {
	register_rest_route(
		'folio/v1',
		'/projects',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'folio_rest_projects',
			'permission_callback' => '__return_true', // Public, read-only data.
			'args'                => array(
				'type' => array(
					'type'              => 'string',
					'default'           => '',
					'sanitize_callback' => 'sanitize_title',
				),
				'page' => array(
					'type'              => 'integer',
					'default'           => 1,
					'sanitize_callback' => 'absint',
					'validate_callback' => static function ( $value ) {
						return is_numeric( $value ) && (int) $value >= 1;
					},
				),
			),
		)
	);
}
add_action( 'rest_api_init', 'folio_register_rest_routes' );

/**
 * Return rendered project cards as JSON.
 *
 * @param WP_REST_Request $request The request.
 * @return WP_REST_Response
 */
function folio_rest_projects( WP_REST_Request $request ) {
	$args = array(
		'post_type'      => 'project',
		'post_status'    => 'publish',
		'posts_per_page' => 6,
		'paged'          => (int) $request->get_param( 'page' ),
	);

	$type = $request->get_param( 'type' );
	if ( $type ) {
		$args['tax_query'] = array(
			array(
				'taxonomy' => 'project_type',
				'field'    => 'slug',
				'terms'    => $type,
			),
		);
	}

	$query = new WP_Query( $args );

	ob_start();
	while ( $query->have_posts() ) {
		$query->the_post();
		get_template_part( 'template-parts/project/card' ); // Escapes its own output.
	}
	wp_reset_postdata();

	return rest_ensure_response(
		array(
			'html'      => ob_get_clean(),
			'page'      => (int) $request->get_param( 'page' ),
			'max_pages' => (int) $query->max_num_pages,
			'total'     => (int) $query->found_posts,
		)
	);
}
````


<ul>
<li><code>'permission_callback' =&gt; '__return_true'</code> is acceptable <em>only</em> because this route reads published content that is already public. A route that changes data must check a capability (for example <code>current_user_can( 'edit_posts' )</code>) and normally a REST nonce.</li>
<li>Because the markup comes from a template part that escapes everything it prints, inserting <code>html</code> into the page is safe. Never build markup by concatenating unescaped field values.</li>
<li>Test it in the browser: <code>/wp-json/folio/v1/projects?type=web&amp;page=1</code>. If you get a 404, save <em>Settings → Permalinks</em> once.</li>
</ul>

<p>Hand the URL to JavaScript with <code>wp_add_inline_script</code> (or <code>wp_localize_script</code>) so it is never hard-coded:</p>

inc/enqueue.php


````text
// After wp_enqueue_script( 'folio-portfolio', ... ):
wp_add_inline_script(
	'folio-portfolio',
	'window.folioPortfolio = ' . wp_json_encode(
		array(
			'restUrl' => esc_url_raw( rest_url( 'folio/v1/projects' ) ),
			'perPage' => 6,
		)
	) . ';',
	'before'
);
````


assets/js/portfolio.js


````text
const config = window.folioPortfolio;
const grid = document.querySelector( '[data-portfolio-grid]' );
const status = document.querySelector( '[data-portfolio-status]' );

async function loadProjects( type, page, append ) {
	const url = new URL( config.restUrl );
	if ( type ) {
		url.searchParams.set( 'type', type );
	}
	url.searchParams.set( 'page', page );

	const response = await fetch( url );
	if ( ! response.ok ) {
		throw new Error( 'Request failed: ' + response.status );
	}
	const data = await response.json();

	if ( append ) {
		grid.insertAdjacentHTML( 'beforeend', data.html );
	} else {
		grid.innerHTML = data.html;
	}
	status.textContent = data.total + ' projects found';
	return data;
}
````


## 6 The admin-ajax alternative, nonces, and accessibility

<p>Before the REST API existed, WordPress used <code>wp-admin/admin-ajax.php</code>. It still works everywhere and you will meet it in older themes and plugins. You register an <em>action</em> name; requests with <code>action=your_action</code> run your callback. Use <code>wp_ajax_{action}</code> for logged-in users and <code>wp_ajax_nopriv_{action}</code> for visitors.</p>

inc/rest.php


````php
/**
 * admin-ajax handler: return filtered project cards.
 */
function folio_ajax_projects() {
	check_ajax_referer( 'folio_filter', 'nonce' ); // Dies with 403 if invalid.

	$type = isset( $_POST['type'] ) ? sanitize_title( wp_unslash( $_POST['type'] ) ) : '';
	$page = isset( $_POST['page'] ) ? max( 1, absint( $_POST['page'] ) ) : 1;

	$args = array(
		'post_type'      => 'project',
		'posts_per_page' => 6,
		'paged'          => $page,
	);
	if ( $type ) {
		$args['tax_query'] = array(
			array(
				'taxonomy' => 'project_type',
				'field'    => 'slug',
				'terms'    => $type,
			),
		);
	}

	$query = new WP_Query( $args );

	ob_start();
	while ( $query->have_posts() ) {
		$query->the_post();
		get_template_part( 'template-parts/project/card' );
	}
	wp_reset_postdata();

	wp_send_json_success(
		array(
			'html'      => ob_get_clean(),
			'max_pages' => (int) $query->max_num_pages,
		)
	);
}
add_action( 'wp_ajax_folio_filter', 'folio_ajax_projects' );
add_action( 'wp_ajax_nopriv_folio_filter', 'folio_ajax_projects' );
````


inc/enqueue.php


````text
wp_localize_script(
	'folio-portfolio',
	'folioAjax',
	array(
		'url'   => admin_url( 'admin-ajax.php' ),
		'nonce' => wp_create_nonce( 'folio_filter' ),
	)
);
````


assets/js/portfolio.js


````text
async function loadViaAjax( type, page ) {
	const body = new URLSearchParams( {
		action: 'folio_filter',
		nonce: window.folioAjax.nonce,
		type,
		page,
	} );

	const response = await fetch( window.folioAjax.url, { method: 'POST', body } );
	const result = await response.json();

	if ( ! result.success ) {
		throw new Error( 'AJAX request rejected' );
	}
	return result.data;
}
````


<blockquote>

<p><strong>What a nonce does, and what it does not</strong> A nonce is a short-lived token tied to the user and an action name. It protects against cross-site request forgery: another site cannot make your logged-in user's browser perform your action. It is <em>not</em> a permission check. A handler that changes data must also test <code>current_user_can()</code>. Also note that page-caching plugins can serve a cached nonce to many visitors after it expires; for public read-only endpoints use caching rules that exclude the nonce, or prefer the REST route for public reads.</p></blockquote>

<table>
<thead><tr><th></th><th>REST route</th><th>admin-ajax</th></tr></thead>
<tbody>
<tr><td>URL</td><td><code>/wp-json/ns/v1/route</code>, readable and cacheable (GET)</td><td>One shared <code>admin-ajax.php</code> endpoint</td></tr>
<tr><td>Argument handling</td><td>Declarative <code>args</code> with validate/sanitize callbacks</td><td>Manual: read and sanitise <code>$_POST</code> yourself</td></tr>
<tr><td>Security</td><td><code>permission_callback</code>; logged-in writes need the <code>X-WP-Nonce</code> header</td><td><code>check_ajax_referer()</code> plus <code>current_user_can()</code></td></tr>
<tr><td>Best for</td><td>New work, public JSON, reusable APIs</td><td>Legacy code, quick admin tools</td></tr>
</tbody>
</table>

<p><strong>Accessibility of dynamic updates.</strong> When the grid changes without a page load, screen-reader users get no signal unless you provide one. Use a polite live region for status text, keep keyboard focus on the control the user pressed, and use real buttons with <code>aria-pressed</code> for toggle filters.</p>

markup


````html
<p class="screen-reader-text" role="status" aria-live="polite" data-portfolio-status></p>
<div class="grid" data-portfolio-grid aria-busy="false">...</div>
````


<p>Set <code>aria-busy="true"</code> on the grid while loading and back to <code>false</code> afterwards, and update the status text (“6 projects found”) after each response. Also handle <code>fetch</code> failures: show a visible error message and leave the old grid in place.</p>

## Hands-on tasks

<ul>
<li>
Write a WP_Query that lists projects from the last three years ordered by year (numeric meta) with a <code>tax_query</code> filter, and print it with a reset.
</li>
<li>
Use <code>pre_get_posts</code> to set 6 posts per page on the project archive, with <code>is_admin()</code> and <code>is_main_query()</code> guards.
</li>
<li>
Register <code>/wp-json/folio/v1/projects</code> with validated <code>type</code> and <code>page</code> arguments, and open it in the browser.
</li>
<li>
Call it with <code>fetch()</code> and replace the grid; update an <code>aria-live</code> status message.
</li>
<li>
Rebuild the same feature with <code>wp_ajax_</code> and <code>wp_ajax_nopriv_</code> handlers and <code>check_ajax_referer</code>; test that a request with a wrong nonce fails.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Forgetting <code>wp_reset_postdata()</code>.</b> After a custom loop, template tags such as <code>the_title()</code> in the rest of the page refer to the wrong post.</li>
<li><b>String comparison on numbers.</b> Leaving out <code>'type' =&gt; 'NUMERIC'</code> makes <code>'9'</code> sort after <code>'10'</code>, and range filters return odd results.</li>
<li><b>Trusting the request.</b> Using <code>$_POST['type']</code> straight in a query, skipping the nonce, or registering a REST route without sanitising args. Validate and sanitise input, then escape output.</li>
</ul>

## Self-check

<details><summary>Why use pre_get_posts instead of a new WP_Query on an archive page?</summary>
The main query has already run. A second query repeats the database work and pagination for the template no longer matches. <code>pre_get_posts</code> changes the main query before it runs, so the loop and pagination stay correct.
</details>

<details><summary>What is wrong with <code>register_rest_route</code> without a permission_callback?</summary>
WordPress logs a notice, and the omission hides a security decision. Always state it. Use <code>__return_true</code> for intentionally public reads, or a capability check for anything private or writing.
</details>

<details><summary>What does check_ajax_referer() verify, and what does it not?</summary>
It verifies that the nonce was generated for that action and user session and has not expired, protecting against CSRF. It does not check capabilities, sanitise input, or escape output; you must do those separately.
</details>

Mark Lesson 31 complete
