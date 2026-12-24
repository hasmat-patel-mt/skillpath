---
title: "Reference: ACF PRO vs SCF"
description: "Secure Custom Fields is a fork of ACF PRO, so the feature list is almost the same. The differences are support, documentation, ecosystem and a few 2026 extras. This page lists every line with how it was verified, so you can re-check it when either plugin changes."
order: 34
section: "Reference"
minutes: 9
level: "Intermediate"
---

## The short answer

<p><strong>At the feature level, SCF is not missing the ACF PRO features.</strong> Secure Custom Fields is a fork of ACF PRO (its first release, 6.3.9, is from October 2024), so Repeater, Flexible Content, Clone, Gallery, options pages, ACF Blocks, bidirectional fields and the post type and taxonomy screens are all in its source code. Since the fork, the ACF PRO features released in 2025 and 2026 (Flexible Content layout rename and disable, Blocks version 3, inline editing, Display Title, colour palettes, WooCommerce HPOS fields, the Abilities API) have been ported or re-implemented in SCF as well.</p>

<p><strong>What SCF does lack</strong> is everything around the code: the vendor's support desk and licence-backed updates, documentation and tutorials written for ACF, and an ecosystem of add-ons that is built and tested against ACF, not SCF. Two ACF 6.8 extras could not be confirmed in SCF. Details, and how each line was checked, below.</p>

<blockquote>

<p><strong>Dates matter</strong> Both plugins change monthly. Everything on this page was checked on 16 October 2026 against ACF 6.8.10 (ACF PRO changelog) and SCF 6.9.6 (released that day). The version numbers are <em>not</em> comparable: SCF 6.9 is not "newer than" ACF 6.8; they are separate lines since the fork. Re-check before a client decision.</p></blockquote>

## What was checked, and how

<table>
<thead><tr><th>Source</th><th>What it gave</th></tr></thead>
<tbody>
<tr><td>ACF changelog (advancedcustomfields.com/changelog)</td><td>The New lines of ACF 6.3.0, 6.4.0, 6.5.0, 6.6.0, 6.7.0 and 6.8.0 (May 2024 to March 2026) and the latest version, 6.8.10 (10 September 2026)</td></tr>
<tr><td>ACF PRO product page</td><td>The paid feature list: Repeater, Flexible Content, Gallery, Clone, Options Pages, ACF Blocks, Local JSON; licences and support</td></tr>
<tr><td>SCF readme on WordPress.org (trunk)</td><td>Stable 6.9.6, tested up to WordPress 7.1, requires 6.2; the changelog from 6.3.9 to 6.9.6; the statement that installing SCF deactivates ACF and ACF PRO</td></tr>
<tr><td>SCF source on GitHub (WordPress/secure-custom-fields, trunk)</td><td>The list of field classes, the <code>pro/</code> folder (options pages, blocks), and string searches for each ACF PRO feature named below</td></tr>
<tr><td>ACF free plugin on WordPress.org (trunk)</td><td>Field classes of the free version, to separate free from PRO</td></tr>
</tbody>
</table>

<p>Not done: no plugin was installed or run. "In SCF" below means the code is present in the SCF source; whether it behaves exactly like ACF PRO on a real site was not tested.</p>

## Feature by feature

<table>
<thead><tr><th>Feature</th><th>ACF (free)</th><th>ACF PRO</th><th>SCF</th><th>How verified</th></tr></thead>
<tbody>
<tr><td>Repeater, Flexible Content, Clone, Gallery fields</td><td>no</td><td>
yes
</td><td>
yes
</td><td>SCF field classes <code>repeater</code>, <code>flexible-content</code>, <code>clone</code>, <code>gallery</code> exist; absent from the ACF free trunk; listed as PRO on the ACF PRO page</td></tr>
<tr><td>Options pages, including the admin UI to create them</td><td>no</td><td>
yes
</td><td>
yes
</td><td>SCF <code>pro/acf-ui-options-page-functions.php</code> and admin views</td></tr>
<tr><td>ACF Blocks (block.json, render template)</td><td>no</td><td>
yes
</td><td>
yes
</td><td>SCF <code>pro/blocks.php</code> and <code>includes/blocks.php</code></td></tr>
<tr><td>Blocks version 3 (WordPress Block API v3)</td><td>no</td><td>yes, 6.6 (Oct 2025)</td><td>yes; default on WordPress 7.1+ since SCF 6.9.6</td><td>ACF changelog 6.6.0; SCF source <code>blockVersion</code>; SCF 6.9.6 changelog</td></tr>
<tr><td>Blocks inline editing and <code>renderPreview</code></td><td>no</td><td>inline editing 6.7 (Dec 2025)</td><td>
yes
</td><td>SCF <code>assets/src/js/pro/blocks-v3/components/inline-editing-toolbar.js</code>; <code>renderPreview</code> in <code>includes/blocks.php</code></td></tr>
<tr><td>Block field data in post meta (<code>usePostMeta</code>)</td><td>no</td><td>yes, 6.3</td><td>
yes
</td><td>ACF changelog 6.3.0; SCF <code>pro/blocks.php</code></td></tr>
<tr><td>Post types and taxonomies from the admin</td><td>
yes
</td><td>
yes
</td><td>
yes
</td><td>SCF <code>includes/post-types/class-acf-post-type.php</code>; ACF 6.1 feature</td></tr>
<tr><td>Bidirectional relationship fields</td><td>
yes
</td><td>
yes
</td><td>
yes
</td><td>SCF <code>includes/acf-bidirectional-functions.php</code></td></tr>
<tr><td>Icon Picker field</td><td>
yes
</td><td>
yes
</td><td>
yes
</td><td>ACF changelog 6.3.0 (free and PRO); SCF <code>class-acf-field-icon_picker.php</code></td></tr>
<tr><td>Local JSON, sync, PHP registration, REST "Show in REST API"</td><td>
yes
</td><td>
yes
</td><td>
yes
</td><td>Core ACF functions kept in SCF (Lesson 9 and 23 sources)</td></tr>
<tr><td>Flexible Content: rename, disable, bulk collapse of layouts</td><td>n/a (no Flexible Content)</td><td>yes, 6.5 (Aug 2025)</td><td>
yes
</td><td>SCF <code>includes/fields/FlexibleContent/Render.php</code>, <code>Layout.php</code>, <code>acf_fc_layout_disabled</code></td></tr>
<tr><td>Date and Date Time Picker: default to current date</td><td>
yes
</td><td>yes, 6.5</td><td>
yes
</td><td>SCF <code>class-acf-field-date_picker.php</code></td></tr>
<tr><td>Field group Display Title</td><td>
yes
</td><td>yes, 6.6</td><td>
yes
</td><td>SCF <code>includes/acf-field-group-functions.php</code></td></tr>
<tr><td>Colour Picker: custom palette or theme.json colours</td><td>
yes
</td><td>yes, 6.6</td><td>
yes
</td><td>SCF <code>assets/src/js/_acf-field-color-picker.js</code></td></tr>
<tr><td>Fields on WooCommerce orders (HPOS)</td><td>no</td><td>yes, 6.4 (Apr 2025)</td><td>
yes
</td><td>SCF changelog: "Added compatibility with Woo HPOS for order fields and subscriptions (Ported from ACF)"</td></tr>
<tr><td>WordPress Abilities API integration</td><td>6.8 (feature flag)</td><td>6.8 (feature flag)</td><td>
yes
</td><td>SCF <code>includes/abilities/</code> (field groups, post types, taxonomies, options pages)</td></tr>
<tr><td>Custom post type "Notes" support (WordPress 6.9+)</td><td>6.8</td><td>6.8</td><td>
yes
</td><td>SCF <code>includes/admin/views/acf-post-type/advanced-settings.php</code></td></tr>
<tr><td>WP-CLI commands (<code>wp acf json</code> in ACF 6.8)</td><td>6.8</td><td>6.8</td><td>a CLI class exists; commands not compared</td><td>ACF changelog 6.8.0; SCF <code>src/CLI/CLI.php</code></td></tr>
<tr><td>JSON-LD structured data fields (ACF 6.8, feature flag)</td><td>6.8</td><td>6.8</td><td><strong>not confirmed</strong> </td><td>ACF changelog 6.8.0; no clear match in SCF source (its "schema" files are JSON Schemas for field settings, a different thing)</td></tr>
<tr><td>Nav Menu field type</td><td>no</td><td>no</td><td>
yes
</td><td>SCF <code>class-acf-field-nav-menu.php</code>; SCF changelog "Added nav menu as field type"</td></tr>
<tr><td>Licence key, activation, vendor updates</td><td>none needed</td><td>required for updates</td><td>none; updates from WordPress.org</td><td>ACF PRO page; no licence code in SCF source</td></tr>
<tr><td>Support</td><td>forums</td><td>vendor help desk</td><td>WordPress.org forums and GitHub issues</td><td>ACF PRO page; SCF plugin page</td></tr>
<tr><td>Active installations (WordPress.org, 16 Oct 2026)</td><td>2+ million</td><td>not published</td><td>100,000+</td><td>Plugin pages</td></tr>
</tbody>
</table>

## What SCF lacks that ACF PRO has

<ol>
<li><strong>A vendor behind it.</strong> ACF PRO comes with a help desk, a licence that guarantees updates, and release posts that explain changes. SCF is maintained by the WordPress.org project; questions go to the support forum or GitHub. For an agency, this is the real difference: who you call when a client site breaks after an update.</li>
<li><strong>Documentation written for it.</strong> Almost every ACF tutorial, the official <code>advancedcustomfields.com/resources</code> docs and this course's sources are written for ACF. They apply to SCF because the function names are the same, but SCF's own documentation (developer.wordpress.org/secure-custom-fields) is still smaller, and SCF-only behaviour (its security rules, its REST additions) is documented only in its changelog.</li>
<li><strong>An ecosystem that was tested against it.</strong> ACF Extended, Elementor Pro's ACF dynamic tags, WPGraphQL for ACF, Yoast's ACF content analysis, the ACF integrations in WPML and Polylang: all are built and tested against ACF. Many work with SCF because they check for ACF's functions, not the plugin slug, but none of them was verified here. Test the add-ons a project needs on a staging site before choosing SCF.</li>
<li><strong>Timing.</strong> New ACF features reach SCF later, by porting (the SCF changelog marks them "Ported from ACF"). If a project needs a feature the week ACF ships it, ACF PRO has it first.</li>
<li><strong>Two 6.8 extras not confirmed:</strong> JSON-LD structured data fields (behind ACF's <code>enable_schema</code> flag) and the exact <code>wp acf json</code> WP-CLI commands. SCF has a CLI class and JSON schemas of its own, but a one-to-one match was not found.</li>
</ol>

<blockquote>

<p><strong>Nothing in the course needs ACF PRO specifically</strong> Every feature the lessons and the site templates guide use (Repeater, Flexible Content, Clone, Gallery, options pages, blocks, Local JSON, <code>acf_form</code>) is in both. The course code does not touch the unconfirmed items.</p></blockquote>

## What SCF adds that ACF PRO does not have

<ul>
<li><strong>Nav Menu field type</strong>: an editor picks a registered menu in a field (ACF has no such field).</li>
<li><strong>Security hardening, in every 2026 release</strong> (SCF 6.9.x changelog): front-end <code>acf_form()</code> submissions limited and anonymous inline forms require OpenSSL on the server; PDF uploads must have a valid header; Image and Gallery fields accept image files only (SVG only when the site allows it); REST responses hide referenced posts and attachments the requester cannot read; REST updates reject bidirectional writes the user may not make; AJAX nonces are per field type; revision values load only in a real preview. Some of these change behaviour (see below).</li>
<li><strong>REST and tooling</strong>: a <code>source</code> parameter on <code>/wp/v2/types</code> (core, scf, other), an endpoint for a post type's custom fields, JSON Schemas for field settings, Command Palette support, Abilities API coverage for field groups, post types, taxonomies and options pages.</li>
<li><strong>Blocks</strong>: on WordPress 7.1+ blocks without a version default to version 3; <code>"renderPreview": false</code> shows a placeholder in the editor; the admin lists blocks still on version 2.</li>
<li><strong>Price</strong>: free, including on unlimited sites.</li>
</ul>

## Practical differences when you switch

<table>
<thead><tr><th>Area</th><th>What changes</th><th>What to do</th></tr></thead>
<tbody>
<tr><td>Function names and hooks</td><td>The same (<code>get_field</code>, <code>have_rows</code>, <code>acf/init</code>, <code>acf_add_options_page</code>, <code>acf_register_block_type</code>)</td><td>Theme code stays as it is; keep the <code>function_exists()</code> guards</td></tr>
<tr><td>Installing</td><td>SCF deactivates ACF and ACF PRO when installed (its readme says so, and that ACF PRO behaves the same)</td><td>Backup, staging first, one engine per site (Lesson 25)</td></tr>
<tr><td>Field groups</td><td>Local JSON files load in either plugin</td><td>Commit <code>acf-json/</code>; after switching, check "Sync available"</td></tr>
<tr><td>Text domain</td><td><code>secure-custom-fields</code> instead of <code>acf</code></td><td>Admin translations differ; your theme's strings are unaffected</td></tr>
<tr><td>Front-end forms</td><td>SCF 6.9.5: anonymous inline <code>acf_form()</code> needs the OpenSSL PHP extension; submissions are rate-limited (6.9.4)</td><td>Check <code>php -m</code> on the host before Lesson 22's enquiry form</td></tr>
<tr><td>Uploads</td><td>SCF 6.9.6: Image and Gallery fields accept images only; PDFs must be real PDFs</td><td>Nothing, unless a site relied on odd file types in image fields</td></tr>
<tr><td>Editor UI access</td><td>SCF changelog: changing a field type no longer switches on "Allow Access to Value in Editor UI" ("Ported from ACF")</td><td>Set it on purpose for fields blocks need in the editor</td></tr>
<tr><td>Version numbers</td><td>Separate lines since the fork</td><td>Record the plugin and its version in the run log, never "ACF 6.9"</td></tr>
<tr><td>Add-ons</td><td>Built for ACF</td><td>Test each one on staging; keep the list short (plugins page)</td></tr>
</tbody>
</table>

## Which one

<table>
<thead><tr><th>Choose</th><th>When</th></tr></thead>
<tbody>
<tr><td><strong>ACF PRO</strong> </td><td>The client or agency owns a licence and wants a vendor to call; the project depends on add-ons built for ACF (Elementor Pro dynamic tags, WPGraphQL for ACF, ACF Extended) and nobody will test them against SCF; a brand-new ACF feature is needed now</td></tr>
<tr><td><strong>SCF</strong> </td><td>No licence budget or many sites; the client prefers a plugin maintained on WordPress.org; the project uses the features this course teaches and few add-ons; the team is comfortable reading a changelog for behaviour changes</td></tr>
<tr><td><strong>Either, same code</strong> </td><td>Write the theme against the shared functions with guards, keep field groups in <code>acf-json/</code>, and the decision can change per project (Lesson 1 and Lesson 25)</td></tr>
</tbody>
</table>

## Sources (read 16 October 2026)

<a href="https://www.advancedcustomfields.com/changelog/">ACF changelog
6.3.0 to 6.8.10 release notes.
</a>
<a href="https://www.advancedcustomfields.com/pro/">ACF PRO
Paid features, licences, support.
</a>
<a href="https://wordpress.org/plugins/secure-custom-fields/">Secure Custom Fields
Plugin page, readme and changelog.
</a>
<a href="https://github.com/WordPress/secure-custom-fields">SCF source
Field classes, pro folder, abilities, CLI.
</a>
<a href="https://developer.wordpress.org/secure-custom-fields/">SCF documentation
The WordPress.org handbook for SCF.
</a>
<a href="https://wordpress.org/plugins/advanced-custom-fields/">ACF (free)
Plugin page and install count.
</a>
