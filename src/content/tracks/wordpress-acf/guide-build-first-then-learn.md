---
title: "Guide: Build First, Then Learn"
description: "Route 1 is the lessons in order, with Harbor Fitness growing lesson by lesson. Route 2 starts from the SCF site: you build it with Claude in five rounds, and after each round you read the files you got against the lessons that explain them, answer those lessons' self-checks, and rewrite one file by hand. You end with the same knowledge and a finished site, in a different order."
order: 27
section: "Guides"
minutes: 10
level: "Intermediate"
---

## Is this a good way?

<p><strong>Yes, with one condition.</strong> Building first is the better order for someone who already finishes projects with AI: you learn fastest from code you needed, and a real site gives you real files to study instead of toy examples. It is the worse order if "then learn" means reading the generated code once. The condition is that every round has three parts and you do all three:</p>

<table>
<thead><tr><th>Part</th><th>What it is</th><th>Why it cannot be skipped</th></tr></thead>
<tbody>
<tr><td><strong>Build</strong> </td><td>The prompts from Build the SCF site with Claude, one file per prompt, run and tested</td><td>Gives you working code you needed, which is the best material to learn from</td></tr>
<tr><td><strong>Read</strong> </td><td>For each file: the lesson that explains it, read with the file open; then that lesson's self-check, answered out loud</td><td>Generated code looks obvious when it works; the lesson tells you what would break and why</td></tr>
<tr><td><strong>Redo</strong> </td><td>Delete one file per round and rewrite it by hand with the docs, no AI; diff against the generated one</td><td>The only honest test. If you cannot rewrite a file you accepted, you have not learned it, however well the site runs</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>The trap, named</strong> You said it yourself at the start: projects finished with AI, knowledge not better. Build-first makes that trap easier to fall into, because the site works before you understand it. The Redo step is the guard rail. Keep a notes file with every difference you find in a diff; that file is your real progress bar.</p></blockquote>

## Build the skeleton, learn how WordPress builds a page

<p>Prompts 1 and 2 of the build (post types, field groups as JSON), then the lessons that explain what you just got.</p>



### Build (about 3 hours)



<p>Step 1 of the prompts page (plugins), the starter theme activated, then Prompt 1 (post types) and Prompt 2 (field groups as Local JSON, synced in the admin). Stop when <code>/docs/</code>, <code>/field-types/</code> and <code>/changelog/</code> load and a field type post shows its fields.</p>


### Read (about 4 hours)



<table>
<thead><tr><th>File you now have</th><th>Lesson that explains it</th><th>Be able to explain, without notes</th></tr></thead>
<tbody>
<tr><td><code>functions.php</code>, <code>header.php</code>, <code>footer.php</code></td><td>Lesson 1 · how WordPress builds a page, Lesson 3 · theme anatomy</td><td>Which file WordPress picks for <code>/docs/</code> and why; what <code>wp_head()</code> and <code>wp_body_open()</code> do; why the starter enqueues with versions</td></tr>
<tr><td><code>inc/post-types.php</code></td><td>Lesson 5 · where data lives, post types in code</td><td>What <code>has_archive</code> and <code>rewrite</code> change; why permalinks must be saved; which table a doc's title and its fields live in</td></tr>
<tr><td><code>acf-json/group_*.json</code></td><td>Lesson 6 · first field group, Lesson 9 · field groups as code</td><td>Field key vs name; what two rows SCF writes per value; why the JSON is in Git and what "Sync available" compares</td></tr>
<tr><td>The <code>$harbor_includes</code> loop, the <code>function_exists()</code> guards</td><td>Lesson 2 · the PHP you need</td><td>Return vs echo; what an array of arrays is; why a missing file is skipped instead of a fatal error</td></tr>
</tbody>
</table>



### Redo (about 1 hour)



<p>Delete <code>inc/post-types.php</code>. Rewrite it from the spec by hand, no AI, with the docs open. Diff it against Claude's version: every difference is a question to answer.</p>

<ul>
<li>
The three archives load and a field type post shows its fields.
</li>
<li>
You answered the self-check questions of Lessons 1, 3, 5, 6 and 9 out loud.
</li>
<li>
You rewrote <code>inc/post-types.php</code> by hand and can explain every difference from the generated one.
</li>
</ul>

## Build the details pages, learn safe output and relationships

<p>Prompt 3 for the three details templates, then the lessons on printing fields safely.</p>



### Build (about 4 hours)



<p>Prompt 3 three times: <code>single-field_type.php</code>, <code>single-doc.php</code>, <code>single-release.php</code>. Run each with Query Monitor; test a post with every optional field empty.</p>


### Read (about 5 hours)



<table>
<thead><tr><th>File you now have</th><th>Lesson that explains it</th><th>Be able to explain</th></tr></thead>
<tbody>
<tr><td>Every <code>esc_html()</code>, <code>esc_attr()</code>, <code>esc_url()</code>, <code>wp_kses_post()</code></td><td>Lesson 7 · output fields safely</td><td>Which function for which context and why the code sample is printed with <code>esc_html()</code>; what happens without it</td></tr>
<tr><td><code>ft_related_docs</code>, <code>cs_testimonial</code>-style post object reads</td><td>Lesson 8 · choice and relational fields</td><td>What a relationship returns (IDs), why <code>is_array()</code> is checked, why unpublished posts are filtered</td></tr>
<tr><td>The results and settings repeaters</td><td>Lesson 11 · repeater</td><td><code>have_rows()</code> / <code>the_row()</code> / <code>get_sub_field()</code>; how a repeater is stored in postmeta; why <code>foreach</code> on an empty repeater warns</td></tr>
<tr><td>The changelog grouping in PHP</td><td>Lesson 20 · queries and performance</td><td>Why one pass that groups rows beats one query per type; what <code>pre_get_posts</code> changed for the changelog order</td></tr>
</tbody>
</table>



### Redo



<p>Rewrite <code>single-release.php</code> by hand from the spec, then diff. Then the review checklist on all three generated files: find at least one thing to improve in each.</p>

<ul>
<li>
Three details templates run clean with WP_DEBUG on, including posts with empty optional fields.
</li>
<li>
Self-checks of Lessons 7, 8, 11 and 20 answered.
</li>
<li>
<code>single-release.php</code> rewritten by hand; one improvement found per generated file.
</li>
</ul>

## Build the listings and search, learn the Loop and the main query

<p>Archives, taxonomy pages, search, then the lessons about the query WordPress already ran for you.</p>



### Build (about 3 hours)



<p>Prompt 3 for <code>archive-doc.php</code>, <code>taxonomy-doc_category.php</code>, <code>archive-field_type.php</code>, <code>archive-release.php</code>, <code>search.php</code>; the <code>inc/queries.php</code> from the challenge page.</p>


### Read (about 4 hours)



<table>
<thead><tr><th>File you now have</th><th>Lesson or guide</th><th>Be able to explain</th></tr></thead>
<tbody>
<tr><td>The <code>while ( have_posts() )</code> loops with no <code>WP_Query</code></td><td>Lesson 4 · the Loop, WP_Query and hooks</td><td>Why a listing template needs no custom query; what <code>wp_reset_postdata()</code> protects when you do add one</td></tr>
<tr><td><code>inc/queries.php</code></td><td>Lesson 4, Lesson 20</td><td><code>is_main_query()</code>, why admin is excluded, how ordering by a date field works with <code>Ymd</code></td></tr>
<tr><td>The category filter links, the pagination</td><td>Site templates guide, Part 8, Production project guide, Part 1</td><td>Why filters are links, not JavaScript; why pagination of the main query just works</td></tr>
<tr><td>The field types archive grouped by category</td><td>Round 2's grouping pattern</td><td>One query, grouped in PHP; what <code>get_the_terms()</code> can return</td></tr>
</tbody>
</table>



### Redo



<p>Rewrite <code>search.php</code> by hand. Then break something on purpose: remove <code>wp_reset_postdata()</code> from a template that has a custom query and describe what goes wrong on the page.</p>

<ul>
<li>
Listings, taxonomy pages, changelog order and search work; pagination works at 11+ items.
</li>
<li>
Self-checks of Lesson 4 and Lesson 20 answered.
</li>
<li>
<code>search.php</code> rewritten by hand; the broken-on-purpose experiment written up in your notes.
</li>
</ul>

## Build the sections and the home page, learn Flexible Content and Theme Settings

<p>Prompt 4 one layout at a time, the home page, the global call to action; then the lessons on repeaters, options pages and flexible content.</p>



### Build (about 6 hours)



<p>Prompt 4 for each layout (hero, feature grid, code sample, latest posts, text and image, FAQ, CTA, form, global CTA, saved section), <code>page-sections.php</code>, the home page assembled in the admin, Theme Settings filled, the footer call to action.</p>


### Read (about 6 hours)



<table>
<thead><tr><th>File you now have</th><th>Lesson or guide</th><th>Be able to explain</th></tr></thead>
<tbody>
<tr><td><code>harbor_render_sections()</code> and the allowlist</td><td>Lesson 13 · flexible content, Site templates guide, Part 4</td><td><code>get_row_layout()</code>; why an allowlist; how <code>get_sub_field()</code> works inside an included part; why the first row gets the h1</td></tr>
<tr><td><code>template-parts/global/cta-block-section.php</code>, Theme Settings reads</td><td>Lesson 12 · options pages, Part 5</td><td><code>get_field( ..., 'option' )</code>; where options live; why <code>get_queried_object_id()</code> is only read on singular pages</td></tr>
<tr><td>The Section settings clone</td><td>Lesson 14 · clone and gallery</td><td>Seamless vs group display; what names the clone gives you</td></tr>
<tr><td>The form section's shortcode allowlist</td><td>Production project guide, Part 2</td><td>Why a text field passed to <code>do_shortcode()</code> is dangerous without the regex</td></tr>
<tr><td><code>latest_posts.php</code></td><td>Part 4</td><td><code>post__in</code> with <code>orderby post__in</code>; why a draft pick disappears</td></tr>
</tbody>
</table>



### Redo



<p>Rewrite <code>template-parts/sections/faq.php</code> by hand. Then add one new layout entirely without AI: in the admin, the file, the allowlist entry.</p>

<ul>
<li>
Home page renders from sections with one h1; the global call to action shows on inner pages and not on Download.
</li>
<li>
Self-checks of Lessons 12, 13 and 14 answered.
</li>
<li>
<code>faq.php</code> rewritten by hand; one layout added with no AI.
</li>
</ul>

## Build the form, the content and the hand-over, learn security, hooks and deployment

<p>The contact form, the content (the long part), review and hand-over; then the production lessons.</p>



### Build (the rest of the hours)



<p>Gravity Forms on the contact page, the 38 field types and 40 docs written (Prompt 6 with Sonnet 5.5 for drafts, every setting confirmed in the admin), Prompt 7 reviews on every file, Plugin Check, the hand-over document.</p>


### Read



<table>
<thead><tr><th>What you now have</th><th>Lesson</th><th>Be able to explain</th></tr></thead>
<tbody>
<tr><td>A form that sends email through SMTP and stores entries</td><td>Lesson 22 · front-end forms and security</td><td>Sanitize on input, escape on output; what the form plugin does for you and what it does not (spam, consent, tracking)</td></tr>
<tr><td>Validation you wish you had on the release version field</td><td>Lesson 21 · ACF hooks</td><td><code>acf/validate_value</code>; <code>acf/save_post</code> at priority 20; how to set a release title from its fields</td></tr>
<tr><td>A site to put on staging</td><td>Lesson 25 · deploy and maintain</td><td>What is in Git and what is not; Local JSON on staging; what happens to field data when a field is renamed</td></tr>
<tr><td>Blocks you did not build</td><td>Lesson 16 · blocks to Lesson 19</td><td>Optional in the house style: read Lesson 19's comparison and decide whether this site would gain anything from blocks</td></tr>
<tr><td>The hand-over</td><td>Lesson 26 · capstone</td><td>The rubric; which files you copy to the next project</td></tr>
</tbody>
</table>



### Redo



<p>Add the <code>acf/validate_value</code> rule for the release version (must look like <code>6.9.6</code>) by hand, from Lesson 21, and prove it rejects a bad value. Then score the site with the Lesson 26 rubric.</p>

<ul>
<li>
Contact form works end to end; content complete; reviews run on every file.
</li>
<li>
Self-checks of Lessons 21, 22, 25 and 26 answered.
</li>
<li>
The validation rule written by hand and proven; the rubric scored 80 or more.
</li>
</ul>

## Signs you are skipping the learning

<ul>
<li><b>You cannot say what a line does without re-reading the lesson.</b> Stop building; do the Read part for that file.</li>
<li><b>Your hand-written file is a copy of the generated one from memory.</b> Rewrite it from the spec and the docs instead, a day later.</li>
<li><b>A bug was found only by the review prompt, never by you.</b> Run every page with Query Monitor and WP_DEBUG yourself before asking for a review.</li>
<li><b>Your notes file has no entries for a round.</b> The diffs always have differences; if you wrote none down, you did not diff.</li>
<li><b>You accept "tested" from the AI.</b> Nothing is tested until you tested it; the status rule applies to you too.</li>
</ul>

<p>When Route 2 is done, the Harbor Fitness lessons you skipped (blocks, the enquiry form with <code>acf_form()</code>, the REST filter) are still there as Route 1 material; do them as a third, shorter pass if your next client project needs them.</p>
