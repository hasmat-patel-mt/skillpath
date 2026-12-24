---
title: "Reference: Interview questions"
description: "Eighty-seven questions a WordPress theme developer is asked, from first job to senior. Use them after each phase to test yourself, and before an interview to practise saying the answers out loud. Every answer is short enough to say in under a minute."
order: 39
section: "Reference"
minutes: 34
level: "Intermediate"
---

## How to use this page

<ol>
<li><strong>Answer out loud before you open the answer.</strong> Reading an answer feels like knowing it. Saying it shows whether you do.</li>
<li><strong>Build each answer in three parts:</strong> what it is in one sentence, an example from a project (Harbor Fitness counts), and one trade-off or thing that goes wrong. The third part is what makes an answer sound senior.</li>
<li><strong>Mark your level honestly.</strong> Basic questions follow Phases 0 and 1. Intermediate questions follow Phases 2 and 3. Senior questions follow Phases 4 and 5 and real project work.</li>
</ol>

<p>87 questions shown.</p>

## WordPress core

<details><summary>What is the difference between a post, a page and a custom post type?
Basic
</summary>

<p>All three are rows in the same table, <code>wp_posts</code>, with a different <code>post_type</code>. Posts are dated and have categories and tags: news, a blog. Pages are timeless and can have parent pages: About, Contact. A custom post type is a type you register for your own structured content, for example <code>trainer</code>, with its own admin menu, URLs and templates.</p>
</details>

<details><summary>What is the difference between a theme and a plugin?
Basic
</summary>

<p>A theme controls how the site looks: templates, CSS, JS. A plugin adds a function that should keep working whatever the theme is. Only one theme is active; many plugins are.</p>

<p>A good follow-up to mention: post types are content, so in a strict setup they are registered in a plugin, so the content stays visible if the theme changes. Many agency builds register them in the theme because theme and site are built as one. Know which you chose and why.</p>
</details>

<details><summary>Which folders in a WordPress install do you work in, and which do you never edit?
Basic
</summary>

<p>I work in <code>wp-content</code>: my theme in <code>themes/</code>, sometimes a small plugin in <code>plugins/</code> or <code>mu-plugins/</code>. <code>uploads/</code> holds media. I never edit <code>wp-admin</code>, <code>wp-includes</code> or a third-party plugin, because an update overwrites the change.</p>
</details>

<details><summary>You register a new post type and its URLs give a 404. Why?
Basic
</summary>

<p>WordPress keeps its URL rules (rewrite rules) saved in the database, and the saved set does not yet contain the new post type. Opening Settings &rsaquo; Permalinks and saving rebuilds them. I do not call <code>flush_rewrite_rules()</code> on every request, because rebuilding is slow.</p>
</details>

<details><summary>Explain what happens between a URL being requested and the HTML being sent.
Intermediate
</summary>

<p>WordPress loads core, the active plugins and the theme's <code>functions.php</code>. The rewrite rules turn the URL into query variables. The main query fetches the matching posts and sets flags such as "single" or "archive". The template hierarchy picks the most specific template file that exists in the theme. That file runs: header, the Loop, footer. The output is sent.</p>

<p>The important point: the content is fetched before the template runs.</p>
</details>

<details><summary>What is the difference between an action and a filter? Give one example of each.
Intermediate
</summary>

<p>Both are hooks. An action lets me run code at a moment and returns nothing: <code>add_action( 'wp_enqueue_scripts', 'harbor_assets' )</code>. A filter hands me a value that I change and must return: <code>add_filter( 'excerpt_length', ... )</code> returns a number.</p>

<p>The usual bug is a filter callback that forgets to return, which makes the value empty.</p>
</details>

<details><summary>Name the main database tables. Where is a custom field value stored?
Intermediate
</summary>

<p><code>wp_posts</code> for all content, <code>wp_postmeta</code> for extra values per post, <code>wp_options</code> for site settings, the three term tables for taxonomies, <code>wp_users</code> and <code>wp_usermeta</code>, and the comments tables.</p>

<p>A field value on a post is a row in <code>wp_postmeta</code> with the field name as <code>meta_key</code>. ACF adds a second row with an underscore in front of the name that holds the field key. Options page values are in <code>wp_options</code> with the prefix <code>options_</code>.</p>
</details>

<details><summary>When do you use a taxonomy and when a select field?
Intermediate
</summary>

<p>A taxonomy when visitors filter by the value or open a list of it: it gives term archive URLs and fast queries. A select field when the value is only shown on the item. Class type is a taxonomy because <code>/class-type/yoga/</code> is a page; class level is a field because it is only printed.</p>
</details>

<details><summary>What is the difference between a classic theme and a block theme?
Intermediate
</summary>

<p>A classic theme has PHP templates chosen by the template hierarchy, and menus and widgets in the admin. A block theme has HTML templates made of block markup, a <code>theme.json</code> for settings and styles, and is edited in the Site Editor. A classic theme can still use the block editor for content and can have a <code>theme.json</code>.</p>
</details>

<details><summary>What is the main query, and how do you change it correctly?
Senior
</summary>

<p>It is the query WordPress builds from the URL. To change it I hook <code>pre_get_posts</code> and check three things: not in the admin, it is the main query, and it is the page I mean.</p>
inc/queries.php


````php
function harbor_trainer_archive_order( $query ) {
	if ( is_admin() || ! $query->is_main_query() || ! $query->is_post_type_archive( 'trainer' ) ) {
		return;
	}
	$query->set( 'orderby', 'title' );
	$query->set( 'order', 'ASC' );
}
add_action( 'pre_get_posts', 'harbor_trainer_archive_order' );
````



<p>I do not use <code>query_posts()</code>, which replaces the main query and breaks pagination, and I do not run a second <code>WP_Query</code> in the template to replace the first, which queries twice.</p>
</details>

<details><summary>What do the third and fourth arguments of <code>add_action()</code> do?
Senior
</summary>

<p>The third is the priority, default 10; lower runs earlier. The fourth is how many arguments my callback receives, default 1. To remove someone else's callback with <code>remove_action()</code> I must pass the same priority, and do it after they added it.</p>
</details>

<details><summary>What is a child theme, and when is it the wrong tool?
Senior
</summary>

<p>A child theme inherits a parent theme and overrides single files, so the parent can still be updated. It is right when customising a theme someone else maintains. It is the wrong tool for a theme we wrote ourselves: we just edit the theme. It is also wrong for adding functions that have nothing to do with presentation; that is a plugin.</p>
</details>

## Theme development

<details><summary>Which files must a classic theme have?
Basic
</summary>

<p><code>style.css</code> with the theme header comment, and <code>index.php</code>. In practice also <code>functions.php</code>, <code>header.php</code> and <code>footer.php</code>.</p>
</details>

<details><summary>What is the template hierarchy? Which file renders a single post of the type <code>trainer</code>?
Basic
</summary>

<p>It is the ordered list of file names WordPress tries for each kind of request; it uses the first that exists. For one trainer: <code>single-trainer-{slug}.php</code>, <code>single-trainer.php</code>, <code>single.php</code>, <code>singular.php</code>, <code>index.php</code>. The name uses the post type key, not the URL slug.</p>
</details>

<details><summary>What do <code>get_header()</code>, <code>get_footer()</code> and <code>get_template_part()</code> do?
Basic
</summary>

<p>They include other theme files: <code>header.php</code>, <code>footer.php</code>, and any part such as <code>template-parts/card.php</code>. <code>get_template_part()</code> takes a third argument, an array of values, which the part reads as <code>$args</code>.</p>
</details>

<details><summary>Why must a theme call <code>wp_head()</code> and <code>wp_footer()</code>?
Basic
</summary>

<p>They are where WordPress and plugins print the title, enqueued styles and scripts, and the admin bar. Without them the theme's own CSS and most plugins do not load.</p>
</details>

<details><summary>How do you load CSS and JavaScript in a theme? Why not write the tags in <code>header.php</code>?
Intermediate
</summary>

<p>With <code>wp_enqueue_style()</code> and <code>wp_enqueue_script()</code> inside a function hooked to <code>wp_enqueue_scripts</code>. Each file has a handle, a URL, dependencies and a version.</p>

<p>Reasons: a file loads once even if a plugin asks for it too, dependencies load in order, the version busts caches, and other code can remove or replace a file.</p>
</details>

<details><summary>Explain the Loop. What do <code>have_posts()</code> and <code>the_post()</code> do?
Intermediate
</summary>

<p><code>have_posts()</code> asks whether another post is left in the current query. <code>the_post()</code> moves to it and sets it as the current post, so template tags such as <code>the_title()</code> and <code>get_field()</code> refer to it. On a single page the Loop runs once.</p>
</details>

<details><summary>What is the difference between <code>the_title()</code> and <code>get_the_title()</code>?
Intermediate
</summary>

<p><code>the_title()</code> prints. <code>get_the_title()</code> returns the value, so I can test it, change it or put it in an attribute with <code>esc_attr()</code>. Most WordPress functions come in such pairs, and <code>the_field()</code> and <code>get_field()</code> follow the same pattern.</p>
</details>

<details><summary>How do you add a navigation menu to a theme?
Intermediate
</summary>

<p>Register a location with <code>register_nav_menus()</code> on <code>after_setup_theme</code>, then print it with <code>wp_nav_menu( array( 'theme_location' =&gt; 'header_menu' ) )</code>. The admin user builds a menu and assigns it to the location. For Bootstrap markup I add the classes with a walker or the menu class filters.</p>
</details>

<details><summary>What is the difference between <code>front-page.php</code>, <code>home.php</code> and <code>index.php</code>?
Intermediate
</summary>

<p><code>front-page.php</code> renders the site's front page whatever the Reading setting is. <code>home.php</code> renders the list of blog posts, which is the front page only if no static page is set. <code>index.php</code> is the last fallback for everything.</p>
</details>

<details><summary>How do you make a page template an editor can choose?
Intermediate
</summary>

<p>A PHP file with a comment at the top: <code>Template Name: Landing page</code>. It then appears in the Template dropdown of a page. <code>Template Post Type:</code> makes it available to other post types. This differs from <code>page-{slug}.php</code>, which WordPress applies by itself to one page.</p>
</details>

<details><summary>How do you print an image from the Media Library properly?
Intermediate
</summary>

<p>With <code>wp_get_attachment_image( $id, 'large' )</code>. It prints the full tag with width and height, <code>srcset</code> and <code>sizes</code>, lazy loading and the alt text from the Media Library. I register extra sizes with <code>add_image_size()</code>. A hard-coded <code>&lt;img src&gt;</code> with the full-size URL loses all of that.</p>
</details>

<details><summary>You receive a finished static HTML and Bootstrap build. Walk me through turning it into a WordPress theme.
Senior
</summary>

<ol>
<li>Read every page and sort each piece: same on all pages, site-wide value, content of one page, list of similar items. That gives the templates, the options, the fields and the post types.</li>
<li>Create the theme, split the layout into <code>header.php</code>, <code>footer.php</code> and templates, and enqueue the assets. Compare with the static build in the browser.</li>
<li>Replace the menu with <code>wp_nav_menu()</code> and theme-folder paths with <code>get_theme_file_uri()</code>.</li>
<li>Register post types and taxonomies. Build the field groups and save them as Local JSON.</li>
<li>Replace hard-coded content template by template: read the field, guard the empty case, escape. Repeated blocks become loops and template parts.</li>
<li>Test with empty, short and very long content, as an Editor, then deploy to staging.</li>
</ol>

<p>The worked example is on the start page.</p>
</details>

<details><summary>How do you keep a theme with 25 page sections maintainable?
Senior
</summary>

<p>One template part per section, named exactly like its layout. One render function that loops the sections, checks the layout name against an allowed list and loads the part. Each part starts with a block that reads its fields, returns early when the required one is empty, and then has only markup. Shared pieces such as buttons are their own parts. Logic lives in <code>inc/</code>. CSS is organised by section with the same names.</p>
</details>

<details><summary>How do you make a theme translatable?
Senior
</summary>

<p>Every fixed text goes through a translation function with the theme's text domain: <code>esc_html__( 'Read more', 'harbor' )</code>, or <code>esc_html_e()</code> to print. For a sentence with a variable I use <code>printf()</code> with a placeholder, never string joining, because word order differs between languages. The text domain is declared in <code>style.css</code>.</p>
</details>

<details><summary>Which <code>add_theme_support()</code> calls go into a new theme?
Senior
</summary>

<p><code>title-tag</code> so WordPress prints the title, <code>post-thumbnails</code> for featured images, <code>html5</code> for modern markup of forms and galleries, and <code>custom-logo</code>. If the block editor is used: <code>editor-styles</code>, <code>responsive-embeds</code> and <code>align-wide</code>. All inside a function on <code>after_setup_theme</code>.</p>
</details>

## PHP for themes

<details><summary>Where does PHP run, and why is it not visible in View Source?
Basic
</summary>

<p>On the server, before anything is sent. The server runs the PHP and sends only its output, which is HTML. JavaScript runs afterwards in the browser.</p>
</details>

<details><summary>What is the difference between <code>echo</code> and <code>return</code>?
Basic
</summary>

<p><code>echo</code> prints a value into the page at that point. <code>return</code> ends a function and hands the value to the caller, who decides what to do with it. A function used inside a string must return.</p>
</details>

<details><summary>What is an associative array?
Basic
</summary>

<p>A list whose values have names: <code>array( 'url' =&gt; '...', 'title' =&gt; '...' )</code>. It is PHP's version of a JavaScript object literal. A Link field and a Repeater row both return one.</p>
</details>

<details><summary>What is the difference between <code>=</code>, <code>==</code> and <code>===</code>?
Basic
</summary>

<p><code>=</code> assigns. <code>==</code> compares after converting types, so <code>'1' == 1</code> is true. <code>===</code> compares value and type. I use <code>===</code>. A single <code>=</code> inside an <code>if</code> is a bug that makes the condition always true.</p>
</details>

<details><summary>What does <code>empty()</code> treat as empty, and when does that hurt?
Intermediate
</summary>

<p>A missing variable, <code>null</code>, <code>false</code>, an empty string, an empty array, <code>0</code> and <code>'0'</code>. It hurts when zero is a real value: a price of 0 or 0 years of experience is hidden. Then I test <code>'' !== $value &amp;&amp; null !== $value</code>.</p>
</details>

<details><summary>What is the alternative syntax, and why do templates use it?
Intermediate
</summary>

<p><code>if ( ... ) :</code> with <code>endif;</code>, <code>foreach ( ... ) :</code> with <code>endforeach;</code>, <code>while ( ... ) :</code> with <code>endwhile;</code>. With a lot of HTML between the opening and the end, a named ending is easier to match than a closing brace.</p>
</details>

<details><summary>The site shows a white screen after a change. What do you do?
Intermediate
</summary>

<p>Read the error first. With <code>WP_DEBUG</code> and <code>WP_DEBUG_LOG</code> on, the last lines of <code>wp-content/debug.log</code> give the type, the message, the file and the line. If it is my last change, I fix or revert it. If it is a plugin, I rename its folder to switch it off. On production I do not turn on error display; I use the log or reproduce it locally.</p>
</details>

<details><summary>Why do theme functions have a prefix?
Intermediate
</summary>

<p>All PHP functions share one global space. Two functions with the same name stop the site with "Cannot redeclare". A prefix such as <code>harbor_</code> (or a namespace) makes a clash with core or a plugin very unlikely.</p>
</details>

<details><summary>When do you use <code>require</code> and when <code>get_template_part()</code>?
Senior
</summary>

<p><code>require</code> with <code>get_theme_file_path()</code> for PHP that must be there, such as the files in <code>inc/</code>: a missing file should stop loudly. <code>get_template_part()</code> for markup: it looks in a child theme first, passes <code>$args</code>, and returns false quietly if the file is missing, which is why I check layout names against a list before calling it.</p>
</details>

## ACF and SCF

<details><summary>What do ACF and SCF do? What problem do they solve?
Basic
</summary>

<p>They add custom fields to edit screens through an admin interface and give functions to read them in templates. Without them, the only place for content is the title and one editor box. With them, each piece of the design (a role, a price, a button) has its own labelled input, and the markup stays in the theme.</p>
</details>

<details><summary>What is the difference between <code>get_field()</code> and <code>the_field()</code>? Which do you use?
Basic
</summary>

<p><code>get_field()</code> returns the value; <code>the_field()</code> prints it. I use <code>get_field()</code> because I need to check for empty and choose the right escaping function for the place where the value lands.</p>
</details>

<details><summary>What are the label, the name and the key of a field?
Basic
</summary>

<p>The label is what the editor sees. The name is what I use in code and what the value is stored under. The key is the permanent internal ID that links a stored value to its field definition. Changing the label is free. Changing the name orphans the saved values.</p>
</details>

<details><summary>What is a location rule?
Basic
</summary>

<p>The rule on a field group that decides where it appears: "post type is equal to trainer", "page template is Landing page", "options page is Theme Settings". Several rules can be combined with and/or.</p>
</details>

<details><summary>An image field can return an array, a URL or an ID. Which do you choose?
Intermediate
</summary>

<p>The ID. I pass it to <code>wp_get_attachment_image()</code>, which builds a responsive image with the right size, alt text and lazy loading. The URL gives one size and nothing else. The array works but is more than I need. Whatever is chosen, the template must match the setting.</p>
</details>

<details><summary>How do you print a Repeater field?
Intermediate
</summary>
a template


````php
<?php if ( have_rows( 'class_schedule' ) ) : ?>
	<ul>
		<?php while ( have_rows( 'class_schedule' ) ) : the_row(); ?>
			<li><?php echo esc_html( get_sub_field( 'schedule_start' ) ); ?></li>
		<?php endwhile; ?>
	</ul>
<?php endif; ?>
````



<p>Or <code>get_field( 'class_schedule' )</code>, which returns an array of rows I can sort and loop with <code>foreach</code>. Repeater needs ACF PRO or SCF.</p>
</details>

<details><summary>What is an options page, and how do you read a value from it?
Intermediate
</summary>

<p>An admin screen for values that belong to the whole site, registered with <code>acf_add_options_page()</code>. I read with the second argument <code>'option'</code>: <code>get_field( 'site_phone', 'option' )</code>. Forgetting the second argument reads from the current post and returns nothing.</p>
</details>

<details><summary>Explain Flexible Content and how you render it.
Intermediate
</summary>

<p>A field with several layouts, each with its own sub fields. The editor adds layouts in any order, so it works as a controlled page builder. To render: loop with <code>have_rows()</code>, read the layout name with <code>get_row_layout()</code>, check it against an allowed list, and load <code>template-parts/sections/{layout}.php</code>, which reads its values with <code>get_sub_field()</code>.</p>
</details>

<details><summary>What is Local JSON and why do you use it?
Intermediate
</summary>

<p>When the theme has an <code>acf-json</code> folder, the engine writes each field group to a JSON file on save and loads field groups from those files. The files go into Git, so the field definitions are reviewed and deployed with the code that uses them, and loading from files saves database queries. On another site, "Sync" copies a newer file into the database so the group can be edited there.</p>
</details>

<details><summary>Repeater, custom post type or Flexible Content: how do you choose?
Intermediate
</summary>

<p>Repeater for a short list that belongs to one post and is never reused or queried: a schedule, FAQ items. A post type when items need their own page, appear in several places or are filtered. Flexible Content when the rows differ in shape: page sections.</p>
</details>

<details><summary>How does <code>get_field()</code> know which post to read from?
Intermediate
</summary>

<p>By default the current post, which inside a Loop is the post of that iteration. The second argument overrides it: a post ID, <code>'option'</code>, or a string such as <code>'term_12'</code> or <code>'user_3'</code>. Outside the Loop, or after a second query without <code>wp_reset_postdata()</code>, the "current post" may not be the one I think.</p>
</details>

<details><summary>A field is hidden by conditional logic. Is its value empty?
Intermediate
</summary>

<p>Not always. A value saved earlier can stay in the database after the field is hidden. In the template I test the controlling field first, for example <code>cta_mode</code> is <code>custom</code>, and only then read the dependent fields.</p>
</details>

<details><summary>ACF, ACF PRO or SCF: how do you choose for a client?
Senior
</summary>

<p>Free ACF has the basic and relational fields. Repeater, Flexible Content, Clone, Gallery, options pages and blocks need ACF PRO or SCF. SCF is the fork maintained on WordPress.org and is free; ACF PRO is a paid product with vendor support. The function names are the same. I choose one per site and never run two. For a client who wants a vendor contract and support, ACF PRO; otherwise SCF. I check the current state before each project; the comparison is on the ACF PRO vs SCF page.</p>
</details>

<details><summary>How do you query posts by a field value, and what are the costs?
Senior
</summary>

<p>With <code>meta_query</code> in <code>WP_Query</code>: the key, the value, a <code>compare</code> operator and a <code>type</code> such as <code>NUMERIC</code> or <code>DATE</code>.</p>

<p>Costs: the value column of <code>wp_postmeta</code> has no useful index, so these queries get slow on large sites, and <code>LIKE</code> on a serialised value (a relationship field) is the slowest. I use a taxonomy for anything visitors filter by, limit <code>posts_per_page</code>, set <code>no_found_rows</code> when there is no pagination, and cache results that many pages share.</p>
</details>

<details><summary>What is an ACF block, and how does it differ from a native block?
Senior
</summary>

<p>An ACF block is registered from a <code>block.json</code> with an <code>acf</code> entry that names a PHP render template. Its controls are ACF fields, and it is rendered on the server for both the editor preview and the front end. A native block is written in JavaScript with React, with an edit and a save part. ACF blocks are faster to build for a PHP team and good for data-driven sections; native blocks give a smoother editing experience.</p>
</details>

<details><summary>How do you rename a field or change its type on a live site without losing data?
Senior
</summary>

<p>First ask whether changing only the label is enough. If the name must change, the stored rows still have the old <code>meta_key</code>, so I write a one-off migration that copies each value to the new name, test it on staging with a copy of the live database, back up, run it, and deploy the template change in the same release. For a type change I check the stored format of both types. Dumps and one-off scripts stay outside the public web folder.</p>
</details>

<details><summary>Name ACF hooks you have used and what for.
Senior
</summary>

<p><code>acf/load_field</code> to fill a select's choices from code. <code>acf/validate_value</code> to reject a value with a message. <code>acf/save_post</code> to react after values are saved, for example to build a title. <code>acf/init</code> to register options pages. <code>acf/settings/save_json</code> and <code>acf/settings/load_json</code> to set the Local JSON folders.</p>
</details>

## Security

<details><summary>What is escaping? Name the main functions and where each is used.
Basic
</summary>

<p>Making a value safe at the moment it is printed, for the place it lands in. <code>esc_html()</code> for text between tags, <code>esc_attr()</code> for attribute values, <code>esc_url()</code> for links and sources, <code>wp_kses_post()</code> for rich text that may contain safe HTML.</p>
</details>

<details><summary>What is cross-site scripting (XSS)? Give an example in a theme.
Basic
</summary>

<p>Someone gets their own script to run in other visitors' browsers through your page. Example: a template prints a field with <code>echo get_field( 'trainer_role' );</code>. A value containing a script tag is then part of the page and runs for every visitor. <code>esc_html()</code> turns the tag into visible text.</p>
</details>

<details><summary>What is the difference between validating, sanitising and escaping?
Intermediate
</summary>

<p>Validating checks input and rejects it if wrong: is this an email address? Sanitising cleans input before use or storage: <code>sanitize_text_field()</code>, <code>absint()</code>. Escaping protects output at print time. Input gets the first two, output always gets the third, even when the input was cleaned.</p>
</details>

<details><summary>What is a nonce? What does it not protect against?
Intermediate
</summary>

<p>A short-lived token tied to an action and a user, added to a form with <code>wp_nonce_field()</code> and checked with <code>wp_verify_nonce()</code>. It proves the request came from our own page, which stops other sites from submitting on a user's behalf. It does not say the user is allowed to do the action; that needs <code>current_user_can()</code>. And because it expires, a cached page with a form can carry a dead nonce.</p>
</details>

<details><summary>When do you use <code>wp_kses_post()</code> instead of <code>esc_html()</code>?
Intermediate
</summary>

<p>When the value is meant to contain HTML, such as a WYSIWYG field with paragraphs, links and lists. <code>esc_html()</code> would show the tags as text. <code>wp_kses_post()</code> keeps the tags allowed in post content and removes scripts and dangerous attributes.</p>
</details>

<details><summary>A public form saves entries to the database. What do you check on the server?
Senior
</summary>

<p>The nonce. Each field: required, type, length, and sanitised. Only the fields I expect, and never a post ID or post type taken from the request. Spam: a honeypot and a rate limit. The entry is saved as pending and in a post type that is not public and not in the REST API. Output in the admin is escaped too. The page is excluded from page caching. And I decide how long personal data is kept.</p>
</details>

<details><summary>How do you write a safe custom SQL query?
Senior
</summary>

<p>First try not to: <code>WP_Query</code> and the meta and term functions cover most needs and use the cache. If SQL is needed, always <code>$wpdb-&gt;prepare()</code> with placeholders for every variable, and <code>$wpdb-&gt;posts</code> or <code>$wpdb-&gt;prefix</code> for table names.</p>
</details>

<details><summary>What do you set on a REST route you register?
Senior
</summary>

<p>A <code>permission_callback</code>, always: <code>__return_true</code> written out for a public read route, a capability check otherwise. An <code>args</code> list with <code>validate_callback</code> and <code>sanitize_callback</code> for each parameter. And the response contains only the fields the front end needs.</p>
</details>

<details><summary>What is the developer's part in hardening a production site?
Senior
</summary>

<p>Keep core, plugins and PHP updated. Few plugins, from known sources. Each person their own account with the lowest role that works, and two-factor for administrators. <code>DISALLOW_FILE_EDIT</code> on. Error display off and no log or dump file reachable by URL. HTTPS. Tested backups stored off the server. Secrets out of Git.</p>
</details>

## Performance

<details><summary>How does WordPress help with image performance?
Basic
</summary>

<p>On upload it creates several sizes. <code>wp_get_attachment_image()</code> prints <code>srcset</code> and <code>sizes</code> so the browser picks a fitting file, adds width and height so the layout does not jump, and lazy-loads images lower on the page. My part is to ask for a sensible size name, not <code>full</code>.</p>
</details>

<details><summary>What is the N+1 query problem in a template?
Intermediate
</summary>

<p>One query gets a list, and then one more query runs for each item inside the loop, so 20 items cost 21 queries. Example: a new <code>WP_Query</code> for "this trainer's classes" inside the trainer loop. The fix is to collect the IDs and fetch everything with one query, or to restructure the data.</p>
</details>

<details><summary>What do <code>posts_per_page =&gt; -1</code> and <code>no_found_rows</code> do?
Intermediate
</summary>

<p><code>-1</code> loads every matching post, which is fine with 10 and a problem with 5,000; I set a real limit. <code>no_found_rows =&gt; true</code> tells WordPress not to count the total number of matches, which is only needed for pagination, so lists without pagination get faster.</p>
</details>

<details><summary>What is a transient?
Intermediate
</summary>

<p>A cached value with an expiry time: <code>set_transient()</code>, <code>get_transient()</code>, <code>delete_transient()</code>. I use it for a result that is expensive and the same for everybody, such as the IDs of upcoming events, and delete it when a post of that type is saved. A cached result must not depend on who was logged in when it was built.</p>
</details>

<details><summary>A page is slow. How do you find the cause?
Senior
</summary>

<p>Measure before changing. In the browser's Network panel I separate the wait for the first byte (server) from everything after (front end). If the server is slow: Query Monitor shows the number of queries, the slow ones, and which template or plugin made them. If the front end is slow: image sizes, render-blocking CSS and JS, third-party scripts. I also check whether page caching is on. Then I fix the biggest item and measure again.</p>
</details>

<details><summary>How do you load a script only where it is needed?
Senior
</summary>

<p>Register it everywhere, enqueue it only under a condition: <code>is_page_template()</code>, <code>is_singular( 'event' )</code>, or from the template part that needs it. Block assets named in <code>block.json</code> load only when the block is on the page. I also set the <code>defer</code> strategy and avoid a jQuery dependency I do not need.</p>
</details>

## Project and workflow

<details><summary>What are local, staging and production?
Basic
</summary>

<p>Local is the copy on my computer where I build. Staging is a private copy on a server where the client reviews and updates are tested. Production is the live site. Changes go through them in that order.</p>
</details>

<details><summary>What goes into Git for a WordPress project, and what stays out?
Basic
</summary>

<p>In: the theme, our own plugins, the <code>acf-json</code> folder, a README. Out: WordPress core, uploads, <code>wp-config.php</code> and any secret, third-party plugins (listed with versions in the README), <code>node_modules</code>, logs and database dumps.</p>
</details>

<details><summary>"Code goes up, content comes down." Explain.
Intermediate
</summary>

<p>Code is written locally and deployed up to staging and production with Git. Content is created on production by editors, so the database and uploads are copied down to staging and local when fresh content is needed. Copying a local database up would delete the editors' recent work.</p>
</details>

<details><summary>How does a field change get from your computer to the live site?
Intermediate
</summary>

<p>I change the field group locally, which rewrites its file in <code>acf-json</code>. I commit that file with the template change and deploy. The engine loads the definition from the file, so the field exists on the live site right after the deploy. Sync is only needed on a site where I want to edit the group in the admin. Field Groups is hidden on production so nobody edits there.</p>
</details>

<details><summary>How do you update plugins on a client site?
Intermediate
</summary>

<p>Backup first. Read the changelog for breaking changes. Update on staging, one plugin at a time, and check the key pages and every form. Then the same on production at a quiet hour, with a way back: the backup or the previous plugin version.</p>
</details>

<details><summary>What is WP-CLI? Name commands you use.
Intermediate
</summary>

<p>The command-line tool for WordPress. <code>wp db export</code> for a backup, <code>wp search-replace</code> to change URLs safely, <code>wp plugin update</code>, <code>wp rewrite flush</code>, <code>wp cache flush</code>, and <code>wp eval-file</code> to run a one-off migration script.</p>
</details>

<details><summary>How do you move a site to a new domain?
Senior
</summary>

<p>Copy files and database, then replace the old URL with a tool that understands serialised data, such as <code>wp search-replace</code>. A plain find and replace in the SQL file corrupts serialised values, because they store the length of each string. Then check the site and home URL, save permalinks, test forms and email, and look for hard-coded URLs in the theme.</p>
</details>

<details><summary>Why should you not move content between sites with Tools &rsaquo; Export and Import on a field-based site?
Senior
</summary>

<p>The importer gives posts and images new IDs. Image, relationship and post object fields store IDs, so after the import they point to the wrong item or to nothing. I copy the whole database and uploads with a migration tool instead.</p>
</details>

<details><summary>What do you hand over to a client at the end?
Senior
</summary>

<p>An editor guide organised by task ("change the phone number", "add a trainer"), saying which screen and which field. Accounts with the right roles, and a note of who owns hosting, domain and licences. The plugin list with versions. The backup and update routine and who does it. Known limits. Repository and staging access for the next developer.</p>
</details>

<details><summary>How do you estimate turning a 10-page design into a WordPress site?
Senior
</summary>

<p>I count structure, not pages: unique templates, unique sections, post types, field groups, site-wide settings, forms and third-party integrations. Ten pages built from eight shared sections is a smaller job than five pages that are all different. I add content entry, testing as an editor, deployment and the hand-over, and I name the risks: unclear content, late design changes, a required plugin I have not used.</p>
</details>

<details><summary>How do you review AI-written WordPress code before it is merged?
Senior
</summary>

<p>I read every line and check: is every output escaped for its place, does the code match the real return format and the real field names, are values guarded when empty, is code inside the right hook, is there a query inside a loop or a missing <code>wp_reset_postdata()</code>, are forms and routes checked for nonce and capability, are functions prefixed and not outdated. Then I run it locally with the debug log open. The checklist is on the Learning with AI page.</p>
</details>

## From HTML to WordPress

<p>Questions asked of a front-end developer moving into WordPress. Your HTML experience is the strong part of these answers; use it.</p>

<details><summary>How do you link to an image or a file that is in the theme folder?
Basic
</summary>

<p>With <code>get_theme_file_uri( 'assets/img/logo.svg' )</code>, escaped with <code>esc_url()</code>. A relative path such as <code>assets/img/logo.svg</code> breaks, because the page URL is something like <code>/trainers/maya-lopez/</code>, not the theme folder.</p>
</details>

<details><summary>In static HTML you set <code>class="active"</code> on the current menu item by hand. What happens in WordPress?
Basic
</summary>

<p><code>wp_nav_menu()</code> adds classes such as <code>current-menu-item</code> and <code>current-menu-ancestor</code> by itself. I style those, or map them to the framework's class (Bootstrap's <code>active</code>) with a walker or a filter.</p>
</details>

<details><summary>Looking at an HTML page, how do you decide what becomes a field and what stays in the code?
Intermediate
</summary>

<p>I ask who changes it and how often. Text, images and links the client changes become fields. Structure, classes and layout stay in code. A list of similar items becomes a post type or a repeater. A value used on many pages goes on the options page. I keep the number of fields low: every field is something the editor must understand.</p>
</details>

<details><summary>What do <code>body_class()</code> and <code>post_class()</code> give a CSS developer?
Intermediate
</summary>

<p>Classes that describe the current page and post: <code>home</code>, <code>single-trainer</code>, <code>page-template-landing</code>, <code>logged-in</code>, the post type and its terms. They let me scope CSS to one kind of page without extra PHP.</p>
</details>

<details><summary>How do you keep heading order and accessibility right when editors control the content?
Intermediate
</summary>

<p>The heading levels are fixed in the templates, with one <code>h1</code> per page. Rich text fields get a reduced toolbar. Images come from the Media Library with their alt text. Every field is guarded so an empty one leaves no empty heading, link or landmark. Link fields carry the link text. And I test with a keyboard and with real, messy content.</p>
</details>

<details><summary>The design always shows three cards. What do you test in WordPress that you did not test in the static build?
Intermediate
</summary>

<p>Zero, one, two, four and twenty cards. A card with no image. A title of 120 characters. An empty optional field. In a static build the content was fixed; now the layout must survive whatever is typed.</p>
</details>

<details><summary>The client says "we want to be able to change everything". What do you answer?
Senior
</summary>

<p>I ask what they changed on their last site and how often. Usually it is text, images and the order of sections. I propose a library of sections they can add and reorder, each with a few safe options such as light or dark, and not colour pickers and spacing controls. That keeps the design consistent and the pages fast, and I say what a new section costs so the limit is a choice, not a surprise.</p>
</details>

<details><summary>Page builder such as Elementor, or a custom theme with fields: when is each right?
Senior
</summary>

<p>A page builder when the budget is small, the marketing team builds its own pages often, and the design is not strict. A custom theme with fields when performance, markup quality and accessibility matter, when the same data appears in many places, and when the site must last for years. They can be combined: structured data in post types and fields, shown inside builder pages. The comparison is on the Elementor vs Gutenberg page.</p>
</details>

## Practical tasks

<p>Technical rounds often replace questions with a small task. Do each of these on your Harbor site with a timer, without AI, and then check your result against the lesson.</p>

<table>
<thead><tr><th>Task</th><th>Time</th><th>What the reviewer looks for</th><th>Lesson</th></tr></thead>
<tbody>
<tr><td>
Basic
Here is a static card. Print it for the six latest posts.</td><td>20 min</td><td>The Loop, a template part, <code>the_permalink()</code>, the featured image, an empty state</td><td>4</td></tr>
<tr><td>
Basic
Add a "role" field to trainers and show it on the trainer page.</td><td>20 min</td><td>Location rule, <code>get_field()</code>, guard, <code>esc_html()</code></td><td>7</td></tr>
<tr><td>
Intermediate
Build an FAQ section an editor can add to any page.</td><td>45 min</td><td>Repeater or layout, <code>have_rows()</code>, accessible markup (<code>details</code> or buttons), no empty section</td><td>13</td></tr>
<tr><td>
Intermediate
Find the three problems in this template (given code).</td><td>15 min</td><td>Missing escaping, wrong return format, missing reset or guard. Practise with every "Check the AI" box</td><td>All</td></tr>
<tr><td>
Senior
Show only upcoming events, soonest first, and keep it fast.</td><td>45 min</td><td><code>meta_query</code> with a date type, order by the meta value, <code>post_status</code>, a cache that is cleared on save</td><td>20</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Questions to ask them</strong> How are field groups versioned here? Who can deploy, and how? Is there a staging site per project? Which engine do you use, ACF PRO or SCF, and why? How is AI-written code reviewed? The answers tell you how the team works, and asking them shows that you know what a well-run project needs.</p></blockquote>
