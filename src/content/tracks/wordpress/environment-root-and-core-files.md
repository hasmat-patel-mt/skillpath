---
title: "Environment, root, and core files"
description: "Set up your tools and learn what every file in the site root does."
order: 1
section: "Module 1: Core, folder structure, and the database"
minutes: 5
level: "Beginner"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Tools &amp; root files</b> Read the file table below.

<em>Hour 2 · Guided</em> <b>Install Local</b> Create site, open in VS Code.

<em>Hour 3 · Build alone</em> <b>File detective</b> Open every root file and write a one-line purpose.

<em>Hour 4 · Review</em> <b>Notes</b> Redraw the root map from memory.

## Senior HTML developer fast-track

<p>Lesson 1 shares <strong>Day 1</strong> of the 30-day plan with Lesson 2. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Installing tools, using DevTools, basic Git. You can do these in minutes.</p>

<strong>Spend your time on</strong> 

<p>The server stack you never had to own: PHP + MySQL + web server, how Local wires them together, and what every root file does.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>index.html as the entry file</td><td>index.php is a front controller: every URL ends up here</td></tr><tr><td>Static files served as-is</td><td>PHP executes per request and builds the HTML from the database</td></tr><tr><td>.env / config JSON</td><td>wp-config.php constants (DB login, debug flags, salts)</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> In Local, switch the site's PHP version and note what changes (php -v, Site Health). Write down why you would pin a version per project.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=localwp+install+tutorial+wordpress">Install Local and create a WordPress site</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+folder+structure+explained">WordPress folder structure explained</a></li><li><a href="https://www.youtube.com/results?search_query=how+wordpress+works+php+mysql+beginners">How WordPress works under the hood</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 The developer toolbox

<p>Professional WordPress work happens on your own computer first (a <em>local environment</em>), never directly on a live site. Install these tools:</p>

<ul>
<li><strong>LocalWP</strong> (free): one-click WordPress with PHP, MySQL, and a web server already configured.</li>
<li><strong>VS Code</strong>: your code editor. Add the extensions <em>PHP Intelephense</em> (code intelligence), <em>Prettier</em> (formatting), and <em>EditorConfig</em>.</li>
<li><strong>Git</strong>: version control. You will use it from Phase 4 onwards, but install it now.</li>
<li><strong>Browser DevTools</strong> (F12): inspect HTML, CSS, network requests, and console errors.</li>
</ul>

<blockquote>

<p><strong>Tip</strong> Create a folder called <code>wp-learning</code> for notes. After every day, write 5 lines about what you learned. Writing is what makes it stick.</p></blockquote>

## 2 Create your first site and find its files

<p>In Local, click <strong>+ Create a new site</strong>, choose a name like <code>wp-practice</code>, keep the “Preferred” environment, and set an admin username and password you will remember. When it finishes, use <strong>Go to site folder</strong>. WordPress itself lives in <code>app/public</code>:</p>


````text
wp-practice/              ← Local's folder for this site
├─ app/
│  └─ public/            ★ the WordPress root (this is what you open in VS Code)
├─ conf/                web server + PHP settings Local generates
└─ logs/                PHP and web server error logs
````


<p>Open <code>app/public</code> in VS Code (<strong>File → Open Folder</strong>). Everything else in this module happens inside this folder.</p>

## 3 The files in the site root

<p>Do not memorise all of them today; learn the <em>role</em> of each. The ones in bold are the ones you will meet most often.</p>

<table>
<thead><tr><th>File / folder</th><th>Role</th><th>Edit it?</th></tr></thead>
<tbody>
<tr><td><strong>index.php</strong> </td><td>Entry point. Every front-end request starts here and loads the rest of WordPress.</td><td>No</td></tr>
<tr><td>wp-blog-header.php</td><td>Loads WordPress, runs the main query, then loads the template.</td><td>No</td></tr>
<tr><td><strong>wp-config.php</strong> </td><td>Your site's settings: database login, salts, debug flags.</td><td>Yes (carefully)</td></tr>
<tr><td>wp-config-sample.php</td><td>Template WordPress copies to create wp-config.php during install.</td><td>No</td></tr>
<tr><td>wp-load.php</td><td>Finds and loads wp-config.php and then wp-settings.php. Used by scripts that need WordPress.</td><td>No</td></tr>
<tr><td>wp-settings.php</td><td>Boots everything: loads plugins, theme functions, and fires early hooks.</td><td>No</td></tr>
<tr><td>wp-login.php</td><td>Login, logout, and password reset screens.</td><td>No</td></tr>
<tr><td>wp-cron.php</td><td>Runs scheduled tasks (publish scheduled posts, check updates).</td><td>No</td></tr>
<tr><td>xmlrpc.php</td><td>Legacy remote-publishing API. Often disabled for security.</td><td>No</td></tr>
<tr><td><strong>.htaccess</strong> </td><td>Apache rules: sends pretty URLs to index.php. Plugins (cache, security) also add rules.</td><td>Sometimes</td></tr>
<tr><td><strong>wp-admin/</strong> </td><td>All dashboard screens (the admin area).</td><td>Never</td></tr>
<tr><td><strong>wp-includes/</strong> </td><td>The core PHP library: functions, classes, bundled JavaScript.</td><td>Never</td></tr>
<tr><td><strong>wp-content/</strong> </td><td>Your themes, plugins, and uploads. The only folder you work in.</td><td>Yes</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Nginx note</strong> Local may use Nginx instead of Apache. Then there is no <code>.htaccess</code>; the same pretty-URL rule lives in the server config under <code>conf/</code>.</p></blockquote>

## 4 Why core is never edited

<p><code>wp-admin/</code> and <code>wp-includes/</code> are replaced completely every time WordPress updates. Any change you make there disappears, and a hacked core file is hard to spot. WordPress gives you safe extension points instead: <strong>themes</strong>, <strong>plugins</strong>, and <strong>hooks</strong> (Module 2).</p>

<blockquote>

<p><strong>Rule</strong> If your change would be lost on an update, it is in the wrong place. Always change behaviour from <code>wp-content</code>.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Install LocalWP, VS Code (with Intelephense and Prettier), and Git.
</li>
<li>
Create a site called <code>wp-practice</code> and log in to <code>/wp-admin</code>.
</li>
<li>
Open <code>app/public</code> in VS Code and take a screenshot of the file explorer.
</li>
<li>
Open each root PHP file and write one line describing its purpose in your notes.
</li>
<li>
Redraw the root folder map on paper without looking.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Opening the wrong folder.</b> Opening Local's top-level site folder instead of <code>app/public</code> makes searching slow and confusing.</li>
<li><b>“Just a quick edit” in wp-includes.</b> It will vanish on the next update. Use a plugin or theme.</li>
<li><b>Working on a live site.</b> Always build locally, then deploy (Phase 6).</li>
</ul>

## Self-check

<details><summary>Which folder holds your custom work?</summary>
<code>wp-content</code>, specifically your theme, plugins, and mu-plugins inside it.
</details>

<details><summary>What is the difference between wp-config.php and wp-config-sample.php?</summary>
The sample is a template that ships with WordPress. The installer copies it to wp-config.php, which holds your real database credentials and settings.
</details>

<details><summary>Why does WordPress overwrite wp-includes on update?</summary>
Because it is core code. Updates replace core files with the new version, so anything you changed there is lost.
</details>

Mark Lesson 1 complete
