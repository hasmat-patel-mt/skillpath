---
title: "Reference: Learning with AI"
description: "AI got your earlier projects finished. The gap it leaves is that you cannot tell good code from code that only works today. This page gives you the rules for this course, a checklist for every AI answer, and prompts that make the AI teach you."
order: 35
section: "Reference"
minutes: 7
level: "Intermediate"
---

## Why AI code goes wrong in WordPress

<p>AI assistants have read a lot of WordPress code, including old tutorials and forum answers. That is why their answers look right. The problems are usually not syntax errors; they are decisions:</p>

<table>
<thead><tr><th>What the AI does</th><th>Why it happens</th><th>What it costs you</th></tr></thead>
<tbody>
<tr><td>Prints <code>get_field()</code> without escaping</td><td>Many old tutorials do</td><td>A security hole (cross-site scripting) the day an editor pastes the wrong thing</td></tr>
<tr><td>Guesses a field's return format (URL instead of ID, array instead of string)</td><td>It cannot see your field settings</td><td>Broken images, "Array" printed on the page, notices</td></tr>
<tr><td>Invents field names</td><td>It does not know your data model</td><td>Empty output with no error</td></tr>
<tr><td>Runs a query inside a loop, or forgets <code>wp_reset_postdata()</code></td><td>Each answer solves one problem at a time</td><td>Slow pages, wrong titles further down the page</td></tr>
<tr><td>Uses an old or wrong hook, argument or function</td><td>Mixed versions in its training data</td><td>Code that silently never runs</td></tr>
<tr><td>Skips nonces, capability checks and sanitizing in forms</td><td>Security is rarely in the question</td><td>Spam, data leaks, edits by people who should not</td></tr>
</tbody>
</table>

## Rules for this course

<ol>
<li><strong>You write first.</strong> In every "Build it" section, type the code yourself. Ask AI only after you have tried, or when you are stuck for more than 15 minutes.</li>
<li><strong>Ask "why", not "fix it".</strong> Paste the error and your code and ask what the error means and where to look. Then fix it yourself.</li>
<li><strong>Give it the spec.</strong> When you do ask for code, paste the relevant part of PROJECT-SPEC.md (field names, return formats, file path). Ask for one file at a time.</li>
<li><strong>Review before you paste.</strong> Go through the checklist below for every answer. If you cannot explain a line, do not use it yet: ask the AI to explain that line, or look it up in the docs.</li>
<li><strong>Run it and break it.</strong> Test with empty fields, a missing image, a long title, an Editor user. Most AI bugs show up only at the edges.</li>
<li><strong>Keep secrets out.</strong> Never paste licence keys, passwords, <code>wp-config.php</code>, database dumps or client data into an AI tool.</li>
<li><strong>Do the "Check the AI" exercise in every lesson</strong> before you open the answer. It trains exactly the skill this page is about.</li>
</ol>

## Review checklist for AI-written WordPress and ACF code

<p>Tick these off for each answer. The tick boxes are saved in this browser so you can use the list as a habit tracker.</p>


### Data and names



<ul>
<li>
Every field name matches the spec exactly (<code>trainer_role</code>, not <code>role</code> or <code>trainerRole</code>).
</li>
<li>
The code expects the return format the field really has (image ID, link array, relationship IDs).
</li>
<li>
Options page values are read with <code>'option'</code>; values for another post pass that post's ID.
</li>
</ul>


### Output



<ul>
<li>
Every printed value is escaped with the right function for its context (<code>esc_html</code>, <code>esc_attr</code>, <code>esc_url</code>, <code>wp_kses_post</code>).
</li>
<li>
Empty values are checked, so no empty tags or broken links appear.
</li>
<li>
Images use <code>wp_get_attachment_image()</code> (alt text, sizes and lazy loading come with it).
</li>
</ul>


### Queries and performance



<ul>
<li>
Every custom <code>WP_Query</code> loop ends with <code>wp_reset_postdata()</code>.
</li>
<li>
No query runs inside a loop of posts; <code>posts_per_page</code> is never <code>-1</code> on data that grows.
</li>
<li>
<code>pre_get_posts</code> changes only the main query on the front end (<code>is_main_query()</code>, <code>! is_admin()</code>).
</li>
</ul>


### Hooks and structure



<ul>
<li>
Every hook, function and argument exists: you looked up anything you did not recognise.
</li>
<li>
Functions use the <code>harbor_</code> prefix, code lives in the right file, and engine functions are guarded with <code>function_exists()</code> where the theme could run without the engine.
</li>
<li>
Code in <code>acf/save_post</code> uses priority 20 when it reads the new values, and cannot loop forever.
</li>
</ul>


### Security



<ul>
<li>
Input is sanitized and validated before it is saved; output is escaped when printed.
</li>
<li>
Forms and actions check a nonce and the user's capability; nothing trusts an ID from the URL.
</li>
<li>
REST routes have a real <code>permission_callback</code> and sanitized arguments.
</li>
</ul>


### Understanding



<ul>
<li>
You can explain every line to someone else without the AI.
</li>
</ul>

## Red flags: stop and check

<ul>
<li><b><code>echo get_field(</code></b> with nothing around it. Unescaped, and breaks when the value is an array.</li>
<li><b><code>&lt;img src=&quot;&lt;?php echo get_field(...)</code></b>. Assumes a URL return format and loses alt text and responsive images.</li>
<li><b><code>query_posts()</code></b>. Replaces the main query; use <code>WP_Query</code> or <code>pre_get_posts</code>.</li>
<li><b><code>$_POST</code> or <code>$_GET</code> used directly</b> in a query, an option or an output.</li>
<li><b><code>flush_rewrite_rules()</code></b> on every page load (it belongs on theme or plugin activation only).</li>
<li><b>A function you cannot find in the docs.</b> It may be invented. Search developer.wordpress.org or advancedcustomfields.com before using it.</li>
<li><b>"This should work" with no explanation</b> of why a hook or priority was chosen.</li>
<li><b>A template copied from another theme</b> that calls helper functions (<code>wpbt_post_meta()</code>, <code>theme_pagination()</code>) nothing defines: fatal error on that page. Seen in the agency theme; see the house style page.</li>
<li><b>Several text domains</b> in one theme, or a field name starting with <code>_</code>.</li>
<li><b>JavaScript that grabs elements without checking they exist</b>: one missing element stops every feature after it on that page.</li>
</ul>

## Prompts that teach instead of replace

explain code you do not understand



````text
Explain this WordPress template code line by line for someone who knows HTML and Elementor
but is new to PHP. For each function, say what it returns and whether its output is escaped.
Do not rewrite the code.

[paste code]
````



explain an error



````text
I am learning WordPress theme development. This error appears on my local site.
Explain what it means and which line is the likely cause. Give me hints, not the fixed code.

Error: [paste]
File: [paste the file]
````



review your own code



````text
Review this ACF template for a WordPress theme. Check: escaping, empty checks, return
formats, wp_reset_postdata, performance, and security. List the problems by severity with
the line and the reason. Do not rewrite the whole file.

Field settings: [paste the relevant part of PROJECT-SPEC.md]
Code: [paste]
````



quiz yourself after a lesson



````text
I just learned [topic, for example ACF repeaters with have_rows and get_sub_field].
Ask me five questions, one at a time, that check understanding rather than memory.
Wait for my answer before the next question, and correct me when I am wrong.
````



ask for one file, with the spec



````text
Write wp-content/themes/harbor/single-trainer.php for a classic theme.
Use only these fields (ACF/SCF, current post): [paste the trainer fields from PROJECT-SPEC.md].
Rules: get_field plus escaping at output, image ID with wp_get_attachment_image, check every
value for empty, text domain 'harbor'. After the code, list anything you assumed.
````



## AI on a real client project

<ol>
<li><strong>Plan the data model yourself</strong>: post types, field groups, field names, return formats. This is the part AI gets wrong most and you understand best after this course.</li>
<li><strong>Write the spec</strong> like PROJECT-SPEC.md and keep it in the repository.</li>
<li><strong>Ask for one file at a time</strong>, pasting the spec section it needs.</li>
<li><strong>Review</strong> with the checklist above, then <strong>run</strong> it on a local site and test the edge cases.</li>
<li><strong>Commit</strong> only code you can explain. Write in the commit message what you checked.</li>
</ol>

<blockquote>

<p><strong>The goal</strong> By Lesson 26 you should be able to look at an AI answer and say within a minute what is wrong with it. That skill is what makes AI a speed-up rather than a risk.</p></blockquote>
