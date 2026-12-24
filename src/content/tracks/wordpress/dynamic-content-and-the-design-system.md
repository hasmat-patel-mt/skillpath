---
title: "Dynamic content and the design system"
description: "Pull live data into designs, build query loops, and drive the whole site's look from one place."
order: 21
section: "Module 5: Elementor builder mastery"
minutes: 13
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Dynamic &amp; loops</b> Dynamic tags, Loop Builder, Kit variables.

<em>Hour 2 · Guided</em> <b>CPT + Loop Grid</b> Create a CPT and build the loop item and grid.

<em>Hour 3 · Build alone</em> <b>Design system</b> Set global colours/fonts; add a popup and a form.

<em>Hour 4 · Review</em> <b>Break &amp; fix</b> Change a global colour, check the whole site.

## Senior HTML developer fast-track

<p>Lesson 21 shares <strong>Day 13</strong> of the 30-day plan with Lesson 22. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Static layout and animation concepts.</p>

<strong>Spend your time on</strong> 

<p>Dynamic tags, Loop Grid fed by a CPT, popups and forms, plus where Pro is required.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Templating loop</td><td>Loop Grid with a Loop Item template</td></tr><tr><td>Data binding in a template</td><td>Dynamic tags (Pro)</td></tr><tr><td>Modal component</td><td>Popup Builder (Pro)</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Build a services grid driven by a CPT, with a popup that opens a contact form, and keep DOM nodes under a budget you set.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=elementor+loop+grid+tutorial">Loop Grid tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+dynamic+tags+tutorial">Dynamic tags</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+popup+builder+form+tutorial">Popup and form widgets</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Dynamic tags (Pro)

<blockquote>

<p><strong>Pro only</strong> Dynamic tags and the Loop Builder require Elementor Pro.</p></blockquote>

<p>Most widget controls (a heading's text, an image, a button link, a background image) show a small <strong>stacked-disk (database) icon</strong> when Pro is active. Click it to replace a typed value with a <strong>dynamic tag</strong>: a value computed from the current post, user or site when the page is rendered. The same template can then show different content per post.</p>

<table>
<thead><tr><th>Dynamic tag (examples)</th><th>Returns</th></tr></thead>
<tbody>
<tr><td>Post Title, Post Excerpt, Post Date, Post URL</td><td>Core data of the current post</td></tr>
<tr><td>Featured Image</td><td>The post's thumbnail, for image and background controls</td></tr>
<tr><td>Archive Title, Archive Description</td><td>Context for archive templates</td></tr>
<tr><td>Site Title, Site URL, Site Logo</td><td>Site identity data</td></tr>
<tr><td>Post Custom Field</td><td>Any post meta value by key</td></tr>
<tr><td>Author Name, Author Info</td><td>Data about the post's author</td></tr>
<tr><td>Current Date Time, Request Parameter, Shortcode</td><td>Runtime values</td></tr>
</tbody>
</table>

<p>Dynamic tags have settings of their own: click the wrench or the tag name inside the control to set a <em>Before</em> and <em>After</em> text, or a <em>Fallback</em> value used when the data is empty. Fallbacks are important: they stop empty brackets or broken images appearing when a field is blank.</p>

<blockquote>

<p><strong>Custom fields and ACF</strong> The <em>Post Custom Field</em> tag reads raw post meta. Proper integration with ACF fields (field-aware tags for images, repeaters and so on) is covered in Module 6. For now, practise with core data.</p></blockquote>

## 2 A custom post type to loop over

<p>Loop Builder works with any post type. Create a CPT in a mu-plugin so it survives theme and builder changes (Module 1, Module 2). This one is used again in Lesson 22.</p>

wp-content/mu-plugins/site-services.php


````php
<?php
/**
 * Plugin Name: Site Services (MU)
 * Description: Registers the Service custom post type.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function site_register_service_cpt() {
	register_post_type(
		'service',
		array(
			'labels'       => array(
				'name'          => esc_html__( 'Services', 'site-services' ),
				'singular_name' => esc_html__( 'Service', 'site-services' ),
			),
			'public'       => true,
			'has_archive'  => true,
			'rewrite'      => array( 'slug' => 'services' ),
			'menu_icon'    => 'dashicons-hammer',
			'show_in_rest' => true,
			'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes' ),
		)
	);
}
add_action( 'init', 'site_register_service_cpt' );
````


<p>Because <code>register_post_type()</code> arguments are keys and values, the arrows above are PHP's <code>=&gt;</code> operator. Save permalinks (Settings → Permalinks → Save) so <code>/services/</code> works. Add four Services, each with a title, excerpt and featured image. The <code>page-attributes</code> support adds a <em>Menu order</em> number you can sort by.</p>

## 3 Loop Builder: Loop Item and Loop Grid (Pro)

<p>The Loop Builder has two parts:</p>

<ol>
<li><strong>Loop Item template</strong>: the design of one card. Create it from Templates → Theme Builder → <strong>Loop Item</strong> (or directly from inside the Loop Grid widget with <em>Create Template</em>). Use dynamic tags inside it: Featured Image, Post Title, Post Excerpt, a Button linking to <em>Post URL</em>.</li>
<li><strong>Loop Grid widget</strong> (or <strong>Loop Carousel</strong>): repeats that template for every post returned by a query, in a grid.</li>
</ol>

<p>To build a Loop Grid from your CPT: add the Loop Grid widget to a page → <strong>Template</strong>: choose your Loop Item → open the <strong>Query</strong> section.</p>

<table>
<thead><tr><th>Query option</th><th>What it does</th></tr></thead>
<tbody>
<tr><td><strong>Source</strong> </td><td>Which post type: Posts, Pages, your CPT (Services), or <strong>Current Query</strong> (use whatever the main WordPress query returns, ideal inside Archive templates).</td></tr>
<tr><td>Include / Exclude</td><td>Filter by terms (such as a category), by author, or manually select or exclude posts.</td></tr>
<tr><td>Date, Avoid Duplicates</td><td>Restrict by date; skip posts already shown by another query widget on the page.</td></tr>
<tr><td><strong>Order By / Order</strong> </td><td>Date, title, menu order, random and so on, ascending or descending.</td></tr>
<tr><td><strong>Posts Per Page / Offset</strong> </td><td>How many cards, and how many posts to skip at the start.</td></tr>
<tr><td><strong>Query ID</strong> </td><td>A name you choose. It enables custom PHP filtering (below).</td></tr>
</tbody>
</table>

<p>In the widget's <em>Layout</em> you control columns per device, row gap, pagination (numbers, load on click or infinite scroll depending on version) and a message for “nothing found”. Always fill the <em>Nothing Found Message</em>.</p>

<p><strong>Custom query with a hook.</strong> If the Query panel cannot express what you need, give the widget a <em>Query ID</em> (for example <code>featured_services</code>). Elementor runs the action <code>elementor/query/{query_id}</code> and passes you the <code>WP_Query</code> object by reference so you can change it:</p>

wp-content/mu-plugins/site-services.php (add below)


````php
/**
 * Loop Grid with Query ID "featured_services": show 3 services,
 * in the order set by the "Menu order" field.
 *
 * @param WP_Query $query The query Elementor is about to run.
 */
function site_featured_services_query( $query ) {
	$query->set( 'posts_per_page', 3 );
	$query->set( 'orderby', 'menu_order' );
	$query->set( 'order', 'ASC' );
}
add_action( 'elementor/query/featured_services', 'site_featured_services_query' );
````


<p>This is your first bridge between a visual builder and PHP: the editor decides the layout, your code controls the data. Use it sparingly; most queries need no code.</p>

<blockquote>

<p><strong>Free alternatives</strong> Without Pro you have no Loop Grid or Theme Builder. Options are the (Pro) Posts widget, a shortcode that outputs a <code>WP_Query</code> loop from your own plugin, or Gutenberg's Query Loop block (Module 3). Know all three so you can choose per project.</p></blockquote>

## 4 The global design system: colours and fonts

<p>A design system means <strong>every colour and font in the site is chosen by name from one list</strong>, not typed per widget. In Site Settings:</p>

<ul>
<li><strong>Global Colors</strong>: four system colours (Primary, Secondary, Text, Accent) plus any <em>custom colours</em> you add (for example “Surface”, “Border”, “Success”).</li>
<li><strong>Global Fonts</strong>: system typography presets (Primary, Secondary, Text, Accent) plus custom ones such as “Heading XL”, “Body”, “Caption”. Each stores family, size (per device), weight, line height and letter spacing.</li>
<li><strong>Theme Style</strong>: default typography and colour for body text, links, headings H1 to H6, buttons, images and form fields. Set these so a newly dragged-in Heading already looks right.</li>
</ul>

<p>When you pick a colour or font in a widget, click the <strong>globe icon</strong> next to the control and choose a global. The widget now <em>references</em> the global instead of copying the value. Elementor outputs each global as a CSS custom property, which is what makes one change ripple everywhere:</p>

Generated CSS (names as Elementor outputs them; inspect :root on your site)


````text
:root {
	--e-global-color-primary: #1b4de4;
	--e-global-color-secondary: #11193a;
	--e-global-typography-primary-font-family: "Inter";
	--e-global-typography-primary-font-weight: 700;
}

/* A widget set to the Primary global colour compiles to roughly: */
.elementor-heading-title { color: var(--e-global-color-primary); }
````


<p>Custom globals get IDs rather than names in the variable (for example <code>--e-global-color-a1b2c3d</code>), so name them clearly in the panel. In your own CSS you can use the system ones with <code>var( --e-global-color-primary )</code>.</p>

<blockquote>

<p><strong>Checkpoint skill</strong> To change brand fonts site-wide: Site Settings → Global Fonts → edit the Primary and Text presets → Save/Update. If a heading did not change, it has a locally overridden font; reset that control to the global one. Also check Theme Style, because default heading styles live there.</p></blockquote>

<blockquote>

<p><strong>Where the Kit lives</strong> Site Settings is one post of type <code>elementor_library</code> with <code>_elementor_template_type</code> set to <code>kit</code>. The option <code>elementor_active_kit</code> in <code>wp_options</code> stores its ID. Read it with <code>wp option get elementor_active_kit</code>. Exporting the Kit (Tools → Import / Export Kit) carries your design system to another site.</p></blockquote>

## 5 Reuse: saved templates, Template widget and Global Widgets

<p>Three ways to avoid rebuilding the same block:</p>

<ul>
<li><strong>Saved Templates</strong> (free): insert a copy of a saved section or page. It is a <em>copy</em>: editing the original does not update copies already inserted.</li>
<li><strong>Template widget</strong> (Pro): embeds a saved template by reference, so changing the template updates every place it is used. Good for a call-to-action band that appears on 20 pages.</li>
<li><strong>Global Widgets</strong> (Pro): older feature that linked an individual widget to a shared definition. <em>Status note:</em> Elementor has been moving away from this feature in recent releases, and its availability depends on version. I am not confident of its current status, so check the Help Center for your installed version before relying on it. For new work, prefer the Template widget or a theme-builder style approach (reusable template placed by reference).</li>
</ul>

## 6 Popups, Form widget, motion effects and custom CSS

<p><strong>Popups (Pro).</strong> Templates → Popups → Add New. Design the popup, then in <em>Publish</em> set <strong>Conditions</strong> (where it can appear), <strong>Triggers</strong> (on page load, on scroll, on click, on exit intent, after inactivity) and <strong>Advanced Rules</strong> (show once per session, hide after the user is logged in, and so on). To open a popup from a button or link, use the dynamic <em>Popup</em> action on the link control. Always provide a visible close button, make sure keyboard users can close it, and avoid popups that appear immediately on mobile.</p>

<p><strong>Form widget (Pro).</strong> Add fields (text, email, textarea, select, checkbox, acceptance, file upload and others), set a label and a <em>required</em> flag per field, and give each field a clear ID. Under <strong>Actions After Submit</strong> you pick what happens:</p>

<table>
<thead><tr><th>Action</th><th>What it does</th></tr></thead>
<tbody>
<tr><td>Email</td><td>Sends the submission to an address you set, using field shortcodes in the message. Configure From address and Reply-To.</td></tr>
<tr><td>Collect Submissions</td><td>Saves entries in the database, listed under Elementor → Submissions in recent versions.</td></tr>
<tr><td>Redirect</td><td>Sends the visitor to a thank-you page after success.</td></tr>
<tr><td>Webhook</td><td>Posts the data to a URL you control (automation tools).</td></tr>
<tr><td>Integrations</td><td>Mailchimp, Slack, Google Sheets and similar services, each needing its own connection details.</td></tr>
</tbody>
</table>

<p>Spam protection: the form offers a honeypot field and reCAPTCHA field, both configured under Elementor → Settings → Integrations. Email delivery from a local site rarely works; for real tests use an SMTP plugin. Module 10 returns to forms in depth, including the server-side rules that a visual form hides from you.</p>

<p><strong>Motion effects.</strong> Advanced → Motion Effects. <em>Entrance Animation</em> (fade, slide, zoom) is free. <em>Scrolling Effects</em>, <em>Mouse Effects</em> and <em>Sticky</em> are Pro. Use motion to guide attention, not to decorate; keep durations short, avoid animating large areas, and test with the operating system's reduced-motion setting turned on.</p>

<p><strong>Custom CSS (Pro).</strong> Advanced → Custom CSS on a widget or container. Use the keyword <code>selector</code> to target that element:</p>

Advanced → Custom CSS (on a Container)


````text
selector {
	border-radius: 16px;
	box-shadow: 0 8px 24px rgba( 0, 0, 0, 0.08 );
}
selector:hover {
	box-shadow: 0 12px 32px rgba( 0, 0, 0, 0.14 );
}
@media ( max-width: 767px ) {
	selector { border-radius: 8px; }
}
````


<p>Elementor replaces <code>selector</code> with the element's generated class when it builds that post's CSS file. Prefer CSS classes plus a stylesheet for anything repeated: in the free plugin use Advanced → <em>CSS Classes</em> and put the CSS in your theme or in Appearance → Customize → Additional CSS. Site-wide custom CSS is also available inside Site Settings in Pro.</p>

## Hands-on tasks

<ul>
<li>
Create the <code>service</code> CPT in a mu-plugin, save permalinks and add four services with excerpts and featured images.
</li>
<li>
Build a Loop Item (image, title, excerpt, button using dynamic tags with fallbacks) and a Loop Grid that shows services in three columns on desktop and one on mobile.
</li>
<li>
Give the Loop Grid a Query ID and add the PHP hook so only three services show, ordered by menu order.
</li>
<li>
Define your brand: four system colours, two custom colours, and three font presets in Site Settings; apply them with the globe icon; then change the Primary font and confirm every heading updates.
</li>
<li>
Create a newsletter popup opened by a button, a contact form with Email and Collect Submissions actions, and one custom CSS rule using <code>selector</code>.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Typing colours and fonts into widgets.</b> A rebrand then means touching hundreds of elements. Use the globe icon to choose globals every time.</li>
<li><b>No fallback on dynamic tags.</b> Posts without an image or excerpt render blank gaps or broken cards.</li>
<li><b>A Loop Grid with Current Query on a normal page.</b> “Current Query” returns whatever the page's own main query is (often just that page). Use it only in Archive and Search templates; use a post type source elsewhere.</li>
</ul>

## Self-check

<details><summary>What is the difference between a Loop Item and a Loop Grid?</summary>
The Loop Item is the template for one card; the Loop Grid is the widget that runs a query and repeats the Loop Item for every result.
</details>

<details><summary>How do global colours let you rebrand a site from one place?</summary>
Widgets reference the global (via CSS custom properties such as <code>--e-global-color-primary</code>) instead of storing their own colour value, so editing the global changes every element that uses it.
</details>

<details><summary>How does the Query ID feature work?</summary>
You name the Loop Grid's query; Elementor then fires <code>elementor/query/{query_id}</code> with the <code>WP_Query</code> object, letting PHP change the query arguments.
</details>

Mark Lesson 21 complete
