---
title: "Plan the project and build A: Gutenberg block theme"
description: "Write the brief, tokens, and content model once, then build the first version with a block theme."
order: 42
section: "Module 12: Same brief, three builds"
minutes: 17
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Brief &amp; model</b> Brief, sitemap, wireframes, tokens, content model.

<em>Hour 2 · Guided</em> <b>Repo &amp; scaffold</b> Repo, shared plugin, theme.json, template parts.

<em>Hour 3 · Build alone</em> <b>Patterns &amp; templates</b> Hero, services, CTA patterns; three templates.

<em>Hour 4 · Review</em> <b>Content &amp; QA</b> Enter content, test, log hours.

## Senior HTML developer fast-track

<p>Lesson 42 is the whole of <strong>Day 26</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Wireframing and design tokens.</p>

<strong>Spend your time on</strong> 

<p>Scope control. One brief, one content model, three builds in a fixed time.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Project brief and sitemap</td><td>brief/ folder with content model</td></tr><tr><td>Design system</td><td>Tokens table reused in all three builds</td></tr><tr><td>Estimating</td><td>Time-box log per build</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Write the brief like a client would, then time-box the Gutenberg build and log where the time went.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=build+wordpress+block+theme+project+tutorial">Block theme project</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+website+planning+content+model">Planning a WordPress website</a></li><li><a href="https://www.youtube.com/results?search_query=theme.json+real+project+tutorial">theme.json project</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 The rules of a fair experiment

<p>Comparing tools only means something if the inputs are identical. Before writing any code, agree these rules with yourself and write them at the top of your repo:</p>

<ul>
<li><strong>One brief.</strong> Same pages, same copy, same images, same colours and type scale in every build.</li>
<li><strong>One content model.</strong> The same Services and Testimonials content, defined once. Each build then uses its own tooling to store and show it.</li>
<li><strong>One time-box per build.</strong> About 4 hours each. When time is up, stop, list what is unfinished, and score it as it stands.</li>
<li><strong>One log.</strong> Keep a simple time log (start, stop, task, blocker). You need it on Lesson 45.</li>
<li><strong>No cheating with prior work.</strong> You may reuse snippets from earlier modules, but note it. Reuse is real life, yet it changes the build-time number.</li>
</ul>

<blockquote>

<p><strong>Tip</strong> Decide the scoring criteria <em>now</em> (you will see them on Lesson 45), so you build and observe with them in mind: how many clicks to edit a heading? How many files did I touch? What broke?</p></blockquote>

## 2 Write the brief

<p>A brief is a short document that says who the site is for and what it must do. Real clients rarely give you a good one, so practising writing one is part of the skill. Create <code>brief/brief.md</code>:</p>

brief/brief.md


````text
# Brief: Brightside Bookkeeping (fictional)

## Business
Brightside Bookkeeping is a three-person firm that does monthly
bookkeeping, payroll, and year-end tax preparation for small
businesses (1-20 staff) in one region.

## Audience
Owner-managers of small businesses. Not technical, short on time,
often visiting on a phone between jobs. They want to know: what do
you do, what does it cost roughly, and how do I contact you?

## Goals (in priority order)
1. Get a visitor to request a free 20-minute call (contact form).
2. Explain the three services clearly.
3. Build trust (short testimonials, plain-English tone).

## Pages (exactly three)
- Home: hero, three featured services, testimonials, call-to-action.
- Services: introduction plus a list of every service.
- Contact: form, phone, email, address, opening hours.

## Non-goals (out of scope for this exercise)
Blog, e-commerce, member area, multilingual, booking calendar.

## Tone
Calm, plain English, no jargon. Short sentences.

## Success measures
- Contact form works and is spam-resistant.
- Pages are accessible (keyboard, contrast, headings in order).
- Mobile Lighthouse performance 90 or higher is the target, not a promise.
- Someone who is not a developer can change a phone number and add a
  service without help.
````


<p>Notice the <strong>non-goals</strong> section. Saying what you will <em>not</em> build is what keeps a time-boxed project finishing.</p>

## 3 Sitemap and wireframes

<p>A sitemap is the list of pages and how they connect. A wireframe is a rough layout with no colour or imagery, just boxes and labels. Their job is to settle <em>structure</em> so the builds differ only in tooling.</p>


````text
Brightside site
├─ Home                     /
├─ Services                 /services/            ← CPT archive (list of all services)
│  └─ Service (single)       /services/monthly-bookkeeping/
├─ Contact                  /contact/             ← normal page
└─ Header: logo + menu + "Book a call" button;  Footer: contact details + menu
````


<p>Wireframes in plain text are fine. Redraw them on paper or in any tool you like, but keep the block order identical in all builds:</p>


````text
HOME
┌─────────────────────────┐
│ Logo      Menu  [Book]  │
├─────────────────────────┤
│ HERO                    │
│  H1 headline            │
│  one-line subhead       │
│  [Book a free call]     │
├─────────────────────────┤
│ SERVICES (3 cards)      │
│ [card] [card] [card]    │
│  title / excerpt / link │
├─────────────────────────┤
│ TESTIMONIALS (2 quotes) │
├─────────────────────────┤
│ CTA band + button       │
├─────────────────────────┤
│ Footer: contact + menu  │
└─────────────────────────┘
````



````text
SERVICES            CONTACT
┌──────────────────┐  ┌──────────────────┐
│ Header           │  │ Header           │
├──────────────────┤  ├──────────────────┤
│ H1 + intro       │  │ H1 + short intro │
├──────────────────┤  ├────────┬─────────┤
│ [card][card]     │  │ FORM   │ details │
│ [card]  ...      │  │ name   │ phone   │
│ every service    │  │ email  │ email   │
├──────────────────┤  │ message│ address │
│ CTA band         │  │ [Send] │ hours   │
├──────────────────┤  ├────────┴─────────┤
│ Footer           │  │ Footer           │
└──────────────────┘  └──────────────────┘
````


<blockquote>

<p><strong>Why the Services page is the archive</strong> The Services page is the custom post type's archive at <code>/services/</code>, not a normal page. That lets all three builds use their natural archive tool (an archive template, an Elementor Theme Builder archive, and an <code>archive-service.php</code>). The cost: the intro text above the list is not a normal editable page, which makes a good editor-experience finding later.</p></blockquote>

## 4 Design tokens and the shared content model

<p><strong>Design tokens</strong> are named values (colours, sizes, spacing) that every build reads from, so a rebrand is a change in one place. Write them down once:</p>

<table>
<thead><tr><th>Token</th><th>Name / slug</th><th>Value</th><th>Use</th></tr></thead>
<tbody>
<tr><td rowspan="6">Colour</td><td>ink</td><td><code>#1b2a41</code></td><td>Body text, headings</td></tr>
<tr><td>brand</td><td><code>#1f6f5c</code></td><td>Buttons, links, hero background</td></tr>
<tr><td>brand-dark</td><td><code>#14503f</code></td><td>Hover, footer background</td></tr>
<tr><td>accent</td><td><code>#f2b134</code></td><td>CTA band, highlights (use with ink text)</td></tr>
<tr><td>surface</td><td><code>#f6f4ee</code></td><td>Alternating section background</td></tr>
<tr><td>white</td><td><code>#ffffff</code></td><td>Cards, text on brand colours</td></tr>
<tr><td rowspan="2">Font family</td><td>system</td><td><code>system-ui, -apple-system, "Segoe UI", sans-serif</code></td><td>Everything (no web fonts: faster, no consent issue)</td></tr>
<tr><td>serif accent</td><td><code>Georgia, serif</code></td><td>Optional, testimonial quotes only</td></tr>
<tr><td rowspan="6">Type scale</td><td>small</td><td><code>0.875rem</code></td><td>Captions, meta</td></tr>
<tr><td>base</td><td><code>1.125rem</code></td><td>Body (18px, easy on phones)</td></tr>
<tr><td>medium</td><td><code>1.375rem</code></td><td>Lead paragraph, card titles</td></tr>
<tr><td>large</td><td><code>2rem</code></td><td>H2</td></tr>
<tr><td>x-large</td><td><code>2.75rem</code></td><td>H1 on inner pages</td></tr>
<tr><td>xx-large</td><td><code>3.5rem</code></td><td>Home hero H1 (desktop)</td></tr>
<tr><td rowspan="5">Spacing</td><td>20</td><td><code>0.5rem</code> (8px)</td><td>Tight gaps</td></tr>
<tr><td>30</td><td><code>1rem</code> (16px)</td><td>Gutter, card padding</td></tr>
<tr><td>40</td><td><code>1.5rem</code> (24px)</td><td>Gap between cards</td></tr>
<tr><td>50</td><td><code>2.5rem</code> (40px)</td><td>Group padding on mobile</td></tr>
<tr><td>60</td><td><code>4rem</code> (64px)</td><td>Section padding on desktop</td></tr>
<tr><td>Layout</td><td>content / wide</td><td><code>720px</code> / <code>1140px</code></td><td>Reading width / full grid width</td></tr>
<tr><td>Radius</td><td>card</td><td><code>12px</code></td><td>Cards, buttons</td></tr>
</tbody>
</table>

<p>Check contrast before you commit: white text on <code>brand</code> and ink text on <code>accent</code> are both comfortably readable, but verify with DevTools or any contrast checker, since accessibility is a stated success measure.</p>

<p>Next, the <strong>content model</strong>: the data every build must be able to store and show.</p>

<table>
<thead><tr><th>Content</th><th>Storage</th><th>Fields</th><th>Build A / B (no ACF)</th><th>Build C (ACF Pro)</th></tr></thead>
<tbody>
<tr><td><strong>Service</strong> </td><td>CPT <code>service</code>, archive <code>/services/</code></td><td>Title, description (body), short summary (excerpt), featured image</td><td>Title, editor content, <strong>excerpt</strong>, featured image</td><td>Same core fields plus ACF: <code>price_from</code> (text), <code>features</code> (Repeater, Pro), <code>cta_label</code> (text)</td></tr>
<tr><td><strong>Testimonial</strong> </td><td>CPT <code>testimonial</code></td><td>Quote, author name, author role</td><td>Quote = editor content, name = title, role = excerpt</td><td>Title = author, ACF <code>quote</code> (textarea), <code>author_role</code> (text)</td></tr>
<tr><td><strong>Contact details</strong> </td><td>One place per site</td><td>Phone, email, address, opening hours</td><td>A reusable block area (Build A template part / Build B template) edited in the builder</td><td>ACF Options page (Pro) with fields <code>phone</code>, <code>email</code>, <code>address</code>, <code>hours</code></td></tr>
<tr><td><strong>Home sections</strong> </td><td>Front page</td><td>Hero, services teaser, testimonials, CTA</td><td>Patterns / Elementor widgets</td><td>Flexible Content field <code>sections</code> (Pro)</td></tr>
</tbody>
</table>

<p>The differences in the last two columns <em>are the experiment</em>. In A and B the content structure is loose (it lives in the editor), while C gives you named, typed fields. Which is better depends on who edits the site, and that is exactly what Lesson 45 asks you to judge.</p>

## 5 Repo structure and the shared content plugin

<p>Use one Git repository for the whole capstone so your work is reviewable and shareable. Each build has its own folder holding that build's custom code (theme, kit export, config notes). The two custom post types are registered by one tiny plugin that all three local sites use, so content structure is genuinely identical.</p>


````text
wp-capstone/
├─ README.md                 how to run all three, time log link
├─ COMPARISON.md             Lesson 45 report (template below)
├─ brief/
│  ├─ brief.md
│  ├─ wireframes.md        or images
│  ├─ tokens.md            the token table
│  └─ content-model.md
├─ shared/
│  └─ brightside-content/   plugin: registers the two CPTs (used by all builds)
├─ build-a-gutenberg/
│  └─ brightside-block/     block theme
├─ build-b-elementor/
│  ├─ kit-export/           Elementor kit .zip
│  └─ NOTES.md              settings you changed by hand
├─ build-c-acf/
│  └─ brightside-acf/       classic/hybrid theme with acf-json/
└─ logs/
   └─ time-log.md
````


<p>Put each theme or plugin folder into a separate local site's <code>wp-content</code> (or symlink it). Use three local sites, <code>capstone-a</code>, <code>capstone-b</code>, and <code>capstone-c</code>, so plugins from one build never affect another's measurements.</p>

shared/brightside-content/brightside-content.php


````php
<?php
/**
 * Plugin Name: Brightside Content
 * Description: Registers the Service and Testimonial post types.
 * Version:     0.1.0
 * Text Domain: brightside-content
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function brightside_register_content_types() {
	register_post_type(
		'service',
		array(
			'labels'       => array(
				'name'          => __( 'Services', 'brightside-content' ),
				'singular_name' => __( 'Service', 'brightside-content' ),
			),
			'public'       => true,
			'has_archive'  => 'services',
			'rewrite'      => array( 'slug' => 'services' ),
			'show_in_rest' => true, // Needed for the block editor.
			'menu_icon'    => 'dashicons-portfolio',
			'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes' ),
		)
	);

	register_post_type(
		'testimonial',
		array(
			'labels'              => array(
				'name'          => __( 'Testimonials', 'brightside-content' ),
				'singular_name' => __( 'Testimonial', 'brightside-content' ),
			),
			'public'              => true,
			'exclude_from_search' => true,
			'has_archive'         => false,
			'show_in_rest'        => true,
			'menu_icon'           => 'dashicons-format-quote',
			'supports'            => array( 'title', 'editor', 'excerpt', 'page-attributes' ),
		)
	);
}
add_action( 'init', 'brightside_register_content_types' );

// Flush rewrite rules once on activation (never on every request).
function brightside_content_activate() {
	brightside_register_content_types();
	flush_rewrite_rules();
}
register_activation_hook( __FILE__, 'brightside_content_activate' );
````


<p><code>page-attributes</code> gives each item a <em>Menu order</em> field, so editors can order services without a custom field. Activate the plugin on all three sites, then add three Services and two Testimonials with the same text everywhere (keep the text in <code>brief/content.md</code> and copy from it).</p>

<blockquote>

<p><strong>Testimonials are public</strong> Marking <code>testimonial</code> as <code>public</code> gives each one a front-end URL, which this site does not need. We keep it public so it shows up in the editor's Query Loop post-type list. If your editor lists it without that, you may tighten it. Check after building and note what you learn.</p></blockquote>

## 6 Build A: the block theme scaffold and theme.json

<p>A block theme stores its design in <code>theme.json</code> and its page structure in HTML template files made of block markup (Module 3). Create the folder <code>build-a-gutenberg/brightside-block/</code>:</p>


````text
brightside-block/
├─ style.css             theme header only (plus tiny extras)
├─ theme.json            ★ all tokens live here
├─ functions.php         optional: tiny setup (pattern category)
├─ parts/
│  ├─ header.html
│  ├─ footer.html
│  └─ contact-details.html
├─ patterns/
│  ├─ hero.php
│  ├─ services-teaser.php
│  ├─ testimonials.php
│  └─ cta-band.php
└─ templates/
   ├─ index.html           required fallback
   ├─ front-page.html      Home
   ├─ archive-service.html Services
   ├─ single-service.html
   └─ page-contact.html    Contact (page with slug "contact")
````


style.css


````text
/*
Theme Name: Brightside Block
Description: Capstone Build A, a block theme driven by theme.json.
Version: 0.1.0
Requires at least: 6.6
Requires PHP: 7.4
Text Domain: brightside-block
*/
````


<p>Now the heart of the build. The token table becomes <code>theme.json</code> (schema <code>version</code> 3 needs WordPress 6.6 or newer; on older 6.x use version 2):</p>

theme.json


````json
{
	"$schema": "https://schemas.wp.org/trunk/theme.json",
	"version": 3,
	"settings": {
		"appearanceTools": true,
		"layout": { "contentSize": "720px", "wideSize": "1140px" },
		"color": {
			"defaultPalette": false,
			"palette": [
				{ "slug": "ink",        "name": "Ink",        "color": "#1b2a41" },
				{ "slug": "brand",      "name": "Brand",      "color": "#1f6f5c" },
				{ "slug": "brand-dark", "name": "Brand dark", "color": "#14503f" },
				{ "slug": "accent",     "name": "Accent",     "color": "#f2b134" },
				{ "slug": "surface",    "name": "Surface",    "color": "#f6f4ee" },
				{ "slug": "white",      "name": "White",      "color": "#ffffff" }
			]
		},
		"typography": {
			"fluid": true,
			"fontFamilies": [
				{ "slug": "system", "name": "System", "fontFamily": "system-ui, -apple-system, \"Segoe UI\", sans-serif" }
			],
			"fontSizes": [
				{ "slug": "small",    "name": "Small",    "size": "0.875rem" },
				{ "slug": "base",     "name": "Base",     "size": "1.125rem" },
				{ "slug": "medium",   "name": "Medium",   "size": "1.375rem" },
				{ "slug": "large",    "name": "Large",    "size": "2rem",    "fluid": { "min": "1.5rem", "max": "2rem" } },
				{ "slug": "x-large",  "name": "X-Large",  "size": "2.75rem", "fluid": { "min": "2rem",   "max": "2.75rem" } },
				{ "slug": "xx-large", "name": "XX-Large", "size": "3.5rem",  "fluid": { "min": "2.25rem", "max": "3.5rem" } }
			]
		},
		"spacing": {
			"units": [ "rem", "%", "vw" ],
			"spacingSizes": [
				{ "slug": "20", "name": "XS", "size": "0.5rem" },
				{ "slug": "30", "name": "S",  "size": "1rem" },
				{ "slug": "40", "name": "M",  "size": "1.5rem" },
				{ "slug": "50", "name": "L",  "size": "2.5rem" },
				{ "slug": "60", "name": "XL", "size": "4rem" }
			]
		}
	},
	"styles": {
		"color": { "background": "var(--wp--preset--color--white)", "text": "var(--wp--preset--color--ink)" },
		"typography": { "fontFamily": "var(--wp--preset--font-family--system)", "fontSize": "var(--wp--preset--font-size--base)", "lineHeight": "1.6" },
		"spacing": { "blockGap": "var(--wp--preset--spacing--40)" },
		"elements": {
			"link":   { "color": { "text": "var(--wp--preset--color--brand)" }, ":hover": { "color": { "text": "var(--wp--preset--color--brand-dark)" } } },
			"h1":     { "typography": { "fontSize": "var(--wp--preset--font-size--x-large)" } },
			"h2":     { "typography": { "fontSize": "var(--wp--preset--font-size--large)" } },
			"button": {
				"color": { "background": "var(--wp--preset--color--brand)", "text": "var(--wp--preset--color--white)" },
				"border": { "radius": "12px" },
				":hover": { "color": { "background": "var(--wp--preset--color--brand-dark)" } }
			}
		}
	},
	"templateParts": [
		{ "name": "header",          "title": "Header",          "area": "header" },
		{ "name": "footer",          "title": "Footer",          "area": "footer" },
		{ "name": "contact-details", "title": "Contact details", "area": "uncategorized" }
	]
}
````


<p>Because the file defines <code>spacingSizes</code> and a palette, the Site Editor shows <em>only</em> your tokens, and editors cannot drift off-brand with a random hex code (unless you leave custom colours enabled, which is a deliberate choice you can note in the report).</p>

## 7 Build A: template parts, patterns, and templates

<p><strong>Template parts</strong> are reusable chunks (header, footer). <strong>Patterns</strong> are block layouts inserted into content. <strong>Templates</strong> are whole-page structures. Start with the header part:</p>

parts/header.html


````html
<!-- wp:group {"tagName":"div","style":{"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30"}}},"layout":{"type":"constrained","contentSize":"1140px"}} -->
<div class="wp-block-group" style="padding-top:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30)">
	<!-- wp:group {"layout":{"type":"flex","flexWrap":"wrap","justifyContent":"space-between"}} -->
	<div class="wp-block-group">
		<!-- wp:site-title {"level":0,"isLink":true} /-->
		<!-- wp:navigation {"overlayMenu":"mobile"} /-->
		<!-- wp:buttons -->
		<div class="wp-block-buttons">
			<!-- wp:button {"className":"is-style-fill"} -->
			<div class="wp-block-button is-style-fill"><a class="wp-block-button__link wp-element-button" href="/contact/">Book a call</a></div>
			<!-- /wp:button -->
		</div>
		<!-- /wp:buttons -->
	</div>
	<!-- /wp:group -->
</div>
<!-- /wp:group -->
````


<blockquote>

<p><strong>Do not hand-type block markup</strong> The easy workflow is: build the section in the Site Editor, switch the editor to <strong>Code editor</strong> (or copy the template part/pattern), and paste the exact markup into your file. Hand-typed markup that does not match what the block expects shows a "block recovery" warning. Also, a hard-coded <code>/contact/</code> URL is fine for a capstone but note it as technical debt; the Navigation block and Page Link are safer.</p></blockquote>

<p>Patterns are PHP files with a header comment; WordPress registers every file in <code>patterns/</code> automatically. PHP lets you translate text and escape URLs:</p>

patterns/cta-band.php


````php
<?php
/**
 * Title: Call to action band
 * Slug: brightside-block/cta-band
 * Description: Accent band with one button to the contact page.
 * Categories: call-to-action
 * Keywords: cta, contact
 */
?>
<!-- wp:group {"align":"full","backgroundColor":"accent","textColor":"ink","style":{"spacing":{"padding":{"top":"var:preset|spacing|60","bottom":"var:preset|spacing|60"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull has-ink-color has-accent-background-color has-text-color has-background" style="padding-top:var(--wp--preset--spacing--60);padding-bottom:var(--wp--preset--spacing--60)">
	<!-- wp:heading {"textAlign":"center"} -->
	<h2 class="wp-block-heading has-text-align-center"><?php echo esc_html_x( 'Not sure where to start?', 'Pattern heading', 'brightside-block' ); ?></h2>
	<!-- /wp:heading -->

	<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"}} -->
	<div class="wp-block-buttons">
		<!-- wp:button -->
		<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"><?php echo esc_html_x( 'Book a free 20-minute call', 'Button label', 'brightside-block' ); ?></a></div>
		<!-- /wp:button -->
	</div>
	<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
````


<p>The services teaser pattern uses the <strong>Query Loop</strong> block to list CPT items live, so adding a service updates the Home page with no further work:</p>

patterns/services-teaser.php (core of the pattern)


````html
<!-- wp:query {"queryId":1,"query":{"perPage":3,"pages":0,"offset":0,"postType":"service","order":"asc","orderBy":"menu_order","inherit":false},"layout":{"type":"constrained"}} -->
<div class="wp-block-query">
	<!-- wp:post-template {"layout":{"type":"grid","columnCount":3}} -->
		<!-- wp:group {"backgroundColor":"surface","style":{"spacing":{"padding":{"top":"var:preset|spacing|40","bottom":"var:preset|spacing|40","left":"var:preset|spacing|40","right":"var:preset|spacing|40"}},"border":{"radius":"12px"}}} -->
		<div class="wp-block-group has-surface-background-color has-background" style="border-radius:12px">
			<!-- wp:post-title {"level":3,"isLink":true} /-->
			<!-- wp:post-excerpt {"excerptLength":24} /-->
		</div>
		<!-- /wp:group -->
	<!-- /wp:post-template -->
</div>
<!-- /wp:query -->
````


<p>The testimonials pattern is the same idea with <code>"postType":"testimonial"</code>, <code>perPage</code> 2, a <code>post-content</code> block for the quote, and <code>post-title</code> for the author. The hero is a full-width group with <code>brand</code> background, a <code>heading</code> (xx-large), a paragraph, and a button.</p>

<p>Now compose templates. Each template is mostly <em>header part + main + footer part</em>, and patterns do the heavy lifting:</p>

templates/front-page.html


````html
<!-- wp:template-part {"slug":"header","area":"header","tagName":"header"} /-->

<!-- wp:group {"tagName":"main","layout":{"type":"default"}} -->
<main class="wp-block-group">
	<!-- wp:pattern {"slug":"brightside-block/hero"} /-->
	<!-- wp:pattern {"slug":"brightside-block/services-teaser"} /-->
	<!-- wp:pattern {"slug":"brightside-block/testimonials"} /-->
	<!-- wp:pattern {"slug":"brightside-block/cta-band"} /-->
</main>
<!-- /wp:group -->

<!-- wp:template-part {"slug":"footer","area":"footer","tagName":"footer"} /-->
````


<ul>
<li><code>archive-service.html</code>: header, a <code>main</code> group with <code>query-title</code> (or a heading) plus an intro paragraph, a Query Loop with <code>"inherit":true</code> (so it uses the archive's own query), the CTA pattern, footer.</li>
<li><code>single-service.html</code>: header, <code>post-title</code>, <code>post-featured-image</code>, <code>post-content</code>, CTA pattern, footer.</li>
<li><code>page-contact.html</code>: header, <code>post-title</code>, a two-column <code>columns</code> block. Left: the form. Right: <code>&lt;!-- wp:template-part {"slug":"contact-details"} /--&gt;</code>. Footer.</li>
<li><code>index.html</code>: header, <code>post-title</code>, <code>post-content</code>, footer, as a simple fallback.</li>
</ul>

<p><strong>The form.</strong> WordPress core has no form block. Use a form plugin (for example Contact Form 7: create a form, then paste its shortcode into a Shortcode block) or reuse the secure <code>admin-post</code> handler you wrote in Module 10 as a tiny shortcode. Keep spam protection on (honeypot at minimum). Record which you chose, because "needs a plugin" is itself a finding for Build A.</p>

<p>Finally put the footer's contact details in the <code>contact-details</code> template part, and reuse that single part in the footer and on the Contact page, so a phone number changes in one place.</p>

## 8 Acceptance criteria and time-box schedule

<p>Build A is done when <em>every</em> line below is true. Tick them in your report, not in your head:</p>

<ul>
<li>Theme activates with no PHP warnings in <code>debug.log</code> and no "block recovery" warnings in the editor.</li>
<li>Home shows hero, three services (from the CPT), two testimonials (from the CPT), and the CTA band, in the wireframe order.</li>
<li><code>/services/</code> lists all services; each links to its single page; <code>/contact/</code> shows the form and the contact details.</li>
<li>Colours, font sizes, and spacing come only from <code>theme.json</code> presets (no stray hex codes in templates).</li>
<li>Phone and email are edited in <em>one</em> place and update the footer and the Contact page.</li>
<li>The form sends a test message, rejects an empty or invalid email, and has spam protection.</li>
<li>Navigation works on mobile; one <code>h1</code> per page; keyboard focus is visible.</li>
<li>Everything is committed in <code>build-a-gutenberg/</code> and the time log has real numbers.</li>
</ul>

<table>
<thead><tr><th>Time</th><th>Task</th><th>Output</th></tr></thead>
<tbody>
<tr><td>0:00–0:30</td><td>Brief, sitemap, non-goals</td><td><code>brief/brief.md</code></td></tr>
<tr><td>0:30–1:00</td><td>Wireframes, token table, content model</td><td><code>brief/*.md</code></td></tr>
<tr><td>1:00–1:20</td><td>Repo, shared CPT plugin, three local sites, content entered</td><td>Plugin activated, 3 services + 2 testimonials</td></tr>
<tr><td>1:20–2:00</td><td>Theme scaffold, <code>theme.json</code>, header/footer parts</td><td>Theme activated, tokens visible in editor</td></tr>
<tr><td>2:00–3:00</td><td>Patterns, templates, form</td><td>All three pages render</td></tr>
<tr><td>3:00–3:40</td><td>Accessibility and mobile pass, fix list</td><td>Acceptance list ticked</td></tr>
<tr><td>3:40–4:00</td><td>Commit, write time log, note surprises</td><td><code>logs/time-log.md</code></td></tr>
</tbody>
</table>

<blockquote>

<p><strong>If you run over</strong> Cut scope in this order: testimonials styling, single-service polish, the second pattern variation. Never cut the form or the acceptance checks. Log the overrun time honestly.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Write <code>brief/</code> (brief, wireframes, token table, content model) and commit the repo skeleton.
</li>
<li>
Create the shared content plugin, activate it on three local sites, and enter identical sample content.
</li>
<li>
Create the block theme with a <code>theme.json</code> that matches every token in the table.
</li>
<li>
Build the header and footer parts, three patterns (hero, services, CTA), and the Home, Services, and Contact templates.
</li>
<li>
Run the acceptance list, fix what fails, and record real minutes spent in <code>logs/time-log.md</code>.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Skipping the brief to "start building".</b> Without fixed tokens and copy, the three builds drift apart and the comparison becomes meaningless.</li>
<li><b>Hard-coding colours in templates.</b> A hex code in a block or CSS file bypasses <code>theme.json</code>, so a rebrand needs a search across files instead of one edit.</li>
<li><b>Forgetting to flush permalinks after registering the CPTs.</b> The Services archive returns 404 until you re-save <strong>Settings → Permalinks</strong> (or deactivate and reactivate the plugin).</li>
</ul>

## Self-check

<details><summary>Why is a non-goals section in the brief important for a time-boxed build?</summary>
It fixes the scope. Without it, "just one more feature" eats the four hours and makes build-time numbers incomparable between builds.
</details>

<details><summary>What is the advantage of theme.json presets over hard-coded colours?</summary>
A single source of truth. The editor offers only approved colours and sizes, and a rebrand changes one file instead of many templates.
</details>

<details><summary>Why does the Services page use the CPT archive instead of a normal page?</summary>
It keeps all three builds on the same structure and lets each use its native archive tool. The trade-off is that the intro text above the list is less obviously editable, which you evaluate later.
</details>

Mark Lesson 42 complete
