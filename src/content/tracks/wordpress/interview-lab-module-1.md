---
title: "Interview lab: module 1"
description: "Questions companies ask about module 1, with model answers."
order: 46
section: "Interview labs"
minutes: 14
level: "Intermediate"
---

<p>For this module, interviewers are testing whether you have a correct mental map of a WordPress install: what is core, what is yours, where data lives, and how a request becomes a page. As a career-changer, lean on your front-end experience for the output side, but show that you respect the PHP and database side by naming real files, constants and tables.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
Walk me through the folders and root files of a WordPress install. Which parts are yours and which are never touched?</summary>

<p><strong>Model answer:</strong> At the root there are core files such as <code>index.php</code>, <code>wp-load.php</code>, <code>wp-settings.php</code> and the <code>wp-admin</code> and <code>wp-includes</code> folders. All of that is replaced on every core update. The one root file that belongs to the site is <code>wp-config.php</code>, which holds database credentials, salts, the table prefix and environment constants. Everything custom lives in <code>wp-content</code>: <code>themes</code>, <code>plugins</code>, <code>mu-plugins</code> (must-use, always loaded), and <code>uploads</code> (user media, usually excluded from version control). So the working rule is that I only commit and edit things under <code>wp-content</code>, plus configuration. Core is treated as a dependency, similar to <code>node_modules</code>.</p>

<p><strong>Likely follow-up:</strong> Why must core never be edited? Because updates overwrite it, so your change silently disappears or conflicts, it makes security patching risky, and nobody can reproduce the site from a clean install. Hooks, filters and child themes exist so you never need to.</p>

<p><strong>Red flag:</strong> Saying you would just tweak a core file or a plugin file directly "because it is faster", or not knowing that <code>uploads</code> and <code>wp-config.php</code> are environment-specific.</p>
</details>

<details>
<summary>
Junior
What does <code>wp-config.php</code> do, and which debug constants would you set on a development site?</summary>

<p><strong>Model answer:</strong> It is the site configuration file: database name, user, host, authentication keys and salts, <code>$table_prefix</code>, and constants that change core behaviour. For debugging I set <code>WP_DEBUG</code> to true, <code>WP_DEBUG_LOG</code> to true so errors go to <code>wp-content/debug.log</code>, and <code>WP_DEBUG_DISPLAY</code> to false so notices do not break the layout or leak onto the page. <code>SCRIPT_DEBUG</code> loads unminified core scripts, and <code>SAVEQUERIES</code> records queries but costs performance, so it is only for short sessions. These go above the "stop editing" comment. On production I keep display off and debugging disabled, or use logging only briefly, because logs can expose paths and take disk space.</p>

<p><strong>Likely follow-up:</strong> How do you stop users editing code in wp-admin? Set <code>DISALLOW_FILE_EDIT</code> to true; <code>DISALLOW_FILE_MODS</code> goes further and blocks installs and updates too.</p>

<p><strong>Red flag:</strong> Leaving <code>WP_DEBUG_DISPLAY</code> on in production, or committing real credentials and salts into a public repository.</p>
</details>

<details>
<summary>
Mid
Name the main default database tables and what each stores. Why does WordPress use <code>wp_postmeta</code> instead of adding columns to <code>wp_posts</code>?</summary>

<p><strong>Model answer:</strong> <code>wp_posts</code> holds all content types, distinguished by the <code>post_type</code> column: posts, pages, attachments, revisions, nav menu items and custom post types. <code>wp_postmeta</code> is a key-value table linked by <code>post_id</code>, used for custom fields and plugin data. <code>wp_options</code> stores site settings and plugin configuration, and rows with <code>autoload</code> set to yes are loaded on every request. Taxonomies use <code>wp_terms</code>, <code>wp_term_taxonomy</code> and <code>wp_term_relationships</code>, with <code>wp_termmeta</code> for term fields. Users live in <code>wp_users</code> and <code>wp_usermeta</code>, comments in <code>wp_comments</code> and <code>wp_commentmeta</code>. The meta tables exist because core cannot predict what every plugin needs, and a fixed schema would force schema changes for each one. The trade-off is that queries on meta are slower and hard to index.</p>

<p><strong>Likely follow-up:</strong> What is a risk in <code>wp_options</code>? Large autoloaded rows, often from old plugins, slow every page load, so I audit autoload size.</p>

<p><strong>Red flag:</strong> Writing raw SQL against these tables instead of using <code>WP_Query</code>, <code>get_post_meta()</code> or <code>$wpdb->prepare()</code>, or assuming the prefix is always <code>wp_</code>.</p>
</details>

<details>
<summary>
Mid
How would you explain the WordPress request lifecycle and template hierarchy to a front-end team? For example, which template renders the home page, and what is the difference between <code>front-page.php</code> and <code>home.php</code>?</summary>

<p><strong>Model answer:</strong> Think of it as a server-side router plus build step. Every request hits <code>index.php</code>, which loads <code>wp-load.php</code>, then <code>wp-config.php</code> and <code>wp-settings.php</code>. Core then loads mu-plugins, active plugins, and the theme's <code>functions.php</code>, firing hooks such as <code>plugins_loaded</code>, <code>after_setup_theme</code> and <code>init</code> along the way. WordPress parses the URL into a main query, then the template loader picks the most specific file the theme has, falling back down a chain to <code>index.php</code>. For the front page, <code>front-page.php</code> wins if it exists, whatever the Reading settings are. <code>home.php</code> is the blog posts index, which is the front page only when "Your latest posts" is selected, or the assigned Posts page otherwise. If neither file exists, a static front page falls back to <code>page.php</code>, then <code>index.php</code>. A single custom post type entry goes <code>single-{post_type}.php</code>, <code>single.php</code>, <code>singular.php</code>, <code>index.php</code>.</p>

<p><strong>Likely follow-up:</strong> How do you see which template loaded? Query Monitor shows the template file and the hierarchy candidates in the admin bar panel.</p>

<p><strong>Red flag:</strong> Believing <code>home.php</code> is always the home page, or not knowing that block themes use HTML templates in <code>templates/</code> with a similar hierarchy.</p>
</details>



### Real-world scenarios



<details>
<summary>
Mid
The site shows a white screen right after a plugin update. You cannot reach wp-admin. What do you do?</summary>

<p><strong>Model answer:</strong> First I tell the client I am looking at it and check whether a backup or staging copy exists. A white screen is usually a PHP fatal error with display turned off, so I enable <code>WP_DEBUG</code> and <code>WP_DEBUG_LOG</code> with display off and read <code>wp-content/debug.log</code>. The stack trace normally names the file and the plugin or theme. If I need the site back immediately, I rename that plugin's folder in <code>wp-content/plugins</code> by FTP, SSH or WP-CLI, which deactivates it. Once the site is up, I reproduce the problem on staging, compare PHP version and plugin versions, and use Query Monitor to look for errors and slow queries. Then I fix, roll back or replace it, and turn debugging back off. Recent WordPress versions can also send a recovery-mode email for fatal errors, which is worth checking.</p>

<p><strong>Likely follow-up:</strong> What if the log is empty? Check the PHP error log from the host, memory limits, and whether <code>wp-content</code> is writable.</p>

<p><strong>Red flag:</strong> Debugging live with errors displayed to visitors, or deleting random plugins without reading the log first.</p>
</details>

<details>
<summary>
Mid
A client edited files directly in the parent theme, and the next theme update wiped their changes. How do you fix it and prevent it?</summary>

<p><strong>Model answer:</strong> I restore the previous version from a backup or the client's copy and diff it against the new release to see exactly what changed. Then I move each change to the right place: template overrides go in a child theme, behaviour changes go in a hook or filter in the child's <code>functions.php</code> or a site plugin, and styling goes in the child stylesheet or custom CSS. To prevent a repeat, I put the project in version control, set <code>DISALLOW_FILE_EDIT</code> so the admin editor is off, and give the client a safe way to make changes, such as theme options or blocks. I would also explain it in plain terms: the theme is a vendor dependency, and edits to vendor code are lost on update.</p>

<p><strong>Likely follow-up:</strong> What if it is a block theme? Use a child theme or Site Editor customisations, which are stored in the database as user data, so they survive updates.</p>

<p><strong>Red flag:</strong> Blaming the client and re-editing the parent theme again, with no version control or child theme.</p>
</details>

<details>
<summary>
Mid
After a client switches themes, the "Case Studies" custom post type vanishes from the admin menu. What happened and what is the right architecture?</summary>

<p><strong>Model answer:</strong> The post type was registered with <code>register_post_type()</code> inside the old theme's <code>functions.php</code>. When the theme was deactivated that code stopped running, so the type is unregistered. The posts are still in <code>wp_posts</code> with their <code>post_type</code> value, just not accessible. Fix it by moving the registration to a plugin, or a mu-plugin if the site must always have it. Content models and data belong to the site, not to the presentation layer, so they should survive any redesign. After moving, I flush permalinks once by visiting Settings, Permalinks, or by calling <code>flush_rewrite_rules()</code> on plugin activation only, never on every request.</p>

<p><strong>Likely follow-up:</strong> Where does the new theme's template for it go? A <code>single-case-study.php</code> and <code>archive-case-study.php</code> in the theme.</p>

<p><strong>Red flag:</strong> Suggesting to copy the old theme code into the new theme, repeating the same coupling problem.</p>
</details>

<details>
<summary>
Senior
Your team lead asks where a site-specific tweak should live: hiding a dashboard widget, adding a custom image size, and registering a tracking snippet. Theme, plugin or mu-plugin? Justify it.</summary>

<p><strong>Model answer:</strong> I decide by lifecycle and ownership. Anything about presentation tied to this design, such as the image size used by templates or theme supports, goes in the theme. Functionality that should survive a theme change, such as the dashboard widget cleanup or custom post types, goes in a site plugin. A tracking snippet the client should be able to turn off belongs in a normal plugin or a managed tool. A mu-plugin is for things that must always run and must not be disabled from the admin, such as security rules or environment guards. It loads before regular plugins in alphabetical order, so it can set hooks early. Its limits matter: no activation hooks, no update notices, and only top-level PHP files are auto-loaded, so folders need a loader file. I also keep it small and documented, so it does not become a hidden junk drawer.</p>

<p><strong>Likely follow-up:</strong> How does load order affect hooks? Code must attach to the right hook, for example registering post types on <code>init</code>, so plugin and theme load order rarely matters if you use hooks well.</p>

<p><strong>Red flag:</strong> Putting everything in the theme's <code>functions.php</code>, or reaching for mu-plugins for every tweak without understanding the maintenance cost.</p>
</details>

<details>
<summary>
Senior
You migrated a site from staging to production. The front end loads but redirects to the staging domain and styles are broken. What is wrong and how do you fix it safely?</summary>

<p><strong>Model answer:</strong> The database still holds the old URLs, mainly the <code>siteurl</code> and <code>home</code> rows in <code>wp_options</code>, plus absolute URLs inside post content, widgets and meta. I would first take a backup. For an immediate fix I can define <code>WP_HOME</code> and <code>WP_SITEURL</code> in <code>wp-config.php</code>, which override the database values. For the permanent fix I run a serialisation-aware search and replace, with WP-CLI's <code>wp search-replace</code> using a dry run first. A plain SQL find and replace is dangerous because serialized data stores string lengths and would corrupt. Afterwards I flush caches, regenerate permalinks if needed, check mixed content and HTTPS, and remove the temporary constants if the database is correct.</p>

<p><strong>Likely follow-up:</strong> Why does the backend lock out sometimes? A wrong <code>siteurl</code> breaks login cookies and asset URLs, so the constants in config are the quick recovery path.</p>

<p><strong>Red flag:</strong> Running a raw SQL <code>REPLACE()</code> across the whole database, or leaving the override constants in forever without noting it.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Write a small mu-plugin that registers a "Case Study" custom post type so it survives theme changes. Explain where the file goes.</summary>

<p><strong>Model answer:</strong> The file goes directly in <code>wp-content/mu-plugins/</code>, because subfolders are not scanned. It needs no plugin header, though a comment helps. I register on <code>init</code>, give it a text domain, and make it REST-enabled so the block editor works. I do not flush rewrite rules here. Instead I note that permalinks need saving once after deployment.</p>
wp-content/mu-plugins/site-case-studies.php


````php
<?php
/**
 * Site content model: Case Studies.
 * Lives in mu-plugins so it survives theme changes.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'init', 'mysite_register_case_study' );

function mysite_register_case_study() {
	register_post_type(
		'case_study',
		array(
			'labels'       => array(
				'name'          => __( 'Case Studies', 'mysite' ),
				'singular_name' => __( 'Case Study', 'mysite' ),
			),
			'public'       => true,
			'has_archive'  => true,
			'rewrite'      => array( 'slug' => 'case-studies' ),
			'menu_icon'    => 'dashicons-portfolio',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
			'show_in_rest' => true,
		)
	);
}
````



<p><strong>Likely follow-up:</strong> What would you change for a regular plugin? Add a plugin header, and flush rewrite rules in an activation hook, not on <code>init</code>.</p>

<p><strong>Red flag:</strong> Calling <code>flush_rewrite_rules()</code> on every page load, or registering the type on a hook that has already fired.</p>
</details>

<details>
<summary>
Mid
Show the debug block you would put in <code>wp-config.php</code> for local development, and how it differs for production.</summary>

<p><strong>Model answer:</strong> I place it above the "That's all, stop editing" comment. Locally I enable debugging and logging but hide on-screen output, so layout checks stay clean and I tail the log. On production, debugging is off, and the display flag is explicitly false in case something enables it. I also set the environment type so code and plugins can branch on it with <code>wp_get_environment_type()</code>, and I disable the file editor everywhere.</p>
wp-config.php (local)


````text
define( 'WP_ENVIRONMENT_TYPE', 'local' );

define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );        // wp-content/debug.log
define( 'WP_DEBUG_DISPLAY', false );   // keep errors out of the HTML
define( 'SCRIPT_DEBUG', true );        // unminified core JS/CSS

define( 'DISALLOW_FILE_EDIT', true );

/* That's all, stop editing! Happy publishing. */
````



<p><strong>Likely follow-up:</strong> How do you inspect slow queries? Install Query Monitor, or use <code>SAVEQUERIES</code> briefly, then check <code>$wpdb->queries</code>.</p>

<p><strong>Red flag:</strong> Putting the constants below the "stop editing" line where they may be loaded too late, or leaving <code>SAVEQUERIES</code> on in production.</p>
</details>

<details>
<summary>
Senior
Write a temporary helper that logs which template file WordPress chose for each front-end request, for use while debugging a template hierarchy question.</summary>

<p><strong>Model answer:</strong> The <code>template_include</code> filter receives the chosen template path and must return a path, so I hook in, log, and return the value untouched. I limit it to non-admin requests and only when debug logging is on, and I escape nothing into HTML because it only writes to the log. I would remove it afterwards or put it in a local-only mu-plugin; in daily work Query Monitor gives the same information without code.</p>
wp-content/mu-plugins/log-template.php


````php
<?php
defined( 'ABSPATH' ) || exit;

add_filter( 'template_include', 'mysite_log_template', 99 );

function mysite_log_template( $template ) {
	if ( defined( 'WP_DEBUG_LOG' ) && WP_DEBUG_LOG && ! is_admin() ) {
		$uri = isset( $_SERVER['REQUEST_URI'] )
			? sanitize_text_field( wp_unslash( $_SERVER['REQUEST_URI'] ) )
			: '';
		error_log( sprintf( 'Template for %s: %s', $uri, basename( $template ) ) );
	}
	return $template; // Always return the path.
}
````



<p><strong>Likely follow-up:</strong> Why priority 99? To run late and see the final result after other callbacks that may swap the template.</p>

<p><strong>Red flag:</strong> Forgetting to return <code>$template</code>, which blanks every page, or leaving the logger active on production.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/">Debugging in WordPress (developer.wordpress.org)</a></li>
<li><a href="https://developer.wordpress.org/themes/basics/template-hierarchy/">Template Hierarchy (developer.wordpress.org)</a></li>
<li><a href="https://developer.wordpress.org/advanced-administration/plugins/mu-plugins/">Must Use Plugins (developer.wordpress.org)</a></li>
<li><a href="https://developer.wordpress.org/apis/wp-config-php/">Editing wp-config.php (developer.wordpress.org)</a></li>
<li><a href="https://wordpress.org/plugins/query-monitor/">Query Monitor plugin page (wordpress.org)</a></li>
</ul></p>
