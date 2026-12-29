---
title: "Editor anatomy and layout blocks"
description: "Learn every part of the block editor, how layout blocks work, and what a block really looks like when it is saved."
order: 11
section: "Module 3: Gutenberg editor and block themes"
minutes: 11
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Anatomy &amp; layout</b> Read subtopics 1–4 below.

<em>Hour 2 · Guided</em> <b>Build a landing layout</b> Group, Columns, Cover, Buttons.

<em>Hour 3 · Build alone</em> <b>Recreate a design</b> Pick a real site section and rebuild it.

<em>Hour 4 · Review</em> <b>Read the markup</b> Study your page in the Code editor.

## Senior HTML developer fast-track

<p>Lesson 11 shares <strong>Day 7</strong> of the 30-day plan with Lesson 12. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Flexbox, grid, spacing, typography. The Group, Row, Stack and Grid blocks are just UI over CSS you know.</p>

<strong>Spend your time on</strong> 

<p>Reading block markup (comment delimiters and attributes) and predicting the CSS each block outputs.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>&lt;section&gt; wrapper</td><td>Group block with an HTML element setting</td></tr><tr><td>display: grid</td><td>Grid layout type on the Group block</td></tr><tr><td>Utility or BEM class</td><td>Additional CSS class field on any block</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Before opening DevTools, predict the markup and CSS each layout block will produce, then check yourself.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=gutenberg+block+editor+tutorial">Block editor tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+group+row+stack+grid+block">Group, Row, Stack and Grid blocks</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+query+loop+block+tutorial">Query Loop block</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Anatomy of the block editor

<p>Open <strong>Pages → Add New</strong>. The editor has four zones you will use constantly:</p>


````text
Top toolbar   inserter (+), undo/redo, List View, Settings toggle, Preview, Publish, options (⋮)
Canvas        the page itself; click a block to select it
 └─ Block toolbar   floats above the selected block: type, alignment, bold/italic, more
Left panel    Inserter (blocks, patterns, media) OR List View (outline of the page)
Right panel   Settings sidebar: Post/Page tab and Block tab (Settings, Styles, Advanced)
````


<ul>
<li><strong>List View</strong> is a tree of every block on the page. Use it to select a block that is hard to click, to reorder by dragging, and to see nesting. It is the fastest way to understand someone else's layout.</li>
<li><strong>Block tab → Settings</strong> holds block-specific options (for example Columns count). <strong>Styles</strong> holds colour, typography, dimensions (padding/margin/block spacing), border. <strong>Advanced</strong> holds the HTML anchor and Additional CSS class(es).</li>
<li><strong>Options menu (⋮) → Code editor</strong> shows the raw block markup (see subtopic 6). Toggle back with <em>Visual editor</em>.</li>
<li><strong>Block options menu</strong> (three dots on the block toolbar): Copy, Duplicate, Group, Lock, Create pattern, Edit as HTML (for some blocks), Remove.</li>
<li>Type <code>/</code> on an empty line to insert a block by name without leaving the keyboard.</li>
</ul>

<blockquote>

<p><strong>Tip</strong> Press the Settings toggle until the sidebar shows the <em>Block</em> tab, not the <em>Page</em> tab. Beginners often hunt for colour options while the Page tab is open.</p></blockquote>

## 2 Keyboard shortcuts worth learning

<p>Open the full list any time from the options menu: <strong>Keyboard shortcuts</strong> (also <code>Ctrl + /</code>, <code>Cmd + /</code> on Mac). Start with these:</p>

<table>
<thead><tr><th>Action</th><th>Windows / Linux</th><th>Mac</th></tr></thead>
<tbody>
<tr><td>Insert a block by name</td><td><code>/</code> on an empty paragraph</td><td><code>/</code></td></tr>
<tr><td>Toggle Visual / Code editor</td><td><code>Ctrl + Shift + Alt + M</code></td><td><code>Cmd + Option + Shift + M</code></td></tr>
<tr><td>Open List View</td><td><code>Shift + Alt + O</code></td><td><code>Control + Option + O</code></td></tr>
<tr><td>Duplicate selected block</td><td><code>Ctrl + Shift + D</code></td><td><code>Cmd + Shift + D</code></td></tr>
<tr><td>Undo / redo</td><td><code>Ctrl + Z</code> / <code>Ctrl + Shift + Z</code></td><td><code>Cmd + Z</code> / <code>Cmd + Shift + Z</code></td></tr>
<tr><td>Show all shortcuts</td><td><code>Ctrl + /</code></td><td><code>Cmd + /</code></td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Check your version</strong> Shortcuts are occasionally adjusted between releases. The in-editor shortcuts dialog is the authority; treat this table as a starting point.</p></blockquote>

## 3 Blocks, block styles, and variations

<p>A <strong>block</strong> is the unit of content (<code>core/paragraph</code>, <code>core/image</code>, <code>core/group</code>). Two related ideas often confuse beginners:</p>

<ul>
<li><strong>Block styles</strong> are named visual options of one block. The Button block ships with <em>Fill</em> and <em>Outline</em>; Image has <em>Default</em> and <em>Rounded</em>. Picking one just adds a class such as <code>is-style-outline</code>. Themes can restyle them (Lesson 14).</li>
<li><strong>Block variations</strong> are pre-configured versions of a block that appear in the inserter as if they were separate blocks. The best-known example is <strong>Row</strong>, <strong>Stack</strong> and <strong>Grid</strong>: they are all variations of the <strong>Group</strong> block that set a different <code>layout</code> attribute. Embed blocks (YouTube, Vimeo) are variations of <code>core/embed</code>.</li>
</ul>

<p>Why this matters: a Row is not a separate block type. In the markup it is still <code>wp:group</code>, which is why you can turn a Row into a Stack just by changing a setting.</p>

## 4 The layout blocks you will use on every site

<table>
<thead><tr><th>Block</th><th>Use it for</th><th>Notes</th></tr></thead>
<tbody>
<tr><td><strong>Group</strong> </td><td>Wrapping blocks so they share a background, padding, width, or layout.</td><td>Has a <em>Layout</em> setting: Flow, Constrained, Flex, or Grid. Can render as <code>div</code>, <code>section</code>, <code>header</code>, <code>main</code>, etc. (HTML element in Advanced).</td></tr>
<tr><td><strong>Row</strong> </td><td>Items side by side (logo + menu, icon + text).</td><td>A Group variation with Flex layout, horizontal. Wraps by default.</td></tr>
<tr><td><strong>Stack</strong> </td><td>Items stacked vertically with a consistent gap.</td><td>A Group variation with Flex layout, vertical.</td></tr>
<tr><td><strong>Grid</strong> </td><td>Equal columns of cards or features.</td><td>A Group variation with Grid layout (WordPress 6.4+). Choose Auto (min column width) or Manual (column count).</td></tr>
<tr><td><strong>Columns / Column</strong> </td><td>Side-by-side content with percentage or fixed widths per column.</td><td>Has <em>Stack on mobile</em>, on by default: columns become full-width rows below roughly 782px.</td></tr>
<tr><td><strong>Cover</strong> </td><td>Image or video background with overlay and text on top.</td><td>Overlay colour and opacity, minimum height, fixed background, focal point.</td></tr>
<tr><td><strong>Spacer</strong> </td><td>A fixed vertical gap.</td><td>Prefer block-gap or padding when you can; use Spacer for one-off gaps.</td></tr>
<tr><td><strong>Buttons / Button</strong> </td><td>One or more calls to action.</td><td>The container is a Flex layout; each Button is a child block.</td></tr>
<tr><td><strong>Image</strong> </td><td>A single image with alt text, size, aspect ratio, link, lightbox.</td><td>Always write alt text; leave it empty only for purely decorative images.</td></tr>
<tr><td><strong>Query Loop</strong> </td><td>A dynamic list of posts (or any post type).</td><td>Contains Post Template plus blocks such as Post Title, Featured Image, Excerpt, Date. Explained in subtopic 5.</td></tr>
</tbody>
</table>

<p>The four layout types of a Group, in plain language:</p>

<ul>
<li><strong>Flow</strong> (labelled <em>Default</em> in some versions): children stack like normal HTML; spacing between them comes from the site's block gap. Width is not constrained.</li>
<li><strong>Constrained</strong>: like Flow, but children are limited to the site's <em>content width</em> and centred. <code>Wide</code> and <code>Full</code> aligned children can break out. This is what most page and post content uses; the widths come from <code>theme.json</code> (Lesson 14).</li>
<li><strong>Flex</strong>: a CSS flexbox. You choose direction (row/column), justification, wrapping, and alignment. Row and Stack are shortcuts for this.</li>
<li><strong>Grid</strong>: CSS grid with equal columns.</li>
</ul>

<blockquote>

<p><strong>Rule of thumb</strong> Outer wrapper of a full-width section: Group, Constrained, with a background colour and padding. Inside it: Stack or Row for small arrangements, Grid or Columns for card rows.</p></blockquote>

## 5 Query Loop in the editor

<p>The <strong>Query Loop</strong> block (<code>core/query</code>) is a visual version of the WordPress Loop you wrote in Module 2. Its parts:</p>


````text
Query Loop                    core/query — holds the query settings
├─ Post Template             core/post-template — repeated once per post
│  ├─ Featured Image
│  ├─ Post Title             (link on)
│  ├─ Post Excerpt
│  └─ Post Date
├─ Pagination                previous / numbers / next
└─ No Results                shown when the query is empty
````


<p>In the Settings sidebar you pick the <strong>Post type</strong>, <strong>Order by</strong>, <strong>Posts per page</strong>, <strong>Offset</strong>, sticky-post handling, and filters (taxonomy, author, keyword). In a template such as a blog index or archive there is an <em>inherit query from template</em> option: the block then uses the main query of that URL (so a category archive automatically lists that category). On a normal page, leave it off and set your own query, for example “latest 3 posts”.</p>

<p>Inside a Query Loop, post-level blocks (Post Title, Featured Image) know which post they belong to. Outside a loop on a single post template they refer to the current post.</p>

## 6 Block markup in the Code editor

<p>Every block is saved in <code>post_content</code> as plain HTML wrapped in <strong>comment delimiters</strong>. Browsers ignore the comments; WordPress uses them to know which block it is and what its attributes are. Open the Code editor (<code>Ctrl + Shift + Alt + M</code>) and read this:</p>

Code editor view (post_content)


````html
<!-- wp:group {"align":"full","backgroundColor":"light","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull has-light-background-color has-background">

	<!-- wp:heading {"textAlign":"center"} -->
	<h2 class="wp-block-heading has-text-align-center">Our services</h2>
	<!-- /wp:heading -->

	<!-- wp:spacer {"height":"32px"} -->
	<div style="height:32px" aria-hidden="true" class="wp-block-spacer"></div>
	<!-- /wp:spacer -->

	<!-- wp:latest-posts {"postsToShow":3} /-->

</div>
<!-- /wp:group -->
````


<ul>
<li><code>&lt;!-- wp:group {...} --&gt;</code> opens a block; <code>&lt;!-- /wp:group --&gt;</code> closes it. The JSON object holds the block's <strong>attributes</strong>.</li>
<li>A <strong>self-closing</strong> comment (<code>&lt;!-- wp:latest-posts {...} /--&gt;</code>) is a <em>dynamic block</em>: its HTML is generated by PHP on every request, so nothing is stored between the delimiters.</li>
<li>Blocks with no namespace in the name belong to core (<code>wp:paragraph</code> means <code>core/paragraph</code>). Third-party blocks show the namespace (<code>wp:acf/hero</code>).</li>
<li>Settings that are not in the JSON (colours by slug, alignment) also appear as classes in the HTML. If you hand-edit the attributes but not the HTML to match, the editor shows <em>This block contains unexpected or invalid content</em> and offers Attempt Block Recovery.</li>
</ul>

<blockquote>

<p><strong>Careful</strong> Use the Code editor to read, copy and paste whole sections between sites. Make small edits there only if you understand the block; for most changes, switch back to the visual editor.</p></blockquote>

## 7 Responsive behaviour: what you can and cannot control

<p>Use the <strong>Preview</strong> button in the toolbar to switch between Desktop, Tablet and Mobile. Honest summary of what the editor gives you per screen size:</p>

<ul>
<li><strong>Built in and automatic:</strong> Columns stack on mobile; Flex layouts wrap; Grid with “minimum column width” reflows; images scale; the Navigation block can collapse to a menu button (<em>Overlay menu: Mobile</em>); fluid font sizes scale with the viewport when the theme enables them (Lesson 14).</li>
<li><strong>Not available per breakpoint in most blocks:</strong> there is generally no separate padding, font size, or colour for tablet versus mobile. A value you set applies to every screen size.</li>
<li><strong>Newer releases:</strong> recent WordPress 6.x versions have been adding block visibility controls (hide a block on some screen sizes). Check whether your version shows one in the block options menu before relying on it.</li>
<li><strong>The workaround:</strong> for anything else, add an Additional CSS class to the block and write a media query in <strong>Styles → Additional CSS</strong> in the Site Editor, or in the theme's stylesheet.</li>
</ul>

Additional CSS (Site Editor → Styles → Additional CSS)


````text
@media (max-width: 600px) {
	.hero-title {
		font-size: 2rem;
	}
}
````


<p>Design for the small screen first: stack vertically, keep text short, then let Row, Columns and Grid spread the layout out on wide screens.</p>

## Hands-on tasks

<ul>
<li>
Create a page and open List View, the Settings sidebar (Block tab), and the Code editor. Name the purpose of every control from the anatomy list.
</li>
<li>
Build a hero: a full-width Group (Constrained) containing a Heading, Paragraph, and Buttons with two buttons (one Fill, one Outline).
</li>
<li>
Build a three-card row twice: once with Columns and once with a Grid-layout Group. Compare how each behaves in Tablet and Mobile preview.
</li>
<li>
Add a Cover block with an image, overlay and text, then a Query Loop showing the 3 latest posts with image, title and excerpt.
</li>
<li>
Switch to the Code editor and annotate one Group block on paper: delimiters, attributes JSON, and the classes in the HTML.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Using Spacer blocks everywhere.</b> The page becomes fragile and uneven. Use block gap or padding on the Group so spacing stays consistent.</li>
<li><b>Nesting Groups several levels deep without a reason.</b> Extra wrappers make styling and debugging harder. Check List View and remove empty wrappers.</li>
<li><b>Hand-editing block comments and HTML out of sync.</b> It triggers “invalid content” warnings. Change settings in the sidebar, or edit both the attributes and the HTML together.</li>
</ul>

## Self-check

<details><summary>Is Row a separate block?</summary>
No. It is a variation of the Group block that sets a horizontal Flex layout. In the markup it is still <code>wp:group</code>.
</details>

<details><summary>What does a self-closing block comment such as <code>&lt;!-- wp:latest-posts /--&gt;</code> tell you?</summary>
It is a dynamic block. Only its attributes are stored; PHP generates the HTML when the page is displayed.
</details>

<details><summary>Where do you set a different font size for mobile only?</summary>
There is normally no per-breakpoint setting. Use fluid font sizes in <code>theme.json</code>, or an Additional CSS class with a media query.
</details>

Mark Lesson 11 complete
