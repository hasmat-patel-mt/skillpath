---
title: "Reference: Structure and key topics"
description: "Seven pictures of how a WordPress project is put together, the 12 topics a theme developer must really understand, and how a real client project is managed from the first commit to the hand-over. Each part starts in plain words and then adds the detail."
order: 40
section: "Reference"
minutes: 18
level: "Intermediate"
---

## 1 &middot; How a page is made

<p><strong>In plain words:</strong> the visitor asks for an address. WordPress works out what content that address means, fetches it, chooses one of your template files, and that file prints the HTML.</p>

<p><strong>The detail that matters:</strong> step 3 happens before step 5. When your template starts, the content is already fetched. A template does not choose the content; it only displays it. Before step 1 is finished, WordPress has also loaded every active plugin and your theme's <code>functions.php</code>, which is where your hooks are registered. Taught in Lesson 1.</p>

## 2 &middot; The install: what is yours and what is not

<p><strong>In plain words:</strong> a WordPress site is a folder of files plus a database. Out of the whole folder you write code in one place only, your theme.</p>

a WordPress install



````text
wp-config.php          SECRET   database login and switches. Different on every environment. Never in Git.
wp-admin/              CORE     never edit. Replaced by every WordPress update.
wp-includes/           CORE     never edit.
wp-content/
  themes/
    harbor/            YOURS    all your code. This folder is the Git repository.
  plugins/             VENDOR   installed and updated, not edited. ACF or SCF lives here.
  mu-plugins/          YOURS    optional: small must-use plugins that are always on.
  uploads/             CONTENT  images and files from the Media Library. Backed up, not in Git.
database               CONTENT  posts, field values, settings, users. Backed up, not in Git.
````



<table>
<thead><tr><th>Label</th><th>Who changes it</th><th>How it moves between sites</th></tr></thead>
<tbody>
<tr><td>YOURS</td><td>You, in a code editor</td><td>Git, from local to staging to production</td></tr>
<tr><td>VENDOR and CORE</td><td>Their authors, through updates</td><td>Installed on each site at the same version</td></tr>
<tr><td>CONTENT</td><td>Editors, in the admin</td><td>Backup and restore, from production back to staging and local</td></tr>
<tr><td>SECRET</td><td>Whoever sets up the server</td><td>It does not move. Each environment has its own</td></tr>
</tbody>
</table>

## 3 &middot; The theme folder

<p><strong>In plain words:</strong> a theme has four kinds of file: templates that WordPress picks by name, parts that you include yourself, setup code, and assets.</p>

wp-content/themes/harbor/ (the finished course theme, shortened)



````text
style.css                 the theme's identity card (name, version). Required.
functions.php             runs on every request. Loads the inc/ files.

TEMPLATES: WordPress chooses one of these by its file name
  index.php               the last fallback. Required.
  front-page.php          the home page
  page.php                any page
  single.php              a blog post
  single-trainer.php      one trainer
  archive-trainer.php     the list of trainers
  page-template/          templates an editor picks by hand (landing.php, enquiry.php)

PARTS: you include these yourself
  header.php  footer.php  get_header() and get_footer()
  template-parts/         cards and pieces, loaded with get_template_part()
    sections/             one file per Flexible Content layout (hero.php, cta.php ...)
    global/               sections shared by all pages
  blocks/hero/            one folder per block: block.json, render.php, style.css

SETUP: PHP with no HTML in it
  inc/post-types.php      post types and taxonomy
  inc/acf-setup.php       options page, Local JSON, blocks
  inc/acf-hooks.php       field behaviour
  inc/queries.php         query changes and helpers
  inc/template-tags.php   small helper functions used by templates

DATA DEFINITION
  acf-json/               every field group as a JSON file, written by the engine

ASSETS
  assets/lib/             Bootstrap and Swiper (vendor files)
  assets/css/  assets/js/ your own CSS and JS
````



<blockquote>

<p><strong>A rule that keeps a theme readable</strong> Templates and parts contain HTML with small PHP calls. Files in <code>inc/</code> contain PHP with no HTML. When a template needs more than a few lines of logic, move the logic into a function in <code>inc/</code> and call it. Taught in Lesson 3.</p></blockquote>

## 4 &middot; The database: where each thing is stored

<p><strong>In plain words:</strong> the database is a set of spreadsheets (tables). Three of them hold almost everything a theme developer touches.</p>

<table>
<thead><tr><th>Table</th><th>One row is</th><th>Example from Harbor</th></tr></thead>
<tbody>
<tr><td><code>wp_posts</code></td><td>One piece of content of any type: a page, a post, a trainer, an image, a menu item</td><td>ID 42, type <code>trainer</code>, title "Maya Lopez"</td></tr>
<tr><td><code>wp_postmeta</code></td><td>One extra value that belongs to one post. Every custom field value is a row here</td><td>post 42, key <code>trainer_role</code>, value "Head coach"</td></tr>
<tr><td><code>wp_options</code></td><td>One site-wide setting. Options page fields are stored here</td><td>key <code>options_site_phone</code>, value "555 0100"</td></tr>
<tr><td><code>wp_terms</code>, <code>wp_term_taxonomy</code>, <code>wp_term_relationships</code></td><td>Categories, tags and custom taxonomy terms, and which post has which term</td><td>term "Yoga" in the taxonomy <code>class_type</code>, attached to post 57</td></tr>
<tr><td><code>wp_users</code>, <code>wp_usermeta</code></td><td>Accounts and their details</td><td>The editor's login and role</td></tr>
</tbody>
</table>

<p><strong>One trainer, followed through the tables:</strong> </p>

what is saved when an editor publishes the trainer "Maya Lopez"



````text
wp_posts      ID 42 | post_type trainer | post_title Maya Lopez | post_name maya-lopez | post_status publish
wp_posts      ID 43 | post_type attachment | the uploaded photo maya.jpg

wp_postmeta   post_id 42 | trainer_role         | Head coach
wp_postmeta   post_id 42 | _trainer_role        | field_harbor_trainer_role     (which field this value belongs to)
wp_postmeta   post_id 42 | trainer_photo        | 43                            (the ID of the image, not its URL)
wp_postmeta   post_id 42 | trainer_featured     | 1
````



<p><strong>The detail that matters:</strong> a field value is stored under the field <em>name</em>. If you rename a field later, the old rows keep the old name and the template finds nothing. That is why field names are chosen carefully and fixed in <code>PROJECT-SPEC.md</code>. Taught in Lesson 5 and Lesson 6.</p>

## 5 &middot; The template hierarchy

<p><strong>In plain words:</strong> for each kind of page, WordPress has a list of file names. It walks the list from the most specific to the most general and uses the first file that exists in your theme.</p>

<table>
<thead><tr><th>The visitor opens</th><th>First file WordPress looks for</th><th>Then</th></tr></thead>
<tbody>
<tr><td>The home page</td><td><code>front-page.php</code></td><td><code>home.php</code> or the page rules, then <code>index.php</code></td></tr>
<tr><td>A page named About</td><td>The page template chosen by the editor, then <code>page-about.php</code></td><td><code>page.php</code>, <code>singular.php</code>, <code>index.php</code></td></tr>
<tr><td>A blog post</td><td><code>single-post.php</code></td><td><code>single.php</code>, <code>singular.php</code>, <code>index.php</code></td></tr>
<tr><td>The blog list</td><td><code>home.php</code></td><td><code>index.php</code></td></tr>
<tr><td>The list of trainers</td><td><code>archive-trainer.php</code></td><td><code>archive.php</code>, <code>index.php</code></td></tr>
<tr><td>All Yoga classes</td><td><code>taxonomy-class_type-yoga.php</code>, then <code>taxonomy-class_type.php</code></td><td><code>taxonomy.php</code>, <code>archive.php</code>, <code>index.php</code></td></tr>
<tr><td>A search</td><td><code>search.php</code></td><td><code>index.php</code></td></tr>
<tr><td>An address that does not exist</td><td><code>404.php</code></td><td><code>index.php</code></td></tr>
</tbody>
</table>

<p><strong>The detail that matters:</strong> file names use the post type <em>key</em> (<code>trainer</code>, <code>fitness_class</code>, <code>class_type</code>), never the URL slug (<code>trainers</code>, <code>classes</code>, <code>class-type</code>). Taught in Lesson 1.</p>

## 6 &middot; Choosing a content type

<p><strong>In plain words:</strong> before you build, decide where each piece of the design will be stored. A wrong choice here is expensive to change later, because the content is already typed in.</p>

<table>
<thead><tr><th>The design shows</th><th>Ask</th><th>Use</th><th>Harbor example</th></tr></thead>
<tbody>
<tr><td>A stand-alone screen</td><td>Is there only one of it?</td><td><strong>Page</strong> </td><td>About, Contact</td></tr>
<tr><td>Dated articles</td><td>Is it news or a blog?</td><td><strong>Post</strong> </td><td>Blog</td></tr>
<tr><td>Many items of the same shape</td><td>Does each item need its own page, or appear in more than one place?</td><td><strong>Custom post type</strong> </td><td>Trainers, classes, events</td></tr>
<tr><td>A way to group or filter items</td><td>Will visitors filter by it or open a list of it?</td><td><strong>Taxonomy</strong> </td><td>Class type: Yoga, Strength, Cardio</td></tr>
<tr><td>One detail of an item</td><td>Is it shown on the item, and not used to filter?</td><td><strong>Field</strong> </td><td>Trainer role, class duration</td></tr>
<tr><td>A short list inside one item</td><td>Does the list belong to this item only, and is never reused?</td><td><strong>Repeater</strong> </td><td>The weekly schedule of one class</td></tr>
<tr><td>The same value on many pages</td><td>Is it the same everywhere?</td><td><strong>Options page</strong> </td><td>Phone, address, social links</td></tr>
<tr><td>A page built from sections in any order</td><td>Does the editor choose which sections and their order?</td><td><strong>Flexible Content</strong> or blocks</td><td>Landing pages</td></tr>
<tr><td>A link from one item to another</td><td>Does one item point to others?</td><td><strong>Relationship</strong> or Post Object field</td><td>The trainers who teach a class</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>The two classic wrong choices</strong> A Repeater used for things that deserve to be posts (team members typed into a repeater on the About page cannot have their own page and cannot be shown on the home page without copying). And a custom field used where a taxonomy belongs (filtering by a field value is slow on a big site; filtering by a term is fast). Lesson 20 explains why.</p></blockquote>

## 7 &middot; The life of one field

<p><strong>In plain words:</strong> a field goes through five steps, and each step has one rule. Most bugs in a field-based theme are a broken rule at one of these steps.</p>

steps 4 and 5 in a template: read, guard, escape



````php
<?php
$role = get_field( 'trainer_role' );          // 4 read

if ( $role ) : ?>                              <!-- 4 guard -->
	<p class="trainer-role"><?php echo esc_html( $role ); ?></p>   <!-- 5 escape -->
<?php endif; ?>
````



<table>
<thead><tr><th>The value lands in</th><th>Escape with</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Text between tags</td><td><code>esc_html()</code></td><td><code>&lt;h2&gt;...&lt;/h2&gt;</code></td></tr>
<tr><td>An attribute value</td><td><code>esc_attr()</code></td><td><code>class="..."</code>, <code>alt="..."</code></td></tr>
<tr><td>A URL</td><td><code>esc_url()</code></td><td><code>href="..."</code>, <code>src="..."</code></td></tr>
<tr><td>Rich text that may contain safe HTML</td><td><code>wp_kses_post()</code></td><td>A WYSIWYG field</td></tr>
</tbody>
</table>

## The 12 key topics

<p>If you understand these twelve, you can read any classic WordPress theme. They are in the order you should learn them. Each has one sentence for a beginner, one concrete example, and what goes wrong when it is skipped.</p>



### 1. The request lifecycle and the template hierarchy



<p><strong>In one sentence:</strong> WordPress fetches the content first and then picks a template file by its name.</p>

<p><strong>Example:</strong> you create <code>single-trainers.php</code> and nothing changes, because the post type key is <code>trainer</code>.</p>

<p>If you skip it: you edit the wrong file and cannot explain why a page looks the way it does. Lesson 1</p>



### 2. echo and return



<p><strong>In one sentence:</strong> some functions print a value at once and others hand it back for you to use.</p>

<p><strong>Example:</strong> <code>the_title()</code> prints; <code>get_the_title()</code> returns. <code>the_field()</code> prints; <code>get_field()</code> returns.</p>

<p>If you skip it: text appears in the wrong place on the page, or not at all. Lesson 2</p>



### 3. Theme files, template parts and enqueueing



<p><strong>In one sentence:</strong> shared markup is written once in a part, and CSS and JS are added to a list that WordPress prints.</p>

<p><strong>Example:</strong> one <code>template-parts/card.php</code> used by the blog, the trainer archive and the home page.</p>

<p>If you skip it: the same markup is copied into ten files, and scripts load twice or in the wrong order. Lesson 3</p>



### 4. The Loop and WP_Query



<p><strong>In one sentence:</strong> the Loop repeats your markup for each post that a query found.</p>

<p><strong>Example:</strong> three latest posts on the home page from a second query, followed by <code>wp_reset_postdata()</code>.</p>

<p>If you skip it: the wrong title appears further down the page, and nobody knows why. Lesson 4</p>



### 5. Hooks: actions and filters



<p><strong>In one sentence:</strong> a hook is a named moment where WordPress runs the functions you registered for it.</p>

<p><strong>Example:</strong> <code>add_action( 'init', 'harbor_register_post_types' )</code> means "when WordPress reaches init, run my function". A filter also receives a value and must return it.</p>

<p>If you skip it: code is placed directly in <code>functions.php</code>, runs too early, and fails in ways that look random. Lesson 4</p>



### 6. The content model



<p><strong>In one sentence:</strong> decide what is a page, a post type, a taxonomy, a field and a setting before you write templates.</p>

<p><strong>Example:</strong> trainers are a post type because each has a page and they appear on class pages too.</p>

<p>If you skip it: content is typed into the wrong structure and must be typed again. Diagram 6 and Lesson 5</p>



### 7. Field return formats



<p><strong>In one sentence:</strong> the same field can give you an ID, a URL or an array, depending on a setting.</p>

<p><strong>Example:</strong> an image field set to return the ID goes into <code>wp_get_attachment_image()</code>; a link field gives an array with <code>url</code>, <code>title</code> and <code>target</code>.</p>

<p>If you skip it: the page prints the word "Array" or a broken image. It is the most common error in AI-written field code, because the AI cannot see your settings. Lesson 7</p>



### 8. Escaping, sanitising and validating



<p><strong>In one sentence:</strong> check and clean what comes in, and escape everything that goes out.</p>

<p><strong>Example:</strong> <code>echo esc_html( $role );</code> in a template; <code>sanitize_text_field()</code> on a submitted form value.</p>

<p>If you skip it: one pasted script tag in a field runs in every visitor's browser. Lesson 7 and Lesson 22</p>



### 9. Repeater, options page and Flexible Content



<p><strong>In one sentence:</strong> rows inside a post, values for the whole site, and sections an editor can order.</p>

<p><strong>Example:</strong> <code>have_rows( 'page_sections' )</code> with one template part per layout builds any landing page.</p>

<p>If you skip it: every new page needs a developer. Phase 2</p>



### 10. Field groups as code: Local JSON



<p><strong>In one sentence:</strong> the definition of your fields is saved as files in the theme, so Git carries it to every site.</p>

<p><strong>Example:</strong> you add a field locally, commit the changed file in <code>acf-json/</code>, deploy, and the field exists on production.</p>

<p>If you skip it: fields are created by hand on each site and drift apart. Lesson 9</p>



### 11. Queries by field value, and their cost



<p><strong>In one sentence:</strong> you can ask for posts by a field value, but the database is slow at it, so do it with care.</p>

<p><strong>Example:</strong> only events whose <code>event_date</code> is today or later, with the result cached.</p>

<p>If you skip it: the site is fast with 20 posts and slow with 2,000. Lesson 20</p>



### 12. Environments and deployment



<p><strong>In one sentence:</strong> code travels up from your computer to the live site, and content travels down from the live site to your computer.</p>

<p><strong>Example:</strong> you never copy your local database over production, because the editors' work of the last week is only there.</p>

<p>If you skip it: someone loses a week of content. Next section and Lesson 25</p>

## Managing a real WordPress project

<p><strong>In plain words:</strong> a project has three copies of the site. You build on the first, the client checks the second, visitors use the third. Code and content move between them in opposite directions.</p>



### What is in the Git repository



<table>
<thead><tr><th>In Git</th><th>Not in Git</th><th>Why</th></tr></thead>
<tbody>
<tr><td>The theme folder: templates, <code>inc/</code>, assets</td><td>WordPress core, <code>wp-admin</code>, <code>wp-includes</code></td><td>Core is installed and updated, not written</td></tr>
<tr><td><code>acf-json/</code> (field groups)</td><td><code>wp-content/uploads/</code></td><td>Uploads are content and are large</td></tr>
<tr><td>A <code>README.md</code>: setup steps, plugin list with versions</td><td><code>wp-config.php</code>, licence keys, passwords</td><td>Secrets must never be in a repository</td></tr>
<tr><td>Your own small plugins, if any</td><td>Third-party plugins (list them in the README instead)</td><td>They are installed from their source at a known version</td></tr>
<tr><td><code>.gitignore</code></td><td><code>node_modules/</code>, <code>debug.log</code>, database dumps</td><td>Generated or sensitive files</td></tr>
</tbody>
</table>



### A project from start to finish



<ol>
<li><strong>Read the design and write the content model.</strong> List the templates, the sections, the post types, the fields and the site-wide settings (diagram 6). Agree it with the team before coding. <code>PROJECT-SPEC.md</code> is the example.</li>
<li><strong>Set up local, the repository and the conventions.</strong> One prefix, one text domain, one naming order for fields, one engine.</li>
<li><strong>Build the skeleton.</strong> Header, footer, assets, menus. Check it against the HTML build in the browser.</li>
<li><strong>Register post types and build field groups.</strong> Commit the JSON files.</li>
<li><strong>Build the templates, one kind of page at a time.</strong> Read, guard, escape. Test each with empty, short and very long content.</li>
<li><strong>Enter real content early.</strong> Real text finds layout problems that sample text hides.</li>
<li><strong>Deploy to staging.</strong> Keep it private (password or "Discourage search engines"), and make sure it cannot send real emails to customers.</li>
<li><strong>Review as an Editor.</strong> Log in with the role the client will have. Can they do every task in the brief? Can they break the layout?</li>
<li><strong>Go live</strong> with the checklist below.</li>
<li><strong>Hand over and maintain.</strong> The editor guide, the accounts, the update routine.</li>
</ol>



### Go-live checklist



<ul>
<li>
A full backup of database and uploads exists, and you have restored one once to prove it works.
</li>
<li>
The site address is correct everywhere: URLs were replaced with a tool that understands WordPress data (for example <code>wp search-replace</code>), not with a text editor on a database file.
</li>
<li>
HTTPS works, and the address without <code>www</code> (or with it) redirects to the main one.
</li>
<li>
Settings &rsaquo; Reading: "Discourage search engines" is off on production and on for staging.
</li>
<li>
<code>WP_DEBUG_DISPLAY</code> is false on production, and no <code>debug.log</code> or <code>.sql</code> file can be downloaded.
</li>
<li>
Permalinks were saved once, and every post type URL opens.
</li>
<li>
Every form was submitted on the live site and the email arrived (most hosts need an SMTP or mail service plugin for reliable delivery).
</li>
<li>
Pages with forms are excluded from page caching, so their security tokens do not expire in the cache.
</li>
<li>
Admin accounts are few, each person has their own, and editors have the Editor role, not Administrator.
</li>
<li>
The theme and plugin file editor is off (<code>DISALLOW_FILE_EDIT</code>), and the Field Groups menu is hidden on production.
</li>
<li>
404 page, search, favicon, page titles and social sharing image were checked.
</li>
<li>
It is written down who owns the hosting, the domain, the licences and the admin account.
</li>
</ul>



### After launch: the routine



<table>
<thead><tr><th>How often</th><th>What</th></tr></thead>
<tbody>
<tr><td>Daily, automatic</td><td>Backup of database and uploads, stored away from the server</td></tr>
<tr><td>Monthly, or when a security release appears</td><td>Updates: backup, update on staging, check the key pages and forms, then update production one item at a time</td></tr>
<tr><td>Every change</td><td>Local first, commit, staging, then production. No edits on the live server</td></tr>
<tr><td>Every few months</td><td>Restore test from a backup, remove unused plugins and accounts, delete old form entries that hold personal data</td></tr>
</tbody>
</table>

<p>The commands and the field migration example are in Lesson 25; the editor guide is in Lesson 26.</p>

## Glossary in plain language

<dl>
<dt>Action</dt><dd>A hook where you run code at a certain moment. It returns nothing.</dd>
<dt>Archive</dt><dd>A page that lists many posts of one type or one term, for example <code>/trainers/</code>.</dd>
<dt>Block</dt><dd>One unit of content in the block editor: a paragraph, an image, or a custom one you build.</dd>
<dt>Capability</dt><dd>One permission, such as <code>edit_pages</code>. A role is a set of capabilities.</dd>
<dt>Classic theme</dt><dd>A theme whose templates are PHP files. This course builds one.</dd>
<dt>Custom post type</dt><dd>Your own kind of content with its own admin menu, such as Trainers.</dd>
<dt>Enqueue</dt><dd>To add a CSS or JS file to the list WordPress prints in the page.</dd>
<dt>Engine</dt><dd>The word this course uses for the custom fields plugin: ACF, ACF PRO or SCF.</dd>
<dt>Escaping</dt><dd>Making a value safe at the moment you print it, for the place it is printed in.</dd>
<dt>Field group</dt><dd>A set of fields with a rule that says on which edit screens they appear.</dd>
<dt>Field key</dt><dd>The permanent internal ID of a field, such as <code>field_harbor_trainer_role</code>.</dd>
<dt>Field name</dt><dd>The name you use in code, such as <code>trainer_role</code>. Values are stored under it.</dd>
<dt>Filter</dt><dd>A hook that hands you a value. You change it and must return it.</dd>
<dt>Flexible Content</dt><dd>A field in which the editor adds sections from a list you defined, in any order.</dd>
<dt>Hook</dt><dd>A named moment in WordPress where your function can run. Actions and filters are the two kinds.</dd>
<dt>Local JSON</dt><dd>Field groups saved as files in the theme folder <code>acf-json/</code>.</dd>
<dt>The Loop</dt><dd>The <code>while</code> block in a template that runs once for each post found.</dd>
<dt>Main query</dt><dd>The query WordPress runs by itself from the URL, before the template starts.</dd>
<dt>Meta, post meta</dt><dd>Extra values attached to a post. Every custom field value is post meta.</dd>
<dt>Nonce</dt><dd>A short-lived token in a form that proves the request came from your own page.</dd>
<dt>Options page</dt><dd>An admin screen for site-wide fields, such as Theme Settings.</dd>
<dt>Permalink</dt><dd>The permanent, readable address of a page, such as <code>/trainers/maya-lopez/</code>.</dd>
<dt>Repeater</dt><dd>A field that holds rows; each row has the same sub fields.</dd>
<dt>Return format</dt><dd>The setting that decides what <code>get_field()</code> gives you for a field: ID, URL, array, label or value.</dd>
<dt>Sanitising</dt><dd>Cleaning a value that came in, before you store or use it.</dd>
<dt>Slug</dt><dd>The part of an address that names one thing: <code>maya-lopez</code>.</dd>
<dt>Taxonomy, term</dt><dd>A way to group posts (Class type) and one group in it (Yoga).</dd>
<dt>Template</dt><dd>A PHP file that WordPress chooses to render a kind of page.</dd>
<dt>Template part</dt><dd>A smaller PHP file that templates include, such as a card.</dd>
<dt>Text domain</dt><dd>The name that connects your theme's texts to their translations: <code>harbor</code>.</dd>
<dt>WP-CLI</dt><dd>The command-line tool for WordPress: <code>wp plugin update</code>, <code>wp db export</code>.</dd>
</dl>
