---
title: "The PHP you need for themes"
description: "Learn the small part of PHP that theme templates use every day, with Harbor data as examples."
order: 2
section: "Phase 0: WordPress under the hood"
minutes: 12
level: "Beginner"
---

<em>50 min &middot; Learn</em> <b>PHP basics</b> Variables, arrays, conditions, loops, functions, templates.

<em>45 min &middot; Guided</em> <b>A practice page</b> Print a trainer and a schedule from arrays.

<em>40 min &middot; Alone</em> <b>Break it and fix it</b> Cause errors on purpose and read them.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> A trainer list with four bugs.

<strong>You know this from HTML, CSS and JS</strong>

<p>If you write JavaScript, you know everything in this lesson under other names. A PHP variable starts with <code>$</code>. Strings are joined with a dot where JS uses <code>+</code>. An associative array is a JS object literal. <code>foreach</code> is <code>for...of</code>. The real difference is where it runs: PHP runs on the server and only its output reaches the browser, so you debug with a log file and not with the console. If you have not written JavaScript, take this lesson in two sittings.</p>

<strong>You know this from Elementor</strong>

<p>In Elementor you set a widget's options in the panel: a heading text, a "show" switch, a list of items in a repeater control (for example the items of an Icon List). PHP works with the same ideas in code: a text is a <strong>string</strong>, a switch is a <strong>boolean</strong> (true or false), and a list of items is an <strong>array</strong>. The "show when" conditions you know from Elementor Pro's display conditions become <code>if</code> statements.</p>

## Learn

## 1 Variables, strings and arrays

<p>A <strong>variable</strong> stores a value and starts with <code>$</code>. A <strong>string</strong> is text in quotes. You join strings with a dot <code>.</code>, which is called <strong>concatenation</strong>. An <strong>array</strong> is a list of values. An <strong>associative array</strong> is a list where each value has a name (a <strong>key</strong>), like the fields of a form.</p>

wp-content/themes/harbor/page-php-practice.php


````php
<?php
$gym_name = 'Harbor Fitness';           // string
$founded  = 2015;                       // integer (whole number)
$is_open  = true;                       // boolean
$greeting = 'Welcome to ' . $gym_name;  // concatenation

// An associative array: one trainer.
$trainer = array(
	'title'               => 'Maya Lopez',
	'trainer_role'        => 'Head coach',
	'trainer_years'       => 8,
	'trainer_specialties' => array( 'strength', 'mobility' ),
);

echo esc_html( $trainer['title'] );                  // Maya Lopez
echo esc_html( $trainer['trainer_specialties'][0] ); // strength

// A list of associative arrays: a weekly schedule.
$schedule = array(
	array( 'schedule_day' => 'mon', 'schedule_start' => '07:00', 'schedule_room' => 'Studio 1' ),
	array( 'schedule_day' => 'wed', 'schedule_start' => '18:30', 'schedule_room' => 'Studio 2' ),
);
````


<p><code>$trainer['title']</code> reads the value with the key <code>title</code>. <code>[0]</code> reads the first item of a plain list, because counting starts at 0. Look closely at <code>$schedule</code>: it is a list of rows, and each row has the same keys. In Phase 2, an ACF repeater field returns exactly this shape. Learning arrays now is learning how to read ACF data.</p>

<p><code>echo</code> prints a value into the page. Every value printed into HTML goes through an escaping function such as <code>esc_html()</code>, even when you typed the value yourself. It is a habit, and habits protect you when the value later comes from a field that a user filled in.</p>

## 2 Conditions, empty checks and loops

<p><code>if</code> runs code only when a condition is true. <code>empty()</code> is true when a value is missing, an empty string, an empty array, <code>0</code>, <code>'0'</code>, <code>false</code> or <code>null</code>. <code>! empty()</code> means "has a value". <code>foreach</code> runs the same code once for each item of an array.</p>

wp-content/themes/harbor/page-php-practice.php


````php
<?php
if ( ! empty( $trainer['trainer_role'] ) ) {
	echo '<p>' . esc_html( $trainer['trainer_role'] ) . '</p>';
} else {
	echo '<p>Role coming soon</p>';
}

// Comparison uses == or ===. A single = assigns a value.
if ( $trainer['trainer_years'] >= 5 ) {
	echo '<p>Senior trainer</p>';
}

if ( ! empty( $schedule ) ) {
	echo '<ul>';
	foreach ( $schedule as $row ) {
		echo '<li>' . esc_html( $row['schedule_day'] . ' ' . $row['schedule_start'] . ', ' . $row['schedule_room'] ) . '</li>';
	}
	echo '</ul>';
}
````


<p><strong>What this prints.</strong> The role, the "Senior trainer" line and the schedule list for Maya Lopez, from the arrays in section 1, inside the page's wrap. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<p>Head coach</p>
	<p>Senior trainer</p>
	<ul>
		<li>mon 07:00, Studio 1</li>
		<li>wed 18:30, Studio 2</li>
	</ul>
</div>
````



````text
.wrap {
	padding: 24px 0;
}

p {
	margin: 0 0 8px;
}

ul {
	margin: 16px 0 0;
	padding-left: 20px;
	color: var(--muted);
}
````


<p>Inside the <code>foreach</code>, <code>$row</code> holds one schedule row at a time. The empty check before the loop avoids printing an empty <code>&lt;ul&gt;</code> when there is no schedule. Be careful with <code>empty()</code> and numbers: a trainer with <code>0</code> years counts as empty. When 0 is a valid value, check with <code>isset()</code> or <code>'' !== $value</code> instead.</p>

## 3 Functions: parameters, return and echo

<p>A <strong>function</strong> is named, reusable code. <strong>Parameters</strong> are the values you pass in. A function can <strong>return</strong> a value (give it back to the caller) or <strong>echo</strong> it (print it immediately). WordPress uses both styles: <code>get_the_title()</code> returns, <code>the_title()</code> echoes. ACF follows the same pattern with <code>get_field()</code> and <code>the_field()</code>.</p>

wp-content/themes/harbor/functions.php


````php
/**
 * Turn a day code into a label. Returns the label, does not print it.
 *
 * @param string $day Day code such as 'mon'.
 * @return string
 */
function harbor_day_label( $day ) {
	$labels = array(
		'mon' => __( 'Monday', 'harbor' ),
		'tue' => __( 'Tuesday', 'harbor' ),
		'wed' => __( 'Wednesday', 'harbor' ),
		'thu' => __( 'Thursday', 'harbor' ),
		'fri' => __( 'Friday', 'harbor' ),
		'sat' => __( 'Saturday', 'harbor' ),
		'sun' => __( 'Sunday', 'harbor' ),
	);
	if ( isset( $labels[ $day ] ) ) {
		return $labels[ $day ];
	}
	return $day;
}
````


<p>Line by line: the comment above the function documents what it takes and returns. <code>$labels</code> maps day codes to readable names. <code>__()</code> marks a string as translatable with the text domain <code>harbor</code>. <code>isset()</code> checks that the key exists, so an unknown code does not cause a warning; the function then returns the code unchanged. Because it returns, you decide where and how to print it: <code>echo esc_html( harbor_day_label( 'mon' ) );</code>. Every Harbor function starts with <code>harbor_</code> so it cannot clash with a plugin function of the same name.</p>

## 4 PHP inside HTML, and reading errors

<p>Templates mix HTML and PHP. <code>&lt;?php</code> opens PHP, <code>?&gt;</code> closes it and goes back to HTML. In templates, WordPress code uses the <strong>alternative syntax</strong>: <code>if ( ... ) :</code> with <code>endif;</code> and <code>foreach ( ... ) :</code> with <code>endforeach;</code>. It is easier to read than curly braces when there is a lot of HTML in between.</p>

wp-content/themes/harbor/page-php-practice.php


````php
<?php if ( ! empty( $schedule ) ) : ?>
	<table class="schedule">
		<?php foreach ( $schedule as $row ) : ?>
			<tr>
				<td><?php echo esc_html( harbor_day_label( $row['schedule_day'] ) ); ?></td>
				<td><?php echo esc_html( $row['schedule_start'] ); ?></td>
				<td><?php echo esc_html( $row['schedule_room'] ); ?></td>
			</tr>
		<?php endforeach; ?>
	</table>
<?php endif; ?>

<?php
// Debugging: look inside a variable.
var_dump( $trainer );                          // prints type and value in the page
error_log( print_r( $schedule, true ) );       // writes it to wp-content/debug.log
````


<p><strong>What this prints.</strong> The two schedule rows as a table, with the day codes turned into labels by <code>harbor_day_label()</code>; the <code>var_dump()</code> debug output is left out. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<table class="schedule">
		<tr>
			<td>Monday</td>
			<td>07:00</td>
			<td>Studio 1</td>
		</tr>
		<tr>
			<td>Wednesday</td>
			<td>18:30</td>
			<td>Studio 2</td>
		</tr>
	</table>
</div>
````



````text
.wrap {
	padding: 24px 0;
}

.schedule {
	width: 100%;
	border-collapse: collapse;
}

.schedule td {
	padding: 10px 12px;
	border-bottom: 1px solid #e3e8ee;
}

/* The day stands out; time and room are quieter */
.schedule td:first-child {
	font-weight: 700;
}

.schedule td:last-child {
	color: var(--muted);
}
````


<p><code>var_dump()</code> shows the type and value of anything; it is quick but prints into the page, so remove it afterwards. <code>error_log( print_r( $value, true ) )</code> writes the same information to <code>debug.log</code> without touching the page. You will use both constantly when a field "returns nothing".</p>

<p>A PHP error message has four parts: the <strong>type</strong>, the <strong>message</strong>, the <strong>file</strong> and the <strong>line</strong>.</p>

<table>
<thead><tr><th>Message (shortened)</th><th>What it means</th></tr></thead>
<tbody>
<tr><td><code>PHP Parse error: syntax error, unexpected ... on line 14</code></td><td>The code cannot be read: a missing <code>;</code>, bracket or quote. The real mistake is often on the line <em>before</em> the reported one.</td></tr>
<tr><td><code>PHP Warning: Undefined array key "trainer_role"</code></td><td>You read a key that does not exist in the array. Check with <code>isset()</code> or <code>empty()</code> first.</td></tr>
<tr><td><code>PHP Fatal error: Uncaught Error: Call to undefined function harbor_day_lable()</code></td><td>A typo in a function name, or the file that defines it is not loaded. The page stops at this point.</td></tr>
<tr><td><code>PHP Fatal error: Cannot redeclare harbor_day_label()</code></td><td>The same function is defined twice, for example pasted into two files.</td></tr>
</tbody>
</table>

## Build it on Harbor Fitness

<ol>
<li>In the admin, go to <strong>Pages &rsaquo; Add New</strong>, create a page titled <strong>PHP practice</strong> and publish it. Its slug is <code>php-practice</code>.</li>
<li>Create <code>wp-content/themes/harbor/page-php-practice.php</code>. Thanks to the template hierarchy (<code>page-{slug}.php</code>), WordPress uses it only for that page. Start with this skeleton. It shows where PHP is open and where the file is back in HTML:
wp-content/themes/harbor/page-php-practice.php (skeleton)

````php
<?php get_header(); ?>
<div class="wrap">
	<?php
	// Steps 3 and 4: the arrays, then your echo lines, go here (PHP is open).
	?>
	<!-- Step 6: the schedule table from Learn 4 goes here (HTML). -->
</div>
<?php get_footer();
````

Each code sample in this lesson starts with <code>&lt;?php</code> only to show that it is PHP. Do not repeat <code>&lt;?php</code> when you are already inside a PHP block: that causes a parse error.</li>
<li>Inside the wrap, add the <code>$trainer</code> and <code>$schedule</code> arrays from Learn 1. Print the trainer name in an <code>&lt;h1&gt;</code> and the role in a <code>&lt;p&gt;</code>, both with <code>esc_html()</code>.</li>
<li>Print the specialties as a list with <code>foreach</code>, inside an <code>if ( ! empty( ... ) )</code> check.</li>
<li>Add <code>harbor_day_label()</code> from Learn 3 to the end of <code>functions.php</code>.</li>
<li>Print the schedule as a table using the alternative syntax from Learn 4. Open the PHP practice page: you should see "Monday", "07:00", "Studio 1" and the Wednesday row.</li>
<li>Add <code>error_log( print_r( $schedule, true ) );</code> once, reload, and read the array in <code>debug.log</code>. Then remove the line.</li>
</ol>

<p><strong>On your own:</strong> add a fifth trainer key <code>trainer_featured</code> (true or false) and print a "Featured" label only when it is true. Then break your code on purpose three times: remove a <code>;</code>, misspell <code>harbor_day_label</code> in the template, and read a key that does not exist. Read each message in <code>debug.log</code> and fix it from the file name and line number alone. Delete the practice page and template when you finish.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>I have a PHP array of trainers with title, trainer_role, trainer_specialties and trainer_featured. Write a template that lists them and adds a "Featured" badge for featured trainers.</p>

AI answer


````php
<?php
function harbor_badge( $trainer ) {
	if ( $trainer['trainer_featured'] = true ) {
		echo '<span class="badge">Featured</span>';
	}
}

foreach ( $trainers as $trainer ) {
	echo '<div class="trainer">';
	echo '<h3>' . $trainer['title'] . harbor_badge( $trainer ) . '</h3>';
	echo '<p>' . $trainer['trainer_role'] . '</p>';
	echo '<p>' . implode( ', ', $trainer['trainer_specialties'] ) . '</p>';
	echo '</div>';
}
````


<details><summary>Show the problems (4)</summary>

<ol>
<li><strong>Assignment instead of comparison.</strong> <code>$trainer['trainer_featured'] = true</code> sets the value to true, and the condition is then always true. Every trainer gets the badge. It should be <code>! empty( $trainer['trainer_featured'] )</code> (or <code>true === ...</code>).</li>
<li><strong>The function echoes instead of returning.</strong> <code>harbor_badge()</code> prints the badge at the moment PHP builds the string, so the badge appears before the <code>&lt;h3&gt;</code>, not inside it. A function used inside concatenation must <code>return</code> a string.</li>
<li><strong>No escaping.</strong> The title, role and specialties are printed raw. If any value contains <code>&lt;</code> or a script, it becomes part of the HTML. Wrap every value in <code>esc_html()</code>.</li>
<li><strong>No empty checks.</strong> If a trainer has no specialties, <code>$trainer['trainer_specialties']</code> is missing or empty: PHP warns about an undefined key, and <code>implode()</code> on <code>null</code> throws a fatal error in PHP 8. The loop also runs on <code>$trainers</code> without checking that it exists.</li>
</ol>

<p><strong>Fixed version:</strong> </p>
corrected

````php
<?php
function harbor_badge( $trainer ) {
	if ( ! empty( $trainer['trainer_featured'] ) ) {
		return '<span class="badge">' . esc_html__( 'Featured', 'harbor' ) . '</span>';
	}
	return '';
}

if ( ! empty( $trainers ) ) :
	foreach ( $trainers as $trainer ) : ?>
		<div class="trainer">
			<h3><?php echo esc_html( $trainer['title'] ); ?> <?php echo harbor_badge( $trainer ); // Escaped inside the function. ?></h3>
			<?php if ( ! empty( $trainer['trainer_role'] ) ) : ?>
				<p><?php echo esc_html( $trainer['trainer_role'] ); ?></p>
			<?php endif; ?>
			<?php if ( ! empty( $trainer['trainer_specialties'] ) ) : ?>
				<p><?php echo esc_html( implode( ', ', $trainer['trainer_specialties'] ) ); ?></p>
			<?php endif; ?>
		</div>
	<?php endforeach;
endif;
````

</details>

## Common mistakes

<ul>
<li><b>Using <code>=</code> in a condition.</b> One equals sign assigns. Use <code>===</code> to compare value and type, or <code>empty()</code> for "has a value".</li>
<li><b>Echoing an array.</b> <code>echo $trainer['trainer_specialties'];</code> prints the word "Array" and a warning. Loop over it or join it with <code>implode()</code>.</li>
<li><b>Trusting <code>empty()</code> with numbers.</b> <code>0</code> and <code>'0'</code> are empty. A class with a price of 0 or a trainer with 0 years would be hidden.</li>
<li><b>Forgetting a closing tag in alternative syntax.</b> Every <code>if ( ) :</code> needs <code>endif;</code> and every <code>foreach ( ) :</code> needs <code>endforeach;</code>, otherwise you get a parse error at the end of the file.</li>
</ul>

## Self-check

<details><summary>What is the difference between <code>get_the_title()</code> and <code>the_title()</code>?</summary>
<code>get_the_title()</code> returns the title so you can store, test or escape it. <code>the_title()</code> prints it directly. The same pattern applies to ACF's <code>get_field()</code> and <code>the_field()</code>; in this course you use the <code>get_</code> version and escape it yourself.
</details>

<details><summary>How do you read the room of the second schedule row in <code>$schedule</code>?</summary>
<code>$schedule[1]['schedule_room']</code>. <code>[1]</code> selects the second row (counting starts at 0) and <code>['schedule_room']</code> selects the key in that row.
</details>

<details><summary>A parse error says line 22, but line 22 looks correct. Where do you look?</summary>
At the lines just before it. A missing semicolon, quote or bracket on line 20 or 21 is only noticed when PHP reaches line 22.
</details>

<details><summary>Why does the course prefix every function with <code>harbor_</code>?</summary>
All themes and plugins share one global set of function names. If a plugin also defines <code>day_label()</code>, PHP stops with "Cannot redeclare". A unique prefix avoids the clash.
</details>

## Tasks

<ul>
<li>
The PHP practice page prints a trainer, its specialties and a schedule table from arrays, all escaped.
</li>
<li>
<code>harbor_day_label()</code> is in <code>functions.php</code> and returns a label for an unknown code without a warning.
</li>
<li>
You caused and fixed a parse error, an undefined function error and an undefined key warning using only <code>debug.log</code>.
</li>
<li>
You used <code>var_dump()</code> and <code>error_log( print_r( ..., true ) )</code> at least once each.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can write a <code>foreach</code> over a list of associative arrays with an empty check and escaping, without looking, and you can explain return versus echo with an example.</p></blockquote>

I finished Lesson 2
