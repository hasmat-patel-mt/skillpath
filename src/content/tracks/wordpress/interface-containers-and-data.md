---
title: "Interface, containers, and data"
description: "Install Elementor, learn the editor, build with containers, and look at what Elementor really saves."
order: 19
section: "Module 5: Elementor builder mastery"
minutes: 13
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Editor &amp; containers</b> Read subtopics 1 to 4.

<em>Hour 2 · Guided</em> <b>Install &amp; build</b> Install, then build a hero and a 3-column row.

<em>Hour 3 · Build alone</em> <b>Responsive page</b> Build a landing page, tune tablet and mobile.

<em>Hour 4 · Review</em> <b>Inspect &amp; query</b> Read the DOM and the database rows.

## Senior HTML developer fast-track

<p>Lesson 19 shares <strong>Day 12</strong> of the 30-day plan with Lesson 20. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Flexbox and grid. You will configure them faster in CSS than in Elementor's panel.</p>

<strong>Spend your time on</strong> 

<p>How Elementor stores data (_elementor_data), what DOM it outputs, and the Free vs Pro boundary.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Flexbox/grid wrapper</td><td>Elementor Container (flex) / Grid container</td></tr><tr><td>Media queries</td><td>Elementor breakpoints (device modes)</td></tr><tr><td>CSS custom properties</td><td>Global colours and fonts in Site Settings</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Hand-code a section, rebuild it in Elementor, and compare DOM depth and CSS size.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=elementor+tutorial+for+beginners">Elementor tutorial for beginners</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+flexbox+container+tutorial">Elementor flexbox container</a></li><li><a href="https://www.youtube.com/results?search_query=hello+elementor+theme+setup">Hello Elementor theme setup</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Install Elementor with the Hello Elementor theme

<p>Elementor is a plugin, so it works on top of whichever theme is active. Most themes bring their own header, footer, typography, container widths and CSS. Those fight with the builder. Elementor therefore publishes <strong>Hello Elementor</strong>, a deliberately minimal theme: almost no styling, no layout opinions, and hooks that let Elementor take over the header and footer.</p>

<ol>
<li>In Local, create a site (for example <code>el-practice</code>).</li>
<li>Go to Appearance → Themes → Add New, search for <strong>Hello Elementor</strong>, install and activate it.</li>
<li>Go to Plugins → Add New, search for <strong>Elementor Website Builder</strong>, install and activate it. Skip any optional onboarding steps that ask for an account.</li>
<li>Optional for Days 20 to 22: install the Elementor Pro zip you downloaded from your Elementor account (Plugins → Add New → Upload Plugin) and activate your licence. Pro requires the free plugin to stay active.</li>
</ol>

<p>Why a minimal theme? Fewer competing styles, faster pages, and because Theme Builder (Lesson 20) replaces the theme's template parts anyway. A heavy multipurpose theme plus Elementor means two layout systems loading CSS and JavaScript for the same job.</p>


````text
wp-content/themes/hello-elementor/
├─ style.css         theme header only, almost no styling
├─ functions.php     sets up theme support and loads small CSS files
├─ header.php        asks Elementor for a "header" location first
├─ footer.php        asks Elementor for a "footer" location first
├─ index.php, single.php, page.php, archive.php, search.php, 404.php
└─ template-parts/   fallback header/footer and content parts
````


header.php in the theme (simplified idea, check your installed version)


````php
<?php
// If Elementor Pro has a header template that matches this page, print it.
// Otherwise fall back to the theme's own simple header.
if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'header' ) ) {
	get_template_part( 'template-parts/header' );
}
````


<p>This is the whole trick behind Theme Builder: the theme asks "is there a header template for this URL?" and prints it. Without Pro the function finds nothing and the theme's fallback header is used.</p>

<blockquote>

<p><strong>Other themes</strong> Elementor Pro Theme Builder also works with many other themes that declare Elementor support, but results vary. For this course keep Hello Elementor so behaviour is predictable.</p></blockquote>

## 2 The editor: panel, navigator, finder, history

<p>Edit any page with <strong>Edit with Elementor</strong>. The screen has three areas: the left <strong>panel</strong>, the live <strong>canvas</strong> in the centre, and a bottom <strong>bar</strong> with the responsive switcher, history, preview and Publish/Update button.</p>

<table>
<thead><tr><th>Tool</th><th>How to open</th><th>Use it for</th></tr></thead>
<tbody>
<tr><td><strong>Elements panel</strong> </td><td>Grid icon, top right of the panel</td><td>Drag widgets onto the canvas. Search by name. Pro widgets show a lock or Pro badge on free sites.</td></tr>
<tr><td><strong>Widget settings</strong> </td><td>Click an element</td><td>Three tabs: <em>Content</em> (what), <em>Style</em> (how it looks), <em>Advanced</em> (spacing, position, motion, CSS id/classes, visibility per device).</td></tr>
<tr><td><strong>Navigator</strong> </td><td>Ctrl/Cmd + I, or the hamburger menu</td><td>Tree of every container and widget. Best way to select, reorder, rename, hide or delete nested elements.</td></tr>
<tr><td><strong>Finder</strong> </td><td>Ctrl/Cmd + E</td><td>Search for pages, templates and settings screens and jump straight to them.</td></tr>
<tr><td><strong>Site Settings</strong> </td><td>Hamburger menu → Site Settings</td><td>Global colours, fonts, layout, breakpoints, theme style. Today's key concept, covered in subtopic 5.</td></tr>
<tr><td><strong>History / Revisions</strong> </td><td>Hamburger menu → History</td><td>Actions tab for undo trail; Revisions tab for saved versions of the page.</td></tr>
</tbody>
</table>

<p>Useful habits: right-click an element for <em>Duplicate</em>, <em>Copy / Paste</em> and <em>Paste Style</em>; rename containers in the Navigator so a 6-level layout stays readable; use the <strong>Update</strong> button often (changes are not live until you publish or update).</p>

<blockquote>

<p><strong>Tip</strong> Press the keyboard shortcuts list in the hamburger menu (Keyboard Shortcuts) once. Navigator and Finder alone will save you hours.</p></blockquote>

## 3 Containers: Flexbox and Grid

<p>The <strong>Container</strong> is Elementor's current layout element. It replaced the older <em>Section → Column → Widget</em> nesting, which created three wrappers for every widget. A container can hold widgets and other containers, and is built on CSS Flexbox, so it is lighter and closer to how you would hand-write CSS. Both container types are available in the <strong>free</strong> plugin. If your site still shows Section/Column, check Elementor → Settings → Features for the Container feature (names and defaults vary by version; on recent versions containers are on for new sites).</p>

<table>
<thead><tr><th>Setting (Layout panel)</th><th>CSS equivalent</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Direction: Row / Column</td><td><code>flex-direction</code></td><td>Row lays children side by side, Column stacks them.</td></tr>
<tr><td>Justify content</td><td><code>justify-content</code></td><td>Distribution along the main axis.</td></tr>
<tr><td>Align items</td><td><code>align-items</code></td><td>Alignment on the cross axis.</td></tr>
<tr><td>Gaps</td><td><code>gap</code></td><td>Space between children. Prefer gaps over margins on children.</td></tr>
<tr><td>Wrap</td><td><code>flex-wrap</code></td><td>Turn on so items wrap instead of overflowing on small screens.</td></tr>
<tr><td>Container Layout: Boxed / Full Width</td><td>max-width on an inner wrapper</td><td>Boxed adds an inner element limited by the Content Width (set globally in Site Settings → Layout).</td></tr>
<tr><td>Width, Min Height, Overflow</td><td><code>width</code>, <code>min-height</code>, <code>overflow</code></td><td>Percent, px, vw and custom units are supported.</td></tr>
</tbody>
</table>

<p>A <strong>Grid container</strong> uses CSS Grid: you pick the number of columns and rows, gaps, and can place children into cells. Use Flexbox for one-dimensional flows (nav bars, card rows, centring) and Grid for two-dimensional layouts (feature matrices, bento layouts, magazine blocks).</p>


````text
Container (Full width, Column)        ← page section: background, vertical padding
└─ Container (Boxed, Row, wrap)         ← content width + two columns
   ├─ Container (Column, 50%)
   │  ├─ Heading
   │  ├─ Text Editor
   │  └─ Button
   └─ Container (Column, 50%)
      └─ Image
````


<blockquote>

<p><strong>Nesting depth</strong> Every container is a <code>div</code>. Keep nesting as shallow as the design needs. A rule of thumb: if a container has a single child and no styling of its own, delete it.</p></blockquote>

## 4 Widgets: what is free and what is Pro

<p>A <strong>widget</strong> is one content element: heading, image, button. Learn the common free widgets first; they cover most pages.</p>

<table>
<thead><tr><th>Tier</th><th>Widgets (examples, not a complete list)</th></tr></thead>
<tbody>
<tr><td><strong>Free</strong> </td><td>Heading, Text Editor, Image, Button, Icon, Icon Box, Image Box, Icon List, Divider, Spacer, Video, Tabs, Accordion, Toggle, Counter, Progress Bar, Testimonial, Social Icons, Alert, Image Carousel, Star Rating, HTML, Shortcode, Menu Anchor, Google Maps, and the WordPress widgets</td></tr>
<tr><td><strong>Pro</strong> </td><td>Form, Posts, Portfolio, Loop Grid, Loop Carousel, Nav Menu, Slides, Price Table, Flip Box, Call to Action, Testimonial Carousel, Login, Share Buttons, Table of Contents, Animated Headline, and the Theme Elements (Site Logo, Post Title, Featured Image, Archive Posts, Post Content and similar)</td></tr>
</tbody>
</table>

<p>Widget availability moves between tiers over versions (for example, some widgets have been added to free in recent releases). The panel is the source of truth: if you see a Pro badge, you need Pro.</p>

<p>Tips for building well:</p>

<ul>
<li><strong>Heading vs Text Editor.</strong> Use Heading with the right tag (H1 to H6) for headings, because it sets the HTML tag via <em>HTML Tag</em>. Never choose a tag for its size; set size in Style. Only one H1 per page.</li>
<li><strong>Button vs link.</strong> The Button widget outputs an anchor. Set a real URL, not <code>#</code>, for normal buttons.</li>
<li><strong>Images.</strong> Pick a sensible <em>Image Size</em> (such as Large) rather than Full, and always fill the media library's Alt text.</li>
<li><strong>HTML widget.</strong> Use it for embeds only. Raw HTML you paste is not escaped or sanitised for you.</li>
</ul>

## 5 Responsive modes, breakpoints and Site Settings (the Kit)

<p>The responsive switcher in the bottom bar changes which device you are editing. Elementor is <strong>desktop first</strong>: you design desktop, and tablet and mobile settings are overrides stored separately. A value changed in Tablet mode applies to tablet and (unless overridden) smaller screens.</p>

<ul>
<li><strong>Default breakpoints:</strong> Mobile applies up to roughly 767px, Tablet up to roughly 1024px, Desktop above. Check your own values.</li>
<li><strong>More breakpoints:</strong> Site Settings → Layout → Breakpoints lets you activate extra ones (for example Mobile Extra, Tablet Extra, Laptop, Widescreen). Each extra mode creates more CSS and more overrides to maintain, so enable only what you will actually test.</li>
<li><strong>Per-device visibility:</strong> Advanced → Responsive → hide on desktop / tablet / mobile.</li>
</ul>

<p><strong>Site Settings</strong> (hamburger menu) is where the global design lives: Global Colors, Global Fonts, Theme Style (default styling for body, links, buttons, images, form fields and headings), Layout (content width, page title, breakpoints), Background, Lightbox, Site Identity (logo, favicon, site name), and in Pro a Custom CSS box. Behind the scenes these settings are saved as one special post called the <strong>Kit</strong> (Lesson 21 shows it in the database).</p>

<blockquote>

<p><strong>Order of work</strong> Set colours, fonts and content width in Site Settings <em>before</em> you build pages. Retrofitting a design system onto a finished site is slow.</p></blockquote>

## 6 Under the hood: data, CSS, DOM and the Features screen

<p>Open the Local database (Adminer) or use WP-CLI and look at a page you built with Elementor. Elementor does <strong>not</strong> store its layout in <code>post_content</code> blocks like Gutenberg. It stores a JSON tree in post meta.</p>


````text
wp_posts  ID=12, post_type="page", post_title="Home"
   └─ wp_postmeta  post_id=12
        ├─ _elementor_edit_mode      = "builder"        ← marks the post as Elementor-built
        ├─ _elementor_data           = "[{...}]"       ← the layout: JSON array of containers/widgets
        ├─ _elementor_version         = "3.x.x"         ← version that last saved it
        ├─ _elementor_template_type   = "wp-page"       ← page, header, footer, kit, loop-item ...
        └─ _elementor_page_settings   = "a:..."         ← page-level settings (layout, background)
````


_elementor_data (heavily shortened)


````json
[
  {
    "id": "5f2a1c9",
    "elType": "container",
    "settings": { "flex_direction": "column" },
    "elements": [
      {
        "id": "a81b3d4",
        "elType": "widget",
        "widgetType": "heading",
        "settings": { "title": "We build websites", "header_size": "h1" }
      }
    ]
  }
]
````


<p>Every element has an <code>id</code>, an <code>elType</code> (container or widget), a <code>widgetType</code>, a <code>settings</code> object and nested <code>elements</code>. Read it with WP-CLI: <code>wp post meta get 12 _elementor_data</code>. Do not hand-edit it on a live site: JSON that is one character wrong makes the page unreadable to the editor. Elementor also keeps rendered content in <code>post_content</code> as a fallback, but do not rely on that being a faithful copy of your design (see lock-in below).</p>

<p><strong>CSS.</strong> Elementor generates CSS files into <code>wp-content/uploads/elementor/css/</code>: <code>global.css</code> (colours, fonts, kit), <code>post-{ID}.css</code> for each page or template, and <code>post-{KIT_ID}.css</code> for the Kit. These are regenerated when you save. If styling looks stale after moving a site or changing the URL, use Elementor → Tools → <strong>Regenerate CSS &amp; Data</strong>. WP-CLI offers <code>wp elementor flush-css</code> and <code>wp elementor replace-urls &lt;old&gt; &lt;new&gt;</code>, which is the safe way to change domains because the JSON stores URLs.</p>

<p><strong>Front-end DOM.</strong> Right-click → Inspect on a published page and compare. You will see wrappers such as:</p>

Rendered HTML (simplified; exact classes vary by version)


````html
<div data-elementor-type="wp-page" data-elementor-id="12" class="elementor elementor-12">
  <div class="elementor-element elementor-element-5f2a1c9 e-con e-flex e-con-boxed" data-id="5f2a1c9" data-element_type="container">
    <div class="e-con-inner">
      <div class="elementor-element elementor-widget elementor-widget-heading" data-widget_type="heading.default">
        <div class="elementor-widget-container">
          <h1 class="elementor-heading-title elementor-size-default">We build websites</h1>
        </div>
      </div>
    </div>
  </div>
</div>
````


<p>That is three wrapper divs around one <code>h1</code>. This is what people mean by <strong>DOM weight</strong>.</p>

<blockquote>

<p><strong>Trade-offs to remember</strong> <strong>DOM weight and CSS/JS:</strong> Elementor adds wrapper elements and loads its own front-end assets. <strong>Lock-in:</strong> the layout lives in Elementor's JSON, so deactivating the plugin leaves you with unstyled leftovers, and moving to another builder usually means rebuilding. Plan accordingly: keep content in real WordPress fields (titles, excerpts, custom fields) wherever practical, not only inside widgets.</p></blockquote>

<p><strong>Elementor → Settings → Features.</strong> This screen lists optional features and performance options. Names, defaults and which ones are still marked experimental change often, so read the description next to each toggle instead of memorising them. Options you will commonly see relate to optimised/inline icons, lazy-loading background images, improved CSS loading and caching of rendered elements. Rule: change one option at a time, test, and keep a note; do not enable experiments on a client site without testing.</p>

<blockquote>

<p><strong>Page layout</strong> In a page's settings (gear icon in the panel) the <em>Page Layout</em> option lets you choose Default (theme template), <em>Elementor Canvas</em> (blank, no header or footer) or <em>Elementor Full Width</em> (theme header and footer but no content wrapper). Canvas is useful for landing pages.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Create a Local site, activate Hello Elementor, install Elementor (and Elementor Pro if you have a licence), and create a page called “Landing”.
</li>
<li>
Build a hero (heading, text, button, image) and a three-card row using containers; use a Grid container for the cards.
</li>
<li>
Switch to Tablet and Mobile modes: stack the cards, reduce font sizes and hide one decorative element on mobile.
</li>
<li>
In Adminer or WP-CLI, find <code>_elementor_edit_mode</code> and <code>_elementor_data</code> for your page; locate your heading text inside the JSON.
</li>
<li>
Inspect the published page in DevTools: count the wrapper divs around your heading and find <code>uploads/elementor/css/post-{ID}.css</code> in the Network tab.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Choosing heading tags by size.</b> An H4 chosen because it looks small breaks the document outline. Set the semantic tag, then style the size.</li>
<li><b>Over-nesting containers and using fixed pixel widths.</b> It bloats the DOM and breaks on mobile. Use percentages, max-width, gaps and wrap.</li>
<li><b>Changing a site URL by plain search and replace.</b> Elementor stores URLs inside JSON, so use Elementor's Replace URL tool or <code>wp elementor replace-urls</code>.</li>
</ul>

## Self-check

<details><summary>Where does Elementor store a page's layout?</summary>
As JSON in the <code>_elementor_data</code> post meta of that post, with <code>_elementor_edit_mode</code> set to <code>builder</code>. Its CSS is generated into <code>uploads/elementor/css/</code>.
</details>

<details><summary>Why pair Elementor with Hello Elementor instead of a feature-heavy theme?</summary>
Hello adds almost no styling or layout of its own, so there are no competing styles and fewer assets. It also asks Elementor for header and footer locations, which Theme Builder uses.
</details>

<details><summary>When would you choose a Grid container over a Flexbox container?</summary>
When the layout is two-dimensional (rows and columns that should line up, like a feature matrix). Flexbox is better for one-dimensional rows or columns.
</details>

Mark Lesson 19 complete
