---
title: "Theme Builder: site-wide templates (Pro)"
description: "Replace the theme's header, footer, single, archive, search and 404 views with templates you design, and control where each one applies."
order: 20
section: "Module 5: Elementor builder mastery"
minutes: 9
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Template types</b> Types, conditions and priority.

<em>Hour 2 · Guided</em> <b>Header &amp; footer</b> Build both with display conditions.

<em>Hour 3 · Build alone</em> <b>Single, archive, 404</b> Build three more templates without notes.

<em>Hour 4 · Review</em> <b>Export &amp; inspect</b> Export JSON, find the library posts.

## Senior HTML developer fast-track

<p>Lesson 20 shares <strong>Day 12</strong> of the 30-day plan with Lesson 19. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Header/footer design.</p>

<strong>Spend your time on</strong> 

<p>Display conditions, template specificity and how Theme Builder templates replace theme files.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Include header.html on every page</td><td>Theme Builder header with display conditions</td></tr><tr><td>Different layouts per section</td><td>Conditions: entire site, post type, archive, specific page</td></tr><tr><td>Template partials</td><td>elementor_library posts</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Build three conditional headers (home, blog, landing pages) and document the priority rules you observed.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=elementor+theme+builder+tutorial">Theme Builder tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+display+conditions">Display conditions</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+single+post+template+tutorial">Single post template</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 What Theme Builder is

<blockquote>

<p><strong>Pro only</strong> Theme Builder requires Elementor Pro. Everything on this day assumes Pro is active.</p></blockquote>

<p>In a classic theme, the header is <code>header.php</code>, the blog page is <code>archive.php</code>, and so on (Module 1, the template hierarchy). Theme Builder lets you build those same views visually, then assigns each to the URLs it should cover with <strong>display conditions</strong>. Open it from <strong>Templates → Theme Builder</strong>.</p>

<table>
<thead><tr><th>Template type</th><th>Replaces / controls</th><th>Typical widgets</th></tr></thead>
<tbody>
<tr><td><strong>Header</strong> </td><td>Site header on every matching page</td><td>Site Logo, Nav Menu, Button</td></tr>
<tr><td><strong>Footer</strong> </td><td>Site footer</td><td>Nav Menu, Text Editor, Social Icons, Site Title</td></tr>
<tr><td><strong>Single Post / Single Page</strong> </td><td>The body of one post or page (for pages and posts; custom post types are also available as single targets)</td><td>Post Title, Featured Image, Post Content, Post Info</td></tr>
<tr><td><strong>Archive</strong> </td><td>Category, tag, date, author and CPT archive views</td><td>Archive Title, Archive Posts, Loop Grid</td></tr>
<tr><td><strong>Search Results</strong> </td><td>The page shown for <code>?s=term</code></td><td>Search Form, Archive Posts</td></tr>
<tr><td><strong>Error 404</strong> </td><td>Page not found</td><td>Heading, Search Form, Button</td></tr>
<tr><td><strong>Loop Item</strong> </td><td>The card used by Loop Grid (Lesson 21)</td><td>Featured Image, Post Title, Button</td></tr>
<tr><td><strong>Popup</strong> </td><td>Overlays (Lesson 21)</td><td>Heading, Form, Button</td></tr>
</tbody>
</table>

<p>The exact list of types can grow (for example WooCommerce-specific templates when that plugin is active) and the screen has changed layout between versions, but the types above are the core of the feature.</p>

## 2 Build a header template

<ol>
<li>Templates → Theme Builder → <strong>Header</strong> → Add New. Give it a clear name such as “Header – Main”.</li>
<li>You may be offered a library of prebuilt headers. You can close this and start blank.</li>
<li>Build: a Full Width container (Row, space between, vertically centred) holding the <strong>Site Logo</strong> widget, the <strong>Nav Menu</strong> widget (select a menu you created under Appearance → Menus) and a Button.</li>
<li>Click <strong>Publish</strong>. A dialog asks for <em>Display Conditions</em>. Choose <strong>Include → Entire Site</strong> and save.</li>
<li>Visit the front end: your header replaces Hello's fallback header.</li>
</ol>

<p>Mobile navigation: the Nav Menu widget has a <em>Breakpoint</em> setting that decides at which device size the menu collapses into a hamburger. Test this on tablet and mobile.</p>

<p><strong>Sticky header.</strong> Select the header's outer container → Advanced → Motion Effects → <strong>Sticky</strong> → Top. In Pro you can choose which devices it applies to. You will often reduce padding or change the background when scrolled using the <em>Sticky Effects</em> options; check the version you use, because the exact control names have been refined between releases.</p>

<blockquote>

<p><strong>Transparent header over a hero</strong> This is a common design request, usually done by making the header background transparent and overlaying it on the first section. How you do that depends on the version's positioning controls and your layout, so treat it as a stretch exercise: test it on every device and with the sticky setting before promising it to a client.</p></blockquote>

<p>Footer works exactly the same way: type Footer, condition Entire Site.</p>

## 3 Display conditions and priority

<p>Every Theme Builder template (except those used manually) has one or more conditions of the form <strong>Include</strong> or <strong>Exclude</strong> plus a target. Common targets:</p>

<ul>
<li><strong>Entire Site</strong>: every page.</li>
<li><strong>Archives</strong>: all archives, or specific ones such as a category, tag, author or a custom post type archive.</li>
<li><strong>Singular</strong>: all singular content, the front page, all posts, all pages, a specific page, a post type, or by taxonomy term or author.</li>
<li><strong>404 Page</strong> and <strong>Search Results</strong>, where relevant.</li>
</ul>

<p><strong>Specificity wins.</strong> When two templates of the same type both match a URL, Elementor uses the more specific one. A header set to “Singular → Page: Landing” beats a header set to “Entire Site” on that page. If two conditions are equally specific, the one with the highest <strong>priority</strong> is used; Theme Builder shows a priority number that you can set when editing conditions (check your version for where it lives). Always test the front end with a logged-out or private window.</p>


````text
Request: /landing/ (a page)
├─ Header "Main"      conditions: Include → Entire Site               matches, least specific
├─ Header "Minimal"   conditions: Include → Pages → Landing             matches, more specific → WINS
└─ Header "Blog"      conditions: Include → Posts                       does not match this URL
````


<blockquote>

<p><strong>Naming habit</strong> Name templates by role and scope: “Header – Main (entire site)”, “Header – Minimal (landing pages)”. When conditions overlap you will thank yourself.</p></blockquote>

## 4 Single, archive, search and 404 templates

<p><strong>Single templates.</strong> Create type Single Post (or Single Page). Use the Pro <em>Theme Elements</em> widgets, which print dynamic data for whatever post is being viewed: <strong>Post Title</strong>, <strong>Featured Image</strong>, <strong>Post Content</strong>, <strong>Post Info</strong> (date, author, terms), <strong>Post Navigation</strong>. Set the condition to the post type you target. To preview with real content while designing, use the gear icon → <em>Settings</em> → <strong>Preview Settings</strong> to choose a sample post.</p>

<p><strong>Archive templates.</strong> Create type Archive. Place an <strong>Archive Title</strong> and an <strong>Archive Posts</strong> widget (or a Loop Grid set to <em>Current Query</em>, Lesson 21). Conditions can target all archives or one specific archive, such as a custom post type's archive. The post type must have <code>has_archive</code> enabled for its archive URL to exist (Module 2).</p>

<p><strong>Search Results and 404.</strong> The Search Results template should contain a Search Form and an Archive Posts widget so visitors can refine their search. The 404 template should have a clear message, a search form and links to useful pages, and it should keep the header and footer.</p>

<p><strong>Post Content widget.</strong> On single templates this prints the post's own content: this is where whatever editor produced the post (Gutenberg, or Elementor on that specific post) is displayed. Forgetting it gives you a template with a title and no body text.</p>

<blockquote>

<p><strong>Custom post types</strong> Theme Builder single templates can target custom post types without enabling Elementor editing on those posts. Separately, Elementor → Settings → General has a <em>Post Types</em> option controlling which post types show the “Edit with Elementor” button in their edit screen. These are two different things.</p></blockquote>

## 5 How templates are stored, imported and exported

<p>Every Elementor template, including Theme Builder templates, headers, footers, popups, loop items and the Kit, is a post of type <code>elementor_library</code>. The type of template is recorded in the <code>_elementor_template_type</code> meta (for example <code>header</code>, <code>footer</code>, <code>single-post</code>, <code>archive</code>, <code>error-404</code>, <code>loop-item</code>, <code>popup</code>, <code>kit</code>). The layout itself is the same <code>_elementor_data</code> JSON from Lesson 19. Conditions are saved separately by Elementor Pro (look in the database for meta whose key contains <code>_elementor_conditions</code>, and in <code>wp_options</code> for Theme Builder condition data; the exact storage can change by version, so inspect your own install).</p>

WP-CLI (read-only inspection)


````text
# list Elementor templates with their IDs and status
wp post list --post_type=elementor_library --fields=ID,post_title,post_status

# which kind of template is post 31?
wp post meta get 31 _elementor_template_type

# read the layout JSON (can be long)
wp post meta get 31 _elementor_data
````


<p><strong>Saved templates</strong> (Templates → Saved Templates, available in free): reusable page or section layouts that you insert with the folder icon in the editor. You can <strong>Export</strong> any template as a JSON file and <strong>Import Templates</strong> from the same screen, which is how you move a header from one site to another. For whole sites, Elementor includes <strong>Tools → Import / Export Kit</strong> (templates, settings, content, depending on your choices). Test imports on a fresh local site first.</p>

<blockquote>

<p><strong>Developer note</strong> Imported templates keep their image URLs, global colour IDs and fonts. If the receiving site has a different Kit, the template may look different until you re-map its colours and fonts. This is a good reason to use global colours and fonts everywhere (Lesson 21).</p></blockquote>

## Hands-on tasks

<ul>
<li>
Create a header (logo, menu, button) and a footer; set both to Include → Entire Site and confirm they replace Hello's fallback.
</li>
<li>
Make the header sticky on desktop and confirm the mobile menu collapses at the breakpoint you choose.
</li>
<li>
Create a second, minimal header and assign it to one specific page only; verify that it wins over the entire-site header there.
</li>
<li>
Build a Single Post template, an Archive template for categories, a Search Results template and a 404 template; test each URL type.
</li>
<li>
List <code>elementor_library</code> posts with WP-CLI or Adminer, find each template's <code>_elementor_template_type</code>, then export one template as JSON.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Publishing a template with no condition.</b> It exists but applies nowhere. Always set conditions when prompted, and re-check them in Theme Builder.</li>
<li><b>Overlapping conditions and then guessing.</b> Two “Entire Site” headers fight. Make one more specific or exclude pages, and test logged out.</li>
<li><b>Forgetting Post Content in a single template.</b> The page shows a title and layout but no article text.</li>
</ul>

## Self-check

<details><summary>How does the Hello Elementor theme know to print an Elementor header?</summary>
Its <code>header.php</code> asks Elementor for the <code>header</code> location using <code>elementor_theme_do_location()</code>. If Theme Builder has a matching template, it prints that; otherwise the theme's fallback header is used.
</details>

<details><summary>Two header templates match the same page. Which one is used?</summary>
The one with the more specific condition. If they are equally specific, priority decides.
</details>

<details><summary>What post type are Theme Builder templates stored as?</summary>
<code>elementor_library</code>, with the template kind in the <code>_elementor_template_type</code> meta.
</details>

Mark Lesson 20 complete
