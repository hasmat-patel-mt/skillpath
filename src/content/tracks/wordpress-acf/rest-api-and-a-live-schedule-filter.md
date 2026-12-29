---
title: "REST API and a live schedule filter"
description: "Serve the class timetable as JSON from your own route and show it by day without reloading the page."
order: 23
section: "Phase 4: Production skills"
minutes: 18
level: "Advanced"
---

<em>35 min &middot; Learn</em> <b>REST basics</b>"Show in REST API" versus a custom route.

<em>50 min &middot; Guided</em> <b>Route and script</b> <code>inc/rest.php</code> and <code>schedule-filter.js</code>.

<em>35 min &middot; Alone</em> <b>A second filter</b> Filter by room as well.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> innerHTML and missing permissions.

<strong>You know this from HTML, CSS and JS</strong>

<p>The JavaScript half of this lesson is yours: <code>fetch()</code> a JSON endpoint and update the DOM. What is new is the other half: you write the endpoint in PHP, decide who may call it and what it returns. Keep using <code>textContent</code> and <code>createElement</code> for values, as you would anyway.</p>

<strong>You know this from Elementor</strong>

<p>Elementor Pro's Taxonomy Filter widget lets visitors filter a Loop Grid without a full page reload: behind the scenes the page asks the server for new results and swaps them in. You are building the same idea by hand. The server part is a REST route that returns JSON; the browser part is a small script that requests it and builds the list. Because you write both, you can filter by a repeater value (the day), which a taxonomy filter cannot do.</p>

## Learn

## 1 The REST API, and "Show in REST API" versus your own route

<p>The <strong>REST API</strong> is a set of URLs under <code>/wp-json/</code> that return data as <strong>JSON</strong> (text that JavaScript reads easily) instead of HTML. Each URL is a <strong>route</strong>; for example <code>/wp-json/wp/v2/posts</code> lists posts.</p>

<table>
<thead><tr><th></th><th>Field group setting "Show in REST API"</th><th>Custom route <code>harbor/v1/schedule</code></th></tr></thead>
<tbody>
<tr><td>Where</td><td>Field group &rsaquo; Settings &rsaquo; Group Settings. Off by default.</td><td>Your PHP in <code>inc/rest.php</code>.</td></tr>
<tr><td>Result</td><td>An <code>acf</code> object with the fields is added to the post type's standard response, for example <code>/wp-json/wp/v2/fitness_class/42</code>. The post type must itself be available in REST (<code>show_in_rest</code>).</td><td>Exactly the JSON you return, shaped for one job.</td></tr>
<tr><td>Good for</td><td>Headless sites, apps, the block editor reading fields.</td><td>A small, fast answer to one question: "which classes run on Monday?"</td></tr>
<tr><td>Risk</td><td>Every field in the group becomes public for public posts. Never switch it on for <code>group_harbor_enquiry</code>.</td><td>You choose every value that leaves the site.</td></tr>
</tbody>
</table>

<p>For the timetable, the standard response would force the browser to download every class and loop through all schedule rows. A custom route does that work once on the server and returns only the rows for one day.</p>

## 2 The route: register\_rest\_route with arguments and a permission callback

wp-content/themes/harbor/inc/rest.php


````php
<?php
/**
 * REST route for the class schedule filter.
 *
 * @package Harbor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Day keys used by the schedule_day select.
 *
 * @return string[]
 */
function harbor_schedule_days() {
	return array( 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun' );
}

/**
 * Register GET /wp-json/harbor/v1/schedule?day=mon
 */
function harbor_register_rest_routes() {
	register_rest_route(
		'harbor/v1',
		'/schedule',
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'harbor_rest_schedule',
			'permission_callback' => '__return_true',
			'args'                => array(
				'day' => array(
					'required'          => true,
					'type'              => 'string',
					'sanitize_callback' => 'sanitize_key',
					'validate_callback' => function ( $value ) {
						return in_array( $value, harbor_schedule_days(), true );
					},
				),
			),
		)
	);
}
add_action( 'rest_api_init', 'harbor_register_rest_routes' );

/**
 * Return the schedule rows for one day, sorted by start time.
 *
 * @param WP_REST_Request $request The request.
 * @return WP_REST_Response
 */
function harbor_rest_schedule( WP_REST_Request $request ) {
	$day       = $request->get_param( 'day' );
	$cache_key = 'harbor_schedule_' . $day;
	$rows      = get_transient( $cache_key );

	if ( false === $rows ) {
		$rows = array();

		if ( function_exists( 'have_rows' ) ) {
			$class_ids = get_posts(
				array(
					'post_type'      => 'fitness_class',
					'posts_per_page' => 100,
					'fields'         => 'ids',
				)
			);

			foreach ( $class_ids as $class_id ) {
				while ( have_rows( 'class_schedule', $class_id ) ) {
					the_row();
					if ( get_sub_field( 'schedule_day' ) !== $day ) {
						continue;
					}
					$rows[] = array(
						'title' => html_entity_decode( get_post_field( 'post_title', $class_id ), ENT_QUOTES, 'UTF-8' ),
						'link'  => get_permalink( $class_id ),
						'start' => (string) get_sub_field( 'schedule_start' ),
						'room'  => (string) get_sub_field( 'schedule_room' ),
					);
				}
			}

			usort(
				$rows,
				function ( $a, $b ) {
					return strcmp( $a['start'], $b['start'] );
				}
			);
		}

		set_transient( $cache_key, $rows, 12 * HOUR_IN_SECONDS );
	}

	return rest_ensure_response( $rows );
}

/**
 * Clear all cached days when a class is saved.
 */
function harbor_clear_schedule_cache() {
	foreach ( harbor_schedule_days() as $day ) {
		delete_transient( 'harbor_schedule_' . $day );
	}
}
add_action( 'save_post_fitness_class', 'harbor_clear_schedule_cache' );
````


<ul>
<li><code>rest_api_init</code> is the action where routes must be registered.</li>
<li><code>'harbor/v1'</code> is the <strong>namespace</strong>: your prefix plus a version, so a future <code>v2</code> can change the format without breaking <code>v1</code>.</li>
<li><code>WP_REST_Server::READABLE</code> means GET requests only.</li>
<li><code>'permission_callback' =&gt; '__return_true'</code>: anyone may read, because the timetable is public anyway. WordPress shows a "doing it wrong" notice if you leave the permission callback out, so always write it, even for public data. For private data you would return <code>current_user_can( '...' )</code> instead.</li>
<li><code>'args'</code> describes the <code>day</code> parameter. WordPress runs the validate and sanitize callbacks before your callback. An invalid day (for example <code>?day=funday</code>) never reaches your code; the client gets a 400 error.</li>
<li><code>get_posts()</code> with <code>'fields' =&gt; 'ids'</code> fetches only IDs; <code>get_posts()</code> already skips the row count. 100 is a safe ceiling for a gym's classes.</li>
<li><code>have_rows( 'class_schedule', $class_id )</code> loops the repeater of a specific class (no global post needed). If a class has no rows, the loop simply does not run.</li>
<li><code>get_post_field( 'post_title', ... )</code> returns the raw title. <code>get_the_title()</code> would add HTML entities (like <code>&amp;#8217;</code>) that would then show literally in the browser, because the script prints text, not HTML. Even raw titles can be stored with HTML entities such as <code>&amp;amp;</code>; <code>html_entity_decode()</code> decodes them on the server because the script prints plain text.</li>
<li><code>strcmp</code> on <code>H:i</code> times sorts them correctly (<code>"07:00"</code> before <code>"18:30"</code>).</li>
<li>The transient per day stores the finished answer. <code>save_post_fitness_class</code> clears all seven days when a class changes.</li>
</ul>

## 3 The script: fetch, then build elements with textContent

<p>The archive needs a day selector and an empty list for the script to fill. Add this to <code>archive-fitness_class.php</code> above the loop:</p>

wp-content/themes/harbor/archive-fitness_class.php (excerpt)


````php
<?php
$harbor_days = array(
	'mon' => __( 'Monday', 'harbor' ),
	'tue' => __( 'Tuesday', 'harbor' ),
	'wed' => __( 'Wednesday', 'harbor' ),
	'thu' => __( 'Thursday', 'harbor' ),
	'fri' => __( 'Friday', 'harbor' ),
	'sat' => __( 'Saturday', 'harbor' ),
	'sun' => __( 'Sunday', 'harbor' ),
);
$harbor_keys  = array_keys( $harbor_days );
$harbor_today = $harbor_keys[ (int) wp_date( 'N' ) - 1 ];
?>
<section class="schedule-filter" aria-labelledby="schedule-title">
	<h2 id="schedule-title"><?php esc_html_e( 'Timetable', 'harbor' ); ?></h2>
	<label for="schedule-day"><?php esc_html_e( 'Day', 'harbor' ); ?></label>
	<select id="schedule-day">
		<?php foreach ( $harbor_days as $harbor_value => $harbor_label ) : ?>
			<option value="<?php echo esc_attr( $harbor_value ); ?>" <?php selected( $harbor_value, $harbor_today ); ?>><?php echo esc_html( $harbor_label ); ?></option>
		<?php endforeach; ?>
	</select>
	<ul id="schedule-list" aria-live="polite"></ul>
</section>
````


<p><code>wp_date( 'N' )</code> gives the weekday as 1 (Monday) to 7 (Sunday) in the site's time zone, so today's day is preselected. <code>aria-live="polite"</code> asks screen readers to announce the list when it changes.</p>

wp-content/themes/harbor/assets/js/schedule-filter.js


````text
( function () {
	const select = document.getElementById( 'schedule-day' );
	const list = document.getElementById( 'schedule-list' );
	const settings = window.harborSchedule;

	if ( ! select || ! list || ! settings ) {
		return;
	}

	function showMessage( text ) {
		const item = document.createElement( 'li' );
		item.textContent = text;
		list.replaceChildren( item );
	}

	function renderRows( rows ) {
		const items = rows.map( ( row ) => {
			const item = document.createElement( 'li' );

			const time = document.createElement( 'strong' );
			time.textContent = row.start + ' ';

			const link = document.createElement( 'a' );
			link.href = row.link;
			link.textContent = row.title;

			item.append( time, link );

			if ( row.room ) {
				const room = document.createElement( 'span' );
				room.textContent = ' (' + row.room + ')';
				item.append( room );
			}
			return item;
		} );
		list.replaceChildren( ...items );
	}

	async function load( day ) {
		const url = new URL( settings.url );
		url.searchParams.set( 'day', day );
		showMessage( settings.loading );

		try {
			const response = await fetch( url );
			if ( ! response.ok ) {
				throw new Error( 'HTTP ' + response.status );
			}
			const rows = await response.json();
			if ( ! Array.isArray( rows ) || rows.length === 0 ) {
				showMessage( settings.empty );
				return;
			}
			renderRows( rows );
		} catch ( error ) {
			showMessage( settings.error );
		}
	}

	select.addEventListener( 'change', () => load( select.value ) );
	load( select.value );
}() );
````


<p><strong>What this prints.</strong> The timetable section from <code>archive-fitness_class.php</code> as printed on a Monday, filled by the script; the preview has no server, so the JavaScript pane replaces the fetch of the REST route with a small array of sample rows in the shape the route returns. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<section class="schedule-filter" aria-labelledby="schedule-title">
		<h2 id="schedule-title">Timetable</h2>
		<label for="schedule-day">Day</label>
		<select id="schedule-day">
			<option value="mon"  selected='selected'>Monday</option>
			<option value="tue" >Tuesday</option>
			<option value="wed" >Wednesday</option>
			<option value="thu" >Thursday</option>
			<option value="fri" >Friday</option>
			<option value="sat" >Saturday</option>
			<option value="sun" >Sunday</option>
		</select>
		<ul id="schedule-list" aria-live="polite"></ul>
	</section>
</div>
````



````text
.schedule-filter {
	padding: 24px 0;
}

.schedule-filter h2 {
	margin: 0 0 12px;
}

.schedule-filter label {
	margin-right: 8px;
	font-weight: 700;
}

.schedule-filter select {
	padding: 8px 12px;
	border: 1px solid #b8c2cc;
	border-radius: 8px;
	font: inherit;
}

#schedule-list {
	margin: 16px 0 0;
	padding: 0;
	list-style: none;
}

#schedule-list li {
	padding: 10px 0;
	border-top: 1px solid #e3e8ee;
}

#schedule-list span {
	color: var(--muted);
}
````



````text
// Preview version. The real script fetches the REST route harbor/v1/schedule?day=...
// This preview has no server, so sampleRows holds what the route would return for each day.
( function () {
	const select = document.getElementById( 'schedule-day' );
	const list = document.getElementById( 'schedule-list' );
	// In WordPress, PHP prints these messages (and the route URL) as window.harborSchedule.
	const settings = {
		loading: 'Loading...',
		empty: 'No classes on this day.',
		error: 'The timetable could not be loaded. Please refresh the page.',
	};
	const sampleRows = {
		mon: [
			{ title: 'Morning Yoga', link: 'https://example.com/classes/morning-yoga/', start: '07:00', room: 'Studio A' },
			{ title: 'Spin 45', link: 'https://example.com/classes/spin-45/', start: '12:30', room: 'Spin room' },
			{ title: 'Strength Basics', link: 'https://example.com/classes/strength-basics/', start: '18:30', room: 'Studio B' },
		],
		wed: [
			{ title: 'Strength Basics', link: 'https://example.com/classes/strength-basics/', start: '18:30', room: 'Studio B' },
		],
		sat: [
			{ title: 'Morning Yoga', link: 'https://example.com/classes/morning-yoga/', start: '09:00', room: 'Outdoor deck' },
			{ title: 'Spin 45', link: 'https://example.com/classes/spin-45/', start: '10:30', room: '' },
		],
	};

	if ( ! select || ! list || ! settings ) {
		return;
	}

	function showMessage( text ) {
		const item = document.createElement( 'li' );
		item.textContent = text;
		list.replaceChildren( item );
	}

	function renderRows( rows ) {
		const items = rows.map( ( row ) => {
			const item = document.createElement( 'li' );

			const time = document.createElement( 'strong' );
			time.textContent = row.start + ' ';

			const link = document.createElement( 'a' );
			link.href = row.link;
			link.textContent = row.title;

			item.append( time, link );

			if ( row.room ) {
				const room = document.createElement( 'span' );
				room.textContent = ' (' + row.room + ')';
				item.append( room );
			}
			return item;
		} );
		list.replaceChildren( ...items );
	}

	async function load( day ) {
		showMessage( settings.loading );

		try {
			// The real script does: const response = await fetch( url ); const rows = await response.json();
			const rows = sampleRows[ day ] || [];
			if ( ! Array.isArray( rows ) || rows.length === 0 ) {
				showMessage( settings.empty );
				return;
			}
			renderRows( rows );
		} catch ( error ) {
			showMessage( settings.error );
		}
	}

	select.addEventListener( 'change', () => load( select.value ) );
	load( select.value );
}() );
````


<ul>
<li>The whole script is wrapped in a function that runs immediately, so its variables do not leak into the global scope.</li>
<li><code>window.harborSchedule</code> holds the REST URL and the translated messages. PHP provides it (next section). If anything is missing, the script stops quietly.</li>
<li><code>new URL( settings.url )</code> plus <code>searchParams.set()</code> adds <code>?day=mon</code> correctly, even on sites with plain permalinks where the REST URL already contains a <code>?</code>.</li>
<li><code>fetch()</code> requests the route; <code>response.ok</code> is false for 400 or 500 answers, and the <code>catch</code> shows a friendly error.</li>
<li><strong><code>textContent</code>, never <code>innerHTML</code>.</strong> Class titles and rooms are typed by staff. With <code>innerHTML</code>, a title like <code>&lt;img src=x onerror=...&gt;</code> would run as code in every visitor's browser (cross-site scripting). <code>textContent</code> always shows text as text.</li>
<li><code>list.replaceChildren( ...items )</code> removes the old rows and inserts the new ones in one step.</li>
</ul>

## 4 Enqueue only where needed, pass the URL, think about caching

wp-content/themes/harbor/inc/rest.php (add below)


````php
/**
 * Load the schedule filter only on the classes archive.
 */
function harbor_schedule_assets() {
	if ( ! is_post_type_archive( 'fitness_class' ) ) {
		return;
	}

	wp_enqueue_script(
		'harbor-schedule',
		get_theme_file_uri( 'assets/js/schedule-filter.js' ),
		array(),
		HARBOR_VERSION,
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);

	$settings = array(
		'url'     => rest_url( 'harbor/v1/schedule' ),
		'loading' => __( 'Loading...', 'harbor' ),
		'empty'   => __( 'No classes on this day.', 'harbor' ),
		'error'   => __( 'The timetable could not be loaded. Please refresh the page.', 'harbor' ),
	);
	wp_add_inline_script(
		'harbor-schedule',
		'window.harborSchedule = ' . wp_json_encode( $settings ) . ';',
		'before'
	);
}
add_action( 'wp_enqueue_scripts', 'harbor_schedule_assets' );
````


<ul>
<li><code>is_post_type_archive( 'fitness_class' )</code>: other pages do not download a script they do not use.</li>
<li>The last argument of <code>wp_enqueue_script()</code> as an array (<code>in_footer</code>, <code>strategy</code>) is the current form; <code>defer</code> lets the page render first.</li>
<li><code>rest_url( 'harbor/v1/schedule' )</code> builds the correct URL for this site, including sites in a subfolder. Never hardcode <code>/wp-json/</code>.</li>
<li><code>wp_add_inline_script( ..., 'before' )</code> prints a small script just before yours. <code>wp_json_encode()</code> turns the PHP array into safe JavaScript. <code>wp_localize_script()</code> is the older way to do the same; both work.</li>
</ul>

<blockquote>

<p><strong>Caching considerations</strong> Three layers can cache this route. (1) Your transient: rebuilt at most twice a day per day key, cleared when a class is saved. (2) The browser and any CDN or page-cache plugin in front of the site: a public GET route may be cached by them, so after editing a class you might need to purge that cache too. (3) Nonces: this route is public, so it needs no <code>X-WP-Nonce</code> header. Adding one to a cached page is a common bug, because the nonce in an old cached page expires.</p></blockquote>

## Build it on Harbor Fitness

<ol>
<li>Make sure at least three classes have schedule rows on different days, with start times and rooms.</li>
<li>Create <code>wp-content/themes/harbor/inc/rest.php</code> with <code>harbor_schedule_days()</code>, the route, the callback and the cache clearing from section 2.</li>
<li>Open <code>http://your-site.test/wp-json/harbor/v1/schedule?day=mon</code> in the browser (use your local domain). You see a JSON list of Monday's rows, sorted by start time.</li>
<li>Open <code>?day=funday</code> and then the URL without <code>?day</code>. Both return a 400 error with a message about the <code>day</code> parameter: your <code>args</code> are working.</li>
<li>Add the day selector and empty list to <code>archive-fitness_class.php</code> (section 3).</li>
<li>Create <code>wp-content/themes/harbor/assets/js/schedule-filter.js</code> and add <code>harbor_schedule_assets()</code> to <code>inc/rest.php</code>.</li>
<li>Visit <code>/classes/</code>. Today's classes appear; change the day and the list updates without a reload. In developer tools, the Network tab shows one request to <code>harbor/v1/schedule</code> per change.</li>
<li>Visit the home page and check the Network tab: <code>schedule-filter.js</code> is not loaded there.</li>
<li>Rename a class to <code>Yoga &lt;b&gt;Flow&lt;/b&gt;</code>, save, and reload <code>/classes/</code>. The tags appear as plain text in the list, not as bold. Rename it back.</li>
</ol>

<p><strong>On your own:</strong> add an optional <code>room</code> argument to the route (validated against <code>array_keys( harbor_rooms() )</code> from Lesson 21) and a second select on the page. Cache key: include both values, and clear all combinations when a class is saved (or switch to one transient holding the whole week and filter it in PHP).</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Create a WordPress REST endpoint harbor/v1/schedule that returns the class_schedule repeater rows for a given day, and JavaScript that shows them in #schedule-list when the day select changes.</p>

AI answer


````php
// functions.php
add_action( 'rest_api_init', function () {
	register_rest_route( 'harbor/v1', '/schedule', array(
		'methods'  => 'GET',
		'callback' => function ( $request ) {
			$day = $request['day'];
			$out = array();
			$classes = get_posts( array( 'post_type' => 'fitness_class', 'numberposts' => -1 ) );
			foreach ( $classes as $class ) {
				foreach ( get_field( 'class_schedule', $class->ID ) as $row ) {
					if ( $row['schedule_day'] == $day ) {
						$out[] = array(
							'title' => $class->post_title,
							'link'  => get_permalink( $class ),
							'start' => $row['schedule_start'],
							'room'  => $row['schedule_room'],
						);
					}
				}
			}
			return $out;
		},
	) );
} );
````

````js
// schedule.js (enqueued on every page)
document.getElementById( 'schedule-day' ).addEventListener( 'change', function ( e ) {
	fetch( '/wp-json/harbor/v1/schedule?day=' + e.target.value )
		.then( ( r ) => r.json() )
		.then( ( rows ) => {
			document.getElementById( 'schedule-list' ).innerHTML = rows
				.map( ( r ) => `<li>${ r.start } <a href="${ r.link }">${ r.title }</a> ${ r.room }</li>` )
				.join( '' );
		} );
} );
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>No permission_callback and no args.</strong> WordPress reports "doing it wrong" for a route without a permission callback. The <code>day</code> parameter is neither required nor validated, so any value (or none) runs the full loop.</li>
<li><strong>No empty check on the repeater.</strong> <code>get_field()</code> returns <code>null</code> or <code>false</code> for a class without rows, and <code>foreach</code> on that throws a PHP warning, which can break the JSON response.</li>
<li><strong>innerHTML with staff-entered text.</strong> Titles and rooms are inserted as HTML, so any HTML or script in them runs in visitors' browsers (cross-site scripting). Build elements and use <code>textContent</code>.</li>
<li><strong>Hardcoded /wp-json/ path and no error handling.</strong> It breaks on sites in a subfolder or with plain permalinks; use <code>rest_url()</code> passed from PHP. A failed request leaves the list silently stale.</li>
<li><strong>Loaded everywhere, never cached.</strong> On pages without <code>#schedule-day</code> the script throws an error (<code>null.addEventListener</code>). Every request loops every class with <code>numberposts =&gt; -1</code> and no cache.</li>
</ol>

<p><strong>Fixed version:</strong> the route and callback from section 2, the script from section 3 and the conditional enqueue from section 4. The key fixes in short:</p>
corrected (key lines)

````php
'permission_callback' => '__return_true',
'args'                => array(
	'day' => array(
		'required'          => true,
		'sanitize_callback' => 'sanitize_key',
		'validate_callback' => function ( $value ) {
			return in_array( $value, harbor_schedule_days(), true );
		},
	),
),

// In the callback: have_rows() instead of foreach on get_field().
while ( have_rows( 'class_schedule', $class_id ) ) {
	the_row();
	// ...
}

// In JavaScript: text, not HTML.
link.textContent = row.title;
````

</details>

## Common mistakes

<ul>
<li><b>Using innerHTML for convenience.</b> Template strings with <code>innerHTML</code> look tidy and are the most common XSS hole in AI-written JavaScript. Use <code>createElement</code> and <code>textContent</code>.</li>
<li><b>Skipping permission_callback "because it is public".</b> Write <code>'__return_true'</code> on purpose, so the next developer sees the route is public by design.</li>
<li><b>Returning too much.</b> Returning whole post objects or all fields exposes data you did not mean to publish. Return only the keys the script uses.</li>
<li><b>Forgetting cache layers.</b> You cleared the transient but a CDN still serves the old JSON. Know which caches sit in front of your site.</li>
</ul>

## Self-check

<details><summary>When would you use "Show in REST API" on a field group instead of a custom route?</summary>
When an app, a headless front end or the block editor needs the fields of a post through the standard <code>/wp/v2/</code> endpoints. For one specific, filtered answer (Monday's classes) a custom route is smaller, faster and exposes only what you choose.
</details>

<details><summary>What do validate_callback and sanitize_callback do, and when do they run?</summary>
Both run before your route callback. The validate callback rejects a bad value (the client gets a 400 error and your code never runs). The sanitize callback cleans an accepted value. Together they mean your callback only sees a day from the fixed list.
</details>

<details><summary>Why textContent instead of innerHTML?</summary>
<code>textContent</code> inserts text; the browser never treats it as HTML. <code>innerHTML</code> parses the string as HTML, so any markup or event handler in staff-entered data would run in visitors' browsers.
</details>

<details><summary>Why pass the REST URL from PHP instead of writing /wp-json/ in the script?</summary>
<code>rest_url()</code> knows the real address: a site in a subfolder, a different domain, or plain permalinks (<code>?rest_route=</code>). A hardcoded path breaks on those sites.
</details>

## Tasks

<ul>
<li>
Create <code>inc/rest.php</code>; <code>/wp-json/harbor/v1/schedule?day=mon</code> returns sorted JSON and <code>?day=funday</code> returns a 400 error.
</li>
<li>
Write <code>schedule-filter.js</code> using <code>fetch</code> and <code>textContent</code>; the list updates when the day changes.
</li>
<li>
Enqueue the script only on <code>/classes/</code> and pass the URL with <code>wp_add_inline_script()</code>.
</li>
<li>
Prove that HTML in a class title is shown as text, not rendered.
</li>
<li>
Add the optional room filter on your own.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> The classes archive shows a timetable that changes by day without a reload, the route rejects invalid input, the script loads only on that page, and you can explain why the code uses <code>textContent</code>, <code>permission_callback</code> and <code>rest_url()</code>.</p></blockquote>

I finished Lesson 23
