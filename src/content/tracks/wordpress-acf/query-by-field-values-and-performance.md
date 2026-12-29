---
title: "Query by field values, and performance"
description: "Show only upcoming events and featured trainers, using queries that stay fast as the site grows."
order: 20
section: "Phase 4: Production skills"
minutes: 20
level: "Advanced"
---

<em>40 min &middot; Learn</em> <b>meta_query and pre_get_posts</b> How WordPress filters posts by custom field values, and where to change the main query.

<em>45 min &middot; Guided</em> <b>Build the events archive</b> <code>inc/queries.php</code> and <code>archive-event.php</code>.

<em>35 min &middot; Alone</em> <b>Featured trainers, cached</b> A cached helper for the front page.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Spot date, escaping and query mistakes.

<strong>You know this from HTML, CSS and JS</strong>

<p>To filter cards with JavaScript you load them all and hide some. A <code>meta_query</code> filters in the database, so only the matching items are ever sent. You know how to read the Network panel for a slow page; here the cost is database queries, and the Query Monitor plugin is your developer tools for the server.</p>

<strong>You know this from Elementor</strong>

<p>In the Elementor Pro Posts widget or Loop Grid you open the <strong>Query</strong> section and pick a source, include and exclude rules, and an order. There is no option there for "only events whose date field is in the future". Elementor Pro solves that with a <strong>Query ID</strong>: a developer writes PHP that changes the query. What you write in this lesson is exactly that PHP, except you apply it to WordPress's own archive page instead of a widget.</p>

## Learn

## 1 How custom fields are stored, and meta\_query

<p>ACF saves each field value as a row in the <code>wp_postmeta</code> table: a post ID, a <strong>meta key</strong> (the field name, for example <code>event_date</code>) and a <strong>meta value</strong> (always stored as text). A <strong>meta query</strong> is a <code>WP_Query</code> argument that tells WordPress "only give me posts whose meta row matches this rule".</p>

<p>Each rule is an array with up to four keys:</p>

<table>
<thead><tr><th>Key</th><th>Meaning</th><th>Harbor example</th></tr></thead>
<tbody>
<tr><td><code>key</code></td><td>The field name.</td><td><code>'trainer_featured'</code></td></tr>
<tr><td><code>value</code></td><td>What to compare against.</td><td><code>'1'</code></td></tr>
<tr><td><code>compare</code></td><td>The operator. Default <code>=</code>. Others: <code>!=</code>, <code>&gt;</code>, <code>&gt;=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>LIKE</code>, <code>IN</code>, <code>BETWEEN</code>, <code>EXISTS</code>, <code>NOT EXISTS</code> and their <code>NOT</code> forms.</td><td><code>'&gt;='</code></td></tr>
<tr><td><code>type</code></td><td>How the database should read the text before comparing. Default <code>CHAR</code> (text). Others include <code>NUMERIC</code>, <code>DATE</code>, <code>DECIMAL</code>.</td><td><code>'NUMERIC'</code></td></tr>
</tbody>
</table>

<p>A True/False field saves <code>1</code> or <code>0</code>. So "featured trainers" is a simple equality rule:</p>

wp-content/themes/harbor/front-page.php (excerpt)


````php
<?php
$harbor_trainers = new WP_Query(
	array(
		'post_type'      => 'trainer',
		'posts_per_page' => 3,
		'no_found_rows'  => true,
		'meta_query'     => array(
			array(
				'key'     => 'trainer_featured',
				'value'   => '1',
				'compare' => '=',
			),
		),
	)
);

if ( $harbor_trainers->have_posts() ) {
	echo '<ul class="trainer-list">';
	while ( $harbor_trainers->have_posts() ) {
		$harbor_trainers->the_post();
		echo '<li><a href="' . esc_url( get_permalink() ) . '">' . esc_html( get_the_title() ) . '</a></li>';
	}
	echo '</ul>';
	wp_reset_postdata();
}
````


<p><strong>What this prints.</strong> Three featured trainers as a list of links. Edit the HTML or CSS and the preview follows.</p>


````html
<ul class="trainer-list">
	<li><a href="https://example.com/trainers/maya-lopez/">Maya Lopez</a></li>
	<li><a href="https://example.com/trainers/sam-okafor/">Sam Okafor</a></li>
	<li><a href="https://example.com/trainers/lena-fischer/">Lena Fischer</a></li>
</ul>
````



````text
.trainer-list {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
	margin: 24px 16px;
	padding: 0;
	list-style: none;
}

.trainer-list a {
	display: block;
	padding: 10px 18px;
	border: 1px solid #e3e8ee;
	border-radius: 8px;
	background: var(--soft);
	color: var(--ink);
	font-weight: 700;
	text-decoration: none;
}

.trainer-list a:hover {
	border-color: var(--brand);
	color: var(--brand);
}
````


<ul>
<li><code>new WP_Query( ... )</code> runs a <strong>secondary query</strong>: an extra list of posts next to the page's own content.</li>
<li><code>'no_found_rows' =&gt; true</code> tells WordPress not to count all matching posts. You only need three and no pagination, so counting is wasted work.</li>
<li><code>'meta_query' =&gt; array( array( ... ) )</code>: the outer array can hold several rules (with <code>'relation' =&gt; 'AND'</code> or <code>'OR'</code>); here there is one.</li>
<li><code>$harbor_trainers-&gt;the_post()</code> moves the global <code>$post</code> to each trainer, so <code>get_permalink()</code> and <code>get_the_title()</code> work.</li>
<li><code>wp_reset_postdata()</code> puts the global <code>$post</code> back to the page. Without it, anything after this loop thinks it is on the last trainer.</li>
</ul>

## 2 Dates: compare Ymd, and change the main query with pre\_get\_posts

<p>The Date Picker field always <strong>saves</strong> the date as <code>Ymd</code>, for example <code>20261231</code>, whatever display format you chose. That format has a useful property: a later date is always a bigger number. So "upcoming" means <code>event_date &gt;= today's date in Ymd</code>, compared as numbers.</p>

<p>For the events archive (<code>/events/</code>) WordPress already runs a query: the <strong>main query</strong>. Do not throw it away and run a second one in the template. Instead, change it before it runs with the <code>pre_get_posts</code> action. This keeps pagination, the page title and the "nothing found" logic working.</p>

wp-content/themes/harbor/inc/queries.php


````php
<?php
/**
 * Query changes and query helpers.
 *
 * @package Harbor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Events archive: only upcoming events, soonest first.
 *
 * @param WP_Query $query The query WordPress is about to run.
 */
function harbor_event_archive_query( $query ) {
	if ( is_admin() || ! $query->is_main_query() ) {
		return;
	}
	if ( ! $query->is_post_type_archive( 'event' ) ) {
		return;
	}

	$query->set( 'meta_key', 'event_date' );
	$query->set( 'orderby', 'meta_value_num' );
	$query->set( 'order', 'ASC' );
	$query->set(
		'meta_query',
		array(
			array(
				'key'     => 'event_date',
				'value'   => wp_date( 'Ymd' ),
				'compare' => '>=',
				'type'    => 'NUMERIC',
			),
		)
	);
}
add_action( 'pre_get_posts', 'harbor_event_archive_query' );
````


<ul>
<li><code>pre_get_posts</code> runs for <em>every</em> query on every page, including admin lists and widgets. The three checks make sure you only touch the right one.</li>
<li><code>is_admin()</code>: leave the admin <strong>Events</strong> list alone, so staff still see past events there.</li>
<li><code>! $query-&gt;is_main_query()</code>: leave secondary queries (menus, widgets, your own <code>WP_Query</code>) alone.</li>
<li><code>$query-&gt;is_post_type_archive( 'event' )</code>: only the <code>/events/</code> page. Ask the <code>$query</code> object, not the global <code>is_post_type_archive()</code>, because the global one describes the main query, which may not be the one in your hands.</li>
<li><code>meta_key</code> plus <code>orderby =&gt; meta_value_num</code> sorts by the date as a number. <code>meta_value</code> (text sort) would also work for 8-digit dates, but the numeric sort says what you mean.</li>
<li><code>wp_date( 'Ymd' )</code> gives today's date in the <strong>site's time zone</strong> (Settings &rsaquo; General). PHP's plain <code>date()</code> uses UTC on WordPress, which can be a day off near midnight.</li>
</ul>

<blockquote>

<p><strong>Alternative</strong> <code>WP_Query</code> also accepts a <em>named</em> clause, for example <code>'meta_query' =&gt; array( 'upcoming' =&gt; array( ... ) )</code> with <code>'orderby' =&gt; array( 'upcoming' =&gt; 'ASC' )</code>. Useful when you sort by several fields.</p></blockquote>

## 3 Why some field queries are slow or awkward

<p>The meta table is built to answer "what are the fields of post 42?" quickly. It is not built to answer "which posts have this value?". Simple equality and date rules on one key are fine for a gym site with hundreds of posts. These two cases are different:</p>

<ul>
<li><strong>Repeater sub fields.</strong> A repeater row is not stored under its sub field name. <code>class_schedule</code> row 0's day is stored with the meta key <code>class_schedule_0_schedule_day</code>, row 1's under <code>class_schedule_1_schedule_day</code>, and so on. To find "classes on Monday" you need a <code>LIKE</code> on the meta <em>key</em> plus a <code>posts_where</code> filter. It works, but it is fragile and cannot use database indexes well.</li>
<li><strong>Relationship fields.</strong> <code>class_trainers</code> is saved as one serialized PHP array, for example <code>a:2:{i:0;s:2:"12";i:1;s:2:"15";}</code>. Finding "classes taught by trainer 12" needs <code>'compare' =&gt; 'LIKE', 'value' =&gt; '"12"'</code>. The database must read every value as text. It is slow on big tables and easy to get wrong (without the quotes, <code>12</code> also matches <code>112</code>).</li>
</ul>

<p>Better options: query from the other side (load the class, read its <code>class_trainers</code> IDs), loop over a small set of posts in PHP and cache the result (Lesson 23 does this), or use a taxonomy when the value is really a category.</p>

## 4 Performance basics and caching with transients

<table>
<thead><tr><th>Argument or habit</th><th>What it saves</th><th>Use it when</th></tr></thead>
<tbody>
<tr><td><code>'no_found_rows' =&gt; true</code></td><td>The extra count of all matches.</td><td>No pagination: front-page lists, widgets, REST helpers.</td></tr>
<tr><td><code>'fields' =&gt; 'ids'</code></td><td>Returns only post IDs instead of full post objects.</td><td>You only need IDs (to pass on, to cache, to count).</td></tr>
<tr><td><code>'update_post_meta_cache' =&gt; false</code></td><td>Skips preloading all fields of the found posts.</td><td>You will not read any fields of these posts.</td></tr>
<tr><td><code>'update_post_term_cache' =&gt; false</code></td><td>Skips preloading taxonomy terms.</td><td>You will not show categories or class types.</td></tr>
<tr><td>No <code>WP_Query</code> inside a loop</td><td>One query per item. With 300 posts that is 300 extra queries per page view.</td><td>Always. Collect IDs first and run one query with <code>post__in</code>, or read fields of posts you already have.</td></tr>
</tbody>
</table>

<p>A <strong>transient</strong> is a value WordPress stores for a limited time (in the options table, or in a memory cache like Redis if the host has one). Use it for a result that is expensive to build and changes rarely. You must also <strong>clear</strong> it when the data changes.</p>

wp-content/themes/harbor/inc/queries.php (add below)


````php
/**
 * IDs of the next upcoming events (up to 6), cached.
 *
 * @return int[]
 */
function harbor_get_upcoming_event_ids() {
	$ids = get_transient( 'harbor_upcoming_events' );
	if ( false !== $ids ) {
		return $ids;
	}

	$query = new WP_Query(
		array(
			'post_type'              => 'event',
			'post_status'            => 'publish',
			'posts_per_page'         => 6,
			'fields'                 => 'ids',
			'no_found_rows'          => true,
			'update_post_term_cache' => false,
			'meta_key'               => 'event_date',
			'orderby'                => 'meta_value_num',
			'order'                  => 'ASC',
			'meta_query'             => array(
				array(
					'key'     => 'event_date',
					'value'   => wp_date( 'Ymd' ),
					'compare' => '>=',
					'type'    => 'NUMERIC',
				),
			),
		)
	);

	$ids = $query->posts;
	set_transient( 'harbor_upcoming_events', $ids, 6 * HOUR_IN_SECONDS );
	return $ids;
}

/**
 * Forget the cached list whenever an event is saved.
 */
function harbor_clear_event_cache() {
	delete_transient( 'harbor_upcoming_events' );
}
add_action( 'save_post_event', 'harbor_clear_event_cache' );
````


<ul>
<li><code>get_transient()</code> returns <code>false</code> when nothing is stored or it expired. Compare with <code>false !==</code>, because an empty array (no events) is a valid cached answer.</li>
<li><code>'post_status' =&gt; 'publish'</code>: without it, a query run by a logged-in administrator also returns private events. A cached result is shared by everyone, so never let it depend on who was logged in when it was built.</li>
<li><code>6 * HOUR_IN_SECONDS</code>: the cache expires after six hours even if nobody edits an event. That matters here, because "upcoming" changes every day without any edit.</li>
<li><code>save_post_event</code> is the <code>save_post</code> action limited to the <code>event</code> post type. It also fires when an event is moved to the trash.</li>
</ul>

<blockquote>

<p><strong>Watch out</strong> Do not cache output that depends on the visitor (logged-in name, cart) in one shared transient. Everyone would see the first visitor's version.</p></blockquote>

## Build it on Harbor Fitness

<ol>
<li>In <strong>Events &rsaquo; All Events</strong>, make sure you have at least two past events and three future events, each with an <code>event_date</code>.</li>
<li>Create <code>wp-content/themes/harbor/inc/queries.php</code> and type the <code>harbor_event_archive_query()</code> function from section 2. <code>functions.php</code> loads it automatically.</li>
<li>Create <code>wp-content/themes/harbor/archive-event.php</code>. Copy the structure of <code>index.php</code> (header, <code>if ( have_posts() )</code>, the loop, <code>the_posts_pagination()</code>, footer).</li>
<li>Inside the loop, read the fields and check each one before printing: <code>$date = get_field( 'event_date' );</code>, <code>$location = get_field( 'event_location' );</code>, <code>$price = get_field( 'event_price' );</code>, <code>$link = get_field( 'event_link' );</code>.</li>
<li>Turn the stored date into a readable one: <code>$date_obj = DateTimeImmutable::createFromFormat( '!Ymd', $date, wp_timezone() );</code> then print <code>esc_html( wp_date( get_option( 'date_format' ), $date_obj-&gt;getTimestamp() ) )</code>. Check that <code>$date_obj</code> is not <code>false</code> first.</li>
<li>Print the price with <code>esc_html()</code>; show "Free" when it is <code>0</code> or empty. Print the location with <code>esc_html()</code>.</li>
<li><code>event_link</code> is a Link field that returns an array. Print it only when <code>! empty( $link['url'] )</code>: <code>esc_url( $link['url'] )</code> for <code>href</code>, <code>esc_attr( $link['target'] )</code> for <code>target</code> (only if set), and <code>esc_html( $link['title'] )</code> as the text (fall back to "Book now").</li>
<li>In the "nothing found" branch, print <code>esc_html_e( 'No upcoming events right now.', 'harbor' )</code>.</li>
<li>Visit <code>/events/</code>. Only future events appear, soonest first. Visit <strong>Events &rsaquo; All Events</strong> in the admin: past events are still listed there (your <code>is_admin()</code> check).</li>
<li>Add the <code>harbor_get_upcoming_event_ids()</code> helper and its cache-clearing hook from section 4. To test it, temporarily add <code>&lt;?php var_dump( harbor_get_upcoming_event_ids() ); ?&gt;</code> to <code>front-page.php</code> and reload the home page. Change one event's date to the past, save and reload: its ID is gone from the list. Remove the <code>var_dump</code> line.</li>
</ol>

<p><strong>On your own:</strong> on <code>front-page.php</code>, show three featured trainers (section 1) and the next three events using <code>array_slice( harbor_get_upcoming_event_ids(), 0, 3 )</code>. For the events, loop over the IDs and read fields with <code>get_field( 'event_date', $event_id )</code>; do not run a query per event. Then install the Query Monitor plugin and compare the number of database queries before and after the transient is filled.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Write archive-event.php for my "event" custom post type. Only show upcoming events sorted by date. The date is an ACF date picker field called event_date. Also show event_location and the booking link event_link.</p>

AI answer


````php
<?php get_header(); ?>
<?php
$events = new WP_Query( array(
	'post_type'  => 'event',
	'meta_query' => array(
		array(
			'key'     => 'event_date',
			'value'   => date( 'Y-m-d' ),
			'compare' => '>=',
		),
	),
	'orderby'    => 'meta_value',
	'order'      => 'ASC',
) );
while ( $events->have_posts() ) : $events->the_post(); ?>
	<h2><?php the_title(); ?></h2>
	<p><?php the_field( 'event_date' ); ?> at <?php echo get_field( 'event_location' ); ?></p>
	<a href="<?php echo get_field( 'event_link' ); ?>">Book now</a>
<?php endwhile; ?>
<?php get_footer(); ?>
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Wrong date format.</strong> The field stores <code>20261015</code>, the query compares against <code>2026-10-15</code> as text. Text comparison goes character by character, so after "2026" the digit <code>1</code> beats the dash and every 2026 event passes, including past ones. Use <code>wp_date( 'Ymd' )</code> with <code>'type' =&gt; 'NUMERIC'</code>. Plain <code>date()</code> is also in UTC, not the site's time zone.</li>
<li><strong>Second query on an archive.</strong> WordPress already ran the main query for <code>/events/</code> (with past events and pagination). This template ignores it and runs another one: double work, and pagination links no longer match the list. Change the main query in <code>pre_get_posts</code> instead.</li>
<li><strong>Link array printed as a string.</strong> <code>event_link</code> is a Link field that returns an array. <code>echo</code> prints "Array" and a PHP notice. Read <code>$link['url']</code> and check it is not empty.</li>
<li><strong>No escaping.</strong> <code>echo get_field( 'event_location' )</code> and the URL are printed raw. Use <code>esc_html()</code> and <code>esc_url()</code>.</li>
<li><strong>No empty state and no reset.</strong> With no upcoming events the page is blank, and there is no <code>wp_reset_postdata()</code> after the custom loop.</li>
</ol>

<p><strong>Fixed version</strong> (with <code>harbor_event_archive_query()</code> from this lesson in <code>inc/queries.php</code>):</p>
corrected: archive-event.php

````php
<?php
/**
 * Events archive. The query is changed in inc/queries.php.
 *
 * @package Harbor
 */

get_header();
?>
<div class="wrap">
	<h1><?php esc_html_e( 'Upcoming events', 'harbor' ); ?></h1>
	<?php if ( have_posts() ) : ?>
		<?php
		while ( have_posts() ) :
			the_post();
			$date     = get_field( 'event_date' );
			$date_obj = $date ? DateTimeImmutable::createFromFormat( '!Ymd', $date, wp_timezone() ) : false;
			$location = get_field( 'event_location' );
			$link     = get_field( 'event_link' );
			?>
			<article <?php post_class( 'event-card' ); ?>>
				<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
				<?php if ( $date_obj ) : ?>
					<p class="event-date"><?php echo esc_html( wp_date( get_option( 'date_format' ), $date_obj->getTimestamp() ) ); ?></p>
				<?php endif; ?>
				<?php if ( $location ) : ?>
					<p class="event-location"><?php echo esc_html( $location ); ?></p>
				<?php endif; ?>
				<?php if ( ! empty( $link['url'] ) ) : ?>
					<a class="button" href="<?php echo esc_url( $link['url'] ); ?>"<?php echo ! empty( $link['target'] ) ? ' target="' . esc_attr( $link['target'] ) . '" rel="noopener"' : ''; ?>>
						<?php echo esc_html( $link['title'] ? $link['title'] : __( 'Book now', 'harbor' ) ); ?>
					</a>
				<?php endif; ?>
			</article>
		<?php endwhile; ?>
		<?php the_posts_pagination(); ?>
	<?php else : ?>
		<p><?php esc_html_e( 'No upcoming events right now.', 'harbor' ); ?></p>
	<?php endif; ?>
</div>
<?php
get_footer();
````


<p><strong>What this prints.</strong> Three upcoming events: one with a full booking link, one whose link has no title, one with no location and no link. Edit the HTML or CSS and the preview follows.</p>

````html
<div class="wrap">
	<h1>Upcoming events</h1>
	<article class="event-card post-41 event type-event status-publish hentry">
		<h2><a href="https://example.com/events/mobility-workshop/">Mobility workshop</a></h2>
		<p class="event-date">November 21, 2026</p>
		<p class="event-location">Studio A</p>
		<a class="button" href="https://example.com/book/mobility-workshop/" target="_blank" rel="noopener">
			Book your place
		</a>
	</article>
	<article class="event-card post-42 event type-event status-publish hentry">
		<h2><a href="https://example.com/events/nutrition-basics/">Nutrition basics</a></h2>
		<p class="event-date">December 5, 2026</p>
		<p class="event-location">Studio B</p>
		<a class="button" href="https://example.com/book/nutrition-basics/">
			Book now
		</a>
	</article>
	<article class="event-card post-43 event type-event status-publish hentry">
		<h2><a href="https://example.com/events/winter-open-day/">Winter open day</a></h2>
		<p class="event-date">January 16, 2027</p>
	</article>
</div>
````


````text
h1 {
	margin: 32px 0 20px;
	font-size: clamp(1.8rem, 4vw, 2.6rem);
	line-height: 1.1;
}

.event-card {
	padding: 20px 0;
	border-top: 1px solid #e3e8ee;
}

.event-card h2 {
	margin: 0 0 4px;
	font-size: 1.25rem;
}

.event-card h2 a {
	color: var(--ink);
	text-decoration: none;
}

.event-date {
	margin: 0;
	color: var(--brand);
	font-weight: 700;
}

.event-location {
	margin: 0;
	color: var(--muted);
}

.button {
	display: inline-block;
	margin-top: 12px;
	padding: 8px 16px;
	border-radius: 8px;
	background: var(--brand);
	color: #fff;
	font-weight: 700;
	text-decoration: none;
}
````


<p>This version uses the main query, so there is nothing to reset. The price is left out to keep it short; add it as in the build steps.</p>
</details>

## Debug it

Find the cause before you open the answer.

**What you see:** Future events are missing from the “coming up” list.

````php
$today = wp_date( 'd/m/Y' );
$event = '20270105'; // how ACF stores a date picker value
echo $event >= $today ? 'listed' : 'missing';
````

<details><summary>Show the fix</summary>

ACF stores dates as `Ymd`, which sorts correctly as text. Compare in the same format, also in `meta_query`.

````php
$today = wp_date( 'Ymd' );
$event = '20270105'; // how ACF stores a date picker value
echo $event >= $today ? 'listed' : 'missing';
````

</details>

## Common mistakes

<ul>
<li><b>Missing the three checks in pre_get_posts.</b> Without <code>is_admin()</code> and <code>is_main_query()</code>, the change leaks into the admin list and into every widget and menu query. Past events "disappear" from the admin.</li>
<li><b>Comparing dates in the wrong format.</b> Date Picker always saves <code>Ymd</code>. The display or return format you set in the field does not change what is stored.</li>
<li><b>A query inside a loop.</b> "For each class, run a WP_Query for its trainers" multiplies queries by the number of classes. Collect IDs and query once, or read fields you already have.</li>
<li><b>A transient that is never cleared.</b> Editors change an event and nothing updates for hours. Every cache needs a clearing hook and a sensible expiry.</li>
</ul>

## Self-check

<details><summary>Why use pre_get_posts for the events archive instead of a new WP_Query in archive-event.php?</summary>
WordPress runs the main query for the archive before the template loads. Changing it in <code>pre_get_posts</code> means one query instead of two, and pagination, the archive title and the "nothing found" branch all match the filtered list.
</details>

<details><summary>Why does comparing event_date with a number work for "upcoming"?</summary>
The date is stored as <code>Ymd</code> (year, then month, then day, with leading zeros). In that format a later date is always a larger number, so <code>&gt;=</code> today's <code>Ymd</code> with type <code>NUMERIC</code> selects today and the future.
</details>

<details><summary>Why is querying "classes taught by trainer 12" through class_trainers slow and risky?</summary>
The relationship value is one serialized string per class. The query needs <code>LIKE '%"12"%'</code>, which the database cannot answer with an index, so it scans every value. Without the quotes it also matches 112 or 120.
</details>

<details><summary>When would you set update_post_meta_cache to false?</summary>
When you will not read any custom fields of the posts the query returns, for example when you only need titles and links, or only IDs. Otherwise leave it on: it loads all fields in one query instead of one query per <code>get_field()</code> call.
</details>

## Tasks

<ul>
<li>
Create <code>inc/queries.php</code> with <code>harbor_event_archive_query()</code>; <code>/events/</code> shows only future events, soonest first.
</li>
<li>
Build <code>archive-event.php</code> with date, location, price and booking link, all escaped and checked for empty values.
</li>
<li>
Show three featured trainers on the front page with a meta query on <code>trainer_featured</code>.
</li>
<li>
Add the cached <code>harbor_get_upcoming_event_ids()</code> helper and prove (with Query Monitor) that the second page load runs fewer queries.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> Past events never appear on <code>/events/</code> but still appear in the admin, editing an event updates the front page immediately, and you can explain without notes why repeater and relationship values are hard to query.</p></blockquote>

I finished Lesson 20
