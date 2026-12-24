---
title: "CPTs, taxonomies, and templates"
description: "Register custom post types two ways, then build archive, single, and card templates around them."
order: 26
section: "Module 7: ACF fundamentals in PHP templates"
minutes: 9
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>CPT concepts</b> Read the arguments and template names.

<em>Hour 2 · Guided</em> <b>Register Services</b> Once with the ACF UI, once in code.

<em>Hour 3 · Build alone</em> <b>Team + Testimonials</b> Register, add fields, build templates.

<em>Hour 4 · Review</em> <b>Flush &amp; test</b> Save permalinks, check each URL.

## Senior HTML developer fast-track

<p>Lesson 26 shares <strong>Day 15</strong> of the 30-day plan with Lesson 25. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Sitemap and information architecture, which you already do.</p>

<strong>Spend your time on</strong> 

<p>Registering post types and taxonomies in code and via ACF UI, rewrite slugs, archives and singles.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Sitemap sections</td><td>Custom post types</td></tr><tr><td>Tag/category classification</td><td>Taxonomies</td></tr><tr><td>Listing and detail pages</td><td>archive-{cpt}.php and single-{cpt}.php</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Model three CPTs with a relationship between them and build archive, single and taxonomy templates for each.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+custom+post+type+tutorial">Custom post types tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=register_post_type+tutorial+wordpress">register_post_type</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+custom+taxonomy+tutorial">Custom taxonomies</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Why custom post types and taxonomies

<p>A <strong>custom post type (CPT)</strong> is a new kind of row in <code>wp_posts</code> with its own admin menu, URLs, and fields. A <strong>taxonomy</strong> groups posts (like categories do for posts). Use a CPT when content has its own structure and its own listing page. A page with ten repeating blocks is <em>not</em> a CPT; ten services each with their own page is.</p>

<p>For this module the content model is:</p>


````text
Service (CPT: service)            archive /services/, single /services/web-design/
 ├─ taxonomy: Service Category (service_category)
 └─ ACF fields: summary, icon, price_from, features (repeater), cta
Team Member (CPT: team_member)      archive /team/
 └─ ACF fields: role, photo, bio, email, services (relationship → Service)
Testimonial (CPT: testimonial)     no public pages; shown inside other pages
 └─ ACF fields: quote, role
````


## 2 Option A: register with the ACF UI (ACF 6.1+)

<p>Go to <strong>ACF → Post Types → Add New</strong>. Fill in the singular and plural labels, the <em>Post Type Key</em> (<code>service</code>, lowercase, up to 20 characters), then use the <strong>Advanced Settings</strong> tabs for supports, archive, permalink, and REST options. Taxonomies work the same way under <strong>ACF → Taxonomies</strong>, where you choose which post types they attach to.</p>

<ul>
<li>Fast and visual, good for prototypes and clients who manage their own structure.</li>
<li>The definitions are saved in the database, and you can also save them as JSON files (Local JSON, Module 8) so they travel with the theme.</li>
<li>ACF can export a field group or post type definition as PHP from <strong>ACF → Tools</strong> if you want code; check the Tools screen in your version for the exact options.</li>
</ul>

<blockquote>

<p><strong>Which to pick?</strong> Teams that deploy code with Git usually prefer code (below) or Local JSON, because the structure then lives in version control instead of in one database.</p></blockquote>

## 3 Option B: register in code

<p>Registration runs on the <code>init</code> hook. Keep it in its own file under <code>inc/</code> and load it from <code>functions.php</code>:</p>

functions.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once get_theme_file_path( 'inc/post-types.php' );
````


inc/post-types.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register custom post types and taxonomies.
 */
function theme_register_content_types() {
	register_post_type(
		'service',
		array(
			'labels'       => array(
				'name'          => __( 'Services', 'acf-theme' ),
				'singular_name' => __( 'Service', 'acf-theme' ),
				'add_new_item'  => __( 'Add New Service', 'acf-theme' ),
				'edit_item'     => __( 'Edit Service', 'acf-theme' ),
				'all_items'     => __( 'All Services', 'acf-theme' ),
				'search_items'  => __( 'Search Services', 'acf-theme' ),
				'not_found'     => __( 'No services found.', 'acf-theme' ),
			),
			'public'       => true,
			'has_archive'  => true,
			'show_in_rest' => true, // Block editor + REST API.
			'menu_icon'    => 'dashicons-hammer',
			'menu_position' => 20,
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
			'rewrite'      => array( 'slug' => 'services' ),
		)
	);

	register_taxonomy(
		'service_category',
		array( 'service' ),
		array(
			'labels'       => array(
				'name'          => __( 'Service Categories', 'acf-theme' ),
				'singular_name' => __( 'Service Category', 'acf-theme' ),
			),
			'hierarchical' => true, // Behaves like categories (false = like tags).
			'public'       => true,
			'show_in_rest' => true,
			'show_admin_column' => true,
			'rewrite'      => array( 'slug' => 'service-category' ),
		)
	);

	register_post_type(
		'team_member',
		array(
			'labels'       => array(
				'name'          => __( 'Team', 'acf-theme' ),
				'singular_name' => __( 'Team Member', 'acf-theme' ),
			),
			'public'       => true,
			'has_archive'  => 'team',
			'show_in_rest' => true,
			'menu_icon'    => 'dashicons-groups',
			'supports'     => array( 'title', 'thumbnail' ),
			'rewrite'      => array( 'slug' => 'team' ),
		)
	);

	register_post_type(
		'testimonial',
		array(
			'labels'              => array(
				'name'          => __( 'Testimonials', 'acf-theme' ),
				'singular_name' => __( 'Testimonial', 'acf-theme' ),
			),
			'public'              => false, // No front-end URLs of its own.
			'show_ui'             => true,
			'show_in_rest'        => true,
			'menu_icon'           => 'dashicons-format-quote',
			'supports'            => array( 'title' ),
		)
	);
}
add_action( 'init', 'theme_register_content_types' );
````


<table>
<thead><tr><th>Argument</th><th>What it controls</th></tr></thead>
<tbody>
<tr><td><code>labels</code></td><td>All the words in the admin. Always set them (and make them translatable).</td></tr>
<tr><td><code>public</code></td><td>Whether the type has front-end URLs, shows in search, and appears in the admin UI. Set <code>false</code> and <code>show_ui =&gt; true</code> for admin-only data.</td></tr>
<tr><td><code>has_archive</code></td><td><code>true</code> creates an archive at the rewrite slug; a string sets a custom archive slug.</td></tr>
<tr><td><code>show_in_rest</code></td><td>Exposes the type to the REST API and turns on the block editor for it. Needed for Gutenberg screens and many plugins.</td></tr>
<tr><td><code>supports</code></td><td>Which editor panels show: title, editor, thumbnail, excerpt, and others.</td></tr>
<tr><td><code>menu_icon</code></td><td>A Dashicons class such as <code>dashicons-hammer</code>, or an image URL.</td></tr>
<tr><td><code>rewrite</code></td><td>The URL slug. Choose it once; changing it later breaks existing links.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Flush permalinks</strong> After adding or changing a post type's <code>rewrite</code> or <code>has_archive</code>, new URLs return 404 until you visit <strong>Settings → Permalinks</strong> and click <strong>Save Changes</strong>. Do not call <code>flush_rewrite_rules()</code> on every request (it is expensive); if you must do it in code, do it once on plugin activation.</p></blockquote>

## 4 Theme or plugin? The rule from Module 1

<p>Post types are <em>content structure</em>. If the theme changes, the content is still in the database, but with the CPT code gone the posts and their URLs disappear from the site. For a real client site, register CPTs in a <strong>mu-plugin or a plugin</strong>, and keep only presentation (templates, CSS) in the theme.</p>

wp-content/mu-plugins/site-content-types.php


````php
<?php
/**
 * Plugin Name: Site Content Types (MU)
 * Description: Registers CPTs and taxonomies for this site.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Same registration function as inc/post-types.php, just housed in a plugin.
require_once __DIR__ . '/site-content-types/post-types.php';
````


<p>In this module you keep the code in <code>inc/post-types.php</code> so your theme is self-contained for learning. The only change when moving it is the file's location and the prefix of its function names. Use whichever you decide, but never keep both active.</p>

## 5 Archive and single templates

<p>Template hierarchy from Module 1 applies: <code>archive-service.php</code> is used for the Services archive and <code>single-service.php</code> for one service. Taxonomy terms use <code>taxonomy-service_category.php</code> (then <code>taxonomy.php</code>, <code>archive.php</code>, and <code>index.php</code>).</p>


````text
acf-theme/
├─ functions.php
├─ inc/post-types.php
├─ archive-service.php              /services/
├─ single-service.php               /services/web-design/
├─ taxonomy-service_category.php    /service-category/consulting/
├─ archive-team_member.php          /team/
└─ template-parts/
   └─ cards/
      ├─ card-service.php
      └─ card-team.php
````


archive-service.php


````php
<?php get_header(); ?>

<main id="main" class="container">
	<h1><?php post_type_archive_title(); ?></h1>

	<?php if ( have_posts() ) : ?>
		<div class="card-grid">
			<?php
			while ( have_posts() ) :
				the_post();
				get_template_part( 'template-parts/cards/card', 'service' );
			endwhile;
			?>
		</div>
		<?php the_posts_pagination(); ?>
	<?php else : ?>
		<p><?php esc_html_e( 'No services have been published yet.', 'acf-theme' ); ?></p>
	<?php endif; ?>
</main>

<?php get_footer(); ?>
````


template-parts/cards/card-service.php


````php
<?php
$summary = get_field( 'summary' );
$icon_id = get_field( 'icon' ); // Return format: Image ID.
?>
<article <?php post_class( 'card' ); ?>>
	<?php if ( $icon_id ) : ?>
		<?php echo wp_get_attachment_image( $icon_id, 'thumbnail', false, array( 'class' => 'card__icon' ) ); ?>
	<?php endif; ?>
	<h2 class="card__title"><a href="<?php echo esc_url( get_permalink() ); ?>"><?php echo esc_html( get_the_title() ); ?></a></h2>
	<?php if ( $summary ) : ?>
		<p><?php echo esc_html( $summary ); ?></p>
	<?php endif; ?>
</article>
````


<p>The <code>get_template_part( 'template-parts/cards/card', 'service' )</code> call looks for <code>card-service.php</code> first, then <code>card.php</code>. The same card is reusable on the archive, on taxonomy pages, and inside a landing page section.</p>

single-service.php (core of the loop)


````php
<?php
get_header();
while ( have_posts() ) :
	the_post();
	$cta      = get_field( 'cta' );
	$features = get_field( 'features' ); // Repeater, built on Lesson 27.
	?>
	<main id="main" class="container">
		<h1><?php the_title(); ?></h1>
		<div class="entry"><?php the_content(); ?></div>

		<?php if ( $cta && ! empty( $cta['url'] ) ) : ?>
			<a class="btn" href="<?php echo esc_url( $cta['url'] ); ?>"><?php echo esc_html( $cta['title'] ); ?></a>
		<?php endif; ?>
	</main>
	<?php
endwhile;
get_footer();
````


<p><code>the_title()</code> and <code>the_content()</code> are WordPress template tags that already apply the right filters and escaping for post data, so they are fine to call directly.</p>

## 6 Taxonomy archives and linking content

<p>When a taxonomy is registered with <code>public =&gt; true</code>, every term gets an archive URL. Create <code>taxonomy-service_category.php</code> as a copy of the archive template and change the title to <code>single_term_title()</code>. To print a term list on a single service, use the WordPress API directly:</p>

single-service.php (terms)


````php
<?php
$terms = get_the_terms( get_the_ID(), 'service_category' );
if ( $terms && ! is_wp_error( $terms ) ) {
	echo '<ul class="tags">';
	foreach ( $terms as $term ) {
		echo '<li><a href="' . esc_url( get_term_link( $term ) ) . '">' . esc_html( $term->name ) . '</a></li>';
	}
	echo '</ul>';
}
````


<p>To <strong>link posts to posts</strong>, add a <strong>Relationship</strong> field (Filter by Post Type: Service, return format: Post Object) to the Team Member group, then loop over it in <code>single-team_member.php</code> the way you printed <code>related_services</code> on Lesson 25. A <strong>Post Object</strong> field does the same for a single post, and <code>multiple</code> mode for many. Relationship data is stored as the related post IDs. Going the other way (all team members for a service) needs a query on that stored data, which Module 8 covers.</p>

## 7 Querying a CPT inside any template

<p>To show the latest services on another page, use a new <code>WP_Query</code> and always reset afterwards:</p>

Any template


````php
<?php
$services = new WP_Query(
	array(
		'post_type'      => 'service',
		'posts_per_page' => 3,
		'no_found_rows'  => true, // Skip pagination counting: faster.
	)
);

if ( $services->have_posts() ) {
	echo '<div class="card-grid">';
	while ( $services->have_posts() ) {
		$services->the_post();
		get_template_part( 'template-parts/cards/card', 'service' );
	}
	echo '</div>';
	wp_reset_postdata(); // Restore the global $post.
}
````


<p>Inside the card, <code>get_field( 'summary' )</code> reads from the current <code>$post</code> set by <code>the_post()</code>, which is why <code>get_template_part()</code> works so well with ACF.</p>

## Hands-on tasks

<ul>
<li>
Register a throwaway “Book” post type with the ACF UI (ACF 6.1+), add one book, and view its archive. Then delete it.
</li>
<li>
Create <code>inc/post-types.php</code> with the Services, Team, and Testimonials types plus <code>service_category</code>, and load it from <code>functions.php</code>.
</li>
<li>
Save Settings → Permalinks, then confirm <code>/services/</code> and a single service URL both work.
</li>
<li>
Create field groups for Service, Team Member (with a relationship to Services), and Testimonial (quote, role), and add three entries to each type.
</li>
<li>
Build <code>archive-service.php</code>, <code>single-service.php</code>, <code>taxonomy-service_category.php</code>, and <code>template-parts/cards/card-service.php</code> with safe output and empty states.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Forgetting to flush permalinks.</b> A fresh CPT archive returns 404 until Settings → Permalinks is saved once.</li>
<li><b>Post type keys that are too long or collide.</b> Keys are lowercase, at most 20 characters, and must not clash with core types. Avoid names like <code>post</code>, <code>page</code>, or <code>type</code>.</li>
<li><b>Forgetting <code>wp_reset_postdata()</code>.</b> After a custom <code>WP_Query</code> the global post is wrong, and later <code>get_field()</code> calls read the wrong post.</li>
</ul>

## Self-check

<details><summary>On which hook do you register post types, and why?</summary>
<code>init</code>. WordPress has loaded plugins and the theme by then, and registration must happen before the main query and rewrite rules are used.
</details>

<details><summary>Why does show_in_rest matter?</summary>
It exposes the type to the REST API and enables the block editor for it. Without it the post type uses the classic editor and many integrations cannot see it.
</details>

<details><summary>Where should CPT code live on a client project, and why?</summary>
In a plugin or mu-plugin, because content structure should survive a theme change. The theme keeps only templates and styling.
</details>

Mark Lesson 26 complete
