---
title: "Spectra vs core blocks"
description: "Install Spectra, build the same hero twice, measure both, and write down a decision framework."
order: 16
section: "Module 4: Spectra and custom blocks"
minutes: 12
level: "Intermediate"
---

<blockquote>

<p><strong>Which Spectra to install</strong> For a new project install <strong>Spectra Blocks</strong> (slug <code>spectra-blocks</code>). The older plugin is now called Spectra Legacy (<code>ultimate-addons-for-gutenberg</code>) and its WordPress.org listing says it is for existing sites. Checked on 2026-10-15; see the Gutenberg plugins page.</p></blockquote>

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>What Spectra is</b> Blocks, settings, trade-offs.

<em>Hour 2 · Guided</em> <b>Hero with core</b> Build it, then inspect the DOM.

<em>Hour 3 · Build alone</em> <b>Hero with Spectra</b> Same design, then compare numbers.

<em>Hour 4 · Review</em> <b>Decision framework</b> Write your own one-page rules.

## Senior HTML developer fast-track

<p>Lesson 16 shares <strong>Day 10</strong> of the 30-day plan with Lesson 17. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Layout and responsive concepts.</p>

<strong>Spend your time on</strong> 

<p>Auditing a plugin's cost: DOM size, CSS/JS loaded, what is left behind if the plugin is removed. Decide with evidence.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Bootstrap or a UI kit</td><td>Spectra: a plugin that adds blocks, CSS and JS</td></tr><tr><td>Bundle analysis</td><td>Query Monitor and DevTools Network for assets</td></tr><tr><td>Vendor lock-in review</td><td>Block markup left behind after uninstall</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Build the same hero in core blocks and in Spectra and compare DOM nodes, CSS bytes and requests in a table.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=spectra+wordpress+tutorial">Spectra tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=spectra+blocks+wordpress+review">Spectra blocks review</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+core+blocks+vs+block+plugin+performance">Core blocks vs block plugins</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 What Spectra is, and what it is not

<p><strong>Spectra</strong> (by Brainstorm Force, formerly called <em>Ultimate Addons for Gutenberg</em>) is a plugin that adds extra blocks and extra controls to the block editor. It does not replace the editor and it is not a page builder like Elementor: its output is still blocks saved in <code>post_content</code>, so it works inside the same editor, with the same patterns, templates, and theme.json styling you learned in Module 3.</p>

<p>Why do people install it? Core blocks are deliberately minimal. Spectra gives you ready-made, heavily configurable components and per-block design controls (responsive spacing, hover states, gradients, and so on) without writing CSS.</p>

<ul>
<li><strong>Free version:</strong> a large set of blocks and the global settings. This is what we use today.</li>
<li><strong>Spectra Pro:</strong> a paid add-on with extra blocks and features. Anything marked Pro in your block inserter is not available on the free plugin. Do not build a lesson, or a client site, on a feature you have not confirmed is in the free version.</li>
<li><strong>Spectra One:</strong> a block theme from the same company. It is a separate product from the plugin; you do not need it for this module.</li>
</ul>

<blockquote>

<p><strong>Version drift</strong> Spectra changes quickly: blocks are added, renamed, or moved between free and Pro. The list below names blocks that have been in Spectra for a long time. Open the inserter on your own install and look for a <strong>Spectra</strong> category to see your actual list.</p></blockquote>

## 2 Installing Spectra and finding its blocks

<ol>
<li>In your local site go to <strong>Plugins → Add New Plugin</strong>, search for <strong>Spectra</strong>, and install and activate the one by Brainstorm Force.</li>
<li>Spectra may offer an onboarding wizard (recommended starter templates, optional extra plugins). You can skip it. Do not import a starter site; you want a clean test site.</li>
<li>Open <strong>Pages → Add New</strong> and click the block inserter (+). Search for the blocks below.</li>
</ol>

<table>
<thead><tr><th>Block (as commonly named)</th><th>What it does</th><th>Nearest core equivalent</th></tr></thead>
<tbody>
<tr><td><strong>Container</strong> </td><td>Layout wrapper with flexbox/grid style controls, background, and responsive settings.</td><td>Group, Row, Stack, Grid</td></tr>
<tr><td><strong>Info Box</strong> </td><td>Icon or image, heading, text, and optional button in one block.</td><td>Group + Image + Heading + Paragraph + Buttons</td></tr>
<tr><td><strong>Tabs</strong> </td><td>Tabbed content panels.</td><td>None. Core has no Tabs block in the 6.x versions this path targets (the Details block gives a simple show/hide toggle).</td></tr>
<tr><td><strong>Forms</strong> </td><td>Contact-style forms with fields and email sending.</td><td>None in core. You cover forms properly in Module 10.</td></tr>
<tr><td><strong>Advanced Heading</strong> </td><td>Heading with an optional separator and sub-heading.</td><td>Heading</td></tr>
<tr><td><strong>Call To Action</strong> </td><td>Heading, text, and button preset layout.</td><td>Group + Heading + Buttons</td></tr>
<tr><td><strong>Icon List</strong> </td><td>List with an icon per item.</td><td>List (no icons)</td></tr>
<tr><td><strong>FAQ</strong> </td><td>Question/answer accordion, can output FAQ structured data.</td><td>Details block (manual)</td></tr>
<tr><td><strong>Testimonial</strong> </td><td>Quote with author and image.</td><td>Quote or Pullquote (plain)</td></tr>
</tbody>
</table>

<p>Notice that Spectra ships its own Testimonial block. That is a useful reality check for this module: you will still build your own on Lesson 18, because the goal is to learn the technique, and because there are real cases where owning the block is better (see subtopic 5).</p>

## 3 Global settings and what they control

<p>Spectra adds a settings screen in the dashboard (look for a <strong>Spectra</strong> item in the admin menu; the exact label and location can differ between versions). Typical categories you will find there:</p>

<ul>
<li><strong>Block toggles:</strong> turn off blocks you never use so they do not clutter the inserter, and so their code is not loaded.</li>
<li><strong>Global style defaults:</strong> default colours, fonts, and button styles that blocks can follow instead of hard-coding values per block. If your theme already defines colours in <code>theme.json</code>, check whether Spectra is using those or its own values.</li>
<li><strong>Asset and performance options:</strong> how generated CSS and JavaScript are delivered (inline versus files) and options to load assets only where blocks are used. Treat the labels in your version as the source of truth.</li>
<li><strong>Editor options:</strong> for example whether Spectra's own container and responsive controls appear in the editor.</li>
</ul>

<blockquote>

<p><strong>Habit</strong> Before building, disable every Spectra block you will not use. A smaller block list is faster to work in and cannot pull in code you do not need. Write down which settings you changed in your notes so the test is repeatable.</p></blockquote>

## 4 The experiment: one hero, two builds

<p>Design the target (keep it simple so the two builds are comparable): a full-width section with a dark background, a centred H1, one paragraph, and two buttons (primary and secondary), with comfortable vertical padding. Make two test pages: <em>Hero Core</em> and <em>Hero Spectra</em>.</p>

<p><strong>Core version.</strong> The block structure is a full-width <strong>Group</strong> containing a <strong>Heading</strong>, a <strong>Paragraph</strong>, and a <strong>Buttons</strong> block with two <strong>Button</strong> children. Style the colours with the block sidebar using your theme's palette. Saved markup looks like this (simplified; the editor writes the exact classes and attributes):</p>

Code editor view: core hero (simplified)


````html
<!-- wp:group {"align":"full","backgroundColor":"contrast","textColor":"base","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull has-base-color has-contrast-background-color has-text-color has-background">
	<!-- wp:heading {"textAlign":"center","level":1} -->
	<h1 class="wp-block-heading has-text-align-center">Build faster with blocks</h1>
	<!-- /wp:heading -->

	<!-- wp:paragraph {"align":"center"} -->
	<p class="has-text-align-center">One clear sentence about the offer.</p>
	<!-- /wp:paragraph -->

	<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"}} -->
	<div class="wp-block-buttons">
		<!-- wp:button --><div class="wp-block-button"><a class="wp-block-button__link wp-element-button">Get started</a></div><!-- /wp:button -->
		<!-- wp:button {"className":"is-style-outline"} --><div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button">Learn more</a></div><!-- /wp:button -->
	</div>
	<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
````


<p>The slugs <code>contrast</code> and <code>base</code> come from the default theme's palette (for example Twenty Twenty-Five). Use whatever slugs your active theme defines.</p>

<p><strong>Spectra version.</strong> Use a Spectra <strong>Container</strong> (set its background colour, content width, and padding in the block settings), then place an <strong>Advanced Heading</strong> (or a core Heading), a paragraph, and Spectra's button block (it may be called Buttons or Marketing Button depending on version) inside it. Match the colours, spacing, and font sizes of the core version as closely as you can.</p>

<p>Switch to the <strong>Code editor</strong> (options menu → Code editor, or <code>Ctrl+Shift+Alt+M</code>) on the Spectra page. Compare the two. You will see block comments with a plugin prefix (Spectra's historical name is <code>uagb</code>, so expect names like <code>uagb/container</code>) and a much longer attribute list inside the comment.</p>

## 5 Measuring the difference: DOM, CSS/JS, speed, portability

<p>Open each page on the front end in a private window (so the admin bar does not add noise) and measure the same things in both. Record the numbers in a table in your notes.</p>

<table>
<thead><tr><th>Measurement</th><th>How to get it</th><th>What it tells you</th></tr></thead>
<tbody>
<tr><td>DOM nodes</td><td>DevTools Console: <code>document.querySelectorAll('*').length</code></td><td>Page weight in elements. Wrapper-heavy blocks raise this.</td></tr>
<tr><td>Hero DOM depth</td><td>Elements panel: right-click the hero wrapper, expand all, count the nesting levels to the button text.</td><td>How many wrapper divs the block gives you.</td></tr>
<tr><td>CSS and JS requests</td><td>Network tab, reload, filter by CSS and JS, note count and transferred size.</td><td>What the plugin loads on this page.</td></tr>
<tr><td>Inline CSS size</td><td>Elements panel: find <code>&lt;style&gt;</code> tags in <code>&lt;head&gt;</code> and the body; note whether the plugin adds generated styles.</td><td>Some plugins inline generated styles instead of files.</td></tr>
<tr><td>Lighthouse</td><td>DevTools → Lighthouse → Performance (mobile). Run three times, take the median.</td><td>Rough speed comparison. Differences for one hero are usually small; the point is the method.</td></tr>
<tr><td>Query Monitor (optional)</td><td>Install the Query Monitor plugin; its Styles and Scripts panels list what each plugin enqueued.</td><td>Which plugin owns each asset.</td></tr>
</tbody>
</table>

<p><strong>Portability test.</strong> This is the most important experiment of the day. Deactivate Spectra (do not delete), then reload both pages in the front end and the editor.</p>

<ul>
<li>The <strong>core</strong> page looks exactly the same: core blocks are always available.</li>
<li>The <strong>Spectra</strong> page loses its styling, because the plugin's CSS is gone. In the editor, each Spectra block that is no longer registered shows as an unsupported block (offering a convert-to-HTML option) instead of an editable block. The content is not lost, but you can no longer edit it as a block.</li>
<li>The saved markup (the block comments and HTML) stays in the database. If you reactivate Spectra, it works again.</li>
</ul>

<blockquote>

<p><strong>Lock-in is real</strong> Content built with a block plugin is stored as that plugin's blocks. Removing the plugin leaves behind block markup nobody can edit. Core blocks never have this problem. This does not make Spectra bad; it means the decision should be deliberate and written down for the client.</p></blockquote>

## 6 A decision framework: core, Spectra, or custom block

<p>Use these questions in order. Stop at the first question you answer with a clear yes.</p>

<table>
<thead><tr><th>Question</th><th>If yes</th></tr></thead>
<tbody>
<tr><td>1. Can core blocks plus theme.json styles (and maybe block styles or a pattern) build it cleanly?</td><td><strong>Use core.</strong> Zero lock-in, smallest payload, best editor stability. Most marketing sections qualify, especially with Row, Stack, Grid, Cover, Columns, and Buttons.</td></tr>
<tr><td>2. Does the design need a component core lacks (tabs, forms, icon lists, accordions with structured data) and the client wants to edit it visually?</td><td><strong>Consider Spectra.</strong> Check the feature is in the free version, accept the plugin dependency, and note the removal cost.</td></tr>
<tr><td>3. Is it a repeated, branded component with fixed structure (testimonial, team member, pricing card), data rules, or custom markup that must be exact?</td><td><strong>Build a custom block.</strong> You control the markup, accessibility, escaping, and styles, and you have no third-party dependency for it.</td></tr>
<tr><td>4. Is the data stored elsewhere (custom fields, a custom post type, an API) and the block only displays it?</td><td><strong>Custom dynamic block</strong> (this module) or an ACF Block (Module 9).</td></tr>
<tr><td>5. Will the site be handed to a team with no developer?</td><td>Prefer core or a well-supported plugin. A custom block needs someone who can maintain it.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Rule of thumb</strong> Core first, plugin when it saves real time, custom when the component is yours. Never install a block plugin for a single block you could build in a pattern.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Install and activate Spectra (free) on your practice site; list the blocks you see under its inserter category.
</li>
<li>
Build the hero with core blocks only (Group, Heading, Paragraph, Buttons) and save it as a page.
</li>
<li>
Rebuild the same hero with a Spectra Container and Spectra blocks; match colours and spacing.
</li>
<li>
Record DOM node count, CSS/JS request count, and a Lighthouse score for both pages in a comparison table.
</li>
<li>
Deactivate Spectra, reload both pages (front end and editor), and write down exactly what broke and what survived.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Comparing unequal builds.</b> If the Spectra hero has different padding, fonts, or an extra animation, your numbers prove nothing. Match the design first.</li>
<li><b>Measuring while logged in.</b> The admin bar and editor scripts distort DOM and request counts. Test in a private window.</li>
<li><b>Assuming everything in the inserter is free.</b> Some Spectra blocks or options are Pro-only. Confirm before promising a feature to a client.</li>
</ul>

## Self-check

<details><summary>What happens to Spectra-built content if you uninstall the plugin?</summary>
The saved block markup stays in the database but the blocks are no longer registered, so the editor shows them as unsupported/unknown blocks and the plugin's CSS is gone, so the front end loses its styling. Core-block content is unaffected.
</details>

<details><summary>Name one case where Spectra saves real time and one where a custom block is better.</summary>
Spectra saves time when a client needs a Tabs or Forms component core lacks and wants to edit it visually. A custom block is better for a branded, repeated component with fixed markup, such as a Testimonial or Team Member card, where you want exact HTML and no plugin dependency.
</details>

<details><summary>Why test performance in a private window?</summary>
When logged in, the admin bar and extra scripts add DOM nodes and requests that real visitors never load, which skews the comparison.
</details>

Mark Lesson 16 complete
