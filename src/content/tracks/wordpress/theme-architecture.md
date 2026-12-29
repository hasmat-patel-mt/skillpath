---
title: "Theme architecture"
description: "A folder layout, naming rules, and an asset pipeline you can explain to a teammate."
order: 30
section: "Module 8: Options, architecture, and queries"
minutes: 14
level: "Advanced"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Layout &amp; loading</b> Subtopics 1–3: folders, loader, naming.

<em>Hour 2 · Guided</em> <b>Refactor</b> Split functions.php into <code>inc/</code> files.

<em>Hour 3 · Build alone</em> <b>Asset pipeline</b> npm, SCSS build, enqueue with versions.

<em>Hour 4 · Review</em> <b>Document it</b> Write a one-page “how this theme is organised”.

## Senior HTML developer fast-track

<p>Lesson 30 shares <strong>Day 18</strong> of the 30-day plan with Lesson 29. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Sass, bundlers, npm scripts, linting. This is your strongest area, so move quickly.</p>

<strong>Spend your time on</strong> 

<p>Only the WordPress specifics: enqueue handles, file versioning, conditional loading, function prefixes and folder conventions.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>src/ to dist/ build</td><td>assets/src to assets/build, enqueued with filemtime versions</td></tr><tr><td>Environment variables</td><td>wp-config.php constants and WP_ENVIRONMENT_TYPE</td></tr><tr><td>ES module imports</td><td>Bundled JS; PHP uses require_once with prefixed functions</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Set up Vite or Sass + a bundler for the theme with source maps in dev and minified assets in production.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+theme+development+workflow+vite">Theme workflow with Vite</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+sass+compile+theme">Compile Sass in a WordPress theme</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+theme+structure+best+practices">Theme structure best practices</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 A folder layout that scales

<p>A theme with everything in <code>functions.php</code> works for a week and hurts for years. Give each concern its own file and each template fragment its own place. WordPress only requires <code>style.css</code> and <code>index.php</code> (plus WordPress's template hierarchy file names); everything else is your convention, so make it a predictable one.</p>


````text
folio/
├─ style.css                  theme header only (name, version); real CSS is built
├─ functions.php              tiny: loads files from inc/
├─ index.php  header.php  footer.php  front-page.php  single.php  page.php  404.php
├─ archive-project.php        archive template for the Project CPT
├─ inc/                       PHP that runs, but outputs nothing
│  ├─ setup.php               add_theme_support, menus, image sizes
│  ├─ enqueue.php             styles and scripts
│  ├─ post-types.php          CPTs and taxonomies
│  ├─ acf.php                 options pages, JSON paths, ACF filters
│  ├─ queries.php             pre_get_posts and query helpers
│  ├─ rest.php                REST routes
│  └─ helpers.php             small, pure helper functions
├─ template-parts/            reusable HTML fragments (output only)
│  ├─ header/  footer/
│  └─ project/
│     ├─ card.php
│     └─ filters.php
├─ assets/
│  ├─ scss/   main.scss  _variables.scss  _components.scss
│  ├─ js/     main.js  portfolio.js
│  ├─ img/
│  └─ dist/                   built CSS/JS (compiled, not hand-edited)
├─ acf-json/                  Local JSON from Lesson 29
├─ package.json  .editorconfig  .gitignore
└─ node_modules/              never committed
````


<blockquote>

<p><strong>Rule of thumb</strong> <code>inc/</code> files contain <em>logic</em> (hooks, functions) and rarely print HTML. <code>template-parts/</code> files contain <em>markup</em> and little logic. Page templates in the root glue them together.</p></blockquote>

## 2 A tiny loader in functions.php

<p>The goal of <code>functions.php</code> is to be short enough to read at a glance. Define a couple of constants, then load each file with <code>require_once</code>. Use <code>get_template_directory()</code> for parent-theme files, or <code>get_theme_file_path()</code>, which respects a child theme that overrides the file.</p>

functions.php


````php
<?php
/**
 * Folio theme bootstrap.
 *
 * @package folio
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'FOLIO_VERSION', wp_get_theme()->get( 'Version' ) );

$folio_includes = array(
	'setup',
	'enqueue',
	'post-types',
	'acf',
	'queries',
	'rest',
	'helpers',
);

foreach ( $folio_includes as $folio_file ) {
	$folio_path = get_theme_file_path( 'inc/' . $folio_file . '.php' );
	if ( file_exists( $folio_path ) ) {
		require_once $folio_path;
	}
}
unset( $folio_includes, $folio_file, $folio_path );
````


<p><strong>A tiny autoload pattern</strong> is only worth it once you use PHP classes. Name each class file <code>class-{name}.php</code> (the WordPress convention) and register an autoloader:</p>

inc/helpers.php


````php
/**
 * Autoload classes named Folio_Something from inc/classes/class-something.php.
 *
 * @param string $class_name Class requested by PHP.
 */
function folio_autoload( $class_name ) {
	if ( 0 !== strpos( $class_name, 'Folio_' ) ) {
		return;
	}

	$slug = strtolower( str_replace( '_', '-', substr( $class_name, 6 ) ) );
	$file = get_theme_file_path( 'inc/classes/class-' . $slug . '.php' );

	if ( file_exists( $file ) ) {
		require_once $file;
	}
}
spl_autoload_register( 'folio_autoload' );
````


<p>For example <code>Folio_Project_Query</code> loads <code>inc/classes/class-project-query.php</code>. Do not add a class system until you need one; a flat list of well-named functions is perfectly professional.</p>

## 3 Naming, prefixes, and namespaces

<p>Every function, constant, hook name, option, and handle you create lives in a <em>global</em> space shared with core and every plugin. Collisions cause fatal errors (“Cannot redeclare function”). Prevent them with a unique prefix.</p>

<table>
<thead><tr><th>Thing</th><th>Convention</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Functions</td><td><code>prefix_snake_case()</code></td><td><code>folio_get_projects()</code></td></tr>
<tr><td>Constants</td><td><code>PREFIX_UPPER_CASE</code></td><td><code>FOLIO_VERSION</code></td></tr>
<tr><td>Classes</td><td><code>Prefix_Class_Name</code> (files <code>class-class-name.php</code>)</td><td><code>Folio_Project_Query</code></td></tr>
<tr><td>Script/style handles</td><td><code>prefix-name</code></td><td><code>folio-portfolio</code></td></tr>
<tr><td>Custom hooks</td><td><code>prefix_event</code></td><td><code>folio_before_project_card</code></td></tr>
<tr><td>Post types, taxonomies</td><td>lowercase, max 20 characters for a post type key</td><td><code>project</code>, <code>project_type</code></td></tr>
<tr><td>Template parts</td><td>folder by area, file by role</td><td><code>template-parts/project/card.php</code></td></tr>
<tr><td>ACF field names</td><td>snake_case, no prefix needed inside a field group, specific names</td><td><code>project_url</code></td></tr>
</tbody>
</table>

<p><strong>Namespaces</strong> (<code>namespace Folio;</code>) are an alternative to prefixes for PHP 7+ code. They shine for classes, but hook callbacks then need fully qualified strings (<code>'Folio\\setup'</code> or <code>__NAMESPACE__ . '\\setup'</code>), which beginners often get wrong. Using prefixes consistently is simpler and is still what most WordPress code does. Choose one style per project and do not mix them.</p>

## 4 Compiling SCSS and bundling JS with npm

<p>Browsers read CSS and JavaScript, so SCSS and modern JS source must be compiled. Install <a href="https://nodejs.org/">Node.js</a> (LTS), then in the theme folder run <code>npm init -y</code>, <code>npm install --save-dev sass esbuild</code>. Both tools ship a command-line program, so no build config file is needed. (Vite is a fine alternative with a dev server, but it needs extra setup to work with WordPress; this lesson keeps the pipeline minimal.)</p>

package.json


````json
{
	"name": "folio",
	"version": "1.0.0",
	"private": true,
	"scripts": {
		"build:css": "sass assets/scss/main.scss assets/dist/main.css --style=compressed --no-source-map",
		"build:js": "esbuild assets/js/main.js assets/js/portfolio.js --bundle --minify --outdir=assets/dist",
		"build": "npm run build:css && npm run build:js",
		"watch:css": "sass --watch assets/scss/main.scss:assets/dist/main.css",
		"watch:js": "esbuild assets/js/main.js assets/js/portfolio.js --bundle --outdir=assets/dist --watch"
	},
	"devDependencies": {
		"esbuild": "^0.21.0",
		"sass": "^1.77.0"
	}
}
````


<ul>
<li><code>npm run build</code> produces the files you deploy. <code>npm run watch:css</code> and <code>npm run watch:js</code> rebuild when you save (run each in its own terminal).</li>
<li>The version numbers above are examples; npm writes the real ones when you install. Do not copy them over a working install.</li>
<li>Decide whether <code>assets/dist/</code> is committed. Simple projects commit it so a server needs no Node. Larger teams build in CI and git-ignore it. Either is valid; just be explicit.</li>
</ul>

.gitignore


````text
node_modules/
.DS_Store
*.log
# acf-json/ and assets/dist/ are committed on purpose
````


assets/scss/main.scss


````text
@use 'variables' as *;
@use 'components';

body {
	font-family: $font-body;
	color: $color-text;
}
````


<p>With the modern Sass module system, <code>@use 'variables' as *;</code> loads <code>_variables.scss</code> (the leading underscore marks a partial that is not compiled by itself).</p>

## 5 Enqueueing built assets: versions and conditions

<p>Never print <code>&lt;link&gt;</code> or <code>&lt;script&gt;</code> tags by hand. Register them on <code>wp_enqueue_scripts</code>. Use <code>filemtime()</code> as the version so browsers fetch a fresh copy whenever the file changes, and no stale cache bug remains after a deploy.</p>

inc/enqueue.php


````php
<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Version a built asset by its modification time.
 *
 * @param string $relative Path inside the theme, e.g. 'assets/dist/main.css'.
 * @return string|false
 */
function folio_asset_version( $relative ) {
	$path = get_theme_file_path( $relative );
	return file_exists( $path ) ? (string) filemtime( $path ) : FOLIO_VERSION;
}

/**
 * Enqueue front-end styles and scripts.
 */
function folio_enqueue_assets() {
	wp_enqueue_style(
		'folio-main',
		get_theme_file_uri( 'assets/dist/main.css' ),
		array(),
		folio_asset_version( 'assets/dist/main.css' )
	);

	wp_enqueue_script(
		'folio-main',
		get_theme_file_uri( 'assets/dist/main.js' ),
		array(),
		folio_asset_version( 'assets/dist/main.js' ),
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);

	// Only the portfolio archive needs the filter script.
	if ( is_post_type_archive( 'project' ) || is_tax( 'project_type' ) ) {
		wp_enqueue_script(
			'folio-portfolio',
			get_theme_file_uri( 'assets/dist/portfolio.js' ),
			array(),
			folio_asset_version( 'assets/dist/portfolio.js' ),
			array(
				'in_footer' => true,
				'strategy'  => 'defer',
			)
		);
	}
}
add_action( 'wp_enqueue_scripts', 'folio_enqueue_assets' );
````


<ul>
<li>The last argument as an array (<code>in_footer</code>, <code>strategy</code>) is supported from WordPress 6.3. On older versions pass <code>true</code> instead.</li>
<li><strong>Conditional loading</strong> means testing conditional tags (<code>is_front_page()</code>, <code>is_singular( 'project' )</code>, <code>is_post_type_archive()</code>, <code>is_page_template()</code>) before enqueueing. Smaller pages load faster.</li>
<li>Remember tomorrow's data hand-off to JavaScript (<code>wp_localize_script</code> / <code>wp_add_inline_script</code>) attaches to a <em>handle</em>, so the handle must be enqueued first.</li>
</ul>

## 6 Coding standards and .editorconfig

<p>Consistency is what makes a theme maintainable by other people. WordPress publishes <strong>coding standards</strong> for PHP, HTML, CSS, and JavaScript: tabs for indentation in PHP, spaces inside parentheses, Yoda conditions (<code>if ( 'a' === $b )</code>), long array syntax, and DocBlocks on functions. The tool that checks PHP against them is <strong>PHP_CodeSniffer</strong> with the <em>WordPress Coding Standards</em> ruleset (installed via Composer). Setting it up is optional for this module; know that it exists and that Module 11 revisits tooling.</p>

.editorconfig


````text
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
indent_style = tab

[*.{json,yml,yaml}]
indent_style = space
indent_size = 2

[*.md]
trim_trailing_whitespace = false
````


<p>VS Code with the EditorConfig extension then keeps tabs and line endings consistent across the team. (ACF writes its JSON with tab indentation; that is fine, leave it alone.)</p>

## Hands-on tasks

<ul>
<li>
Create the <code>inc/</code> files and reduce <code>functions.php</code> to the short loader.
</li>
<li>
Prefix every function, constant, and script handle with your theme prefix; search the theme for any unprefixed function names.
</li>
<li>
Run <code>npm init -y</code>, install <code>sass</code> and <code>esbuild</code>, and make <code>npm run build</code> produce <code>assets/dist/main.css</code> and <code>main.js</code>.
</li>
<li>
Enqueue the built files with <code>filemtime</code> versions, and load a script only on the project archive.
</li>
<li>
Add <code>.editorconfig</code> and <code>.gitignore</code>, then write a short “theme layout” note listing what each folder is for.
</li>
</ul>

## Debug it

Find the cause before you open the answer.

**What you see:** The child theme tries to remove the parent’s credit line, and it still prints.

````php
// parent theme
add_action( 'acme_footer', 'acme_credit', 20 );
function acme_credit() {
	echo 'Built by Acme';
}

// child theme
remove_action( 'acme_footer', 'acme_credit' );
````

<details><summary>Show the fix</summary>

`remove_action` needs the same callback and the same priority. It assumes 10. In a real child theme, run the removal on a hook that fires after the parent has added its own.

````php
// parent theme
add_action( 'acme_footer', 'acme_credit', 20 );
function acme_credit() {
	echo 'Built by Acme';
}

// child theme
remove_action( 'acme_footer', 'acme_credit', 20 ); // the same priority
````

</details>

## Common mistakes

<ul>
<li><b>Printing output from <code>inc/</code> files.</b> Hook callbacks that echo markup scatter HTML across the theme and make templates hard to find. Keep markup in <code>template-parts/</code>.</li>
<li><b>Missing or generic prefixes.</b> A function named <code>get_projects()</code> may collide with a plugin or a future core function. Always prefix.</li>
<li><b>Hand-editing built files.</b> Changes to <code>assets/dist/</code> are overwritten at the next build. Edit <code>assets/scss</code> and <code>assets/js</code>, then rebuild.</li>
</ul>

## Self-check

<details><summary>Why version assets with <code>filemtime()</code>?</summary>
The query string changes only when the file changes, so browsers and CDNs fetch a new copy after a deploy but keep caching it otherwise. A fixed version like <code>1.0</code> leaves visitors with stale CSS.
</details>

<details><summary>What is the difference between <code>inc/</code> and <code>template-parts/</code>?</summary>
<code>inc/</code> holds PHP logic loaded at startup (hooks, registrations, helpers). <code>template-parts/</code> holds markup fragments included by templates with <code>get_template_part()</code>.
</details>

<details><summary>Why prefix function names?</summary>
All PHP functions share one global namespace with WordPress core and every plugin. A unique prefix avoids “cannot redeclare” fatal errors and makes your code easy to identify.
</details>

Mark Lesson 30 complete
