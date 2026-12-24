---
title: "Mini-project: audit and harden your best project"
description: "Check SEO, accessibility, performance, and security on a finished site, fix the most important problems, and write a one-page report."
order: 41
section: "Module 11: Security, performance, REST, and deployment"
minutes: 12
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>SEO &amp; WCAG basics</b> Read subtopics 1–3; pick the project to audit.

<em>Hour 2 · Guided</em> <b>Run the audits</b> Lighthouse, keyboard test, contrast check, security list.

<em>Hour 3 · Build alone</em> <b>Fix the top issues</b> Fix the 3 Lighthouse issues and the top security gaps.

<em>Hour 4 · Review</em> <b>Write the report</b> Re-test, fill the template, check acceptance criteria.

## Senior HTML developer fast-track

<p>Lesson 41 is the whole of <strong>Day 25</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>WCAG basics. You probably apply them already.</p>

<strong>Spend your time on</strong> 

<p>SEO plugin configuration, schema and sitemaps in WordPress, and writing an audit report a client can act on.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Meta tags and structured data by hand</td><td>SEO plugin + custom schema when needed</td></tr><tr><td>axe/Lighthouse audits</td><td>Same tools on a WordPress site</td></tr><tr><td>Audit deliverable</td><td>One-page report: findings, fixes, evidence</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Audit a real public WordPress site (read-only) and write a one-page prioritised findings report.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+accessibility+audit+tutorial">Accessibility audit</a></li><li><a href="https://www.youtube.com/results?search_query=yoast+seo+setup+tutorial">SEO plugin setup</a></li><li><a href="https://www.youtube.com/results?search_query=lighthouse+wordpress+optimization+tutorial">Lighthouse score fixes</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll build

## 1 Choose the project and take a baseline

<p>Pick your best earlier project (a theme from Modules 2–3, a builder site from Modules 5–6, or an ACF-driven site from Modules 7–9). Work on a <strong>copy on staging or local</strong>, never on a live site. Before changing anything, record the baseline so you can prove improvement:</p>

<ol>
<li>Open the home page and one inner page in an incognito window. Run Lighthouse (Chrome DevTools → Lighthouse) in <strong>Mobile</strong> mode for Performance, Accessibility, Best Practices, and SEO. Save the four scores and the list of failed audits.</li>
<li>Note LCP, TBT (Lighthouse's lab proxy for responsiveness), and CLS.</li>
<li>Open Query Monitor on the same pages: number of queries, slowest query, PHP errors.</li>
<li>Run <code>wp plugin list</code> and <code>wp user list --role=administrator</code> to list plugins and admins.</li>
</ol>

<blockquote>

<p><strong>Fix by impact</strong> Do not chase a perfect 100. Take the audits that affect real people the most: an unlabelled form field, an oversized hero image, a missing capability check.</p></blockquote>

## 2 SEO basics: plugin, sitemap, canonical, robots, meta, schema

<p>A good SEO setup is mostly clean structure plus a few settings. WordPress core already helps: it generates a basic XML sitemap at <code>/wp-sitemap.xml</code>, outputs canonical links for singular content, and supports a robots meta directive.</p>

<ul>
<li><strong>SEO plugin.</strong> Yoast SEO, Rank Math, and SEOPress are the common choices. Install exactly <em>one</em>, because two plugins output duplicate tags and conflicting sitemaps. Run its setup wizard: site name, site type (business/blog/shop), social profiles, and which post types to index. Most of the useful features are in the free versions; some (for example advanced redirects, extra schema types, or multiple focus keywords) are Pro features that differ by plugin, so check before relying on them.</li>
<li><strong>Sitemaps.</strong> Your SEO plugin usually replaces the core sitemap with its own (often <code>/sitemap_index.xml</code>); leave only one active. Submit the sitemap URL in Google Search Console and Bing Webmaster Tools.</li>
<li><strong>Canonical URLs.</strong> The canonical tag tells search engines which URL is the main version of a page when similar versions exist (tracking parameters, pagination). Plugins output it automatically; do not add a second one by hand.</li>
<li><strong>robots.txt and indexing.</strong> WordPress serves a virtual <code>robots.txt</code> unless a real file exists. Remember Settings → Reading → <em>Discourage search engines from indexing this site</em> must be <strong>off</strong> on production and <strong>on</strong> for staging. Per page, use the SEO plugin's "noindex" option for thin pages (thank-you pages, internal search).</li>
<li><strong>Meta.</strong> Every page needs a unique <code>&lt;title&gt;</code> and meta description written for people. Make sure the theme declares <code>add_theme_support( 'title-tag' )</code> so WordPress (and the SEO plugin) controls the title. Use one <code>&lt;h1&gt;</code> per page and a logical heading order.</li>
<li><strong>Schema (structured data).</strong> Schema is JSON-LD markup that describes the page (Organization, WebSite, Article, BreadcrumbList, LocalBusiness). SEO plugins output the basics for you. Prefer configuring the plugin over hand-writing JSON-LD, and verify the result in Google's Rich Results Test. Structured data does not guarantee special results in search.</li>
</ul>

functions.php (theme must cooperate with SEO and a11y)


````php
function my_theme_setup() {
	add_theme_support( 'title-tag' );          // WordPress/SEO plugin outputs the title.
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'gallery', 'caption', 'style', 'script' ) );
}
add_action( 'after_setup_theme', 'my_theme_setup' );
````


## 3 Accessibility: WCAG 2.2 AA basics

<p>WCAG (Web Content Accessibility Guidelines) 2.2 level AA is the common legal and professional target. You will not cover everything in a day; check the items that break the most sites.</p>

<table>
<thead><tr><th>Area</th><th>What to check</th><th>How</th></tr></thead>
<tbody>
<tr><td>Keyboard navigation</td><td>Everything usable with Tab, Shift+Tab, Enter, Space, Esc; logical order; no keyboard traps; menus and sliders work.</td><td>Unplug the mouse and use the whole page.</td></tr>
<tr><td>Focus states</td><td>A clearly visible outline on the focused element; not hidden behind sticky headers (WCAG 2.2 adds "focus not obscured").</td><td>Tab through; never use <code>outline: none</code> without a replacement.</td></tr>
<tr><td>Colour contrast</td><td>Normal text at least <strong>4.5:1</strong> against its background; large text and UI parts (borders, icons) at least 3:1.</td><td>DevTools colour picker shows the ratio; or a contrast checker.</td></tr>
<tr><td>Alt text</td><td>Meaningful images have short descriptive alt text; decorative images have empty <code>alt=""</code>.</td><td>Media Library alt field; inspect the output.</td></tr>
<tr><td>Landmarks and headings</td><td>One <code>&lt;main&gt;</code>, plus <code>header</code>, <code>nav</code>, <code>footer</code>; one <code>h1</code>; headings in order.</td><td>DevTools Accessibility tree; Lighthouse.</td></tr>
<tr><td>Form labels</td><td>Every input has a real <code>&lt;label&gt;</code> connected by <code>for</code>/<code>id</code>; errors are described in text, not colour alone.</td><td>Click the label: the field should focus.</td></tr>
<tr><td>Skip link</td><td>First focusable item lets keyboard users jump to the main content.</td><td>Press Tab once after load.</td></tr>
<tr><td>Target size</td><td>Click/tap targets at least 24 by 24 CSS pixels (a WCAG 2.2 AA criterion), with some exceptions.</td><td>Inspect small icon buttons and close links.</td></tr>
</tbody>
</table>

header.php (classic theme): skip link and landmarks


````php
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#main"><?php esc_html_e( 'Skip to content', 'my-theme' ); ?></a>
<header class="site-header">
	<nav aria-label="<?php esc_attr_e( 'Primary', 'my-theme' ); ?>">
		<?php wp_nav_menu( array( 'theme_location' => 'primary' ) ); ?>
	</nav>
</header>
<main id="main">
````


style.css


````text
.skip-link {
	position: absolute;
	left: -9999px;
}
.skip-link:focus {
	left: 8px;
	top: 8px;
	z-index: 1000;
	padding: 10px 16px;
	background: #fff;
	color: #000;
}

:focus-visible {
	outline: 3px solid #1a4fd8;
	outline-offset: 3px;
}
````


<p>Automated tools (Lighthouse, axe) catch only part of the accessibility problems. They cannot judge whether alt text is meaningful or a flow makes sense, so always add the manual keyboard test. For block themes, check that the skip link and landmarks exist in the template parts; verify rather than assume.</p>

## 4 Fix the top three Lighthouse issues

<p>Sort your baseline failures by user impact and pick three. Typical high-value fixes on WordPress sites, with how to apply them:</p>

<table>
<thead><tr><th>Typical finding</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Properly size / serve images in next-gen formats</td><td>Full-size originals or JPEG/PNG used for photos.</td><td>Re-upload at display size; use <code>wp_get_attachment_image()</code>; convert to WebP/AVIF.</td></tr>
<tr><td>Largest Contentful Paint image was lazy-loaded</td><td>Hero image given <code>loading="lazy"</code>.</td><td>Set <code>loading="eager"</code> and <code>fetchpriority="high"</code> on that one image.</td></tr>
<tr><td>Eliminate render-blocking resources / reduce unused JS</td><td>Many plugin/theme scripts on every page.</td><td>Conditional enqueue by page; <code>defer</code> strategy; dequeue unused plugin assets.</td></tr>
<tr><td>Image elements do not have explicit width and height (CLS)</td><td>Hand-written <code>&lt;img&gt;</code> tags.</td><td>Add dimensions or use the API that adds them.</td></tr>
<tr><td>Buttons / links / form fields lack accessible names</td><td>Icon-only links, missing labels.</td><td>Add visible text or <code>aria-label</code>; connect labels.</td></tr>
<tr><td>Background and foreground colours lack contrast</td><td>Light grey text or brand colour on white.</td><td>Darken the text token in CSS until it reaches 4.5:1.</td></tr>
<tr><td>Document does not have a meta description</td><td>No SEO plugin or empty description.</td><td>Configure the SEO plugin; write descriptions.</td></tr>
</tbody>
</table>

<p>After each fix, re-run Lighthouse in the same mode and record the before and after. If a score does not move, check whether the audit measures what you changed (and re-run a couple of times because lab runs vary).</p>

## 5 Security fixes and a security review of your own code

<p>Use this short list on the project. Each is a yes/no item for the report:</p>

<ul>
<li><strong>Output escaping:</strong> search your theme and plugin files for <code>echo</code>, <code>print</code>, and <code>&lt;?=</code>; every dynamic value is escaped for its context. Pay extra attention to ACF values (<code>get_field()</code> returns raw data, so escape it: <code>esc_html</code>, <code>esc_url</code>, <code>wp_kses_post</code> for WYSIWYG fields).</li>
<li><strong>Input handling:</strong> every <code>$_POST</code>, <code>$_GET</code>, and <code>$_REQUEST</code> read is unslashed, validated, and sanitised; every state-changing handler has a nonce check and a capability check.</li>
<li><strong>Queries:</strong> any <code>$wpdb</code> call with variables uses <code>prepare()</code>.</li>
<li><strong>Accounts:</strong> administrators limited to those who need them; 2FA on; unique passwords.</li>
<li><strong>Updates and clutter:</strong> everything updated; inactive plugins and unused themes removed.</li>
<li><strong>Config and files:</strong> <code>DISALLOW_FILE_EDIT</code> set; <code>WP_DEBUG_DISPLAY</code> off in production; permissions 755/644 with a stricter <code>wp-config.php</code>; <code>wp core verify-checksums</code> passes.</li>
<li><strong>Backups:</strong> a schedule exists and a restore has been tested.</li>
</ul>

<blockquote>

<p><strong>Scope</strong> Audit and test only sites you own or are authorised to test. Scanning someone else's site for vulnerabilities without permission can be illegal.</p></blockquote>

## 6 Write the one-page audit report, then check the criteria

<p>Copy this template. One page means one page: the findings that matter, with evidence and a decision for each.</p>

<table>
<thead><tr><th>Area</th><th>Finding / evidence</th><th>Severity (High / Med / Low)</th><th>Fix applied</th><th>Result (before → after)</th></tr></thead>
<tbody>
<tr><td>Security</td><td>e.g. "Settings handler lacks nonce check (file, line)"</td><td>High</td><td>Added <code>check_admin_referer()</code></td><td>Request without nonce now refused</td></tr>
<tr><td>Performance</td><td>e.g. "Hero image 2.4 MB, lazy-loaded"</td><td>High</td><td>Resized, WebP, eager + fetchpriority</td><td>LCP 4.1 s → 2.3 s</td></tr>
<tr><td>Accessibility</td><td>e.g. "No skip link; grey text 3.1:1"</td><td>Med</td><td>Skip link; text colour darkened</td><td>Lighthouse a11y 86 → 98</td></tr>
<tr><td>SEO</td><td>e.g. "No meta descriptions; two sitemaps"</td><td>Med</td><td>Configured one SEO plugin</td><td>Sitemap submitted</td></tr>
<tr><td>Deployment</td><td>e.g. "No rollback notes"</td><td>Low</td><td>Wrote deploy and rollback steps</td><td>Tested on staging</td></tr>
</tbody>
</table>

<p>Add three short lines under the table: <strong>Top risk still open</strong>, <strong>What I would do next</strong>, and <strong>Date and environment tested</strong>.</p>

<p><strong>Acceptance criteria</strong> (you are done when all are true):</p>

<ul>
<li>Baseline and after scores are recorded for Performance, Accessibility, Best Practices, and SEO on at least two pages.</li>
<li>Three Lighthouse issues are fixed, each with before and after evidence.</li>
<li>Every output in your own templates and plugins is escaped, and every state-changing handler has nonce and capability checks.</li>
<li>The whole site can be used by keyboard alone, with a visible focus state and a working skip link.</li>
<li>One SEO plugin is configured; unique titles/descriptions; sitemap reachable; staging blocks indexing and production allows it.</li>
<li>The theme (or plugin) is in Git and has been deployed to staging by a repeatable method, with written rollback steps.</li>
<li>The one-page report is complete.</li>
</ul>

<p><strong>Stretch goals:</strong> add a GitHub Actions workflow that runs a PHP syntax or coding-standards check on every push; add a WP-CLI script that does export, search-replace, and cache flush for a staging refresh; test with a screen reader (NVDA on Windows or VoiceOver on macOS) on one key page; try a <code>Content-Security-Policy-Report-Only</code> header and review what it would block.</p>

<p><strong>Multilingual (overview only).</strong> If a site needs several languages, the common solutions are WPML (commercial), Polylang (free core with a paid Pro), and TranslatePress (free core with paid add-ons). They differ in how they store translations (separate posts per language versus on-page translation of strings) and in how they affect URLs, SEO tags (<code>hreflang</code>), and performance, so evaluate against the project's content model before committing. Plan for it early; retrofitting is harder.</p>

## Hands-on tasks

<ul>
<li>
Record the baseline: four Lighthouse scores (mobile) on two pages, plus Query Monitor query counts, saved in your report draft.
</li>
<li>
Configure one SEO plugin (title, description, sitemap, indexing rules) and confirm the sitemap URL and the canonical tag in the page source.
</li>
<li>
Complete the keyboard-only test and contrast check; add a skip link and a visible focus style; fix any text under 4.5:1.
</li>
<li>
Fix the top three Lighthouse issues and security gaps from your list; re-run the audits and record before and after.
</li>
<li>
Write the one-page audit report with the template, tick every acceptance criterion, and note the staging deploy and rollback steps.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Auditing the live site and changing it directly.</b> Make fixes on staging, re-test, then deploy with your rollback plan ready.</li>
<li><b>Two SEO plugins at once.</b> Duplicate titles, schema, and sitemaps. Use one and disable the other's modules.</li>
<li><b>Fixing the score, not the problem.</b> Hiding a contrast or label warning (or lazy-loading everything) improves nothing for users. Verify with a keyboard and a real phone.</li>
</ul>

## Self-check

<details><summary>What contrast ratio does WCAG AA require for normal body text?</summary>
At least 4.5:1. Large text and meaningful UI components such as borders and icons need at least 3:1.
</details>

<details><summary>Why must the production site not have "Discourage search engines" ticked, but staging should?</summary>
On production it asks search engines not to index the site, which would remove you from results. On staging it avoids duplicate, unfinished copies being indexed (use password protection too, since the setting is a request, not a block).
</details>

<details><summary>Why escape values returned by <code>get_field()</code>?</summary>
ACF returns the stored value as editors typed it. Treat it like any database content: escape for the output context (<code>esc_html</code>, <code>esc_url</code>, <code>wp_kses_post</code> for rich text).
</details>

Mark Lesson 41 complete
