---
title: "Build B: Elementor"
description: "Rebuild the same brief with Hello Elementor and Elementor Pro's Theme Builder, Loop Grid, and Form widget."
order: 43
section: "Module 12: Same brief, three builds"
minutes: 12
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Kit &amp; Theme Builder</b> Map tokens to Site Settings; plan templates.

<em>Hour 2 · Guided</em> <b>Global kit &amp; header</b> Set globals, build header and footer.

<em>Hour 3 · Build alone</em> <b>Pages &amp; loops</b> Home, archive, single, contact form.

<em>Hour 4 · Review</em> <b>Hygiene &amp; export</b> Clean up, test, export kit, log time.

## Senior HTML developer fast-track

<p>Lesson 43 is the whole of <strong>Day 27</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Layouts you can sketch in minutes.</p>

<strong>Spend your time on</strong> 

<p>Doing Elementor with discipline: kit first, theme builder, CPT loop, form, performance hygiene.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Prototype</td><td>Elementor build from the shared design tokens</td></tr><tr><td>Component reuse</td><td>Global templates and loop items</td></tr><tr><td>Performance budget</td><td>Same Lighthouse targets as Build A</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Match Build A's Lighthouse scores within a few points and note what it cost you.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=elementor+full+website+tutorial">Elementor full website</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+export+kit+import+tutorial">Elementor kit export</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+performance+optimization">Elementor performance</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Setup: a clean site and what is free versus Pro

<p>Use the <code>capstone-b</code> local site. Install and activate the shared <em>Brightside Content</em> plugin from Lesson 42, then add only these: the <strong>Hello Elementor</strong> theme (a deliberately minimal theme from the WordPress.org directory), the free <strong>Elementor</strong> plugin, and <strong>Elementor Pro</strong> (commercial, activated with your licence). Install a form plugin only if you are not using the Pro form.</p>

<table>
<thead><tr><th>You need…</th><th>Free Elementor</th><th>Elementor Pro</th></tr></thead>
<tbody>
<tr><td>Page layout with containers, global colours and fonts</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Theme Builder (header, footer, single, archive templates)</td><td>No</td><td><strong>Pro</strong> </td></tr>
<tr><td>Loop Grid / Loop Item (list CPT items with a design)</td><td>No</td><td><strong>Pro</strong> </td></tr>
<tr><td>Form widget with email action and submissions</td><td>No</td><td><strong>Pro</strong> </td></tr>
<tr><td>Popup Builder</td><td>No</td><td><strong>Pro</strong> </td></tr>
<tr><td>Dynamic tags (post title, excerpt, featured image, site info)</td><td>No</td><td><strong>Pro</strong> </td></tr>
</tbody>
</table>

<p>If you only have the free plugin, note it: you cannot complete the Theme Builder and Loop Grid steps, and "needs a paid add-on to match the brief" becomes a scored finding.</p>

<blockquote>

<p><strong>Menu names move</strong> Elementor's admin labels and editor layout change between 3.x releases. This lesson names the features; if a label differs on your version, search the Elementor documentation for the feature name rather than assuming a mistake.</p></blockquote>

## 2 The kit: global design tokens

<p>Elementor's equivalent of <code>theme.json</code> is <strong>Site Settings</strong> (open the Elementor editor on any page, then the menu button, then <strong>Site Settings</strong>). Set these once, and every widget should <em>use the globals</em> instead of local values:</p>

<table>
<thead><tr><th>Brief token</th><th>Where in Elementor</th><th>Set it to</th></tr></thead>
<tbody>
<tr><td>ink / brand / accent / surface / white</td><td>Site Settings → Global Colors (system colours plus custom colours)</td><td>Primary = brand, Secondary = ink, Text = ink, Accent = accent; add custom colours <em>brand-dark</em>, <em>surface</em>, <em>white</em> </td></tr>
<tr><td>Body and heading type</td><td>Site Settings → Global Fonts (Primary, Secondary, Text, Accent)</td><td>Closest system font; set sizes to your scale (1.125rem body)</td></tr>
<tr><td>Content width</td><td>Site Settings → Layout</td><td>Content width 1140px</td></tr>
<tr><td>Button style</td><td>Site Settings → Buttons</td><td>Brand background, white text, 12px radius, dark hover</td></tr>
<tr><td>Heading and link styles</td><td>Site Settings → Typography / Links (names vary by version)</td><td>Match H1/H2 sizes and link colour</td></tr>
</tbody>
</table>

<p>Honest limitation: Elementor's font picker lists Google fonts and a short <em>System</em> group (for example Arial, Georgia), not a free-text <code>system-ui</code> stack. Pick the closest system font, and record the deviation from the brief in <code>NOTES.md</code>. It is a real-world difference between the tools, so it belongs in the comparison.</p>

<p>When you build, always click the <strong>globe icon</strong> beside a colour or typography control to pick a <em>global</em> value. A hand-picked hex code inside a widget is the Elementor equivalent of a hard-coded colour in CSS.</p>

## 3 Theme Builder: header and footer

<p>With Elementor Pro, go to <strong>Templates → Theme Builder</strong> (the name may appear as a separate "Theme Builder" entry). Create the following and set each one's <strong>Display Conditions</strong> (where it applies):</p>


````text
Theme Builder
├─ Header          condition: Entire site
├─ Footer          condition: Entire site
├─ Single          type: Single Post → condition: Services (the CPT)
├─ Archive         condition: Services Archive
└─ Loop Item       the card used by Loop Grid (services); a second one for testimonials
````


<p><strong>Header:</strong> a flexbox container (row, space-between, aligned centre) holding a Site Title (or Site Logo) widget, a Nav Menu widget (create the menu in <strong>Appearance → Menus</strong>), and a Button "Book a call" linking to <code>/contact/</code>. Set the Nav Menu's mobile breakpoint so it collapses to a hamburger.</p>

<p><strong>Footer:</strong> a container with brand-dark background and white text containing the contact details (phone, email, address, hours) and a small menu.</p>

<blockquote>

<p><strong>Single source for contact details</strong> Without ACF there is no Options page in this build. Choose one honest approach and document it: either (1) a small reusable template (Footer) holds the details and the Contact page shows them separately (two places to edit), or (2) a shortcode or saved template holding the details that both places include. Count how many places a phone number now lives; that number goes in your report.</p></blockquote>

## 4 Loop Grid for services and testimonials

<p>The <strong>Loop Item</strong> template is the design of <em>one</em> card. The <strong>Loop Grid</strong> widget repeats it for a query. This is Elementor's version of the Query Loop you used in Build A.</p>

<ol>
<li>Templates → Theme Builder → <strong>Loop Item</strong> → Add New. Pick a starter or blank.</li>
<li>Build one card: container (surface background, 12px radius, padding from your tokens), a Heading widget set to the <strong>Post Title</strong> dynamic tag, a Text/Excerpt widget using the <strong>Post Excerpt</strong> dynamic tag, and a Button "Learn more" linked to the <strong>Post URL</strong> dynamic tag.</li>
<li>On the Home page, add a <strong>Loop Grid</strong> widget. Choose your loop template, set the <strong>Source</strong> to Services, posts per page 3, columns 3 (1 on mobile), and order by Menu Order.</li>
<li>Repeat with a second Loop Item for testimonials (post content for the quote, post title for the author), source <em>Testimonials</em>, 2 items.</li>
<li>In the <strong>Archive</strong> template, add a Loop Grid with the same Services loop template, with its query set to the current archive query (the widget offers a "Current Query" source for archive templates).</li>
</ol>

<p>The <strong>Single</strong> template for services gets a Post Title, Featured Image, and Post Content widget (all dynamic), plus the call-to-action container.</p>

<blockquote>

<p><strong>What about repeating the CTA band?</strong> Save the CTA band as a <strong>Saved template</strong> and insert it with the Template widget on each page, or build it in a Theme Builder section. Duplicating it by copy/paste is the classic way Elementor sites become hard to maintain; note how you did it.</p></blockquote>

## 5 The Contact page and the Form widget

<p>Create a normal page <strong>Contact</strong> and edit it with Elementor. Use a two-column flexbox container (stacked on mobile). In the left column add the <strong>Form</strong> widget (Pro):</p>

<ul>
<li>Fields: Name (text, required), Email (email, required), Message (textarea, required).</li>
<li>Under <strong>Actions After Submit</strong> add <em>Email</em> (set To, From name, Reply-To) and <em>Collect Submissions</em>, so messages are also stored in the dashboard if email delivery fails.</li>
<li>Turn on the <strong>Honeypot</strong> option if your version lists it, and add reCAPTCHA or Turnstile keys only if you have them (they require keys from those services).</li>
<li>Set a clear success message and make sure field labels are visible, not placeholder-only.</li>
</ul>

<p>Right column: Heading plus text with the contact details. Test by sending a real message: on a local site you will need an SMTP plugin or a mail catcher (such as the one built into Local) to see the email. Record how you tested.</p>

<blockquote>

<p><strong>Popups only if time</strong> Popup Builder (Pro) could power a "Book a call" modal. The brief does not require it, so skip it unless you finish early. If you add one, note how many extra scripts and requests it adds on pages where it does not display.</p></blockquote>

## 6 Performance hygiene for Elementor builds

<p>Elementor sites are not slow by nature, but they make it easy to add weight. Build with these habits so the comparison is fair, not rigged against Elementor:</p>

<ul>
<li><strong>Keep container depth shallow.</strong> Aim for at most 3 nested containers for a section: outer (background, padding), inner (content width), and one layout container. Use gap and padding controls instead of spacer widgets and nested wrappers.</li>
<li><strong>Use global styles.</strong> Fewer local overrides means smaller generated CSS and easier restyling.</li>
<li><strong>Avoid decoration you do not need.</strong> Entrance animations, motion effects, and sliders add scripts. The brief does not call for them.</li>
<li><strong>Images:</strong> upload at the size you need, keep the hero's image not lazy-loaded if it is above the fold, and give every image dimensions and alt text.</li>
<li><strong>Unused features:</strong> Review <strong>Elementor → Settings</strong> (including the <em>Features</em>/experiments area on your version) and leave experimental features off unless you need them. Do not install extra add-on packs for one widget.</li>
<li><strong>Cache and optimise images on staging</strong>, not now. Measure first, tune later, and apply the same treatment to all three builds on Lesson 45.</li>
</ul>


````text
Good (3 levels)                      Heavy (6+ levels)
Container (full width, bg)             Section-like container
└─ Container (boxed 1140)              └─ Container (padding)
   └─ Container (grid of cards)           └─ Container (wrapper)
      └─ Heading / text / button             └─ Container (column)
                                                └─ Container (inner)
                                                   └─ Heading ...
````


## 7 Export the kit and set up for handoff

<p>An Elementor <strong>kit</strong> bundles templates, site settings, content, and optionally the plugin list into a zip so another site can import your work. In recent 3.x versions, find it under <strong>Elementor → Tools</strong> (look for <em>Import / Export Kit</em>). Export it, tick the parts you want (site settings, templates, pages, custom post types), and save the file into <code>build-b-elementor/kit-export/</code>.</p>

<p>Then write <code>build-b-elementor/NOTES.md</code> listing everything that is <em>not</em> inside the kit: the menu, the permalink setting, plugin versions, form email settings, licence keys (never store the keys in Git!), and the system-font deviation. This is the Elementor equivalent of a deployment note. Anything missing from it becomes a surprise during staging.</p>

## 8 Acceptance criteria and time-box schedule

<ul>
<li>Global colours and fonts are used by every widget (spot-check ten widgets: no local hex codes).</li>
<li>Header and footer come from Theme Builder with the right display conditions; no per-page copies.</li>
<li>Home shows hero, three services and two testimonials via Loop Grids, and the CTA band, in wireframe order.</li>
<li><code>/services/</code> uses the Archive template; a single service uses the Single template.</li>
<li>The contact form validates, sends, stores a submission, and has spam protection.</li>
<li>The three pages are usable on mobile (tap targets, stacked columns, readable text).</li>
<li>Kit exported to the repo, <code>NOTES.md</code> written, time log updated.</li>
</ul>

<table>
<thead><tr><th>Time</th><th>Task</th><th>Output</th></tr></thead>
<tbody>
<tr><td>0:00–0:20</td><td>Clean site, install Hello Elementor, Elementor, Pro; load shared plugin and content</td><td>Site ready</td></tr>
<tr><td>0:20–1:00</td><td>Site Settings: colours, fonts, layout, buttons; menus</td><td>Kit tokens match brief</td></tr>
<tr><td>1:00–1:40</td><td>Theme Builder: header, footer</td><td>Site-wide chrome</td></tr>
<tr><td>1:40–2:30</td><td>Loop Item templates, Home page sections, CTA saved template</td><td>Home complete</td></tr>
<tr><td>2:30–3:10</td><td>Archive and Single templates; Contact page and form</td><td>All pages render; form tested</td></tr>
<tr><td>3:10–3:40</td><td>Mobile pass, hygiene review, acceptance list</td><td>Fix list cleared</td></tr>
<tr><td>3:40–4:00</td><td>Kit export, <code>NOTES.md</code>, time log</td><td>Committed</td></tr>
</tbody>
</table>

## Hands-on tasks

<ul>
<li>
Set up <code>capstone-b</code> with Hello Elementor, Elementor, Elementor Pro, and the shared content plugin with the same sample content.
</li>
<li>
Configure Site Settings (colours, fonts, layout, buttons) to match the token table and note any deviation.
</li>
<li>
Build Theme Builder header, footer, Single (service), and Archive (services) templates with correct display conditions.
</li>
<li>
Build the Services and Testimonials Loop Items, the Home page with Loop Grids, and the Contact page with a working Form widget.
</li>
<li>
Run the acceptance list, export the kit, write <code>NOTES.md</code>, and log real minutes.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Styling widgets locally instead of with globals.</b> Hand-set colours and sizes mean a rebrand needs edits on every page, which removes the main advantage of the kit.</li>
<li><b>Deep container nesting for spacing.</b> Extra wrappers inflate the DOM and slow the editor. Use padding and gap on the container you already have.</li>
<li><b>Treating the Elementor build as "done" without testing Theme Builder conditions.</b> A header set to the wrong condition silently disappears on some templates. Visit every page type (Home, archive, single, contact, a 404) before you sign off.</li>
</ul>

## Self-check

<details><summary>What is the difference between a Loop Item and a Loop Grid?</summary>
The Loop Item is the template for one card. The Loop Grid widget runs a query and repeats that template for every result.
</details>

<details><summary>Why can a header disappear on one page type in a Theme Builder site?</summary>
Each Theme Builder template has display conditions. If no template's condition matches the current page type, nothing renders there. Testing every template type reveals the gap.
</details>

<details><summary>Which parts of this build need a paid licence?</summary>
Theme Builder, Loop Grid and Loop Item, the Form widget, dynamic tags, and Popup Builder are Elementor Pro features. Basic container layout and global styles are in the free plugin.
</details>

Mark Lesson 43 complete
