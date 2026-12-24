---
title: "Options pages and Local JSON"
description: "Store site-wide content once, and keep your field definitions in version control."
order: 29
section: "Module 8: Options, architecture, and queries"
minutes: 12
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Options pages</b> Read subtopics 1–4: why, how, caching.

<em>Hour 2 · Guided</em> <b>Build the options page</b> Register it, add fields, print them in header/footer.

<em>Hour 3 · Build alone</em> <b>Local JSON</b> Create <code>acf-json</code>, save a group, sync it to a second site.

<em>Hour 4 · Review</em> <b>Workflow notes</b> Write your deployment steps for field changes.

## Senior HTML developer fast-track

<p>Lesson 29 shares <strong>Day 18</strong> of the 30-day plan with Lesson 30. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Project configuration files.</p>

<strong>Spend your time on</strong> 

<p>Options pages for global content and Local JSON so field groups live in Git like any other code.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Site config JSON</td><td>ACF options page values</td></tr><tr><td>Config under version control</td><td>acf-json folder in the theme</td></tr><tr><td>Environment drift</td><td>Sync UI and save_json / load_json filters</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Move a field group to a second install through Git only and resolve a deliberate sync conflict.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=acf+options+page+tutorial">ACF options page</a></li><li><a href="https://www.youtube.com/results?search_query=acf+local+json+version+control">ACF Local JSON</a></li><li><a href="https://www.youtube.com/results?search_query=acf_add_local_field_group+tutorial">Register ACF fields in PHP</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Global data versus post data

<p>So far your ACF fields belonged to a post, page, or custom post type. Some content belongs to the <em>whole site</em>: the phone number in the header, the social links in the footer, a default call-to-action. Storing that on one arbitrary page is fragile, because someone might delete or rename the page. An <strong>options page</strong> is a dedicated admin screen for site-wide field values.</p>

<table>
<thead><tr><th>Content</th><th>Where it should live</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Hero text of one page</td><td>Fields on that page</td><td>It belongs to that page only.</td></tr>
<tr><td>Phone, email, address, opening hours</td><td>Options page</td><td>Reused in header, footer, contact page, schema.</td></tr>
<tr><td>Social media URLs</td><td>Options page (repeater)</td><td>Edited once, shown everywhere.</td></tr>
<tr><td>Site title, tagline</td><td>Core settings (Settings → General)</td><td>WordPress already provides it; do not duplicate.</td></tr>
<tr><td>Menus</td><td>Appearance → Menus</td><td>Core feature with its own UI.</td></tr>
<tr><td>Per-project client name</td><td>Fields on the Project CPT</td><td>Belongs to each project.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Pro feature</strong> Options pages are part of <strong>ACF PRO</strong>. In the free plugin the “Options Page” location rule is not available.</p></blockquote>

## 2 Registering options pages in code

<p>Register the page on the <code>acf/init</code> hook so ACF is guaranteed to be loaded. Always check that the function exists, in case ACF is deactivated, and use a prefix on slugs. Keep this in <code>inc/acf.php</code> (you will create that file tomorrow).</p>

inc/acf.php


````php
<?php
/**
 * ACF integration: options pages.
 *
 * @package folio
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register the site-wide options page and its sub pages.
 */
function folio_register_options_pages() {
	if ( ! function_exists( 'acf_add_options_page' ) ) {
		return;
	}

	acf_add_options_page(
		array(
			'page_title' => __( 'Site Settings', 'folio' ),
			'menu_title' => __( 'Site Settings', 'folio' ),
			'menu_slug'  => 'folio-site-settings',
			'capability' => 'manage_options',
			'redirect'   => true, // Parent opens its first sub page.
			'icon_url'   => 'dashicons-admin-generic',
		)
	);

	acf_add_options_sub_page(
		array(
			'page_title'  => __( 'Header and Footer', 'folio' ),
			'menu_title'  => __( 'Header and Footer', 'folio' ),
			'menu_slug'   => 'folio-header-footer',
			'parent_slug' => 'folio-site-settings',
			'capability'  => 'manage_options',
		)
	);

	acf_add_options_sub_page(
		array(
			'page_title'  => __( 'Contact and Social', 'folio' ),
			'menu_title'  => __( 'Contact and Social', 'folio' ),
			'menu_slug'   => 'folio-contact-social',
			'parent_slug' => 'folio-site-settings',
			'capability'  => 'manage_options',
		)
	);
}
add_action( 'acf/init', 'folio_register_options_pages' );
````


<ul>
<li><code>capability</code> decides who can edit. <code>manage_options</code> means administrators only; the default is <code>edit_posts</code>, which is usually too generous for site-wide settings.</li>
<li><code>redirect =&gt; true</code> makes the parent menu item jump to the first sub page instead of showing an empty screen.</li>
<li>Each page also accepts <code>post_id</code>, which is the storage target. The default is <code>options</code>, which is why you read values with <code>'option'</code>.</li>
</ul>

<blockquote>

<p><strong>UI alternative</strong> Recent ACF PRO 6.x releases also let you create options pages from the admin UI (ACF → Options Pages), and ACF 6.2 introduced this. UI-created pages are saved to the database and, with Local JSON enabled, to a JSON file too. Code registration is shown here because it is explicit, reviewable in Git, and works the same on every site. Check your installed ACF version's menu before relying on the UI.</p></blockquote>

## 3 Assigning fields and reading them in templates

<p>Create a field group (ACF → Field Groups → Add New). Under <strong>Location Rules</strong> choose <em>Options Page</em> <em>is equal to</em> <em>Header and Footer</em>. Add the fields below, then save.</p>


````text
Header and Footer
├─ site_logo          Image (return: Image ID)
├─ header_cta         Link (return: Link Array)
└─ footer_text        Textarea (new lines: Automatically add <br>)
Contact and Social
├─ contact_email      Email
├─ contact_phone      Text
└─ social_links       Repeater: network (Select), url (URL)
````


<p>Read options by passing <code>'option'</code> as the second argument. Treat every value as untrusted output: escape for the context.</p>

template-parts/footer/contact.php


````php
<?php
/**
 * Footer contact block, fed by the options page.
 *
 * @package folio
 */

$folio_email = get_field( 'contact_email', 'option' );
$folio_phone = get_field( 'contact_phone', 'option' );
?>
<address class="site-contact">
	<?php if ( $folio_email ) : ?>
		<a href="mailto:<?php echo esc_attr( antispambot( $folio_email ) ); ?>">
			<?php echo esc_html( antispambot( $folio_email ) ); ?>
		</a>
	<?php endif; ?>

	<?php if ( $folio_phone ) : ?>
		<a href="tel:<?php echo esc_attr( preg_replace( '/[^0-9+]/', '', $folio_phone ) ); ?>">
			<?php echo esc_html( $folio_phone ); ?>
		</a>
	<?php endif; ?>

	<?php if ( have_rows( 'social_links', 'option' ) ) : ?>
		<ul class="social">
			<?php
			while ( have_rows( 'social_links', 'option' ) ) :
				the_row();
				$folio_network = get_sub_field( 'network' );
				$folio_url     = get_sub_field( 'url' );
				if ( ! $folio_url ) {
					continue;
				}
				?>
				<li><a href="<?php echo esc_url( $folio_url ); ?>" rel="noopener"><?php echo esc_html( $folio_network ); ?></a></li>
			<?php endwhile; ?>
		</ul>
	<?php endif; ?>
</address>
````


<ul>
<li><code>have_rows( 'x', 'option' )</code> and <code>get_sub_field()</code> work for repeaters on options pages exactly as on posts, only with the <code>'option'</code> target.</li>
<li><code>antispambot()</code> is a core function that obfuscates email addresses against simple scrapers; the result is still escaped.</li>
<li>Create a small helper such as <code>folio_option( $name )</code> only if you find yourself repeating the same default or fallback. Do not wrap <code>get_field</code> just to rename it.</li>
</ul>

<p>Behind the scenes ACF saves these values in the <code>wp_options</code> table as <code>options_contact_email</code> (the value) and <code>_options_contact_email</code> (the field key reference). You can see both with <em>WP-CLI</em>: <code>wp option get options_contact_email</code>.</p>

## 4 Caching and performance considerations

<p>Options values are cheap, but they are not free. Know these four facts:</p>

<ul>
<li><strong>They live in <code>wp_options</code>.</strong> ACF stores each option as its own row. A very large options page (dozens of repeater rows with many sub fields) creates many rows, and each is read when needed. Keep options pages for genuinely global content.</li>
<li><strong>Per-request caching is automatic.</strong> WordPress caches options in memory within a single request, so calling <code>get_field( 'contact_phone', 'option' )</code> three times does not run three queries. With a persistent object cache (Redis or Memcached) the values are cached across requests too.</li>
<li><strong>Full-page caches hide changes until purged.</strong> If your host or a plugin caches whole pages, editing an option may not show on the front end until that cache is cleared. Teach clients (or add a note to the options page) about this.</li>
<li><strong>Cache expensive <em>derived</em> data, not the option itself.</strong> If you build something heavy from options (a menu tree, an API call), store the result in a transient with <code>set_transient()</code> and delete it when the options page is saved (hook: <code>acf/save_post</code>, checking <code>$post_id === 'options'</code>).</li>
</ul>

inc/acf.php


````php
/**
 * Clear derived caches when any options page is saved.
 *
 * @param int|string $post_id The ACF post ID. 'options' for options pages.
 */
function folio_clear_options_cache( $post_id ) {
	if ( 'options' !== $post_id ) {
		return;
	}
	delete_transient( 'folio_social_markup' );
}
add_action( 'acf/save_post', 'folio_clear_options_cache', 20 );
````


<blockquote>

<p><strong>Check before you rely on it</strong> The value of <code>$post_id</code> is <code>'options'</code> for a default options page. If you set a custom <code>post_id</code> when registering a page, compare to that value instead. Add a temporary <code>error_log( $post_id )</code> to confirm.</p></blockquote>

## 5 ACF Local JSON: field groups as files

<p>By default ACF stores field group definitions in the database. That is a problem for teams: your local site and the live site each have their own copy, and changes do not move by themselves. <strong>Local JSON</strong> fixes this. When a folder named <code>acf-json</code> exists in your <em>active theme</em>, ACF automatically writes one JSON file per field group each time you save, and reads field groups back from those files.</p>


````text
wp-content/themes/folio/
├─ acf-json/                       ★ create this folder; make sure PHP can write to it locally
│  ├─ group_64f1a2b3c4d5e.json     Header and Footer
│  ├─ group_64f1a2b3c4d9f.json     Contact and Social
│  └─ group_650b0aa11c2d3.json     Project fields
├─ functions.php
└─ style.css
````


<p>What a saved file looks like (shortened). The <code>key</code>, the <code>field_</code> keys, and <code>modified</code> are what make syncing reliable:</p>

acf-json/group_64f1a2b3c4d9f.json


````json
{
	"key": "group_64f1a2b3c4d9f",
	"title": "Contact and Social",
	"fields": [
		{
			"key": "field_64f1a2b3d0001",
			"label": "Contact email",
			"name": "contact_email",
			"aria-label": "",
			"type": "email"
		}
	],
	"location": [
		[
			{
				"param": "options_page",
				"operator": "==",
				"value": "folio-contact-social"
			}
		]
	],
	"menu_order": 0,
	"position": "normal",
	"style": "default",
	"label_placement": "top",
	"instruction_placement": "label",
	"active": true,
	"show_in_rest": 0,
	"modified": 1717000000
}
````


<ul>
<li>One file per field group, named after its <strong>key</strong> (<code>group_&hellip;.json</code>). Never rename these files.</li>
<li>In ACF 6.1+ field-group related items you create in the UI, such as post types and taxonomies, can also be written as JSON files in the same folder (named by type, for example <code>post_type_&hellip;.json</code>). In 6.2+ the same applies to UI-created options pages. Commit them with the rest.</li>
<li>The list of attributes varies slightly between ACF versions; treat the file as ACF's own format and let ACF write it. Do not hand-write it.</li>
</ul>

## 6 Sync, filters, and the deployment workflow

<p><strong>Sync.</strong> ACF compares each JSON file's <code>modified</code> time with the database copy. If a file is <em>newer</em> (for example you pulled a commit from Git), ACF shows <strong>Sync available</strong> as a tab/link on the Field Groups list. Select the groups and run the <strong>Sync</strong> bulk action; ACF copies the file's definition into the database. If the file is the only copy, the group still works because ACF loads it directly from JSON, but syncing keeps the database and the UI in line.</p>

<p><strong>Changing the folder.</strong> Use filters (in <code>inc/acf.php</code>) when you do not want the default location:</p>

inc/acf.php


````text
/**
 * Save field groups to a custom folder.
 *
 * @param string $path Default save path.
 * @return string
 */
function folio_acf_json_save_point( $path ) {
	return get_stylesheet_directory() . '/acf-json';
}
add_filter( 'acf/settings/save_json', 'folio_acf_json_save_point' );

/**
 * Load field groups from the folder (and remove the default path).
 *
 * @param array $paths Folders ACF will read JSON from.
 * @return array
 */
function folio_acf_json_load_point( $paths ) {
	unset( $paths[0] );
	$paths[] = get_stylesheet_directory() . '/acf-json';
	return $paths;
}
add_filter( 'acf/settings/load_json', 'folio_acf_json_load_point' );
````


<p><code>acf/settings/save_json</code> takes one path (a string); <code>acf/settings/load_json</code> takes an <em>array</em> of paths, which is how a plugin and a theme can each contribute JSON. Declaring them yourself is optional when the default <code>acf-json</code> in the theme is what you want.</p>

<p><strong>Team workflow.</strong> </p>


````text
Local   edit field group → Save           ACF writes acf-json/group_*.json
   │
   ▼
Git     review the diff → commit → push   JSON is part of the code review
   │
   ▼
Server  deploy / git pull                 files arrive on staging or live
   │
   ▼
Admin   ACF → Field Groups → Sync available → Sync  DB updated; fields live
````


<table>
<thead><tr><th>Approach</th><th>Pros</th><th>Cons</th></tr></thead>
<tbody>
<tr><td><strong>Database only</strong> </td><td>Zero setup.</td><td>No history, hard to move between sites, easy to drift.</td></tr>
<tr><td><strong>Local JSON</strong> </td><td>Versioned, reviewable, deployable; ACF reads files faster than querying the database; works with the admin UI.</td><td>Needs a writable folder locally and a Sync step; merge conflicts if two people edit the same group.</td></tr>
<tr><td><strong>PHP registration (<code>acf_add_local_field_group</code>)</strong> </td><td>Fully in code, no sync step, can be generated; groups are locked from UI edits.</td><td>Verbose to write by hand; you lose the UI as the editing tool (you can export PHP from ACF → Tools to get a starting point); keys must be unique and stable.</td></tr>
</tbody>
</table>

<p>A minimal PHP registration looks like this. Keys must start with <code>group_</code> and <code>field_</code> and must never change once used:</p>

inc/acf-fields/project.php


````php
add_action(
	'acf/init',
	function () {
		if ( ! function_exists( 'acf_add_local_field_group' ) ) {
			return;
		}

		acf_add_local_field_group(
			array(
				'key'      => 'group_folio_project_details',
				'title'    => 'Project details',
				'fields'   => array(
					array(
						'key'   => 'field_folio_project_client',
						'label' => 'Client',
						'name'  => 'client',
						'type'  => 'text',
					),
				),
				'location' => array(
					array(
						array(
							'param'    => 'post_type',
							'operator' => '==',
							'value'    => 'project',
						),
					),
				),
			)
		);
	}
);
````


<blockquote>

<p><strong>Never do both for the same group</strong> If a field group exists in <code>acf-json/</code> and is also registered in PHP with the same key, you get confusing behaviour. Pick one method per group. This course uses Local JSON for the portfolio project.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Register a “Site Settings” options page with two sub pages in <code>acf/init</code>, limited to administrators.
</li>
<li>
Create field groups for contact details (email, phone) and a social-links repeater, located on the options pages.
</li>
<li>
Print the options in your header and footer with proper escaping (<code>esc_html</code>, <code>esc_url</code>, <code>esc_attr</code>).
</li>
<li>
Create <code>acf-json</code> in your theme, save a field group, and confirm a <code>group_*.json</code> file appears.
</li>
<li>
Copy the theme to a second local site, open Field Groups, and use <strong>Sync available</strong> to import the groups.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Forgetting the <code>'option'</code> argument.</b> <code>get_field( 'contact_email' )</code> inside a page template reads that page's own meta and returns nothing. Options need <code>get_field( 'contact_email', 'option' )</code>.</li>
<li><b>No <code>acf-json</code> folder, or not writable.</b> ACF silently falls back to the database. Create the folder first and check permissions, then save the group again.</li>
<li><b>Editing live without committing the JSON.</b> If someone changes fields on production, the next deploy overwrites or conflicts. Make field changes locally, commit, deploy, then Sync. Treat the live admin as read-only for field groups.</li>
</ul>

## Self-check

<details><summary>Where does ACF store options page values, and how are they read?</summary>
In the <code>wp_options</code> table, as <code>options_{field_name}</code> plus a hidden <code>_options_{field_name}</code> key reference. You read them with <code>get_field( 'name', 'option' )</code> or <code>the_field( 'name', 'option' )</code>.
</details>

<details><summary>What triggers the “Sync available” notice?</summary>
A JSON file in <code>acf-json</code> has a newer <code>modified</code> time than the matching field group in the database, typically after pulling a commit or copying files from another site.
</details>

<details><summary>Why register options pages on <code>acf/init</code> rather than directly in functions.php?</summary>
Because ACF may not be loaded yet when the theme file runs. <code>acf/init</code> fires once ACF is ready, and checking <code>function_exists()</code> avoids a fatal error if the plugin is deactivated.
</details>

Mark Lesson 29 complete
