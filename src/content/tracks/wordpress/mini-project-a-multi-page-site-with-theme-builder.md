---
title: "Mini-project: a multi-page site with Theme Builder"
description: "Build Home, Services and Contact pages with a header, footer, single and archive templates and a single design system."
order: 22
section: "Module 5: Elementor builder mastery"
minutes: 8
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Plan</b> Read the brief and the sitemap; set the design system.

<em>Hour 2 · Guided</em> <b>Templates</b> Build header, footer, Loop Item and archive step by step.

<em>Hour 3 · Build alone</em> <b>Pages</b> Build Home, Services, Contact and the single template alone.

<em>Hour 4 · Review</em> <b>Test</b> Run the acceptance and responsive checklists.

## Senior HTML developer fast-track

<p>Lesson 22 shares <strong>Day 13</strong> of the 30-day plan with Lesson 21. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Page layouts you already know how to design.</p>

<strong>Spend your time on</strong> 

<p>Treating Elementor like an engineering project: global design system first, templates second, pages last.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Design system in Figma</td><td>Elementor Site Settings (kit)</td></tr><tr><td>Page build</td><td>Pages from global widgets and loop templates</td></tr><tr><td>Performance budget</td><td>Lighthouse + Elementor performance features</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Hit a performance budget (LCP and total page weight) and write down the changes that got you there.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=build+website+with+elementor+pro+full+tutorial">Build a website with Elementor Pro</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+speed+optimization">Elementor performance</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+global+colors+fonts+site+settings">Elementor global colors and fonts</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll build

## 1 The brief and the sitemap

<p>A small agency, “Northwind Studio”, needs a brochure site. Use the <code>service</code> CPT from Lesson 21. Requirements are in the acceptance list at the end of this day.</p>


````text
Northwind Studio
├─ Home          /                  page, Elementor, shows 3 featured services (Loop Grid)
├─ Services      /services/         CPT archive → Archive template (Loop Grid, Current Query)
│  └─ Service       /services/{slug}/  CPT single → Single template
├─ Contact       /contact/          page with Form widget
└─ 404 + Search  /?s=             Search results and 404 templates

Theme Builder templates
├─ Header – Main            Include: Entire Site
├─ Footer – Main            Include: Entire Site
├─ Loop Item – Service Card used by both Loop Grids
├─ Archive – Services       Include: Archives → Services archive
├─ Single – Service         Include: Singular → Service
└─ Error 404                Include: 404 Page
````


## 2 Step 1: foundation and design system

<ol>
<li>Fresh Local site. Hello Elementor active, Elementor and Elementor Pro active. Add the CPT mu-plugin from Lesson 21 and four Services with excerpts and featured images. Save permalinks.</li>
<li>Create pages Home, Contact and a page called Services only if you want a landing page; the CPT archive already supplies <code>/services/</code>. Set Home as the static front page in Settings → Reading.</li>
<li>Create the Menu (Appearance → Menus): Home, Services (custom link to <code>/services/</code>), Contact.</li>
<li>Open any page in Elementor → Site Settings: define colours (Primary, Secondary, Text, Accent plus “Surface” and “Border”); fonts (Primary for headings, Text for body, plus “Heading XL” and “Caption”); Layout content width 1140px (or your choice); Theme Style: body, links, H1 to H4 and buttons.</li>
<li>Update, then check one test page: the heading, button and link already look on-brand without any per-widget styling.</li>
</ol>

## 3 Step 2: header, footer and shared parts

<ol>
<li><strong>Header – Main</strong>: logo (set in Site Settings → Site Identity), Nav Menu, “Get in touch” button linking to Contact. Sticky on desktop, collapsed menu at tablet. Condition: Entire Site.</li>
<li><strong>Footer – Main</strong>: three columns using a Grid container (about text, quick links, contact details), copyright line using the <em>Site Title</em> dynamic tag. Condition: Entire Site.</li>
<li><strong>Loop Item – Service Card</strong>: image (dynamic Featured Image with a fallback), title (Post Title), excerpt (Post Excerpt), Button “Learn more” with dynamic Post URL. Use only global colours and fonts.</li>
</ol>

## 4 Step 3: archive, single and 404 templates

<ol>
<li><strong>Archive – Services</strong>: Archive Title heading, intro text, Loop Grid with Source <em>Current Query</em> and your Loop Item; three columns desktop, two tablet, one mobile. Condition: Include → Archives → Service archive (the exact label depends on your version, find the Services archive in the list). Set the Loop Grid's nothing-found message.</li>
<li><strong>Single – Service</strong>: Featured Image, Post Title, Post Content, a call-to-action container with a button to Contact, and a “Back to all services” link. Condition: Include → Singular → Services. Choose a sample service in Preview Settings.</li>
<li><strong>Error 404</strong>: friendly message, Search Form, button to Home. Condition: Include → 404 Page.</li>
</ol>

## 5 Step 4: build Home and Contact on your own

<p>Without copying a step list, build:</p>

<ul>
<li><strong>Home</strong>: hero (H1, supporting text, primary and secondary buttons, image); a “What we do” section with a Loop Grid (Source: Services, Query ID <code>featured_services</code>, three cards, using the PHP hook from Lesson 21); a Counter or Icon Box trust row; a closing call-to-action band.</li>
<li><strong>Contact</strong>: short intro, Form widget (name, email, message, acceptance checkbox), actions Email, Collect Submissions and Redirect to a thank-you page you create, plus a text block with address and opening hours.</li>
</ul>

<p>Use your own copy and imagery. Set a descriptive page title for each page.</p>

<blockquote>

<p><strong>Keep it honest</strong> Put real text in real fields: the services' descriptions are post content and excerpts (editable without opening Elementor), not hard-coded widgets. That is the best defence against lock-in.</p></blockquote>

## 6 Acceptance criteria

<ul>
<li>Home is the static front page; Home, Services and Contact are in the header menu.</li>
<li>One header and one footer, both from Theme Builder, appear on every page, 404 and search results.</li>
<li>Changing the Primary global colour and Primary global font in Site Settings visibly changes buttons, headings and links across <strong>every</strong> page and template; no hard-coded hex colours remain in widgets (spot-check five).</li>
<li><code>/services/</code> lists all services through the Archive template; each service opens in the Single template with its own title, image and content.</li>
<li>The Home Loop Grid shows exactly three services, ordered by menu order.</li>
<li>The contact form validates required fields, sends or stores a submission and redirects to a thank-you page.</li>
<li>There is one H1 per page and heading levels do not skip.</li>
<li>All images have alt text; the form has visible labels; buttons are keyboard reachable.</li>
<li>No PHP errors in <code>debug.log</code>; no console errors on the front end.</li>
<li>Export a Kit or the templates as a JSON backup and note its file name in your notes.</li>
</ul>

## 7 Responsive test checklist

<table>
<thead><tr><th>Check</th><th>Desktop</th><th>Tablet (~768 to 1024)</th><th>Mobile (~360 to 480)</th></tr></thead>
<tbody>
<tr><td>No horizontal scrolling</td><td>Pass/fail</td><td>Pass/fail</td><td>Pass/fail</td></tr>
<tr><td>Header: logo visible, menu usable, sticky behaves</td><td></td><td></td><td></td></tr>
<tr><td>Hero text readable, buttons large enough to tap</td><td></td><td></td><td></td></tr>
<tr><td>Service cards: expected number of columns</td><td>3</td><td>2</td><td>1</td></tr>
<tr><td>Images do not stretch or overflow</td><td></td><td></td><td></td></tr>
<tr><td>Form fields full width, keyboard does not hide the submit button</td><td></td><td></td><td></td></tr>
<tr><td>Footer columns stack in a sensible order</td><td></td><td></td><td></td></tr>
<tr><td>Popups (if used) closable and not covering the page on load</td><td></td><td></td><td></td></tr>
</tbody>
</table>

<p>Test with the editor's responsive mode first, then with browser DevTools device emulation, then on a real phone using your Local site's Live Link or your network address if you can.</p>

## 8 Stretch goals (optional)

<ul>
<li>Add a taxonomy “Service type” to the CPT and a filter row above the archive Loop Grid by category links.</li>
<li>Create a minimal header for the Contact page only and confirm that specificity beats the entire-site header.</li>
<li>Add a second brand variant: duplicate your global colours, then swap them to test how robust the design system is.</li>
<li>Compare the page weight and DOM node count of your Home page against a similar Gutenberg build from Module 3 (Lighthouse or DevTools), and write down the difference.</li>
<li>Export the Kit and import it into a second fresh Local site; list what did and did not move across.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Set up the site foundation: theme, plugins, CPT with four services, menu, static front page, and the full global design system.
</li>
<li>
Build and condition the header, footer, Loop Item, Services archive, Service single and 404 templates.
</li>
<li>
Build Home (with the three-card Loop Grid) and Contact (with the form) pages without copying the earlier steps.
</li>
<li>
Change the Primary colour and font, then walk every template and page to prove the design system works.
</li>
<li>
Complete the acceptance list and the responsive checklist and write three lines on Elementor's DOM weight and lock-in for this site.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Building each page before the templates.</b> Headers and footers should be done first so every page is judged in context.</li>
<li><b>Skipping the logged-out test.</b> Admins see edit shortcuts and cached or different output. Always check in a private window.</li>
<li><b>Stale CSS after changes.</b> If styles look wrong, use Elementor → Tools → Regenerate CSS &amp; Data, and clear any caching plugin before debugging further.</li>
</ul>

## Self-check

<details><summary>Why do the Archive template and the Home page both use a Loop Grid but with different Source settings?</summary>
The archive template should use Current Query so it adapts to the archive being viewed (pagination, term archives). The Home page is an ordinary page, so it needs an explicit post type source and optionally a Query ID for custom limits.
</details>

<details><summary>Which pieces of this site would survive if you removed Elementor?</summary>
The CPT, services' titles, excerpts, content and images, the menu and the site settings stored by WordPress. The layouts, templates, global design system and form would be lost or need rebuilding.
</details>

Mark Lesson 22 complete
