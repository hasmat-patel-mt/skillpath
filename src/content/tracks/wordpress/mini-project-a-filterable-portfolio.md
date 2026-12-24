---
title: "Mini-project: a filterable portfolio"
description: "Combine a CPT, a taxonomy, ACF, template parts, and REST into one finished feature."
order: 32
section: "Module 8: Options, architecture, and queries"
minutes: 9
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Plan &amp; register</b> Read the brief; build steps 1 and 2.

<em>Hour 2 · Guided</em> <b>Templates</b> Build step 3: archive and template parts.

<em>Hour 3 · Build alone</em> <b>Filter &amp; load more</b> Build step 4 without looking at Lesson 31.

<em>Hour 4 · Review</em> <b>Acceptance</b> Run the checklist and fix what fails.

## Senior HTML developer fast-track

<p>Lesson 32 shares <strong>Day 19</strong> of the 30-day plan with Lesson 31. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Filter-button UI and grid CSS.</p>

<strong>Spend your time on</strong> 

<p>Wiring front end to back end cleanly, progressive enhancement (works without JS) and accessible updates.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Client-side filter</td><td>Server-side filter via REST with progressive enhancement</td></tr><tr><td>aria-live updates</td><td>Same, on the results region</td></tr><tr><td>Infinite scroll or load more</td><td>Paged WP_Query + REST</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Make the filter work with JavaScript disabled using normal links, then enhance it with fetch().</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+ajax+filter+custom+post+type">AJAX filter for a custom post type</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+portfolio+filter+tutorial">Portfolio filter</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+rest+api+fetch+javascript+tutorial">REST API fetch from JS</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll build

## 1 The brief and the file plan

<p>Build a portfolio on the <code>/projects/</code> archive of your <code>folio</code> theme. Visitors see a grid of project cards, click type buttons (All, Web, Branding, &hellip;) to filter without a page reload, and press <strong>Load more</strong> to add the next page. Without JavaScript the filters are ordinary links that still work.</p>


````text
folio/
├─ inc/post-types.php          Project CPT + Project Type taxonomy
├─ inc/rest.php                GET /folio/v1/projects
├─ inc/enqueue.php             conditional script + data hand-off
├─ archive-project.php         archive template (grid shell)
├─ template-parts/project/
│  ├─ filters.php              filter buttons (links + buttons)
│  └─ card.php                 one project card (escaped)
├─ assets/js/portfolio.js      filter + load more
├─ assets/scss/_portfolio.scss
└─ acf-json/group_*.json       "Project details" field group
````


<blockquote>

<p><strong>Where should the CPT live?</strong> Content types such as Project normally belong in a <em>plugin</em> or mu-plugin so they survive a theme change (Module 1). For this learning project they go in <code>inc/post-types.php</code> to keep everything in one place. Mention this trade-off in your notes.</p></blockquote>

## 2 Step 1 and 2: register content and fields

<p><strong>Step 1 — CPT and taxonomy.</strong> </p>

inc/post-types.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register the Project post type and Project Type taxonomy.
 */
function folio_register_content_types() {
	register_post_type(
		'project',
		array(
			'labels'       => array(
				'name'          => __( 'Projects', 'folio' ),
				'singular_name' => __( 'Project', 'folio' ),
			),
			'public'       => true,
			'has_archive'  => 'projects',
			'rewrite'      => array( 'slug' => 'projects' ),
			'menu_icon'    => 'dashicons-portfolio',
			'show_in_rest' => true,
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
		)
	);

	register_taxonomy(
		'project_type',
		'project',
		array(
			'labels'       => array(
				'name'          => __( 'Project Types', 'folio' ),
				'singular_name' => __( 'Project Type', 'folio' ),
			),
			'hierarchical' => true,
			'public'       => true,
			'rewrite'      => array( 'slug' => 'project-type' ),
			'show_in_rest' => true,
		)
	);
}
add_action( 'init', 'folio_register_content_types' );
````


<p>Visit <strong>Settings → Permalinks</strong> and press Save once so the new URLs work. Add at least 3 types and 14 projects (enough for two pages of 6). Give each a featured image.</p>

<p><strong>Step 2 — ACF fields.</strong> With <code>acf-json/</code> in place, create the field group <em>Project details</em>, location <em>Post Type is equal to Project</em>:</p>

<table>
<thead><tr><th>Field name</th><th>Type</th><th>Notes</th></tr></thead>
<tbody>
<tr><td><code>client</code></td><td>Text</td><td>Shown on the card.</td></tr>
<tr><td><code>year</code></td><td>Number</td><td>Numeric; used for sorting later.</td></tr>
<tr><td><code>project_url</code></td><td>URL</td><td>Optional external link.</td></tr>
<tr><td><code>featured</code></td><td>True / False</td><td>Badge on the card.</td></tr>
<tr><td><code>gallery</code></td><td>Gallery (<strong>ACF PRO</strong>)</td><td>Return format: Image ID; used on the single page, not the card.</td></tr>
</tbody>
</table>

<p>Confirm that saving creates a new file in <code>acf-json/</code>, then commit it.</p>

## 3 Step 3: templates and template parts

<p>The archive template owns the page layout; the card and the filters are template parts. The card is used twice: by the archive loop and by the REST route, so there is only one place to change the markup.</p>

archive-project.php


````php
<?php
/**
 * Project archive.
 *
 * @package folio
 */

get_header();

$folio_paged = max( 1, (int) get_query_var( 'paged' ) );
?>
<main id="primary" class="site-main">
	<h1><?php post_type_archive_title(); ?></h1>

	<?php get_template_part( 'template-parts/project/filters' ); ?>

	<p class="screen-reader-text" role="status" aria-live="polite" data-portfolio-status></p>

	<div class="project-grid" data-portfolio-grid aria-busy="false">
		<?php
		if ( have_posts() ) :
			while ( have_posts() ) :
				the_post();
				get_template_part( 'template-parts/project/card' );
			endwhile;
		else :
			?>
			<p><?php esc_html_e( 'No projects found.', 'folio' ); ?></p>
		<?php endif; ?>
	</div>

	<?php if ( $GLOBALS['wp_query']->max_num_pages > 1 ) : ?>
		<button type="button" class="button" data-portfolio-more data-page="<?php echo esc_attr( $folio_paged ); ?>">
			<?php esc_html_e( 'Load more', 'folio' ); ?>
		</button>
	<?php endif; ?>
</main>
<?php
get_footer();
````


template-parts/project/filters.php


````php
<?php
/**
 * Filter links. JavaScript upgrades them to buttons that call the REST route.
 *
 * @package folio
 */

$folio_terms = get_terms(
	array(
		'taxonomy'   => 'project_type',
		'hide_empty' => true,
	)
);

if ( is_wp_error( $folio_terms ) || empty( $folio_terms ) ) {
	return;
}
?>
<nav class="project-filters" aria-label="<?php esc_attr_e( 'Filter projects', 'folio' ); ?>">
	<a href="<?php echo esc_url( get_post_type_archive_link( 'project' ) ); ?>" data-type="" aria-current="true">
		<?php esc_html_e( 'All', 'folio' ); ?>
	</a>
	<?php foreach ( $folio_terms as $folio_term ) : ?>
		<a href="<?php echo esc_url( get_term_link( $folio_term ) ); ?>" data-type="<?php echo esc_attr( $folio_term->slug ); ?>">
			<?php echo esc_html( $folio_term->name ); ?>
		</a>
	<?php endforeach; ?>
</nav>
````


template-parts/project/card.php


````php
<?php
/**
 * One project card. Call inside a loop.
 *
 * @package folio
 */

$folio_client   = get_field( 'client' );
$folio_year     = get_field( 'year' );
$folio_featured = get_field( 'featured' );
?>
<article id="project-<?php the_ID(); ?>" <?php post_class( 'project-card' ); ?>>
	<?php if ( has_post_thumbnail() ) : ?>
		<a href="<?php the_permalink(); ?>">
			<?php the_post_thumbnail( 'medium_large', array( 'loading' => 'lazy' ) ); ?>
		</a>
	<?php endif; ?>

	<h2 class="project-card__title">
		<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
	</h2>

	<p class="project-card__meta">
		<?php if ( $folio_client ) : ?>
			<span><?php echo esc_html( $folio_client ); ?></span>
		<?php endif; ?>
		<?php if ( $folio_year ) : ?>
			<span><?php echo esc_html( $folio_year ); ?></span>
		<?php endif; ?>
		<?php if ( $folio_featured ) : ?>
			<span class="badge"><?php esc_html_e( 'Featured', 'folio' ); ?></span>
		<?php endif; ?>
	</p>
</article>
````


<p><code>the_title()</code>, <code>the_permalink()</code>, and <code>the_post_thumbnail()</code> already return safe output for their context; ACF values are escaped by you.</p>

## 4 Step 4: filter buttons and load more

<p>The REST route from Lesson 31 is the data source. Make sure <code>inc/rest.php</code> and the inline script hand-off (<code>window.folioPortfolio</code>) are in place, and that <code>portfolio.js</code> is enqueued on the archive and taxonomy pages. Then write the behaviour:</p>

assets/js/portfolio.js


````text
( function () {
	const config = window.folioPortfolio;
	const grid = document.querySelector( '[data-portfolio-grid]' );
	if ( ! config || ! grid ) {
		return;
	}

	const status = document.querySelector( '[data-portfolio-status]' );
	const filters = document.querySelectorAll( '.project-filters a' );
	const moreButton = document.querySelector( '[data-portfolio-more]' );
	const state = { type: '', page: 1, maxPages: 1 };

	async function request( append ) {
		const url = new URL( config.restUrl );
		if ( state.type ) {
			url.searchParams.set( 'type', state.type );
		}
		url.searchParams.set( 'page', state.page );

		grid.setAttribute( 'aria-busy', 'true' );
		try {
			const response = await fetch( url );
			if ( ! response.ok ) {
				throw new Error( 'HTTP ' + response.status );
			}
			const data = await response.json();

			if ( append ) {
				grid.insertAdjacentHTML( 'beforeend', data.html );
			} else {
				grid.innerHTML = data.html;
			}
			state.maxPages = data.max_pages;
			status.textContent = data.total + ' projects found';
			if ( moreButton ) {
				moreButton.hidden = state.page >= state.maxPages;
			}
		} catch ( error ) {
			status.textContent = 'Sorry, projects could not be loaded. Please try again.';
		} finally {
			grid.setAttribute( 'aria-busy', 'false' );
		}
	}

	filters.forEach( function ( link ) {
		link.addEventListener( 'click', function ( event ) {
			event.preventDefault(); // Without JS the href still works.
			state.type = link.dataset.type || '';
			state.page = 1;
			filters.forEach( function ( other ) {
				other.removeAttribute( 'aria-current' );
			} );
			link.setAttribute( 'aria-current', 'true' );
			request( false );
		} );
	} );

	if ( moreButton ) {
		moreButton.addEventListener( 'click', function () {
			state.page += 1;
			request( true );
		} );
	}
} )();
````


<p>Add SCSS for <code>.project-grid</code> (CSS Grid with <code>repeat(auto-fill, minmax(min(260px, 100%), 1fr))</code>), the filter buttons, and a visible <code>:focus-visible</code> outline. Run <code>npm run build</code>.</p>

<blockquote>

<p><strong>Sync the initial state</strong> If a visitor lands on <code>/project-type/web/</code>, set <code>state.type</code> from a <code>data-type</code> attribute that the template prints on the grid, so “Load more” continues inside the right term. Treat this as part of your solution.</p></blockquote>

## 5 Acceptance criteria, security checklist, and stretch goals

<p><strong>Acceptance criteria</strong> (all must pass):</p>

<ul>
<li><code>/projects/</code> shows 6 project cards, a type filter, and a Load more button when there are more than 6 projects.</li>
<li>Clicking a type shows only that type's projects without a full reload; the clicked filter has <code>aria-current</code>.</li>
<li>Load more appends the next 6 within the current filter and disappears on the last page.</li>
<li>With JavaScript disabled, filter links and normal pagination still work.</li>
<li>Every card shows title, image, client, year; ACF values are never printed unescaped.</li>
<li>A status message announces the result count (<code>aria-live</code>), and the page works by keyboard alone.</li>
<li>The field group exists as <code>acf-json/group_*.json</code> and syncs to a second site.</li>
<li>No PHP notices in <code>debug.log</code>; the browser console has no errors.</li>
<li>The theme structure matches the Lesson 30 layout and every function is prefixed.</li>
</ul>

<p><strong>Security checklist</strong> </p>

<ul>
<li>REST args validated and sanitised (<code>sanitize_title</code>, <code>absint</code>); <code>permission_callback</code> present.</li>
<li>Output escaped late: <code>esc_html</code>, <code>esc_attr</code>, <code>esc_url</code>; the HTML returned by the route comes only from escaping template parts.</li>
<li>No raw <code>$_GET</code> / <code>$_POST</code> used in a query; if you add the admin-ajax version, it calls <code>check_ajax_referer</code> and sanitises with <code>wp_unslash</code> then a sanitiser.</li>
<li>Scripts load only on pages that need them; no secrets in the localized data (only the REST URL and per-page count).</li>
</ul>

<p><strong>Stretch goals</strong> </p>

<ul>
<li>Add a sort dropdown (newest, year) using <code>meta_key</code> + <code>orderby =&gt; 'meta_value_num'</code> in the route.</li>
<li>Add a “Featured only” toggle button with <code>aria-pressed</code> that adds a <code>meta_query</code> on <code>featured</code>.</li>
<li>Update the address bar with <code>history.pushState</code> so filtered views can be bookmarked and shared.</li>
<li>Cache the REST result for 5 minutes in a transient keyed by type and page, and clear it when a project is saved (<code>save_post_project</code>).</li>
<li>Switch the route to the admin-ajax version and compare the two in the Network tab.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Register the Project CPT and Project Type taxonomy; flush permalinks; create 14 sample projects across 3 types.
</li>
<li>
Create the “Project details” field group (client, year, project_url, featured, gallery) and commit its JSON file.
</li>
<li>
Build <code>archive-project.php</code> with <code>card.php</code> and <code>filters.php</code> template parts, all output escaped.
</li>
<li>
Implement filter buttons and Load more via the REST route with <code>aria-live</code> status and an error message.
</li>
<li>
Run the acceptance criteria and security checklist and fix every failure.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Two copies of the card markup.</b> If the archive and the REST response each print their own HTML, they drift apart. Use one template part for both.</li>
<li><b>Load more ignores the filter.</b> The page counter must reset to 1 when the filter changes, and requests must always send the current filter.</li>
<li><b>Forgetting to flush permalinks.</b> New CPT archive URLs return 404 until you save Settings → Permalinks.</li>
</ul>

## Self-check

<details><summary>Why make the filters real links and enhance them with JavaScript?</summary>
The page then works without JavaScript, can be bookmarked and indexed, and the JS layer only improves the experience. It is called progressive enhancement.
</details>

<details><summary>The REST route returns HTML. What makes inserting it with <code>innerHTML</code> safe?</summary>
The HTML is produced by a server-side template part that escapes every dynamic value. The browser never inserts user-controlled text unescaped.
</details>

<details><summary>How would you deploy a new ACF field you add to this project?</summary>
Add it locally so ACF updates <code>acf-json</code>, commit and deploy the JSON file, then run Sync on the live site's Field Groups screen.
</details>

Mark Lesson 32 complete
