---
title: "Repeater: the class schedule"
description: "Store a weekly schedule as rows of sub fields and print it as a sorted table on each class page."
order: 11
section: "Phase 2: Repeater, options and flexible content"
minutes: 19
level: "Intermediate"
---

<em>35 min &middot; Learn</em> <b>Rows of sub fields</b> The repeater, the two ways to read it, and how it is stored.

<em>55 min &middot; Guided</em> <b>Build the schedule</b> Field group, table on the class page, sorting by weekday.

<em>40 min &middot; Alone</em> <b>Schedule on the archive</b> A short "next sessions" line on each class card.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Find the bugs in an AI schedule loop.

<strong>You know this from HTML, CSS and JS</strong>

<p>A repeater is a table whose rows the editor adds. In static HTML you would copy a <code>&lt;tr&gt;</code> or an <code>&lt;li&gt;</code> for each new row. Here you write the row markup once and loop over the rows, exactly like the Loop over posts.</p>

<strong>You know this from Elementor</strong>

<p>Open the <strong>Icon List</strong> widget in Elementor. Each list item has the same controls (icon, text, link) and you click "Add item" to get another one. Elementor calls that a repeater control. The ACF Repeater field is the same idea for your own content: you define the controls once (day, start time, room) and the editor adds as many rows as they need. The difference: in Elementor the design lives in the widget; here the design lives in your PHP template, so every class schedule looks the same.</p>

## Learn

## 1 What a repeater is

<p>A <strong>repeater</strong> is a field that contains other fields, called <strong>sub fields</strong>. One set of sub field values is a <strong>row</strong>. The editor can add, remove and drag rows. Harbor's schedule is one repeater, <code>class_schedule</code>, with three sub fields:</p>

<table>
<thead><tr><th>Sub field</th><th>Type</th><th>Settings</th></tr></thead>
<tbody>
<tr><td><code>schedule_day</code></td><td>Select</td><td>Choices <code>mon</code> to <code>sun</code>, return format Value, required</td></tr>
<tr><td><code>schedule_start</code></td><td>Time Picker</td><td>Display format and return format <code>H:i</code> (for example <code>18:30</code>), required</td></tr>
<tr><td><code>schedule_room</code></td><td>Text</td><td>Optional, for example "Studio 2"</td></tr>
</tbody>
</table>

<p>Since Lesson 9 the course keeps field groups as Local JSON. To get the fixed keys from the course spec, you can write the file yourself and then sync it. This is a short version; ACF fills in every other setting when you sync and save.</p>

wp-content/themes/harbor/acf-json/group_harbor_class_schedule.json


````json
{
	"key": "group_harbor_class_schedule",
	"title": "Class schedule",
	"fields": [
		{
			"key": "field_harbor_class_schedule",
			"label": "Weekly schedule",
			"name": "class_schedule",
			"type": "repeater",
			"layout": "table",
			"button_label": "Add session",
			"sub_fields": [
				{
					"key": "field_harbor_schedule_day",
					"label": "Day",
					"name": "schedule_day",
					"type": "select",
					"required": 1,
					"choices": {
						"mon": "Monday",
						"tue": "Tuesday",
						"wed": "Wednesday",
						"thu": "Thursday",
						"fri": "Friday",
						"sat": "Saturday",
						"sun": "Sunday"
					},
					"return_format": "value"
				},
				{
					"key": "field_harbor_schedule_start",
					"label": "Start time",
					"name": "schedule_start",
					"type": "time_picker",
					"required": 1,
					"display_format": "H:i",
					"return_format": "H:i"
				},
				{
					"key": "field_harbor_schedule_room",
					"label": "Room",
					"name": "schedule_room",
					"type": "text"
				}
			]
		}
	],
	"location": [
		[
			{
				"param": "post_type",
				"operator": "==",
				"value": "fitness_class"
			}
		]
	],
	"active": true
}
````


<p><code>"type": "repeater"</code> makes the field a repeater. <code>"sub_fields"</code> lists the fields inside each row. <code>"layout": "table"</code> shows rows as a compact table in the editor, which suits three short fields. <code>"button_label"</code> is the text on the add-row button. Repeaters also have Minimum Rows, Maximum Rows, a Collapsed setting (each row folds to show one sub field) and, since ACF 6.0, Pagination for very long lists in the admin.</p>

## 2 Two ways to read a repeater

<p><strong>The row loop.</strong> <code>have_rows( 'class_schedule' )</code> returns true while there is another row. <code>the_row()</code> moves to that row. Inside the loop, <code>get_sub_field( 'schedule_day' )</code> reads one sub field of the current row. This is the style the ACF docs use most.</p>

wp-content/themes/harbor/single-fitness_class.php (inside the Loop, after the trainers)


````php
<?php
$days = harbor_schedule_days();

if ( function_exists( 'have_rows' ) && have_rows( 'class_schedule' ) ) :
	?>
	<table class="class-schedule">
		<caption><?php esc_html_e( 'Weekly schedule', 'harbor' ); ?></caption>
		<thead>
			<tr>
				<th scope="col"><?php esc_html_e( 'Day', 'harbor' ); ?></th>
				<th scope="col"><?php esc_html_e( 'Start', 'harbor' ); ?></th>
				<th scope="col"><?php esc_html_e( 'Room', 'harbor' ); ?></th>
			</tr>
		</thead>
		<tbody>
			<?php
			while ( have_rows( 'class_schedule' ) ) :
				the_row();
				$day   = get_sub_field( 'schedule_day' );
				$start = get_sub_field( 'schedule_start' );
				$room  = get_sub_field( 'schedule_room' );
				?>
				<tr>
					<td><?php echo esc_html( isset( $days[ $day ] ) ? $days[ $day ] : $day ); ?></td>
					<td><?php echo esc_html( $start ); ?></td>
					<td><?php echo esc_html( $room ? $room : '-' ); ?></td>
				</tr>
			<?php endwhile; ?>
		</tbody>
	</table>
<?php else : ?>
	<p class="class-schedule-empty"><?php esc_html_e( 'No sessions scheduled yet. Check back soon.', 'harbor' ); ?></p>
<?php endif; ?>
````


<p>Line by line: <code>harbor_schedule_days()</code> (written below) gives a list like <code>'mon' =&gt; 'Monday'</code>, so the page shows "Monday" while the database keeps the short value. <code>function_exists( 'have_rows' )</code> keeps the page working if the engine is deactivated. The first <code>have_rows()</code> answers "is there at least one row?". The <code>while</code> calls it again for each row, and <code>the_row()</code> makes that row current. The <code>else</code> branch is the <strong>empty state</strong>: what visitors see when the editor has not added any rows yet. Every value goes through <code>esc_html()</code>.</p>

<p><strong>The array.</strong> <code>get_field( 'class_schedule' )</code> returns all rows at once as an array. Each row is an array keyed by sub field name: <code>array( array( 'schedule_day' =&gt; 'mon', 'schedule_start' =&gt; '07:00', 'schedule_room' =&gt; 'Studio 1' ), ... )</code>. When there are no rows it returns a falsy value, so check it before a <code>foreach</code>. Use the array when you need to change the rows before printing: sort, filter or count them.</p>

## 3 Sorting rows by weekday, and the row index

<p>Editors add rows in any order. The schedule should read Monday to Sunday, and earlier sessions first. PHP's <code>usort()</code> sorts an array with a comparison function you write. Put the helpers in <code>functions.php</code>, below the include loop.</p>

wp-content/themes/harbor/functions.php


````php
/**
 * Weekday values used by the schedule_day select, in week order.
 *
 * @return array Value => translated label.
 */
function harbor_schedule_days() {
	return array(
		'mon' => __( 'Monday', 'harbor' ),
		'tue' => __( 'Tuesday', 'harbor' ),
		'wed' => __( 'Wednesday', 'harbor' ),
		'thu' => __( 'Thursday', 'harbor' ),
		'fri' => __( 'Friday', 'harbor' ),
		'sat' => __( 'Saturday', 'harbor' ),
		'sun' => __( 'Sunday', 'harbor' ),
	);
}

/**
 * Schedule rows of a class, sorted by weekday, then start time.
 *
 * @param int|false $post_id Class ID, or false for the current post.
 * @return array Rows, or an empty array.
 */
function harbor_get_sorted_schedule( $post_id = false ) {
	if ( ! function_exists( 'get_field' ) ) {
		return array();
	}

	$rows = get_field( 'class_schedule', $post_id );
	if ( empty( $rows ) || ! is_array( $rows ) ) {
		return array();
	}

	// 'mon' => 0, 'tue' => 1 ... 'sun' => 6.
	$order = array_flip( array_keys( harbor_schedule_days() ) );

	usort(
		$rows,
		function ( $a, $b ) use ( $order ) {
			$day_a = isset( $order[ $a['schedule_day'] ] ) ? $order[ $a['schedule_day'] ] : 99;
			$day_b = isset( $order[ $b['schedule_day'] ] ) ? $order[ $b['schedule_day'] ] : 99;

			if ( $day_a !== $day_b ) {
				return $day_a - $day_b;
			}
			return strcmp( (string) $a['schedule_start'], (string) $b['schedule_start'] );
		}
	);

	return $rows;
}
````


<p><code>array_keys()</code> takes the values (<code>mon</code>, <code>tue</code> ...) and <code>array_flip()</code> turns them into a <strong>day order map</strong>: <code>'mon' =&gt; 0</code>, <code>'tue' =&gt; 1</code> and so on. The second argument of <code>usort()</code> is a function without a name (an anonymous function), written in place. <code>usort()</code> calls it with two rows, <code>$a</code> and <code>$b</code>. A PHP function cannot see variables from outside itself, so <code>use ( $order )</code> hands it a copy of <code>$order</code>. The comparison function returns a negative number when row <code>$a</code> should come first. Unknown days get 99 and go last. When two rows have the same day, <code>strcmp()</code> compares the times as text; this works because <code>H:i</code> always has two digits (<code>07:00</code> sorts before <code>18:30</code>). In the template, loop over <code>harbor_get_sorted_schedule()</code> with <code>foreach</code> instead of <code>have_rows()</code>.</p>

<p><strong>Row index.</strong> Inside a <code>have_rows()</code> loop, <code>get_row_index()</code> returns the position of the current row. The ACF docs say it starts at 1. Use it for things like "Session 2" labels or unique HTML ids. It tells you the order the editor saved, not the sorted order.</p>

<p><strong>Nested repeaters.</strong> A sub field can itself be a repeater (for example, a week with days, each with several sessions). You read it with a second <code>have_rows()</code> loop inside the first one, using the sub field name. Harbor does not need this; keep nesting to one level when you can, because the editor screen and the database both get harder to work with.</p>

## 4 How repeater data is stored, and why it matters

<p>A repeater is not saved as one value. Each sub field of each row becomes its own row in the <code>wp_postmeta</code> table. For a class with two sessions you get roughly this:</p>

<table>
<thead><tr><th>meta_key</th><th>meta_value</th></tr></thead>
<tbody>
<tr><td><code>class_schedule</code></td><td><code>2</code> (the number of rows)</td></tr>
<tr><td><code>_class_schedule</code></td><td><code>field_harbor_class_schedule</code> (the field key)</td></tr>
<tr><td><code>class_schedule_0_schedule_day</code></td><td><code>mon</code></td></tr>
<tr><td><code>class_schedule_0_schedule_start</code></td><td>the time of row 0</td></tr>
<tr><td><code>class_schedule_0_schedule_room</code></td><td><code>Studio 1</code></td></tr>
<tr><td><code>class_schedule_1_schedule_day</code></td><td><code>thu</code></td></tr>
<tr><td>...</td><td>each value also has a matching <code>_</code> key that stores its field key</td></tr>
</tbody>
</table>

<p>The pattern is <code>{repeater}_{row number from 0}_{sub field}</code>. Check it yourself in a database tool (Adminer or phpMyAdmin in your local WordPress app) after you save a class. Look at the exact time format stored there too; it can differ from the return format.</p>

<blockquote>

<p><strong>Why this matters for queries</strong> Because the day of row 0 and the day of row 1 have different meta keys, a simple <code>meta_query</code> for "classes on Monday" does not work: you would have to match <code>class_schedule_%_schedule_day</code> with a wildcard, which needs a filter on the SQL and is slow on large sites. Plan for this when you design fields: if you must query by a value, consider a separate simple field or a taxonomy. Lesson 20 returns to queries by field value.</p></blockquote>

## Build it on Harbor Fitness

<ol>
<li>Confirm the engine: <strong>Plugins</strong> shows ACF PRO or Secure Custom Fields active, and only one of them.</li>
<li>Create <code>acf-json/group_harbor_class_schedule.json</code> with the JSON above. Go to <strong>ACF &rsaquo; Field Groups</strong> (in SCF the menu is also labelled ACF). Open the <strong>Sync available</strong> view and sync "Class schedule". Open the group and press <strong>Save Changes</strong> once so ACF rewrites the file with all settings. If you do not see a sync option, build the same group by hand in <strong>ACF &rsaquo; Field Groups &rsaquo; Add New</strong>; only the keys will differ from the spec.</li>
<li>Edit a class in <strong>Classes</strong>. Add four sessions in a mixed order, for example Thursday 18:30, Monday 07:00, Monday 18:00, Saturday 09:00. Leave the room empty on one row. Update.</li>
<li>Add <code>harbor_schedule_days()</code> and <code>harbor_get_sorted_schedule()</code> to <code>functions.php</code>.</li>
<li>In <code>single-fitness_class.php</code>, add the table. Start with the <code>have_rows()</code> version above and view the class: rows appear in the order you entered them.</li>
<li>Switch the <code>tbody</code> to the sorted version: <code>$rows = harbor_get_sorted_schedule();</code>, then <code>foreach ( $rows as $row )</code> and read <code>$row['schedule_day']</code>, <code>$row['schedule_start']</code>, <code>$row['schedule_room']</code>. Wrap the whole table in <code>if ( $rows )</code> and keep the empty state in the <code>else</code>. The finished block looks like this. Reload: Monday 07:00, Monday 18:00, Thursday, Saturday.
wp-content/themes/harbor/single-fitness_class.php (sorted version)

````php
<?php
$days = harbor_schedule_days();
$rows = harbor_get_sorted_schedule();

if ( $rows ) :
	?>
	<table class="class-schedule">
		<caption><?php esc_html_e( 'Weekly schedule', 'harbor' ); ?></caption>
		<thead>
			<tr>
				<th scope="col"><?php esc_html_e( 'Day', 'harbor' ); ?></th>
				<th scope="col"><?php esc_html_e( 'Start', 'harbor' ); ?></th>
				<th scope="col"><?php esc_html_e( 'Room', 'harbor' ); ?></th>
			</tr>
		</thead>
		<tbody>
			<?php
			foreach ( $rows as $row ) :
				$day   = $row['schedule_day'];
				$start = $row['schedule_start'];
				$room  = $row['schedule_room'];
				?>
				<tr>
					<td><?php echo esc_html( isset( $days[ $day ] ) ? $days[ $day ] : $day ); ?></td>
					<td><?php echo esc_html( $start ); ?></td>
					<td><?php echo esc_html( $room ? $room : '-' ); ?></td>
				</tr>
			<?php endforeach; ?>
		</tbody>
	</table>
<?php else : ?>
	<p class="class-schedule-empty"><?php esc_html_e( 'No sessions scheduled yet. Check back soon.', 'harbor' ); ?></p>
<?php endif; ?>
````


<p><strong>What this prints.</strong> The table for a class with four sessions entered in a mixed order, one of them without a room. Edit the HTML or CSS and the preview follows.</p>

````html
<table class="class-schedule">
	<caption>Weekly schedule</caption>
	<thead>
		<tr>
			<th scope="col">Day</th>
			<th scope="col">Start</th>
			<th scope="col">Room</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>Monday</td>
			<td>07:00</td>
			<td>Studio 1</td>
		</tr>
		<tr>
			<td>Monday</td>
			<td>18:00</td>
			<td>Studio 2</td>
		</tr>
		<tr>
			<td>Thursday</td>
			<td>18:30</td>
			<td>-</td>
		</tr>
		<tr>
			<td>Saturday</td>
			<td>09:00</td>
			<td>Studio 1</td>
		</tr>
	</tbody>
</table>
````


````text
.class-schedule {
	width: min(560px, 100% - 32px);
	margin: 24px auto;
	border-collapse: collapse;
}

.class-schedule caption {
	padding-bottom: 8px;
	font-weight: 700;
	text-align: left;
}

.class-schedule th,
.class-schedule td {
	padding: 10px 12px;
	border-bottom: 1px solid #dfe7e7;
	text-align: left;
}

.class-schedule th {
	background: var(--soft);
	color: var(--muted);
	font-size: .85rem;
	text-transform: uppercase;
}
````

</li>
<li>Open a class with no sessions. You should see "No sessions scheduled yet" and no empty table.</li>
<li>Open the database tool and find the <code>class_schedule_0_...</code> rows for your class in <code>wp_postmeta</code>. Count them against the table above.</li>
<li>Commit the JSON file and the template changes.</li>
</ol>

<p><strong>On your own:</strong> in <code>archive-fitness_class.php</code> (or your class card part), print a short line under each class such as "Mon 07:00, Thu 18:30" using <code>harbor_get_sorted_schedule( get_the_ID() )</code>. Use three-letter day labels and show at most three sessions with "and more" after them.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>My fitness_class post type has an ACF repeater class_schedule with sub fields schedule_day (select mon-sun), schedule_start (time) and schedule_room. Write PHP for single-fitness_class.php that shows the schedule as a table.</p>

AI answer


````php
<?php
$schedule = get_field( 'class_schedule', 42 );
echo '<table>';
foreach ( $schedule as $row ) {
	echo '<tr>';
	echo '<td>' . $row['day'] . '</td>';
	echo '<td>' . $row['schedule_start'] . '</td>';
	echo '<td>' . $row['schedule_room'] . '</td>';
	echo '</tr>';
}
echo '</table>';
````


<details><summary>Show the problems (4)</summary>

<ol>
<li><strong>Hardcoded post ID.</strong> <code>42</code> means every class page shows the schedule of class 42. Inside the Loop, leave the ID out so ACF uses the current post.</li>
<li><strong>No empty check.</strong> A class without rows makes <code>get_field()</code> return a falsy value, and <code>foreach</code> on it raises a PHP warning. It also prints an empty table.</li>
<li><strong>Wrong sub field name.</strong> The key is <code>schedule_day</code>, not <code>day</code>. PHP gives an "undefined array key" warning and the day column is empty. Even with the right key it would print <code>mon</code>, not "Monday".</li>
<li><strong>No escaping.</strong> Room names are typed by editors. Every value must go through <code>esc_html()</code>.</li>
</ol>

<p><strong>Fixed version:</strong> </p>
corrected

````php
<?php
$rows = harbor_get_sorted_schedule();
$days = harbor_schedule_days();

if ( $rows ) {
	echo '<table class="class-schedule"><tbody>';
	foreach ( $rows as $row ) {
		$day = $row['schedule_day'];
		echo '<tr>';
		echo '<td>' . esc_html( isset( $days[ $day ] ) ? $days[ $day ] : $day ) . '</td>';
		echo '<td>' . esc_html( $row['schedule_start'] ) . '</td>';
		echo '<td>' . esc_html( $row['schedule_room'] ) . '</td>';
		echo '</tr>';
	}
	echo '</tbody></table>';
} else {
	echo '<p>' . esc_html__( 'No sessions scheduled yet.', 'harbor' ) . '</p>';
}
````

</details>

## Debug it

Find the cause before you open the answer.

**What you see:** A warning, “foreach() argument must be of type array|object”, on classes with no schedule.

````php
foreach ( get_field( 'class_schedule' ) as $row ) {
	echo esc_html( $row['schedule_day'] );
}
````

<details><summary>Show the fix</summary>

An empty repeater is not an empty list. `have_rows()` in a `while` loop handles this too.

````php
$rows = get_field( 'class_schedule' ) ?: array();
foreach ( $rows as $row ) {
	echo esc_html( $row['schedule_day'] );
}
````

</details>

## Common mistakes

<ul>
<li><b>Using <code>get_field()</code> inside a <code>have_rows()</code> loop.</b> <code>get_field( 'schedule_day' )</code> looks for a top-level field that does not exist and returns nothing. Inside the loop, use <code>get_sub_field()</code>.</li>
<li><b>Forgetting <code>the_row()</code>.</b> Without it the loop never moves to the next row, and the page hangs or times out. Always write <code>while ( have_rows( ... ) ) : the_row();</code> together.</li>
<li><b>Changing the time return format.</b> The sort compares times as text. That only works while every time has two-digit hours: <code>"7:00"</code> would sort after <code>"18:30"</code>. Keep the return format <code>H:i</code>.</li>
<li><b>Planning to filter by a sub field with <code>meta_query</code>.</b> The keys change per row. Decide early whether you will need that query.</li>
</ul>

## Self-check

<details><summary>What is the difference between <code>have_rows()</code> plus <code>get_sub_field()</code> and <code>get_field()</code> on a repeater?</summary>
The row loop walks through rows one at a time and reads sub fields of the current row. <code>get_field()</code> returns all rows at once as an array of arrays keyed by sub field name. Use the array when you need to sort, filter or count rows first; use the loop for simple output.
</details>

<details><summary>A class has three schedule rows. Which meta key holds the room of the second row?</summary>
<code>class_schedule_1_schedule_room</code>. Row numbers start at 0 in the database. The key <code>class_schedule</code> itself holds <code>3</code>, the row count.
</details>

<details><summary>What does <code>get_row_index()</code> return for the first row?</summary>
<code>1</code>. The ACF docs say the index starts at 1 (a filter can change that). Note the database row numbers start at 0, so do not mix the two.
</details>

<details><summary>Why is "find all classes on Monday" hard with this field?</summary>
The day is stored under a different meta key for each row (<code>..._0_schedule_day</code>, <code>..._1_schedule_day</code>), so a normal <code>meta_query</code> on one key misses most rows. You need a wildcard match on the meta key, which needs a SQL filter and is slow, or a different data design.
</details>

## Tasks

<ul>
<li>
The Class schedule field group exists with the keys from the spec and is committed in <code>acf-json/</code>.
</li>
<li>
Every class page shows a schedule table sorted Monday to Sunday, then by start time.
</li>
<li>
A class without sessions shows the empty state text and no empty table.
</li>
<li>
You found the <code>class_schedule_*</code> rows of one class in <code>wp_postmeta</code>.
</li>
<li>
The "On your own" session line shows on the class archive.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can add a session in the admin and see it in the right place on the class page, and you can explain without notes how the rows are stored in <code>wp_postmeta</code>.</p></blockquote>

I finished Lesson 11
