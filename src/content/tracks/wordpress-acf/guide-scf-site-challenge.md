---
title: "Guide: SCF Site Challenge"
description: "A product and documentation site for SCF with the structure of advancedcustomfields.com: home, features, download, documentation by category, every field type with its settings and code, a changelog, a blog, search, compare, support and contact. Built in the agency house style, on SCF only, in your own words and design. It uses every lesson and both guides on content that is real and checkable."
order: 30
section: "Guides"
minutes: 16
level: "Intermediate"
---

## How to use this challenge

<p>Do the five stages in order. Stages 1 to 3 are a week of building; Stage 4 is where the hours go, because 38 field types and 40 docs written properly take time; Stage 5 is a day. Code samples are given where the pattern is new (post types for this site, the changelog ordering and grouping, the code sample section); everything else reuses the Harbor files by name, which is the point: you are testing whether your kits are reusable.</p>

<blockquote>

<p><strong>Status and respect</strong> Nothing here was run on a WordPress site while writing. And the model site belongs to someone else: structure yes, content, design and branding no (Stage 1 has the rules).</p></blockquote>

## The brief and the rules

<p>What you are building, what the model site is and is not for, and the data model you will keep fixed.</p>

<strong>You know this from Elementor</strong>

<p>You have built marketing sites in Elementor: a hero, feature grids, testimonials, a blog. A product site adds the part Elementor is bad at: <strong>structured content with many entries</strong>, here 38 field types, hundreds of docs and a changelog. That is what custom fields and post types are for, and it is why this site is a better exam than another brochure site.</p>

<p>The model is <a href="https://www.advancedcustomfields.com/">advancedcustomfields.com</a>, read on 16 October 2026: a home page ("Edit smarter"), PRO, Download, Documentation (Getting Started, Field Types, Guides, Blocks, Functions, Actions, Filters, FAQ, Videos), Blog with categories and tags, Changelog, Support, Contact, Feedback, Security, Status, and a product sitemap, a blog sitemap and a resources sitemap, which tells you docs are a post type of their own. SCF has no PRO and no shop, so your site drops the product pages and gains a <strong>Compare</strong> page.</p>

<table>
<thead><tr><th>Rule</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Copy the <strong>structure</strong>, never the content, design or branding</td><td>Text, images, logo, colours and layout belong to their owner. Page types, navigation and information architecture are ideas, and ideas are what you are learning</td></tr>
<tr><td>Write your own copy from the SCF readme, docs, changelog and source</td><td>They are the facts; summarise them, quote changelog lines with their version</td></tr>
<tr><td>Build it <em>with</em> SCF, and only SCF</td><td>The site about the plugin runs on the plugin: every claim you make, you can check on your own site</td></tr>
<tr><td>Keep it local or on a private staging site; if published, say it is unofficial</td><td>"Secure Custom Fields" and "WordPress" are the WordPress project's names</td></tr>
<tr><td>Fixed data model in <code>CHALLENGE-SCF-SITE.md</code></td><td>Same reason as Harbor's spec: code from one stage works in the next</td></tr>
</tbody>
</table>

<p>The data model (post types, taxonomies, field groups, section layouts, theme folder) is in CHALLENGE-SCF-SITE.md. Read it once now; you will come back to it at every stage.</p>

<blockquote>

<p><strong>Building it with prompts</strong> The plugins to install first, which Claude model to use, the project CLAUDE.md and the eight prompts of the build are on Build the SCF site with Claude. Do its Step 1 before Stage 2.</p></blockquote>

<ul>
<li>
Read the model site's navigation and write your own site map in a text file (one line per page, with its post type or template).
</li>
<li>
Read <code>CHALLENGE-SCF-SITE.md</code> and list the three post types and their taxonomies from memory.
</li>
<li>
Create a new local site, install SCF only, and the <code>scfsite</code> starter (copy Harbor's starter theme and rename the prefix, text domain and folder).
</li>
</ul>

## Post types, taxonomies and field groups

<p>Register the three content types in code, build the field groups in the SCF admin, and seed the field types from the plugin's own source.</p>

wp-content/themes/scfsite/inc/post-types.php



````php
<?php
// inc/post-types.php: the three content types of the site (plus core posts for the blog).

register_post_type(
	'doc',
	array(
		'labels'       => array( 'name' => __( 'Docs', 'scfsite' ), 'singular_name' => __( 'Doc', 'scfsite' ) ),
		'public'       => true,
		'has_archive'  => 'docs',
		'rewrite'      => array( 'slug' => 'docs', 'with_front' => false ),
		'menu_icon'    => 'dashicons-book',
		'supports'     => array( 'title', 'editor', 'excerpt', 'revisions' ),
		'show_in_rest' => true,
	)
);
register_taxonomy(
	'doc_category',
	array( 'doc' ),
	array(
		'labels'       => array( 'name' => __( 'Doc categories', 'scfsite' ), 'singular_name' => __( 'Doc category', 'scfsite' ) ),
		'hierarchical' => true,
		'rewrite'      => array( 'slug' => 'docs/category', 'with_front' => false ),
		'show_in_rest' => true,
	)
);

register_post_type(
	'field_type',
	array(
		'labels'       => array( 'name' => __( 'Field types', 'scfsite' ), 'singular_name' => __( 'Field type', 'scfsite' ) ),
		'public'       => true,
		'has_archive'  => 'field-types',
		'rewrite'      => array( 'slug' => 'field-types', 'with_front' => false ),
		'menu_icon'    => 'dashicons-forms',
		'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'revisions' ),
		'show_in_rest' => true,
	)
);
register_taxonomy(
	'field_category',
	array( 'field_type' ),
	array(
		'labels'       => array( 'name' => __( 'Field categories', 'scfsite' ), 'singular_name' => __( 'Field category', 'scfsite' ) ),
		'hierarchical' => false,
		'rewrite'      => array( 'slug' => 'field-category' ),
		'show_in_rest' => true,
	)
);

register_post_type(
	'release',
	array(
		'labels'       => array( 'name' => __( 'Releases', 'scfsite' ), 'singular_name' => __( 'Release', 'scfsite' ) ),
		'public'       => true,
		'has_archive'  => 'changelog',
		'rewrite'      => array( 'slug' => 'changelog', 'with_front' => false ),
		'menu_icon'    => 'dashicons-tag',
		'supports'     => array( 'title', 'revisions' ),
		'show_in_rest' => false,
	)
);
````



<p>Then the field groups, in <strong>SCF &rsaquo; Field Groups</strong>, exactly as the data model lists them (Doc, Field type, Release, Theme Settings, Page sections, Page call to action). Save: the JSON lands in <code>acf-json/</code>. The Release repeater's <code>change_type</code> select uses the five types of the SCF changelog (Security, New, Enhancement, Fix, i18n), which is what makes the changelog page groupable.</p>


### Seed the field types from the source



<p>The list of field types is the list of field classes in SCF's <code>includes/fields/</code> folder. Create one draft post per class with WP-CLI, then fill each one in (Stage 4):</p>

seed-field-types.sh (run from the WordPress root of the local site)



````text
# seed-field-types.sh: create one field_type post per SCF field class, from a local site's WordPress root.
# The list is the includes/fields folder of the SCF source (read it again before running; it changes).
# Each post is created as a draft: you write the summary, settings and code afterwards.

for name in accordion button-group checkbox clone color_picker date_picker date_time_picker email file \
  flexible-content gallery google-map group icon_picker image link message nav-menu number oembed \
  page_link password post_object radio range relationship repeater select separator tab taxonomy \
  text textarea time_picker true_false url user wysiwyg; do
  title=$(echo "$name" | sed 's/[-_]/ /g')
  wp post create --post_type=field_type --post_status=draft --post_title="$title" --post_name="$name" --porcelain
done
````



<p>Mark the ones ACF sells as PRO (<code>repeater</code>, <code>flexible-content</code>, <code>clone</code>, <code>gallery</code>) with <code>ft_pro_in_acf</code>: that flag becomes the "free in SCF" badge on the archive and is the site's one honest marketing point. The <code>output</code> class is deprecated in the source: skip it or mark it.</p>

<ul>
<li>
Three post types and two taxonomies registered; permalinks saved; <code>/docs/</code>, <code>/field-types/</code> and <code>/changelog/</code> load (empty).
</li>
<li>
Six field groups built in the admin and present in <code>acf-json/</code>.
</li>
<li>
38 field type drafts created by the script; the four PRO-in-ACF ones flagged.
</li>
</ul>

## Templates: docs, field types, changelog, blog, search

<p>The listing and details pages for each content type, in the house style, reusing the parts from the site templates guide.</p>

<table>
<thead><tr><th>Page</th><th>Template</th><th>What it shows</th><th>Course source</th></tr></thead>
<tbody>
<tr><td>Docs listing</td><td><code>archive-doc.php</code>, <code>taxonomy-doc_category.php</code></td><td>Page hero, category filter (hierarchical: top level as tabs, children as a list), cards with <code>doc_summary</code></td><td>Site templates guide Part 8 (blog listing) with a taxonomy filter from the production project guide</td></tr>
<tr><td>Doc</td><td><code>single-doc.php</code></td><td>Summary, "since" version, content, examples repeater as code blocks, related docs, source link; a sidebar with the category's other docs</td><td>Site templates guide Part 9 (blog details) plus the code sample section</td></tr>
<tr><td>Field types</td><td><code>archive-field_type.php</code></td><td>All types grouped by <code>field_category</code> (one query, grouped in PHP like the changelog), icon, summary, "free in SCF" badge</td><td>Stage 3 of this page</td></tr>
<tr><td>Field type</td><td><code>single-field_type.php</code></td><td>Summary, settings table, return formats table, template code, related docs, previous and next within the category</td><td>Production project guide Part 1 (case study details)</td></tr>
<tr><td>Changelog</td><td><code>archive-release.php</code>, <code>single-release.php</code></td><td>Releases newest first by <code>release_date</code>; each release's changes grouped by type</td><td>Below, and Lesson 20 for the ordering</td></tr>
<tr><td>Blog</td><td><code>home.php</code>, <code>archive.php</code>, <code>single.php</code></td><td>As built in the site templates guide</td><td>Site templates guide Parts 8 and 9</td></tr>
<tr><td>Search</td><td><code>search.php</code></td><td>Docs, field types and posts in one result list, each with its type label</td><td>Below</td></tr>
</tbody>
</table>

wp-content/themes/scfsite/inc/queries.php



````php
<?php
// inc/queries.php: the changelog newest first by release_date (stored as Ymd), and search across docs too.

add_action(
	'pre_get_posts',
	function ( $query ) {
		if ( is_admin() || ! $query->is_main_query() ) {
			return;
		}
		if ( $query->is_post_type_archive( 'release' ) ) {
			$query->set( 'meta_key', 'release_date' );
			$query->set( 'orderby', 'meta_value' );
			$query->set( 'order', 'DESC' );
			$query->set( 'posts_per_page', 20 );
		}
		if ( $query->is_search() ) {
			$query->set( 'post_type', array( 'doc', 'field_type', 'post' ) );
		}
	}
);
````



wp-content/themes/scfsite/single-release.php



````php
<?php
/**
 * single-release.php: one release of the changelog.
 * Fields: release_date (Ymd), release_wp_tested, release_changes repeater (change_type, change_text), release_source.
 *
 * @package SCFsite
 */

get_header();

while ( have_posts() ) :
	the_post();

	$release_date   = get_field( 'release_date' );                  // display format from the field; stored as Ymd
	$release_tested = get_field( 'release_wp_tested' );
	$release_source = get_field( 'release_source' );
	$types          = array( 'Security', 'New', 'Enhancement', 'Fix', 'i18n' );

	get_template_part(
		'template-parts/page-hero',
		null,
		array(
			/* translators: %s: version number */
			'title'    => sprintf( __( 'SCF %s', 'scfsite' ), get_the_title() ),
			'subtitle' => $release_date ? $release_date : '',
		)
	);
	?>
	<article <?php post_class( 'single-release' ); ?>>
		<div class="container-xxl py-5">
			<div class="row g-5">
				<aside class="col-12 col-lg-3">
					<dl>
						<?php if ( $release_tested ) : ?>
							<dt><?php esc_html_e( 'Tested up to', 'scfsite' ); ?></dt><dd><?php echo esc_html( $release_tested ); ?></dd>
						<?php endif; ?>
						<?php if ( $release_source ) : ?>
							<dt><?php esc_html_e( 'Source', 'scfsite' ); ?></dt>
							<dd><a href="<?php echo esc_url( $release_source ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Release notes', 'scfsite' ); ?></a></dd>
						<?php endif; ?>
					</dl>
				</aside>
				<div class="col-12 col-lg-9">
					<?php
					// Group the repeater rows by type, in a fixed order, without a second loop per type.
					$grouped = array();
					if ( have_rows( 'release_changes' ) ) {
						while ( have_rows( 'release_changes' ) ) {
							the_row();
							$type = get_sub_field( 'change_type' );
							$text = get_sub_field( 'change_text' );
							if ( $text && in_array( $type, $types, true ) ) {
								$grouped[ $type ][] = $text;
							}
						}
					}
					foreach ( $types as $type ) :
						if ( empty( $grouped[ $type ] ) ) {
							continue;
						}
						?>
						<h2 class="h4 mt-4"><?php echo esc_html( $type ); ?></h2>
						<ul>
							<?php foreach ( $grouped[ $type ] as $text ) : ?>
								<li><?php echo esc_html( $text ); ?></li>
							<?php endforeach; ?>
						</ul>
					<?php endforeach; ?>
				</div>
			</div>
		</div>
	</article>
	<?php
endwhile;

get_footer();
````



<p>Grouping the repeater rows in PHP (one pass, then one list per type) is the pattern for the field types archive too: one query, then <code>$grouped[ $term ][] = $post</code>, then one heading per group. Never one query per group.</p>

<ul>
<li>
Docs, field types and changelog each have a listing and a details page that render the fields with escaping and early returns.
</li>
<li>
The changelog is ordered by the date field, not by publish date; the search returns docs and field types.
</li>
<li>
A doc with no examples, no related docs and no source renders without warnings.
</li>
</ul>

## Content: the sections, the home page and the copy

<p>The home page from sections, two new layouts (feature grid, code sample), and writing the field type and doc content in your own words, with Claude as a drafting tool you check.</p>

<p>The home page is sections, as in Harbor: hero (with a code snippet beside the text), feature grid, code sample, latest posts set to Field types, latest docs, latest blog, call to action. Two layouts are new; the code sample is the one that teaches something:</p>

wp-content/themes/scfsite/template-parts/sections/code_sample.php



````php
<?php
/*
|--------------------------------------------------------------------------
| Section: Code sample  (layout "code_sample")
|--------------------------------------------------------------------------
| Code lives in a Text Area field and is printed escaped: the browser shows it, never runs it.
*/

$heading_tag = ! empty( $args['heading_tag'] ) ? $args['heading_tag'] : 'h2';

$cs_heading  = get_sub_field( 'cs_heading' );
$cs_text     = get_sub_field( 'cs_text' );
$cs_language = get_sub_field( 'cs_language' );   // Select: php | json | js | bash
$cs_code     = get_sub_field( 'cs_code' );       // Text Area, No formatting
$cs_caption  = get_sub_field( 'cs_caption' );

if ( ! $cs_code ) {
	return;
}

$language = in_array( $cs_language, array( 'php', 'json', 'js', 'bash' ), true ) ? $cs_language : 'php';
?>
<section<?php scfsite_section_atts( 'code-sample', 'dark' ); ?>>
	<div class="container-xxl">
		<div class="row g-5 align-items-center">
			<div class="col-12 col-lg-5">
				<?php if ( $cs_heading ) : ?>
					<<?php echo tag_escape( $heading_tag ); ?> class="text-36 mb-3"><?php echo esc_html( $cs_heading ); ?></<?php echo tag_escape( $heading_tag ); ?>>
				<?php endif; ?>
				<?php if ( $cs_text ) : ?>
					<p><?php echo esc_html( $cs_text ); ?></p>
				<?php endif; ?>
			</div>
			<div class="col-12 col-lg-7">
				<?php if ( $cs_caption ) : ?>
					<p class="code-sample__caption small mb-2"><?php echo esc_html( $cs_caption ); ?></p>
				<?php endif; ?>
				<pre class="code-sample__pre"><code class="language-<?php echo esc_attr( $language ); ?>"><?php echo esc_html( $cs_code ); ?></code></pre>
			</div>
		</div>
	</div>
</section>
````



<p>Code in a field is <em>text</em>: <code>esc_html()</code> turns every <code>&lt;</code> into <code>&amp;lt;</code>, so the browser displays <code>&lt;?php</code> instead of running or hiding it. The same rule applies to the doc examples and the field type template code. Syntax colouring is optional: a highlighter from <code>assets/lib/</code>, enqueued only when the page has a <code>code-sample</code> section or is a doc.</p>


### Writing 38 field types and the docs



<p>This is the long part and the point of the project. For each field type: open it in the SCF admin, read its settings, write the summary and the settings in your own words, write one template example and test that example on the site. Claude can draft, with this prompt, but every setting it lists you confirm in the admin, and every example you run:</p>

prompt for one field type



````text
I am building a documentation site for the WordPress plugin Secure Custom Fields (SCF) as a learning
project, in my own words. For the field type "<FIELD NAME>", write, as plain text I will paste into
custom fields:
1. A two-sentence summary of what the field is for.
2. Its settings as a list of name: description pairs, taken ONLY from the field settings visible in the
   SCF admin for this field type (say "check in the admin" for anything you are not sure of).
3. Its return formats, if the field has that setting.
4. One PHP template example using get_field() with escaping at output.
5. The SCF version it appeared in, if you know it with certainty; otherwise "unknown".
Do not copy text from advancedcustomfields.com; do not invent settings.
````



<p>For docs, start with the eight categories and five docs each, written from the SCF documentation and the course's own lessons (you have written most of this material yourself by now: safe output, Local JSON, options pages, blocks, hooks, forms, REST).</p>

<ul>
<li>
The home page renders from sections, including the feature grid and the code sample, with one <code>h1</code>.
</li>
<li>
Every field type has a summary, settings, return formats where they exist, and a tested template example; the four PRO-in-ACF types carry the badge.
</li>
<li>
At least 40 docs across the eight categories, each with a source link.
</li>
<li>
The changelog has the last six SCF releases entered from the readme, grouped by type.
</li>
</ul>

## Compare, support, contact, hand-over

<p>The remaining pages, the production checks, and the hand-over that makes this a portfolio piece.</p>

<ol>
<li><strong>Compare</strong>: a page of sections (text and image, a table in the WYSIWYG or a new <code>comparison_table</code> layout with a repeater of feature / ACF PRO / SCF / how verified) written from your own reading of both changelogs, not copied from the course page.</li>
<li><strong>Support</strong>: FAQ section plus links to the WordPress.org forum and the GitHub issues; <strong>Contact</strong>: the Form section with Gravity Forms (production project guide, Gravity variant; the section's allowlist accepts its shortcode); <strong>Security</strong>: how to report, and the hardening list from the 6.9.x changelog; <strong>Download</strong>: install steps, requirements, the one-engine rule.</li>
<li><strong>Global call to action</strong>: "Download SCF" on every page except the download page (set to Nothing there).</li>
<li><strong>Production checks</strong>: the site templates guide's final checklist, WP_DEBUG clean on every template, phone widths, the AI review checklist on every file Claude touched.</li>
<li><strong>Hand-over</strong> (Lesson 26): README, the page-by-page table filled for this site, how to add a doc, a field type and a release; export the field groups; the rubric scored.</li>
</ol>

<blockquote>

<p><strong>Why this is the right second project</strong> It uses every part of the course on content that is real, public and checkable, it produces a site you can show (as an unofficial learning site), and it leaves you with reusable kits: the docs post type, the changelog pattern, the code sample section, the seeding script. The third project, a client's, is then mostly design and content.</p></blockquote>

<ul>
<li>
Compare, Support, Contact, Security and Download pages exist and read well on a phone.
</li>
<li>
The global call to action is on every page except Download.
</li>
<li>
Hand-over document written; field groups exported; rubric scored 80 or more.
</li>
<li>
You can explain, without notes, why code in a field is printed with <code>esc_html()</code> and why the changelog groups rows in PHP instead of querying per type.
</li>
</ul>

## Sources

<a href="https://www.advancedcustomfields.com/">advancedcustomfields.com
The model for the structure only (read 16 Oct 2026).
</a>
<a href="https://wordpress.org/plugins/secure-custom-fields/">SCF on WordPress.org
Readme, changelog, download.
</a>
<a href="https://developer.wordpress.org/secure-custom-fields/">SCF documentation
Facts for your docs, in your own words.
</a>
<a href="https://github.com/WordPress/secure-custom-fields">SCF source
The field classes list for seeding; the changelog detail.
</a>
ACF PRO vs SCF
The course's verified comparison, for your Compare page's facts.

<a href="https://developer.wordpress.org/cli/commands/post/create/">wp post create
The seeding command.
</a>
