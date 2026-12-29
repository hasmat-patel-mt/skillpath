---
title: "Reference: Elementor vs Gutenberg"
description: "The two editors compared on what decides a project, where each fits next to the classic-theme house style, and the two conversion workflows you asked for: HTML to an editable page and a design image to development, for Elementor and for blocks, with Claude in the desktop app or in Claude Code with an MCP server."
order: 37
section: "Reference"
minutes: 14
level: "Intermediate"
---

## Why this page

<p>You build with Elementor. The block editor (Gutenberg) is what WordPress ships, and the agency's classic-theme way (fields and sections, Part 4 of the site templates guide) is a third option. This page compares the first two on the things that decide a project, says where each fits next to the house style, and then shows the part you asked for: how to turn existing HTML, or a design image, into an <strong>editable</strong> Elementor page or an editable block page with Claude, either in the Claude desktop app or in Claude Code with MCP.</p>

<blockquote>

<p><strong>Tested status</strong> The comparison is from the plugin listings and general WordPress knowledge, marked where it is opinion. The conversion workflows are written, with prompts, but <strong>not run end to end on a WordPress site</strong> as part of this course, same as the AI development section of the senior track they link to. Treat them as a starting procedure and record what happens in your run log.</p></blockquote>

## Elementor vs Gutenberg

<table>
<thead><tr><th></th><th>Elementor (free or Pro)</th><th>Gutenberg (block editor, block theme)</th><th>Note</th></tr></thead>
<tbody>
<tr><td>What it is</td><td>A page builder plugin with its own editor and widgets</td><td>WordPress's own editor; pages and templates are made of blocks</td><td></td></tr>
<tr><td>Where content is stored</td><td>As JSON in post meta (<code>_elementor_data</code>), plus generated CSS files</td><td>As HTML with block comments in <code>post_content</code></td><td>Verified in the agency theme review; block storage per the block editor handbook</td></tr>
<tr><td>Portability</td><td>Content is tied to Elementor; removing it leaves shortcodes and empty pages</td><td>Content survives a theme change; core blocks render without the theme</td><td>Opinion based on storage</td></tr>
<tr><td>Header and footer</td><td>Pro: Theme Builder. Free: Essential Addons (standard stack)</td><td>Site Editor template parts in a block theme; or the theme's PHP in a classic theme</td><td>Senior track plugin pages</td></tr>
<tr><td>Sliders, popups, tabs</td><td>Image Carousel free; content sliders need Smart Slider 3 or EA Pro; popups Pro or Popup Maker</td><td>Spectra Blocks (free) covers slider, tabs, accordion, modal, popup</td><td>Feature map in the senior track</td></tr>
<tr><td>Dynamic content from fields</td><td>Pro: dynamic tags for ACF; free: shortcode or a small custom widget</td><td>ACF blocks, or Block Bindings in a block theme; or PHP templates in a classic theme</td><td>Lesson 24; Block Bindings not covered by the course</td></tr>
<tr><td>Design control for editors</td><td>High: spacing, colours, fonts per element</td><td>Medium: theme.json sets the palette and spacing; blocks have limited style controls</td><td>Opinion; what agencies usually report</td></tr>
<tr><td>Design consistency</td><td>Easy to drift; needs global styles discipline</td><td>Easier to keep consistent; theme.json is the source</td><td>Opinion</td></tr>
<tr><td>Output weight</td><td>More wrapper markup and CSS; Elementor 3.x and 4.x improved it</td><td>Lean markup for core blocks</td><td>General knowledge, not measured here</td></tr>
<tr><td>Cost</td><td>Free, Pro per site</td><td>Free; Spectra Blocks free</td><td>Plugin listings</td></tr>
<tr><td>Learning curve for a client</td><td>Low for text and images, high for layout</td><td>Low for text and images; layout depends on how much you lock down</td><td>Opinion</td></tr>
<tr><td>Lock-down for clients</td><td>Role Manager (Pro) and template locking</td><td><code>allowed_block_types_all</code>, <code>template_lock</code>, patterns</td><td>Phase 3, Lesson 18</td></tr>
<tr><td>Who builds it</td><td>Designers and developers without PHP</td><td>Developers for the theme; editors for content</td><td></td></tr>
</tbody>
</table>

## Which one, next to the agency house style

<table>
<thead><tr><th>Project</th><th>Choice</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Marketing site the client designs themselves, or a team of designers builds</td><td><strong>Elementor</strong> (free + Essential Addons, or Pro)</td><td>Visual freedom is the requirement; the standard stacks on the plugin pages keep it consistent</td></tr>
<tr><td>Brand site with a fixed design, content edited by staff</td><td><strong>Classic theme + ACF sections</strong> (the house style)</td><td>Editors fill fields and pick sections; the design cannot drift; this is what the course builds</td></tr>
<tr><td>Content-heavy site, blog or documentation, long-lived</td><td><strong>Gutenberg block theme</strong> + Spectra Blocks, ACF or SCF for structured parts</td><td>Portable content, lean output, native editing</td></tr>
<tr><td>Blog posts inside any of the above</td><td>Block editor for posts</td><td>The starter theme turns blocks off for pages only</td></tr>
</tbody>
</table>

## Two ways to use Claude for a conversion

<table>
<thead><tr><th></th><th>Claude desktop app (chat)</th><th>Claude Code with MCP (terminal or the Code tab)</th></tr></thead>
<tbody>
<tr><td>What you give it</td><td>Attach the HTML, CSS and images (or a design image) in the chat</td><td>Point it at the project folder; it reads the files itself</td></tr>
<tr><td>What you get back</td><td>Text and files to paste or import: Elementor template JSON, block markup, a section plan</td><td>The same, written straight into your theme or project folder, plus it can run checks (link check, validators)</td></tr>
<tr><td>Talking to WordPress</td><td>No: you import JSON or paste markup by hand</td><td>With a WordPress MCP server it can create pages, insert block content and read fields through the REST API and the Abilities API. SCF exposes its field groups, post types and options pages through the Abilities API (its <code>includes/abilities/</code> folder)</td></tr>
<tr><td>Good for</td><td>One page, a design image, a first draft, learning</td><td>A whole site, repeat work, anything with files and checks</td></tr>
<tr><td>Risk to manage</td><td>Pasting without reading</td><td>Letting it write to a live site: use a local or staging site, and review every change (the AI review checklist)</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>About the MCP server</strong> WordPress has an official direction here: the WordPress project's <strong>MCP Adapter</strong>, which exposes the Abilities API to AI tools; Automattic's earlier <em>WordPress MCP</em> repository says it will be deprecated as MCP Adapter releases become stable (read 16 October 2026). Check the current plugin name and status on WordPress.org before you install one, give it an application password for a <em>staging</em> site, and never a production admin account.</p></blockquote>

## HTML to an editable Elementor page

<strong>What "editable" means here</strong>

<p>Every heading, paragraph, image and button ends up as a normal Elementor widget inside Containers, so the client changes text and images in the editor. Pasting the HTML into an HTML widget is fast and <em>not</em> editable: do not accept it from the AI.</p>

<ol>
<li><strong>Prepare the input.</strong> One HTML file per page, its CSS, and the images folder. Remove scripts and tracking. Note the fonts and the colours (Elementor Global Colors and Fonts will hold them).</li>
<li><strong>Set up the site</strong> with the standard stack: Elementor, Hello theme, Essential Addons for the header and footer (the senior track's plugin pages have the exact list and the install commands). Build the header and footer in Essential Addons first: they are not part of the page conversion.</li>
<li><strong>Ask for a section plan first</strong>, not code: section names, widgets per section, repeated elements. Correct it. This is where most AI mistakes are cheapest to fix.</li>
<li><strong>Convert one section at a time</strong> with the prompt below. Claude returns an Elementor template JSON for that section. In Elementor: <strong>Templates &rsaquo; Saved Templates &rsaquo; Import Templates</strong>, then insert it into the page from the template library. Check it against the HTML in the browser at desktop and phone width.</li>
<li><strong>Fix by hand what JSON cannot carry</strong>: hover effects, exact spacing, custom CSS. Put recurring values into Global Colors and Fonts, not into each widget.</li>
<li><strong>Images</strong>: upload the images folder to the Media Library (one upload), then swap the placeholder images in each widget. With Claude Code, the senior track's <code>image-manifest.js</code> lists the images and their sizes for the prompt.</li>
<li><strong>Review</strong> with the checklist: no HTML widgets, no inline styles pasted into widgets, alt text on images, one <code>h1</code>, buttons are real links.</li>
</ol>

<p><strong>With Claude Code and MCP</strong>: the same steps, but Claude reads the HTML from the folder, writes the JSON files into a <code>templates/</code> folder of the project, and, if an MCP server for WordPress is connected to the staging site, can create the page and attach the imported templates; Elementor itself has no official MCP, so the import step stays in the Elementor UI. The senior track's Elementor implementation guide has the full prompt set, and its status table says what has and has not been tested.</p>

## HTML to editable blocks

<strong>What "editable" means here</strong>

<p>Every part becomes a core block (Group, Columns, Cover, Heading, Paragraph, Image, Buttons) or a Spectra block where core has nothing (slider, tabs). A Custom HTML block is the Gutenberg equivalent of the HTML widget: not editable, do not accept it.</p>

<ol>
<li><strong>Prepare the input</strong> as for Elementor. Decide the theme: a block theme (Site Editor) for a Gutenberg project, or the house-style classic theme if only the blog uses blocks.</li>
<li><strong>Set up the site</strong>: block theme plus Spectra Blocks (standard stack); put the design's colours, fonts and spacing into <code>theme.json</code> first, so blocks inherit them instead of carrying inline styles.</li>
<li><strong>Section plan first</strong>, as above.</li>
<li><strong>Convert one section at a time</strong>. Claude returns block markup: HTML with <code>&lt;!-- wp:... --&gt;</code> comments. Paste it into the page's <strong>Code editor</strong> view (the three-dot menu, Code editor), switch back to the visual editor, and every block is editable. Example of what one hero section looks like:</li>
</ol>

block markup for a hero (paste into the Code editor)



````html
<!-- wp:cover {"url":"https://example.test/wp-content/uploads/hero.jpg","dimRatio":50,"minHeight":560,"align":"full"} -->
<div class="wp-block-cover alignfull" style="min-height:560px">
	<span aria-hidden="true" class="wp-block-cover__background has-background-dim"></span>
	<img class="wp-block-cover__image-background" alt="" src="https://example.test/wp-content/uploads/hero.jpg" data-object-fit="cover"/>
	<div class="wp-block-cover__inner-container">
		<!-- wp:heading {"level":1} -->
		<h1 class="wp-block-heading">Your first class is free</h1>
		<!-- /wp:heading -->
		<!-- wp:paragraph -->
		<p>Small-group training in the city centre.</p>
		<!-- /wp:paragraph -->
		<!-- wp:buttons -->
		<div class="wp-block-buttons">
			<!-- wp:button -->
			<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="/enquiry/">Book a free class</a></div>
			<!-- /wp:button -->
		</div>
		<!-- /wp:buttons -->
	</div>
</div>
<!-- /wp:cover -->
````



<ol>
<li><strong>Reuse</strong>: a section the site needs on many pages becomes a <strong>pattern</strong>: a file in the theme's <code>patterns/</code> folder with a header comment (Lesson 18), or a synced pattern created in the editor.</li>
<li><strong>Images</strong>: upload the folder to the Media Library, then replace the placeholder URLs; or let Claude Code write a WP-CLI <code>wp media import</code> script for the folder and use the returned IDs.</li>
<li><strong>Review</strong>: no Custom HTML blocks, no inline <code>style</code> attributes except what blocks generate, one <code>h1</code>, headings in order, the block validates (no "This block contains unexpected or invalid content" notice).</li>
</ol>

<p><strong>With Claude Code and MCP</strong>: Claude writes the block markup into pattern files in the theme, and a WordPress MCP server can create the pages with that content directly through the REST API, so there is no paste step. The senior track's Gutenberg implementation guide has the prompts and status; its HTML to WordPress page compares all four targets.</p>

## Design image to development, for both

<p>A design image (a Figma export, a PNG from a designer, a screenshot of a site) goes through the same steps with one difference: Claude must <em>read</em> the design before anything is built, and you must correct what it read. The senior track has this as a full scenario with two routes; this is the short form.</p>

<table>
<thead><tr><th>Step</th><th>Elementor</th><th>Gutenberg</th></tr></thead>
<tbody>
<tr><td>1. Read the image</td><td>Attach the PNG (desktop app) or give the path (Claude Code). Ask for the section plan only: text it can read, columns, images, repeats. Correct it.</td><td>Same</td></tr>
<tr><td>2. Export the assets</td><td>Export every image from the design at 2x; put them in an images folder; upload to the Media Library</td><td>Same</td></tr>
<tr><td>3. Route A: HTML first</td><td>Claude writes HTML and CSS from the plan and the image; you check it in a browser (pixel comparison is easy here); then convert the HTML as above</td><td>Same, then convert to block markup</td></tr>
<tr><td>3. Route B: direct</td><td>Claude writes Elementor JSON per section straight from the plan; faster, more fixing by hand</td><td>Claude writes block markup per section straight from the plan; faster, and theme.json carries the styles</td></tr>
<tr><td>4. Compare</td><td>Side by side with the image at desktop and phone width; list the differences; fix in the editor</td><td>Same</td></tr>
<tr><td>Where it goes wrong</td><td>Reading text from an image (typos, invented words), guessing fonts, spacing by eye</td><td>Same; plus heading levels, which the image does not show</td></tr>
</tbody>
</table>

<p>Route A costs one more step and gives you an HTML page you can check against the image before any WordPress work; Route B is quicker when the design is simple. The senior track's step-by-step scenario and its design images category have the detailed prompts, the image manifest script and the success estimates (which are estimates, not measurements).</p>

## Prompts

HTML to editable Elementor, one section at a time



````text
I am converting an existing HTML page into an EDITABLE Elementor page (free Elementor 4.x, Hello theme,
Essential Addons for the header and footer). Editable means: every heading, text, image and button is a
normal Elementor widget the client can change in the editor. No HTML widget, no custom code widget.

Attached: index.html, style.css, the images folder.

Work section by section. For each section:
1. Name the section and list the Elementor widgets you will use (Container, Heading, Text Editor, Image, Button, Icon List, Image Carousel).
2. Produce an Elementor template JSON for that section that I can import in Templates > Saved Templates > Import Templates.
   Use the Container element, not the legacy Section/Column. Put colours and spacing in the widget settings.
3. Tell me what the JSON cannot reproduce from the HTML and what I must set by hand.
Start with the hero. Wait for me to import and check it before the next section.
````



HTML to editable blocks, one section at a time



````text
I am converting an existing HTML page into EDITABLE WordPress blocks (block theme, Spectra Blocks installed).
Editable means: every heading, text, image and button is a core block or a Spectra block the client can
change in the editor. No Custom HTML block, no raw HTML in a paragraph.

Attached: index.html, style.css, the images folder.

Work section by section. For each section:
1. Name the section and list the blocks (Group, Columns, Cover, Heading, Paragraph, Image, Buttons; Spectra Container, Slider or Tabs only where core has no block).
2. Produce the block markup (the HTML with <!-- wp:... --> comments) that I paste into the Code editor view of a page.
   Images: use placeholders with the file name from the images folder; I will replace them from the Media Library.
3. Tell me which styles belong in theme.json (colours, fonts, spacing) rather than in each block.
Start with the hero. Wait for me to paste and check it before the next section.
````



design image: read it first



````text
Attached is a design image of one web page (PNG). Describe it as a section plan before any code:
for each section, top to bottom: name, purpose, the text you can read, the number of columns, the images
(describe each), buttons, and anything that repeats (cards, logos, testimonials).
Flag anything you cannot read clearly instead of guessing.
Then stop. I will correct the plan, and only after that we convert it (to HTML first, or straight to
Elementor JSON / block markup).
````



<blockquote>

<p><strong>The rule that makes these work</strong> One section per turn, check it, then the next. A whole page in one answer is where the AI invents widgets, drops sections and mixes up images.</p></blockquote>

## What is tested and what is not

<table>
<thead><tr><th>Item</th><th>Status</th></tr></thead>
<tbody>
<tr><td>Comparison table</td><td>From plugin listings (feature map, standard stacks) and general knowledge; rows marked opinion are opinion</td></tr>
<tr><td>Elementor JSON import of AI-written templates</td><td><strong>Not tested</strong> here; the senior track's Elementor workflow has the same status</td></tr>
<tr><td>Block markup paste into the Code editor</td><td><strong>Not tested</strong> here; the markup example follows the core Cover, Heading, Paragraph and Buttons block formats</td></tr>
<tr><td>WordPress MCP server with Claude Code</td><td><strong>Not tested</strong>; the MCP Adapter and the Abilities API were read about, not run</td></tr>
<tr><td>Design image reading</td><td>Claude's image reading was used in this course's own review of a screenshot; the conversion routes are not tested</td></tr>
</tbody>
</table>

## Sources

<a href="https://github.com/Automattic/wordpress-mcp">Automattic WordPress MCP
Deprecation note in favour of MCP Adapter (read 16 Oct 2026).
</a>
<a href="https://developer.wordpress.org/themes/features/block-patterns/">Block patterns
The patterns folder and header comment.
</a>
<a href="https://elementor.com/help/import-export-templates/">Elementor: import and export templates
The Saved Templates import.
</a>
AI development hub (senior track)
Workflows, scenario, plugin pages, status tables.

Standard project stacks
Elementor free and Pro, Gutenberg, ACF PRO or SCF.
