---
title: "Your local site, the starter theme, and how WordPress builds a page"
description: "Set up a safe local site with the Harbor theme and learn the path from a URL to the HTML in the browser."
order: 1
section: "Phase 0: WordPress under the hood"
minutes: 11
level: "Beginner"
---

<em>40 min &middot; Learn</em> <b>The request lifecycle</b> How WordPress turns a URL into a page, and the template hierarchy.

<em>50 min &middot; Guided</em> <b>Set up the site</b> Local tool, WordPress, Harbor theme, permalinks, debug log.

<em>40 min &middot; Alone</em> <b>Find the template</b> Predict which template file renders each URL, then confirm it.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> A debug setup answer with real problems.

<strong>You know this from HTML, CSS and JS</strong>

<p>On a static site the URL is the file: <code>/about.html</code> opens <code>about.html</code>. In WordPress there is no file per page. Every address goes to WordPress, which looks up the content in the database and then picks one template file by a naming rule. One file, <code>single-trainer.php</code>, renders every trainer, the way one HTML layout could serve many pages if something filled in the text for you.</p>

<strong>You know this from Elementor</strong>

<p>When you edit a page with Elementor, Elementor saves the layout as JSON in post meta (a hidden field on the post named <code>_elementor_data</code>). On the front end the theme still loads its template, calls <code>the_content()</code>, and Elementor prints its layout at that point. With Elementor Pro's Theme Builder you can go further and replace whole templates (header, footer, single post, archive) with Elementor designs. In this course you write those templates yourself, as PHP files in a theme. It is the same job Theme Builder does, but you control every line.</p>

## Learn

## 1 A local site, and what goes where

<p>A <strong>local site</strong> is a WordPress install that runs only on your computer. Nobody else can see it, so you can break it safely. Tools such as <strong>Local</strong> (localwp.com) install the web server, PHP, the database and WordPress for you with a few clicks. Other options exist (DevKinsta, XAMPP, wp-env); any of them works for this course.</p>

<p>All your work lives in one folder: <code>wp-content</code>. WordPress core files (<code>wp-admin</code>, <code>wp-includes</code>) are never edited, because an update would overwrite them.</p>

your-site/app/public/ (Local) or the root of your WordPress install


````text
wp-config.php          site settings: database login, debug switches
wp-admin/              core: never edit
wp-includes/           core: never edit
wp-content/
  plugins/             every plugin, for example elementor/
  themes/
    harbor/            the course theme (you copy it here)
      style.css        theme header: name, version, text domain
      functions.php    setup code, loads the inc/ files
      header.php  footer.php  index.php  page.php
      inc/             post-types.php, acf-setup.php (filled in later)
      template-parts/  reusable pieces (Lesson 3)
      acf-json/        field groups as JSON (Lesson 9)
      assets/css/app.css
  uploads/             Media Library files, sorted by year and month
  debug.log            appears when the debug log is on and an error is logged
````


<p>Debug mode makes PHP errors visible to you. You switch it on with three constants in <code>wp-config.php</code>. A <strong>constant</strong> is a named value that cannot change after it is set; <code>define()</code> creates one.</p>

wp-config.php (local site only)


````text
// Add these lines ABOVE the line that says "That's all, stop editing!".
define( 'WP_DEBUG', true );          // turn on debug mode
define( 'WP_DEBUG_LOG', true );      // write errors to wp-content/debug.log
define( 'WP_DEBUG_DISPLAY', false ); // do not print errors inside the page
````


<p>Line by line: <code>WP_DEBUG</code> tells WordPress and PHP to report notices and warnings, not only fatal errors. <code>WP_DEBUG_LOG</code> saves each error with a date, a file and a line number in <code>wp-content/debug.log</code>. <code>WP_DEBUG_DISPLAY</code> set to <code>false</code> keeps the errors out of the HTML, so your layout does not break while you read the log. If your tool already defines <code>WP_DEBUG</code> in <code>wp-config.php</code>, change that line instead of adding a second one.</p>

<blockquote>

<p><strong>Watch out</strong> These settings are for your local site. On a live site, error messages and a public <code>debug.log</code> can reveal file paths and other details to visitors.</p></blockquote>

## 2 From URL to HTML: the request lifecycle

<p>Every time someone opens a page, WordPress runs the same steps:</p>

<ol>
<li><strong>URL.</strong> The visitor asks for, say, <code>/trainers/maya-lopez/</code>.</li>
<li><strong>Rewrite rules.</strong> WordPress translates the pretty URL into query variables, for example "post type trainer, slug maya-lopez". This is why permalinks matter.</li>
<li><strong>Main query.</strong> WordPress asks the database for the matching posts. The result is called the <strong>main query</strong>. It also sets flags such as "is this a single post?" or "is this an archive?".</li>
<li><strong>Template hierarchy.</strong> Using those flags, WordPress searches the active theme for the most specific template file that exists.</li>
<li><strong>Theme template.</strong> The chosen PHP file runs. It loads the header, loops over the posts from the main query, and loads the footer.</li>
<li><strong>HTML.</strong> The output is sent to the browser.</li>
</ol>

<p>The key idea: the <em>template does not choose the content</em>. WordPress has already fetched the content before the template runs. The template only decides how to display it.</p>

## 3 The template hierarchy

<p>The <strong>template hierarchy</strong> is the fixed list of file names WordPress tries, from most specific to most general. It uses the first one it finds. <code>index.php</code> is the last fallback for everything, which is why every theme must have it.</p>

<table>
<thead><tr><th>Request</th><th>Files WordPress tries, in order</th></tr></thead>
<tbody>
<tr><td>Front page</td><td><code>front-page.php</code> &rarr; <code>home.php</code> (if the front page shows latest posts) or the page template rules (if it shows a static page) &rarr; <code>index.php</code></td></tr>
<tr><td>A page</td><td>custom page template &rarr; <code>page-{slug}.php</code> &rarr; <code>page-{id}.php</code> &rarr; <code>page.php</code> &rarr; <code>singular.php</code> &rarr; <code>index.php</code></td></tr>
<tr><td>A blog post</td><td><code>single-post-{slug}.php</code> &rarr; <code>single-post.php</code> &rarr; <code>single.php</code> &rarr; <code>singular.php</code> &rarr; <code>index.php</code></td></tr>
<tr><td>A trainer (custom post type single)</td><td><code>single-trainer-{slug}.php</code> &rarr; <code>single-trainer.php</code> &rarr; <code>single.php</code> &rarr; <code>singular.php</code> &rarr; <code>index.php</code></td></tr>
<tr><td>The trainers archive</td><td><code>archive-trainer.php</code> &rarr; <code>archive.php</code> &rarr; <code>index.php</code></td></tr>
</tbody>
</table>

<p>Note that file names use the <strong>post type key</strong> (<code>trainer</code>), not the URL slug (<code>trainers</code>). That is why Harbor will have <code>single-trainer.php</code> and <code>archive-trainer.php</code>.</p>

<p>To see which file is used, add this temporary snippet. It prints the template name in the footer, only when debug mode is on and only for administrators.</p>

wp-content/themes/harbor/footer.php (temporary, above wp_footer())


````php
<?php
if ( WP_DEBUG && current_user_can( 'manage_options' ) ) {
	global $template;
	echo '<p>Template: ' . esc_html( basename( $template ) ) . '</p>';
}
?>
````


<p><code>global $template</code> gives access to a variable WordPress fills with the full path of the template it chose. <code>basename()</code> keeps only the file name. <code>esc_html()</code> makes the text safe to print in HTML. <code>current_user_can( 'manage_options' )</code> is true only for administrators.</p>

## Build it on Harbor Fitness

<ol>
<li>Install a local tool (for example Local from localwp.com) and create a new site named <strong>harbor</strong>. Choose the default PHP version the tool offers and write down the admin username and password you choose. Use a fresh site without Elementor so nothing else changes your templates.</li>
<li>Open the site folder (in Local: right-click the site &rsaquo; <strong>Go to site folder</strong>, then <code>app/public</code>). Copy the course folder <code>starter-theme/harbor</code> into <code>wp-content/themes/</code>, so you get <code>wp-content/themes/harbor/style.css</code>.</li>
<li>Log in to the admin. Go to <strong>Appearance &rsaquo; Themes</strong> and activate <strong>Harbor</strong>. Visit the site: you should see a plain page with the site name and a "Hello world!" post.</li>
<li>Go to <strong>Settings &rsaquo; Permalinks</strong>, choose <strong>Post name</strong> and click <strong>Save Changes</strong>. Open the "Hello world!" post: its URL is now <code>/hello-world/</code>.</li>
<li>Open <code>wp-config.php</code> in your editor and add the three debug lines from Learn 1 above the "stop editing" line. Save.</li>
<li>Test the log: in <code>wp-content/themes/harbor/index.php</code>, add <code>error_log( 'Harbor test' );</code> on a new line right after <code>get_header();</code>. Reload the front page, then open <code>wp-content/debug.log</code>. You should see a line with the date and "Harbor test". Remove the test line.</li>
<li>Add the template snippet from Learn 3 to <code>footer.php</code>. Visit the front page, the "Hello world!" post and the Sample Page. Note which template each one uses (with the starter theme: <code>index.php</code> for the front page and the post, <code>page.php</code> for the Sample Page).</li>
</ol>

<p><strong>On your own:</strong> create a file <code>single.php</code> by copying <code>page.php</code>, and change its <code>&lt;h1&gt;</code> class to <code>entry-title post-title</code>. Before you reload, predict which template the "Hello world!" post will use. Then check with the footer snippet. Keep <code>single.php</code>: Lesson 3 uses it.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>My WordPress site shows a white screen after I edited functions.php. How do I see the errors? Give me the code for wp-config.php.</p>

AI answer


````text
// Paste this at the very end of wp-config.php on your server.
/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';

define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', true );
@ini_set( 'display_errors', 1 );

// Now reload the site and open wp-content/logs/debug.log to read the errors.
````


<details><summary>Show the problems (4)</summary>

<ol>
<li><strong>Placed after <code>wp-settings.php</code>.</strong> By the time this line runs, WordPress has already loaded and defined <code>WP_DEBUG</code> with its default value (false). The new <code>define()</code> calls come too late, so debug mode does not turn on, and PHP warns that the constant is already defined. The lines must go above the "stop editing" comment.</li>
<li><strong>Errors displayed on a live server.</strong> <code>WP_DEBUG_DISPLAY</code> true and <code>display_errors</code> 1 print error messages, including server file paths, to every visitor. On a live site, log the errors and keep display off.</li>
<li><strong>Wrong log path.</strong> With <code>WP_DEBUG_LOG</code> set to true, the file is <code>wp-content/debug.log</code>, not <code>wp-content/logs/debug.log</code>. The learner would look in the wrong place and think nothing was logged.</li>
<li><strong>No plan to switch it off.</strong> A <code>debug.log</code> inside <code>wp-content</code> can usually be downloaded by anyone who guesses the URL. On a live site, either remove the lines after fixing the problem or give <code>WP_DEBUG_LOG</code> a file path outside the public folder. Better still: reproduce the problem on your local copy.</li>
</ol>

<p><strong>Fixed version:</strong> </p>
corrected (wp-config.php, above "That's all, stop editing!")

````text
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );      // writes to wp-content/debug.log
define( 'WP_DEBUG_DISPLAY', false ); // keep errors out of the page

/* That's all, stop editing! Happy publishing. */
````

</details>

## Common mistakes

<ul>
<li><b>Copying the wrong folder level.</b> If you end up with <code>themes/harbor/harbor/style.css</code>, WordPress does not find the theme header and the theme is missing or "broken" in Appearance &rsaquo; Themes. <code>style.css</code> must sit directly inside <code>themes/harbor/</code>.</li>
<li><b>Naming templates after the URL.</b> <code>single-trainers.php</code> is never used, because the post type key is <code>trainer</code>. Template names use the post type key.</li>
<li><b>Leaving permalinks on "Plain".</b> Later lessons use URLs like <code>/trainers/</code>. With plain permalinks those URLs return 404 errors.</li>
<li><b>Editing core files.</b> Changes in <code>wp-admin</code> or <code>wp-includes</code> disappear at the next WordPress update. All your code goes in <code>wp-content</code>.</li>
</ul>

## Self-check

<details><summary>Does the template file decide which posts appear on a page?</summary>
No. WordPress runs the main query and fetches the posts before it chooses a template. The template only displays the posts that the main query already found. Changing which posts appear is done with query arguments or the <code>pre_get_posts</code> hook (Lesson 4).
</details>

<details><summary>You add <code>single-trainer.php</code> and delete <code>single.php</code>. Which file shows a blog post now?</summary>
A blog post has post type <code>post</code>, so <code>single-trainer.php</code> is never considered. WordPress tries <code>single-post.php</code>, <code>single.php</code>, <code>singular.php</code>, then falls back to <code>index.php</code>.
</details>

<details><summary>Why set <code>WP_DEBUG_DISPLAY</code> to false even on a local site?</summary>
Errors printed inside the HTML can break the layout or appear in the middle of a header, and some errors are hidden by CSS. Reading them in <code>debug.log</code> gives you a clean list with file names and line numbers.
</details>

<details><summary>Where does Elementor keep the layout of a page you designed with it?</summary>
In post meta, as JSON under the key <code>_elementor_data</code>. The theme still loads a template and calls <code>the_content()</code>, and Elementor outputs the layout there. Theme Builder (Elementor Pro) can replace the template itself.
</details>

## Tasks

<ul>
<li>
The Harbor theme is active on a local site and the "Hello world!" post opens at <code>/hello-world/</code>.
</li>
<li>
Debug mode is on, and you saw your own test message in <code>wp-content/debug.log</code>.
</li>
<li>
The footer shows the template name, and you recorded it for the front page, a post and a page.
</li>
<li>
You created <code>single.php</code> and confirmed that posts now use it.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can say the six steps from URL to HTML without notes, and for any URL on your site you can predict the template file before you check it.</p></blockquote>

I finished Lesson 1
