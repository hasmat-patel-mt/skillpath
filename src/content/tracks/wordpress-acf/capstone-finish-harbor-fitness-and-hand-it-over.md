---
title: "Capstone: finish Harbor Fitness and hand it over"
description: "Complete every part of the brief, score your own work honestly, and write the document an editor needs."
order: 26
section: "Phase 5: Ship it"
minutes: 16
level: "Advanced"
---

<em>30 min &middot; Learn</em> <b>Checklist and rubric</b> What finished means, and how it is scored.

<em>60 min &middot; Guided</em> <b>Finish and audit</b> Close the gaps, run the content audit, score.

<em>45 min &middot; Alone</em> <b>Handover document</b> Write it for an editor who never saw the code.

<em>25 min &middot; Check</em> <b>Explain it out loud</b> Eight questions without notes or AI.

<strong>You know this from HTML, CSS and JS</strong>

<p>You have handed over a static build with a README and a style guide. A WordPress hand-over adds a guide for the people who edit the content: for each task, which screen and which field. Writing it is also the last test of your field design, because anything hard to explain is hard to use.</p>

<strong>You know this from Elementor</strong>

<p>When you hand over an Elementor site, you probably record a short video: "this is the header template, edit the phone number here, do not touch this section". A handover for a custom-fields theme is the same idea, and often easier for the client: there are no layouts to break. The editor fills in fields with labels and instructions you wrote, and the theme decides how it looks. What is new is that you also hand over code, so someone else (or you in a year) must be able to read and deploy it.</p>

## Learn

## 1 The finished checklist

<p>Harbor Fitness is finished when every line of the brief works on <strong>staging</strong>, not only on your laptop:</p>

<ul>
<li><strong>Post types and taxonomy:</strong> <code>trainer</code>, <code>fitness_class</code>, <code>event</code>, <code>testimonial</code>, <code>enquiry</code> and <code>class_type</code> (Yoga, Strength, Cardio) are registered in <code>inc/post-types.php</code>.</li>
<li><strong>Fields:</strong> all field groups from the spec exist in <code>acf-json/</code> with the agreed names and keys, labels and instructions.</li>
<li><strong>Templates:</strong> <code>single-trainer.php</code>, <code>archive-trainer.php</code>, <code>single-fitness_class.php</code>, <code>archive-fitness_class.php</code>, <code>archive-event.php</code> work with empty fields too.</li>
<li><strong>Schedule:</strong> the <code>class_schedule</code> repeater shows day, start time and room on each class.</li>
<li><strong>Options:</strong> Theme Settings (<code>theme-general-settings</code>) feeds the header, footer, social links and announcement bar.</li>
<li><strong>Landing page:</strong> <code>page-template/landing.php</code> renders all six <code>page_sections</code> layouts from <code>template-parts/sections/</code>.</li>
<li><strong>Blocks:</strong> <code>harbor/hero</code>, <code>harbor/cta</code>, <code>harbor/pricing</code>, <code>harbor/trainer-grid</code>, <code>harbor/testimonial</code> work in the editor preview and on the front end.</li>
<li><strong>Events:</strong> the archive shows only upcoming events, sorted by <code>event_date</code>.</li>
<li><strong>Enquiry form:</strong> <code>page-template/enquiry.php</code> saves pending <code>enquiry</code> posts and validates the fields.</li>
<li><strong>REST filter:</strong> the schedule filter from <code>inc/rest.php</code> and <code>assets/js/schedule-filter.js</code> works without page reloads, rejects an invalid <code>day</code>, returns only title, link, start and room, and the script prints them with <code>textContent</code>.</li>
</ul>

<p>A small audit script finds content problems the templates must survive. Keep it in the folder above the site root, like the migration script, and run it on staging with <code>wp eval-file ../audit-harbor.php</code>:</p>

audit-harbor.php (outside the theme)


````php
<?php
/**
 * Lists trainers and classes with missing important fields.
 * Run with: wp eval-file ../audit-harbor.php
 */

if ( ! function_exists( 'get_field' ) ) {
	WP_CLI::error( 'ACF PRO or SCF is not active.' );
}

$checks = array(
	'trainer'       => array( 'trainer_role', 'trainer_photo' ),
	'fitness_class' => array( 'class_intro', 'class_level', 'class_image' ),
);

foreach ( $checks as $post_type => $field_names ) {
	$ids = get_posts(
		array(
			'post_type'      => $post_type,
			'post_status'    => 'publish',
			'posts_per_page' => -1,
			'fields'         => 'ids',
		)
	);
	foreach ( $ids as $id ) {
		foreach ( $field_names as $field_name ) {
			if ( empty( get_field( $field_name, $id ) ) ) {
				WP_CLI::warning( sprintf( '%s %d (%s): %s is empty', $post_type, $id, get_the_title( $id ), $field_name ) );
			}
		}
	}
}
WP_CLI::success( 'Audit finished.' );
````


<p>Each warning is a test case: open that trainer or class on the front end and check the template does not print an empty heading, a broken image or a PHP warning.</p>

## 2 The scoring rubric

<p>Score yourself honestly, or better, ask another learner or a developer to score you. 80 or more is ready for a client.</p>

<table>
<thead><tr><th>Criterion</th><th>Points</th><th>What full points looks like</th></tr></thead>
<tbody>
<tr><td>Safe output</td><td>20</td><td>Every value escaped at output with the right function; images through <code>wp_get_attachment_image()</code>; empty checks everywhere; nonce and capability checks on anything that saves; no secrets in code.</td></tr>
<tr><td>Field design</td><td>15</td><td>Names and keys follow the spec; right field types and return formats; required fields, defaults and instructions set; no field renamed after content existed without a migration.</td></tr>
<tr><td>Code structure</td><td>15</td><td>Logic in <code>inc/</code>, markup in templates and <code>template-parts/</code>; <code>harbor_</code> prefix and <code>harbor</code> text domain; engine functions guarded; no duplicated query code.</td></tr>
<tr><td>Editor experience</td><td>15</td><td>Clear labels and instructions; logical field order and tabs; block previews work; an editor can add a trainer, a class and a landing page without help.</td></tr>
<tr><td>Performance</td><td>10</td><td>No queries inside loops where one query would do; <code>no_found_rows</code> where there is no pagination; <code>wp_reset_postdata()</code> after every custom loop; images use proper sizes.</td></tr>
<tr><td>Accessibility</td><td>10</td><td>Images have alt text (from the media library); headings in order; links and buttons have clear text; the enquiry form has labels and visible errors; works with a keyboard.</td></tr>
<tr><td>Documentation</td><td>10</td><td>Theme <code>README.md</code> for developers (setup, engine, deploy) and a handover document for editors.</td></tr>
<tr><td>Git</td><td>5</td><td>Small commits with clear messages; <code>acf-json/</code> committed; <code>.gitignore</code> in place; no secrets in the history.</td></tr>
</tbody>
</table>

Total possible
<strong>100 points</strong>
Below 60: fix safe output and field design first. Those two are where real sites break.

## 3 The handover document for editors

<p>Editors do not read code. Write for someone who knows WordPress menus but has never seen Harbor. Short sections, one task each, with screenshots.</p>

<p>Decide the roles before you write the guide: give day-to-day staff the Editor role and one trusted person Administrator. Harbor's Theme Settings page is registered with the capability <code>manage_options</code>, so only Administrators see it. If editors must change the phone number, register the options page with <code>'capability' =&gt; 'edit_pages'</code> instead of <code>manage_options</code>.</p>

<p>A good outline:</p>

docs/handover-harbor-fitness.md (outline)


````text
# Harbor Fitness: editor guide

## 1. What is where
- Trainers, Classes, Events, Testimonials: one menu item each.
- Theme Settings: phone, email, address, social links, footer text,
  announcement bar. Changes show on every page.
  Theme Settings is visible to Administrators only. Staff with the
  Editor role manage Trainers, Classes, Events, Testimonials, Pages
  and Enquiries.
- Enquiries: messages from the class enquiry form (status: Pending).

## 2. Field groups explained
- Trainer details: role (required), photo, bio, specialties,
  years of experience, Instagram link, "Featured" (shows on the home page).
- Class details and Class schedule: one row per weekly session
  (day, start time, room).
- Event details: date, location, price, booking link.
  Past events disappear from the site automatically.
- Page sections: building blocks of a landing page.

## 3. How to add a trainer
## 4. How to add a class and its schedule
## 5. How to build a landing page
## 6. How to use the Harbor blocks
## 7. What not to do
- Do not change anything under ACF (or Custom Fields) > Field Groups.
- Upload photos at least 1200 px wide; fill in the alt text.

## Screenshots
01-trainer-edit-screen.png
02-class-schedule-rows.png
03-site-settings.png
04-landing-page-sections.png
05-blocks-inserter.png
06-enquiries-list.png
````


<p>Each "How to" section is numbered steps with the exact menu path and one screenshot. Test it: give the document to someone who has not seen the site and watch them add a trainer without your help. Every question they ask is a missing sentence.</p>

## 4 The AI workflow, done right

<p>You started this course able to finish projects with AI but not to judge the result. The goal is not to stop using AI. It is to stay the developer:</p>

<ol>
<li><strong>Plan the data model yourself.</strong> Post types, field names, keys and return formats are decisions with long consequences (Lesson 25 showed what a rename costs). AI does not know the client.</li>
<li><strong>Ask for one file at a time, with the spec pasted.</strong> Give the field names, return formats, the file path, the prefix and the escaping rule. Vague prompts get generic code with invented field names.</li>
<li><strong>Review every answer</strong> with the course's AI code review checklist: escaping, return formats, empty checks, queries in loops, <code>wp_reset_postdata()</code>, hooks and priorities, nonces and capabilities, field name typos.</li>
<li><strong>Run it</strong> on your local site and read any notice or warning (keep <code>WP_DEBUG</code> on locally).</li>
<li><strong>Test edge cases:</strong> empty fields, a trainer without a photo, a class without schedule rows, an event in the past, a form submitted empty.</li>
<li><strong>Never paste secrets</strong>: no <code>wp-config.php</code>, licence keys, passwords, real member data from enquiries.</li>
</ol>

a good prompt (template)


````text
Write one file: wp-content/themes/harbor/archive-event.php (classic PHP theme).
Spec:
- Post type: event. Fields: event_date (date picker, returns Ymd),
  event_location (text), event_price (number), event_link (link field, returns array).
- Show only events with event_date today or later, sorted by event_date ascending.
- Escape every value at output (esc_html, esc_url, esc_attr). Check empty values.
- Use the prefix harbor_ and text domain harbor. Use get_field(), not the_field().
- If there are no upcoming events, show a short message.
Explain each part in plain English after the code.
````


## Build it on Harbor Fitness

<ol>
<li>Go through the checklist in Learn 1 on your <strong>staging</strong> site. Mark each item done or write what is missing.</li>
<li>Fix every missing item locally, commit each fix with a clear message, deploy to staging.</li>
<li>Copy <code>audit-harbor.php</code> to the folder above the staging site root, run <code>wp eval-file ../audit-harbor.php</code> from the site folder and open every listed post on the front end. Fix templates that print empty markup.</li>
<li>Test the edge cases from Learn 4 by hand: remove a trainer's photo, a class's schedule rows, set an event date in the past, submit the enquiry form empty.</li>
<li>Test with a keyboard only: tab through the home page, the landing page and the enquiry form.</li>
<li>Score yourself with the rubric in Learn 2. Write one line per criterion explaining the score.</li>
<li>Take the six screenshots in the outline and write the handover document in <code>docs/</code> (outside the theme repo, or in a separate docs repo).</li>
<li>Write the developer <code>README.md</code> in the theme: engine needed, how to install, where field groups live, how to deploy, how to run the audit.</li>
<li>Commit, tag the release (<code>git tag v1.0.0</code>) and push.</li>
</ol>

<p><strong>On your own:</strong> ask someone who has never seen Harbor to follow your handover document and add a trainer, a class with two schedule rows and a landing page. Watch without helping, note every question, then improve the document.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>Write archive-event.php for my Harbor theme that shows upcoming events with date, location and the booking button.</p>

AI answer


````php
<?php get_header(); ?>
<?php
$events = new WP_Query(
	array(
		'post_type'  => 'event',
		'meta_key'   => 'event_date',
		'orderby'    => 'meta_value',
		'order'      => 'ASC',
		'meta_query' => array(
			array(
				'key'     => 'event_date',
				'value'   => date( 'Y-m-d' ),
				'compare' => '>=',
			),
		),
	)
);
while ( $events->have_posts() ) :
	$events->the_post();
	?>
	<article>
		<h2><?php the_title(); ?></h2>
		<p><?php echo get_field( 'event_location' ); ?></p>
		<a href="<?php echo get_field( 'event_link' ); ?>">Book now</a>
	</article>
<?php endwhile; ?>
<?php get_footer(); ?>
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>Wrong date format.</strong> <code>event_date</code> is saved as <code>Ymd</code> (<code>20261231</code>). Comparing it as text with <code>2026-10-15</code> gives wrong results. Use <code>wp_date( 'Ymd' )</code> (site time zone) and <code>'type' =&gt; 'NUMERIC'</code>.</li>
<li><strong>Echoing the link array.</strong> <code>event_link</code> is a link field that returns an array (<code>url</code>, <code>title</code>, <code>target</code>). Echoing it prints "Array" in the <code>href</code>.</li>
<li><strong>No escaping.</strong> The location and the URL are printed raw. Use <code>esc_html()</code> and <code>esc_url()</code>; the button text should be translatable with <code>esc_html_e()</code>.</li>
<li><strong>No empty checks and no "no events" message.</strong> An event without a location prints an empty <code>&lt;p&gt;</code>; an event without a link prints a dead button; with no upcoming events the page is blank.</li>
<li><strong>A second query instead of the main query, and no reset.</strong> The archive already has a main query; this one ignores pagination and has no <code>wp_reset_postdata()</code>. In Harbor the date filter belongs in <code>pre_get_posts</code> in <code>inc/queries.php</code> (Phase 4), and the template uses the normal loop.</li>
</ol>

<p><strong>Fixed version</strong> (the date filter is in <code>inc/queries.php</code> with <code>pre_get_posts</code>, comparing <code>wp_date( 'Ymd' )</code> numerically):</p>
corrected: archive-event.php

````php
<?php
get_header();

if ( have_posts() ) {
	while ( have_posts() ) {
		the_post();
		$location = get_field( 'event_location' );
		$link     = get_field( 'event_link' );
		$date     = get_field( 'event_date' );
		$date_obj = $date ? DateTimeImmutable::createFromFormat( '!Ymd', $date, wp_timezone() ) : false;
		?>
		<article class="event">
			<h2><?php echo esc_html( get_the_title() ); ?></h2>
			<?php if ( $date_obj ) : ?>
				<p class="event-date"><?php echo esc_html( wp_date( get_option( 'date_format' ), $date_obj->getTimestamp() ) ); ?></p>
			<?php endif; ?>
			<?php if ( $location ) : ?>
				<p class="event-location"><?php echo esc_html( $location ); ?></p>
			<?php endif; ?>
			<?php if ( ! empty( $link['url'] ) ) : ?>
				<a class="button" href="<?php echo esc_url( $link['url'] ); ?>"<?php echo ( '_blank' === $link['target'] ) ? ' target="_blank" rel="noopener"' : ''; ?>>
					<?php echo esc_html( $link['title'] ? $link['title'] : __( 'Book now', 'harbor' ) ); ?>
				</a>
			<?php endif; ?>
		</article>
		<?php
	}
	the_posts_pagination();
} else {
	echo '<p>' . esc_html__( 'No upcoming events. Check back soon.', 'harbor' ) . '</p>';
}

get_footer();
````


<p><strong>What this prints.</strong> Three upcoming events (the last one has no location and no link), inside a wrap div that stands in for the page around them. Edit the HTML or CSS and the preview follows.</p>

````html
<div class="wrap">
	<article class="event">
		<h2>Mobility workshop</h2>
		<p class="event-date">November 21, 2026</p>
		<p class="event-location">Studio A</p>
		<a class="button" href="https://example.com/book/mobility-workshop/" target="_blank" rel="noopener">
			Book your place
		</a>
	</article>
	<article class="event">
		<h2>Nutrition basics</h2>
		<p class="event-date">December 5, 2026</p>
		<p class="event-location">Studio B</p>
		<a class="button" href="https://example.com/book/nutrition-basics/">
			Book now
		</a>
	</article>
	<article class="event">
		<h2>Winter open day</h2>
		<p class="event-date">January 16, 2027</p>
	</article>
</div>
````


````text
.event {
	padding: 20px 0;
	border-bottom: 1px solid #e3e8ee;
}

.event h2 {
	margin: 0 0 4px;
	font-size: 1.25rem;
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

</details>

## Common mistakes

<ul>
<li><b>Testing only with perfect content.</b> Your demo trainers all have photos and bios. Real editors leave fields empty. Run the audit and test every empty state.</li>
<li><b>Writing the handover for developers.</b> "Edit the flexible content field" means nothing to an editor. Use the labels they see on screen and the exact menu path.</li>
<li><b>Scoring yourself generously.</b> One unescaped value on a public page is a real security problem. If you find one, safe output is not 20 points.</li>
<li><b>Accepting a long AI answer for several files at once.</b> You cannot review it properly. One file, one spec, one review.</li>
</ul>

## Self-check

<details><summary>Why should the capstone be checked on staging and not only locally?</summary>
Staging is a copy of the real server: same PHP version, same plugins, deployed from Git, with field groups loaded from the deployed Local JSON files. Problems like a missing <code>acf-json</code> file, a hardcoded local URL or a plugin version difference only appear there.
</details>

<details><summary>What makes an editor handover document good?</summary>
It uses the labels and menu paths the editor sees, has one numbered task per section with a screenshot, explains what each field group does in plain words, says what not to touch, and has been tested by someone who has never seen the site.
</details>

<details><summary>Which two rubric criteria matter most, and why?</summary>
Safe output and field design. Missing escaping is a security problem on a public site, and a bad field design (wrong names, wrong return formats) is expensive to change once content exists, because data must be migrated.
</details>

## Explain it out loud

<p>Answer each question aloud, without notes and without AI, as if a senior developer asked you in a code review. Then open the answer and compare.</p>

<details><summary>1. Why does Harbor use <code>get_field()</code> plus your own escaping instead of <code>the_field()</code>?</summary>
<code>get_field()</code> returns the raw value, so you choose the right escaping for the context (<code>esc_html</code>, <code>esc_url</code>, <code>esc_attr</code>, <code>wp_kses_post</code>) and can check for empty values first. <code>the_field()</code> escapes with one general rule and gives you no control or empty check.
</details>

<details><summary>2. What is the difference between a field key and a field name?</summary>
The key (<code>field_harbor_trainer_role</code>) is the unique, permanent ID of the field definition. The name (<code>trainer_role</code>) is the meta key the value is saved under and what you pass to <code>get_field()</code>. Change neither after content exists; renaming the name leaves data behind.
</details>

<details><summary>3. Why do image fields return the ID, and how do you print one?</summary>
The ID lets WordPress build the full <code>&lt;img&gt;</code> tag with <code>wp_get_attachment_image()</code>: correct size, <code>srcset</code>, <code>alt</code> from the media library and lazy loading. A URL alone gives you none of that.
</details>

<details><summary>4. How does Local JSON get field groups from your laptop to production?</summary>
Saving a group writes a JSON file in the theme's <code>acf-json</code> folder. The file is committed and deployed with the theme. On each site the engine loads all JSON files at start-up; the Field Groups screen offers a sync when the JSON is new or newer than the database copy.
</details>

<details><summary>5. Why must you call <code>wp_reset_postdata()</code> after a custom <code>WP_Query</code> loop?</summary>
<code>the_post()</code> changes the global <code>$post</code>. Without the reset, code after your loop (other widgets, the sidebar, the footer) thinks the current post is the last item of your loop and shows the wrong title or fields.
</details>

<details><summary>6. When do you choose a repeater, flexible content or an ACF block?</summary>
A repeater for a list of the same rows (schedule sessions, social links). Flexible content for a page assembled from different section types in a theme template (the landing page). An ACF block when editors work in the block editor and should place a fixed section anywhere in the content.
</details>

<details><summary>7. What protects the enquiry form, and where does the data go?</summary>
<code>acf_form_head()</code> checks the engine's nonce and validates required and email fields before any output; kses cleans the input; the honeypot stops simple bots; <code>harbor_enquiry_rate_limit()</code> on <code>acf/validate_save_post</code> stops floods; <code>post_id</code> is hardcoded to <code>new_post</code>. The data is saved as a pending <code>enquiry</code> post, which is not public, not in REST, and only visible in the admin.
</details>

<details><summary>8. How do you switch Harbor from ACF PRO to SCF without downtime?</summary>
Back up, then on staging install SCF (which deactivates ACF and ACF PRO), check field groups, every template, the blocks, the options page, the forms and the REST filter. Only then repeat on production. The theme stays safe during the switch because engine functions are guarded with <code>function_exists()</code>.
</details>

## Tasks

<ul>
<li>
Every item of the finished checklist works on staging.
</li>
<li>
The audit script runs without warnings, or every warning was checked on the front end and handled by the template.
</li>
<li>
You scored Harbor with the rubric, with one line of evidence per criterion.
</li>
<li>
The editor handover document is written, with screenshots, and someone else tested it.
</li>
<li>
You answered all eight "Explain it out loud" questions without notes.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> Harbor Fitness runs on staging from a tagged Git release, scores 80 or more on the rubric with honest evidence, has a tested handover document, and you can answer the eight questions out loud without notes or AI.</p></blockquote>

I finished Lesson 26
