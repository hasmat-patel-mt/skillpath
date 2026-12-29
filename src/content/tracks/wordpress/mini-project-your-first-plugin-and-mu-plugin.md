---
title: "Mini-project: your first plugin and mu-plugin"
description: "Put everything together by building two tiny pieces of site-specific code and a folder map from memory."
order: 5
section: "Module 1: Core, folder structure, and the database"
minutes: 10
level: "Beginner"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Read the code</b> Understand each line before typing.

<em>Hour 2 · Guided</em> <b>Build plugin</b> Create and activate hello-dev.

<em>Hour 3 · Build alone</em> <b>mu-plugin + map</b> Write the mu-plugin without copying.

<em>Hour 4 · Review</em> <b>Test &amp; explain</b> Explain each folder aloud.

## Senior HTML developer fast-track

<p>Lesson 5 shares <strong>Day 3</strong> of the 30-day plan with Lesson 6. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Project setup and file creation.</p>

<strong>Spend your time on</strong> 

<p>Your first contact with hooks. Everything in WordPress is 'attach your function to a named moment'.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Script tag before closing body</td><td>The wp_footer hook</td></tr><tr><td>addEventListener('click', fn)</td><td>add_action('hook_name', 'fn')</td></tr><tr><td>Feature flags / env checks</td><td>Constants in wp-config.php read from a mu-plugin</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Add a mu-plugin feature controlled by a constant (for example SHOW_STAGING_BANNER) so staging and production behave differently.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=create+first+wordpress+plugin+from+scratch">Create your first WordPress plugin</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+mu-plugin+tutorial">What is a must-use plugin</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+hooks+tutorial+beginners">WordPress hooks for beginners</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll build

## 1 A plugin that prints a footer message

<p>Create the folder <code>wp-content/plugins/hello-dev/</code> and a file <code>hello-dev.php</code>:</p>

wp-content/plugins/hello-dev/hello-dev.php


````php
<?php
/**
 * Plugin Name: Hello Dev
 * Description: Prints a message in the site footer.
 * Version:     0.1.0
 * Author:      Your Name
 * Text Domain: hello-dev
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function hello_dev_footer_message() {
	echo '<p class="hello-dev">' . esc_html__( 'Hello from my first plugin!', 'hello-dev' ) . '</p>';
}
add_action( 'wp_footer', 'hello_dev_footer_message' );
````


<p>Activate it, then view the site's front end and scroll to the bottom. Line by line: the header comment registers the plugin, the <code>ABSPATH</code> check protects it, the function creates the output (escaped with <code>esc_html__</code>), and <code>add_action</code> tells WordPress “run my function at the <code>wp_footer</code> moment”. You will study hooks properly in Module 2.</p>

## 2 A must-use plugin that adds an admin notice

<p>Write this one yourself first, using the plugin as a guide, then compare:</p>

wp-content/mu-plugins/site-notes.php


````php
<?php
/**
 * Plugin Name: Site Notes (MU)
 * Description: Always-on notes for this site.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_notices', function () {
	echo '<div class="notice notice-info"><p>'
		. esc_html( 'This notice comes from a must-use plugin.' )
		. '</p></div>';
} );
````


<p>Open the dashboard: the notice appears with no activation step. Then visit Plugins → <strong>Must-Use</strong> to see it listed (and notice there is no Deactivate link).</p>

## 3 Draw your site map from memory

<p>On a blank page (no notes) draw: the site root with every file you know, the contents of <code>wp-content</code>, where your two new files live, and the request lifecycle in 6 steps. Then compare with the overview page and fix gaps.</p>

## 4 Stretch goals (optional)

<ul>
<li>Change the plugin so the message only shows on the front page (hint: the conditional <code>is_front_page()</code>).</li>
<li>Add a second function that logs a line to <code>debug.log</code> using <code>error_log()</code>.</li>
<li>Find the two files you created in Query Monitor → Hooks &amp; Actions.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Create and activate <code>hello-dev</code>; the footer message shows on the front end.
</li>
<li>
Create the mu-plugin; the admin notice shows without activation.
</li>
<li>
No PHP errors appear in <code>debug.log</code>.
</li>
<li>
Folder map drawn from memory and compared with the overview.
</li>
<li>
Explain aloud (or in writing) why neither file edits core.
</li>
</ul>

## Debug it

Find the cause before you open the answer.

**What you see:** The page dies with “Too few arguments to function acme_add_tax()”.

````php
add_filter( 'acme_price', 'acme_add_tax', 10 );
function acme_add_tax( $price, $rate ) {
	return $price * ( 1 + $rate );
}
````

<details><summary>Show the fix</summary>

WordPress passes one argument unless the fourth parameter of `add_filter` says otherwise.

````php
add_filter( 'acme_price', 'acme_add_tax', 10, 2 ); // 2: pass both arguments
function acme_add_tax( $price, $rate ) {
	return $price * ( 1 + $rate );
}
````

</details>

## Common mistakes

<ul>
<li><b>White screen after saving.</b> Usually a missing semicolon or bracket. Check <code>debug.log</code> for the exact line.</li>
<li><b>Plugin not listed.</b> The header comment is missing <code>Plugin Name:</code> or the file is not inside <code>plugins/</code>.</li>
<li><b>mu-plugin in a subfolder.</b> Only files directly in <code>mu-plugins/</code> load automatically.</li>
</ul>

## Self-check

<details><summary>Why did you use esc_html__ instead of echo on a plain string?</summary>
Escaping at output is a security habit: it ensures text cannot be treated as HTML. The double-underscore variant also makes the string translatable.
</details>

<details><summary>Why is the notice better in a mu-plugin than in a theme?</summary>
It is site-specific and should keep working even if the theme changes or is deactivated.
</details>

Mark Lesson 5 complete
