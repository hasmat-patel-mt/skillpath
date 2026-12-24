---
title: "PHP essentials for WordPress"
description: "Learn just enough PHP to read any template and to write safe output."
order: 6
section: "Module 2: PHP, the loop, hooks, and a first theme"
minutes: 9
level: "Beginner"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Syntax &amp; data</b> Read subtopics 1–3 and type every example.

<em>Hour 2 · Guided</em> <b>Practice plugin</b> Create the scratch plugin and run each snippet.

<em>Hour 3 · Build alone</em> <b>Team list</b> Print an array of people as safe HTML, no copying.

<em>Hour 4 · Review</em> <b>Break it</b> Cause 3 errors on purpose and read the log.

## Senior HTML developer fast-track

<p>Lesson 6 shares <strong>Day 3</strong> of the 30-day plan with Lesson 5. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Loops, conditionals, functions as concepts. You already think in these.</p>

<strong>Spend your time on</strong> 

<p>PHP syntax and its sharp edges (dollar signs, arrays, no modules), mixing PHP with HTML templates, and output escaping. Use the Bonus: PHP for HTML Developers page alongside today.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Template literal `${name}`</td><td>echo esc_html( $name ); or &lt;?= esc_html( $name ) ?&gt;</td></tr><tr><td>const items = [ ... ]; items.map()</td><td>$items = array(...); array_map() / foreach</td></tr><tr><td>import / export modules</td><td>require / include, no module system; prefix your functions</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Port one small JavaScript utility you wrote (slugify, price formatter, date helper) to PHP and run it from a mu-plugin.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=php+for+javascript+developers">PHP for JavaScript developers</a></li><li><a href="https://www.youtube.com/results?search_query=php+crash+course+2+hours">PHP crash course</a></li><li><a href="https://www.youtube.com/results?search_query=php+arrays+associative+tutorial">PHP arrays tutorial</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 PHP tags, variables, and strings

<p>PHP is a server-side language: the server runs your code, and the visitor only receives the resulting HTML. Code lives between <code>&lt;?php</code> and <code>?&gt;</code>. Everything outside those tags is sent to the browser unchanged, which is why a template can mix HTML and PHP freely.</p>

Scratch example


````php
<?php
$site_name = 'My Practice Site';   // a variable starts with $
$year      = 2026;                  // a number: no quotes
$is_live   = false;                 // a boolean: true or false

// Single quotes: text is taken literally.
$single = 'Welcome to $site_name';  // prints: Welcome to $site_name

// Double quotes: variables are replaced.
$double = "Welcome to $site_name";  // prints: Welcome to My Practice Site

// The dot joins strings (concatenation).
$line = 'Copyright ' . $year . ' ' . $site_name;

echo $line;
````


<ul>
<li>Every statement ends with a semicolon. A missing one is the most common beginner error.</li>
<li>Prefer <strong>single quotes</strong> unless you need a variable inside the string. WordPress coding standards do the same.</li>
<li>A file that contains only PHP omits the closing <code>?&gt;</code>. This avoids stray whitespace being sent too early.</li>
<li><code>echo</code> prints a value. In templates you will often see the short form <code>&lt;?php echo ...; ?&gt;</code> written on one line inside HTML.</li>
</ul>

## 2 Arrays: indexed and associative

<p>An array holds many values in one variable. WordPress uses arrays everywhere: <code>WP_Query</code> arguments, menu settings, and theme options are all arrays.</p>

Scratch example


````php
<?php
// Indexed array: values are numbered from 0.
$colors = array( 'red', 'green', 'blue' );
echo $colors[0];          // red
$colors[] = 'orange';     // add to the end

// Associative array: values have names (keys).
$person = array(
	'name' => 'Asha',
	'role' => 'Developer',
	'age'  => 29,
);
echo $person['role'];     // Developer

// Arrays can contain arrays.
$team = array(
	array( 'name' => 'Asha', 'role' => 'Developer' ),
	array( 'name' => 'Ben',  'role' => 'Designer' ),
);
echo count( $team );      // 2
echo isset( $person['phone'] ) ? 'has phone' : 'no phone';
````


<blockquote>

<p><strong>Style note</strong> WordPress coding standards use the long <code>array( ... )</code> form, tabs for indentation, spaces inside parentheses, and align the <code>=&gt;</code> arrows. Modern PHP also allows <code>[ ... ]</code>; both work, but stay consistent with the file you are in.</p></blockquote>

<p>Reading a key that does not exist gives a <em>Warning: Undefined array key</em>. Guard with <code>isset()</code> or <code>empty()</code>, or provide a default with the null-coalescing operator: <code>$phone = $person['phone'] ?? 'n/a';</code>.</p>

## 3 Functions, conditionals, and loops

<p>A <strong>function</strong> is a named, reusable block. Give functions a unique prefix (for example <code>mytheme_</code>), because every function name in WordPress, every plugin, and every theme shares one global namespace. Two functions with the same name cause a fatal error.</p>

Scratch example


````php
<?php
function mytheme_greeting( $name, $greeting = 'Hello' ) {
	return $greeting . ', ' . $name . '!';
}

echo mytheme_greeting( 'Asha' );             // Hello, Asha!
echo mytheme_greeting( 'Ben', 'Welcome' );   // Welcome, Ben!

// Conditionals
$count = 3;
if ( $count > 5 ) {
	echo 'Many';
} elseif ( $count > 0 ) {
	echo 'Some';
} else {
	echo 'None';
}

// Comparison: use === (same value AND type) rather than ==.
// Logic: && (and), || (or), ! (not).

// Loops
foreach ( $team as $member ) {
	echo $member['name'];
}

for ( $i = 1; $i <= 3; $i++ ) {
	echo $i;
}
````


<ul>
<li><code>return</code> gives a value back; <code>echo</code> prints it. Functions that start with <code>get_</code> in WordPress return a value; functions that start with <code>the_</code> print it. This pattern appears all week.</li>
<li><code>foreach</code> is the loop you will use most: it visits every item of an array.</li>
<li>WordPress also provides conditional <em>tags</em> such as <code>is_front_page()</code>, <code>is_single()</code>, <code>is_page()</code>, and <code>is_home()</code> that return true or false.</li>
</ul>

## 4 Mixing PHP with HTML

<p>In templates, close the PHP tag, write plain HTML, and reopen PHP when you need a value. WordPress templates use the <em>alternative syntax</em> (<code>if: ... endif;</code>, <code>foreach: ... endforeach;</code>) because it is easier to read among HTML than a pile of closing braces.</p>

Template-style example


````php
<?php
$team = array(
	array( 'name' => 'Asha', 'role' => 'Developer' ),
	array( 'name' => 'Ben',  'role' => 'Designer' ),
);
?>
<?php if ( ! empty( $team ) ) : ?>
	<ul class="team">
		<?php foreach ( $team as $member ) : ?>
			<li>
				<strong><?php echo esc_html( $member['name'] ); ?></strong>
				<?php echo esc_html( $member['role'] ); ?>
			</li>
		<?php endforeach; ?>
	</ul>
<?php else : ?>
	<p>No team members yet.</p>
<?php endif; ?>
````


<p>Notice the pattern: <em>logic</em> (build the data) at the top, <em>markup</em> (print the data) below, with every printed value escaped.</p>

## 5 include and require

<p>Large files are split into smaller ones, and one file loads another with <code>include</code> or <code>require</code>.</p>

<table>
<thead><tr><th>Statement</th><th>If the file is missing</th><th>Use it for</th></tr></thead>
<tbody>
<tr><td><code>require</code></td><td>Fatal error: script stops</td><td>Code the site cannot work without</td></tr>
<tr><td><code>require_once</code></td><td>Fatal error; loads the file only once</td><td>Function and class files (the safe default)</td></tr>
<tr><td><code>include</code> / <code>include_once</code></td><td>Warning: script continues</td><td>Optional output</td></tr>
</tbody>
</table>

functions.php


````php
<?php
// Build absolute paths with WordPress helpers, never with "../".
require_once get_theme_file_path( 'inc/template-functions.php' );
````


<p><code>get_theme_file_path()</code> returns a filesystem path and <code>get_theme_file_uri()</code> returns a URL. In templates you will rarely call <code>include</code> directly; WordPress gives you <code>get_header()</code>, <code>get_footer()</code>, and <code>get_template_part()</code> (Lesson 7), which are safer wrappers.</p>

## 6 Escaping output and reading errors

<p>The golden rule of WordPress security: <strong>sanitise or validate input when it arrives, and escape output when it leaves.</strong> Escaping converts characters that could be interpreted as code into harmless text. Use the function that matches the <em>context</em> where the value is printed:</p>

<table>
<thead><tr><th>Function</th><th>Use it when printing…</th><th>Example</th></tr></thead>
<tbody>
<tr><td><code>esc_html()</code></td><td>Plain text inside an HTML element</td><td><code>&lt;h2&gt;&lt;?php echo esc_html( $title ); ?&gt;&lt;/h2&gt;</code></td></tr>
<tr><td><code>esc_attr()</code></td><td>A value inside an HTML attribute</td><td><code>&lt;div class="&lt;?php echo esc_attr( $class ); ?&gt;"&gt;</code></td></tr>
<tr><td><code>esc_url()</code></td><td>A URL in <code>href</code> or <code>src</code></td><td><code>&lt;a href="&lt;?php echo esc_url( $link ); ?&gt;"&gt;</code></td></tr>
<tr><td><code>wp_kses_post()</code></td><td>Rich HTML that may contain safe post tags (p, a, strong, ...)</td><td><code>echo wp_kses_post( $intro_html );</code></td></tr>
</tbody>
</table>

<p>For text that must also be translatable, use <code>esc_html__( 'Text', 'text-domain' )</code> (returns) or <code>esc_html_e( 'Text', 'text-domain' )</code> (prints). For <em>input</em>, use <code>sanitize_text_field()</code> for single-line text, <code>absint()</code> for positive whole numbers, and <code>sanitize_email()</code> for emails. Many template tags such as <code>the_permalink()</code> and <code>the_content()</code> are already safe to echo, but a value you build yourself is not.</p>

<blockquote>

<p><strong>Rule</strong> If you wrote <code>echo $something;</code> and <code>$something</code> did not come from a function that already escapes it, stop and wrap it in the right <code>esc_*</code> function.</p></blockquote>

<h4>Reading errors</h4>

<p>With the Module 1 debug constants on, PHP messages go to <code>wp-content/debug.log</code>. They look like this:</p>

wp-content/debug.log


````json
[12-Oct-2026 09:14:02 UTC] PHP Parse error: syntax error, unexpected token "}" in .../hello.php on line 14
[12-Oct-2026 09:14:40 UTC] PHP Warning: Undefined variable $titel in .../single.php on line 8
[12-Oct-2026 09:15:11 UTC] PHP Fatal error: Uncaught Error: Call to undefined function mytheme_greting() in .../functions.php:21
````


<ul>
<li><strong>Parse error:</strong> a typo in the syntax (missing <code>;</code>, <code>)</code>, <code>}</code>, or quote). Look at the reported line <em>and the line above it</em>.</li>
<li><strong>Warning / Notice / Deprecated:</strong> the page still loads but something is wrong, such as an undefined variable or array key. Fix them all.</li>
<li><strong>Fatal error:</strong> execution stops (white screen or a critical error message). Read the function name and file path first.</li>
</ul>

## 7 A safe place to practise: a scratch plugin

<p>Practise in a plugin so the code is independent of any theme. This one prints the output at the bottom of the page, and only for logged-in administrators, so visitors never see experiments.</p>

wp-content/plugins/php-practice/php-practice.php


````php
<?php
/**
 * Plugin Name: PHP Practice
 * Description: Scratch space for Lesson 6 exercises. Delete when finished.
 * Version:     0.1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function phpprac_output() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return; // Only admins see the experiments.
	}

	$team = array(
		array( 'name' => 'Asha', 'role' => 'Developer' ),
		array( 'name' => 'Ben',  'role' => 'Designer' ),
	);

	echo '<ul>';
	foreach ( $team as $member ) {
		echo '<li>' . esc_html( $member['name'] . ' - ' . $member['role'] ) . '</li>';
	}
	echo '</ul>';
}
add_action( 'wp_footer', 'phpprac_output' );
````


<p>Keep adding snippets to <code>phpprac_output()</code>, reload the front end, and watch the log.</p>

## Hands-on tasks

<ul>
<li>
Create the <code>php-practice</code> plugin, activate it, and confirm the team list appears in the footer for an administrator.
</li>
<li>
Add a variable, a string join with the dot operator, and an <code>if / elseif / else</code> that prints a different message depending on a number.
</li>
<li>
Build an associative array of three of your favourite films (title, year, link) and print it as an HTML list using <code>foreach</code>, escaping the title with <code>esc_html()</code> and the link with <code>esc_url()</code>.
</li>
<li>
Write a function <code>phpprac_badge( $text, $class )</code> that returns a <code>&lt;span&gt;</code> with an escaped class attribute and escaped text; call it three times.
</li>
<li>
Cause a parse error, an undefined variable warning, and an undefined function fatal error on purpose. For each, find the message in <code>debug.log</code>, fix it, and write down how you recognised it.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Echoing raw values.</b> <code>echo $_GET['q'];</code> or <code>echo $title;</code> without escaping is how cross-site scripting (XSS) bugs begin. Escape every time.</li>
<li><b>Using = instead of === in a condition.</b> <code>if ( $a = 5 )</code> assigns instead of comparing and is always true. Use <code>===</code>.</li>
<li><b>Generic function names.</b> A function called <code>get_title()</code> or <code>setup()</code> may collide with another plugin. Prefix everything with your theme or plugin slug.</li>
</ul>

## Self-check

<details><summary>What is the difference between echo and return?</summary>
<code>echo</code> prints a value to the page immediately. <code>return</code> hands a value back to the code that called the function so it can be stored, changed, or printed later.
</details>

<details><summary>Which escaping function do you use for a URL inside an href?</summary>
<code>esc_url()</code>. Use <code>esc_html()</code> for text between tags and <code>esc_attr()</code> for other attribute values.
</details>

<details><summary>What does a "Parse error" usually mean and where do you look?</summary>
A syntax mistake such as a missing semicolon, bracket, or quote. Check the reported line number and the line just above it.
</details>

Mark Lesson 6 complete
