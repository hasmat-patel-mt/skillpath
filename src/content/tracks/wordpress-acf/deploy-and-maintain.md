---
title: "Deploy and maintain"
description: "Move Harbor to staging and production with Git and Local JSON, change fields without losing data, and update or switch engines safely."
order: 25
section: "Phase 5: Ship it"
minutes: 18
level: "Advanced"
---

<em>40 min &middot; Learn</em> <b>Deploy rules</b> Git, Local JSON sync, field names, updates, engine switch.

<em>50 min &middot; Guided</em> <b>Build with the steps</b> Git repository, staging deploy, JSON sync, a field migration.

<em>40 min &middot; Alone</em> <b>Build without help</b> A full update round on staging with notes.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Review a flawed migration script.

<strong>You know this from HTML, CSS and JS</strong>

<p>Publishing a static site is uploading a folder. A WordPress site has two halves that move in opposite directions: code goes up from your computer with Git, and content (the database and uploads) comes down from the live site. Uploading your local database to the live site would delete the editors' recent work.</p>

<strong>You know this from Elementor</strong>

<p>When you move an Elementor site, you probably export templates as JSON files and import them on the other site, or you use a migration plugin for the whole site. Local JSON works the same way for field groups: each group is a JSON file. The difference is that you do not import these files by hand. They travel with the theme in Git, and ACF or SCF reads them on every site. You may also know the rule "update Elementor and Elementor Pro on staging first": the same rule applies to ACF PRO and SCF.</p>

## Learn

## 1 Git for the theme: what goes in, what stays out

<p><strong>Git</strong> is a tool that records every version of your files. A <strong>repository</strong> (repo) is a folder Git tracks. A <strong>commit</strong> is one saved version with a message. For Harbor, the repository is the theme folder <code>wp-content/themes/harbor/</code>.</p>

<table>
<thead><tr><th>Commit</th><th>Never commit</th></tr></thead>
<tbody>
<tr><td>All theme PHP, CSS and JS files, <code>blocks/</code>, <code>template-parts/</code>, <code>inc/</code></td><td><code>wp-config.php</code> (database password, salts, licence keys)</td></tr>
<tr><td><code>acf-json/</code>: every field group, post type and options page JSON file</td><td><code>wp-content/uploads/</code> (media belongs to the site, not the code)</td></tr>
<tr><td>A short <code>README.md</code> with setup notes</td><td>Licence keys, API keys, <code>.env</code> files, database dumps, plugin zips (the ACF PRO zip is licensed and not yours to share)</td></tr>
</tbody>
</table>

wp-content/themes/harbor/.gitignore


````text
# Operating system and editor files
.DS_Store
Thumbs.db
.vscode/
.idea/

# Build tools
node_modules/

# Secrets and dumps must never be in the theme repo
.env
*.sql
*.sql.gz
*.zip
*.log
````


<p>Because the repository is the theme folder, <code>wp-config.php</code> and <code>uploads/</code> are outside it and cannot be committed by accident. If a team keeps the whole <code>wp-content</code> folder in Git instead, add <code>uploads/</code> and any plugin folders that are not yours to its <code>.gitignore</code>.</p>

## 2 Local JSON on staging and production

<p>Since Lesson 9, every time you save a field group, ACF or SCF writes (or updates) a JSON file in the theme's <code>acf-json</code> folder, named after the group's key, for example <code>group_harbor_trainer.json</code>. On every page load, the engine reads all <code>.json</code> files in that folder during its start-up. So when you deploy the theme, the field groups arrive with it. No export, no import.</p>

<p>The JSON files and the field groups in the database can differ. The ACF docs on synchronised JSON say a group is offered for sync when the JSON file has no matching group in the database (matched by key), or when the JSON file's <code>modified</code> value (a timestamp of the last save) is newer than the database copy. On the <strong>Field Groups</strong> screen you then see a <strong>Sync available</strong> view. Syncing copies the JSON version into the database so you can edit it in the admin.</p>

<blockquote>

<p><strong>Why you do not edit fields on production</strong> If you change a field group on production, the engine writes a new JSON file on the production server. That file is not in Git. The next deploy overwrites it, or Git reports a conflict, and the change disappears. Field changes always go: local site, commit, staging, production. On production, never edit, and there is nothing to sync.</p></blockquote>

<p>Field groups work on staging and production as soon as the JSON files are deployed. The engine reads them from <code>acf-json/</code> and they win over the database copy. Sync is only needed on a site where you want to edit the group in the admin, which is your local site (for example after pulling a colleague's change).</p>

<p>You can hide the field group menu on production so nobody edits there by accident. The ACF settings page lists the <code>show_admin</code> setting ("Show/hide ACF menu item"), which you change with the <code>acf/settings/show_admin</code> filter:</p>

wp-content/themes/harbor/inc/acf-setup.php (add)


````php
<?php
/**
 * Hide the field editor on production. Field changes come from Git.
 */
function harbor_acf_show_admin( $show ) {
	if ( 'production' === wp_get_environment_type() ) {
		return false;
	}
	return $show;
}
add_filter( 'acf/settings/show_admin', 'harbor_acf_show_admin' );
````


<p><code>wp_get_environment_type()</code> returns <code>local</code>, <code>development</code>, <code>staging</code> or <code>production</code> (the default). You set it per site in <code>wp-config.php</code> with <code>define( 'WP_ENVIRONMENT_TYPE', 'staging' );</code>. Because <code>production</code> is the default, set the constant on your local and staging sites, or the menu disappears there too. The setting is documented for ACF; check that it behaves the same with SCF on your staging site.</p>

## 3 Field names are database keys: renaming and migrating

<p>Each field has a <strong>key</strong> (<code>field_harbor_trainer_years</code>) and a <strong>name</strong> (<code>trainer_years</code>). The value is saved in post meta under the <strong>name</strong>, and a second meta row (<code>_trainer_years</code>) stores the key so the engine knows which field the value belongs to. Two rules follow:</p>

<ul>
<li><strong>Never change a key.</strong> The key is how JSON, the database and your code recognise the field.</li>
<li><strong>Renaming a field name does not move data.</strong> Old values stay under the old meta key. The admin shows an empty field and <code>get_field( 'trainer_years' )</code> returns nothing for every existing trainer.</li>
</ul>

<p>Example: in Phase 1 the field was created with the right key but the name was typed <code>trainer_year</code>. You fix the name to <code>trainer_years</code> and deploy. Now you must move the existing values with a small one-off script. <strong>WP-CLI</strong> is WordPress's command-line tool; <code>wp eval-file</code> runs a PHP file with WordPress loaded. Back up first.</p>

terminal (in the site folder)


````text
wp db export ../before-trainer-years.sql
wp eval-file ../migrate-trainer-years.php
````


<p>The <code>../</code> matters. Keep dumps and one-off scripts one level above the site folder (outside the public web root) and delete them when you are done. A <code>.sql</code> file inside the site folder can be downloaded by anyone who guesses its name.</p>

migrate-trainer-years.php (outside the theme, delete after use)


````php
<?php
/**
 * One-off: move values from the old name trainer_year to trainer_years.
 * Run with: wp eval-file ../migrate-trainer-years.php
 */

if ( ! function_exists( 'update_field' ) ) {
	WP_CLI::error( 'ACF PRO or SCF is not active.' );
}

$trainer_ids = get_posts(
	array(
		'post_type'      => 'trainer',
		'post_status'    => 'any',
		'posts_per_page' => -1,
		'fields'         => 'ids',
		'meta_key'       => 'trainer_year',
	)
);

foreach ( $trainer_ids as $trainer_id ) {
	$old_value = get_post_meta( $trainer_id, 'trainer_year', true );
	if ( '' === $old_value ) {
		continue;
	}
	update_field( 'field_harbor_trainer_years', $old_value, $trainer_id );
	delete_post_meta( $trainer_id, 'trainer_year' );
	delete_post_meta( $trainer_id, '_trainer_year' );
	WP_CLI::log( sprintf( 'Trainer %d: moved %s', $trainer_id, $old_value ) );
}

WP_CLI::success( sprintf( '%d trainers checked.', count( $trainer_ids ) ) );
````


<p>Line by line: the guard stops the script if no engine is active. <code>get_posts()</code> with <code>'posts_per_page' =&gt; -1</code> gets <em>all</em> trainers (not the default 5 or 10) in any status, only IDs, and only those that have the old meta key. For each, it reads the old value, writes it with <code>update_field()</code> using the field <strong>key</strong> (so the engine also stores the <code>_trainer_years</code> reference), then deletes the two old rows. <code>WP_CLI::log()</code> prints a line per trainer so you can check the result. Run it on staging first, check three trainers in the admin, then run it on production. No WP-CLI on your host? Ask the host first. If there is none, put the loop in a function hooked to <code>admin_init</code> that first checks <code>current_user_can( 'manage_options' )</code> and <code>isset( $_GET['harbor_migrate'] )</code>, replace the <code>WP_CLI::</code> lines with <code>error_log()</code> (they are fatal errors outside WP-CLI), load <code>/wp-admin/?harbor_migrate=1</code> once while logged in as an administrator, then delete the code.</p>

## 4 Moving content, updating, switching engines and licences

<p><strong>Moving content.</strong> Code moves with Git. Content (posts, field values, media, options) lives in the database and <code>uploads/</code>. To copy content between sites, copy the whole database and <code>uploads/</code> with a migration plugin such as WP Migrate or your host's tools. Do not use <strong>Tools &rsaquo; Export</strong> and <strong>Tools &rsaquo; Import</strong> for Harbor content: the importer assigns new IDs, and image, relationship and post object fields store IDs, so they would point to the wrong item or to nothing. Migration tools replace the site URL inside the database for you; do not do that with a plain text search, because serialised data breaks. Never copy a staging database over production after the site is live: you would delete real enquiries.</p>

<p><strong>Updates.</strong> Update on staging first, one plugin at a time, with a fresh backup. Read the changelog before you update: look for words like "breaking", "deprecated", "escaping" or "requires PHP". After each update, click through the checklist pages (a trainer, a class with a schedule, the landing page, the enquiry form). Only then repeat on production.</p>

<p><strong>Switching between ACF PRO and SCF.</strong> Both read the same field groups and use the same functions, but treat the switch as a release, not a click:</p>

<ol>
<li>Back up the database and files.</li>
<li>On staging, install the other engine. SCF's WordPress.org listing says installing it deactivates ACF and ACF PRO, so only one engine runs. Going from SCF to ACF PRO, deactivate SCF before you activate ACF PRO.</li>
<li>Open <strong>Field Groups</strong>: every Harbor group is there, with no sync waiting that you did not expect.</li>
<li>Check every template, every flexible content layout, every block, the Theme Settings options page, the enquiry form and the REST filter.</li>
<li>Only then repeat on production.</li>
</ol>

<p>Keep the theme <strong>engine-neutral</strong>: it calls only the shared functions and guards them with <code>function_exists()</code>, so it does not crash while no engine is active during the switch.</p>

wp-content/themes/harbor/inc/acf-setup.php (pattern)


````php
<?php
if ( ! function_exists( 'acf_add_options_page' ) ) {
	// No engine with options pages: show a notice to admins, register nothing.
	add_action( 'admin_notices', 'harbor_engine_missing_notice' );
	return;
}

function harbor_engine_missing_notice() {
	if ( ! current_user_can( 'activate_plugins' ) ) {
		return;
	}
	echo '<div class="notice notice-error"><p>' . esc_html__( 'Harbor needs ACF PRO or Secure Custom Fields.', 'harbor' ) . '</p></div>';
}
````


<p>A <code>return</code> at the top level of an included file stops reading that file, so everything below it (options page, block registration) is skipped. The notice function is declared before it is used: PHP declares named functions in an included file when the file is compiled, so the hook can find it.</p>

<p><strong>ACF PRO licence.</strong> The key is a secret: never in Git, never in a screenshot, never in an AI prompt. ACF's activation docs describe a constant you add to <code>wp-config.php</code>:</p>

wp-config.php (on each server, not in Git)


````text
define( 'ACF_PRO_LICENSE', 'your-licence-key-here' );
````


<p>Use it on staging and production so the key stays in the one file that is never committed. SCF has no licence key.</p>

## 5 Go live, backups and who owns what

<p>Staging proves the code. Going live and keeping the site alive need a few more habits. None of them is about fields, and all of them are your job on a client project.</p>

<p><strong>Go live.</strong> </p>

<ul>
<li>Copy the database and <code>uploads/</code> to production <strong>once</strong>, with a migration plugin or the host's tool. After launch, content only moves from production down to staging, never up.</li>
<li>If you copy the database by hand, replace the old address with WP-CLI, which handles serialised data: <code>wp search-replace 'https://staging.example.com' 'https://www.example.com'</code>. Run it with <code>--dry-run</code> first.</li>
<li>Switch on HTTPS and check that the address in <strong>Settings &rsaquo; General</strong> starts with <code>https://</code>.</li>
<li>In <strong>Settings &rsaquo; Reading</strong>, "Discourage search engines" is <strong>off</strong> on production and <strong>on</strong> for staging. Protect staging with a password too.</li>
<li>Staging must not send real emails: use a mail-logging plugin there, so a test enquiry never reaches staff or members.</li>
<li>In production's <code>wp-config.php</code>, set <code>WP_DEBUG_DISPLAY</code> to <code>false</code> so errors never show to visitors, and <code>DISALLOW_FILE_EDIT</code> to <code>true</code> so nobody edits theme files in the admin.</li>
</ul>

<p><strong>Backups.</strong> Automatic and daily, the database plus <code>uploads/</code>, stored off the server (a backup on the same server dies with it). Do one restore test on staging before launch: a backup you have never restored is only a hope.</p>

<p><strong>Updates.</strong> Staging first, one at a time, as above, and always with a way back: a fresh backup, or the previous plugin version ready to reinstall.</p>

<p><strong>Email.</strong> Mail sent by the web server often lands in spam. On production, install an SMTP or mail-service plugin and send a test enquiry to a real staff inbox.</p>

<p><strong>Ownership.</strong> Write down who owns and pays for the hosting, the domain and each licence (ACF PRO, Elementor Pro), and who has an Administrator account. The client should own all of them; you get access, not ownership.</p>

<p>The full checklist is in Managing a real WordPress project.</p>

## Build it on Harbor Fitness

<ol>
<li>In a terminal, go to <code>wp-content/themes/harbor/</code> and run <code>git init</code>. Create the <code>.gitignore</code> from Learn 1.</li>
<li>Run <code>git status</code> and read the list. It must include <code>acf-json/</code> files and must not include any <code>.sql</code>, <code>.zip</code> or <code>.env</code> file. Then <code>git add .</code> and <code>git commit -m "Harbor theme: complete local version"</code>. Create a private remote repository (GitHub, GitLab or Bitbucket) and push: <code>git remote add origin git@github.com:your-team/harbor.git</code>, then <code>git push -u origin main</code> (use your own repository address).</li>
<li>Create a staging site (your host's staging tool, or a second local site if you have no host). Copy the content once with a migration plugin.</li>
<li>Deploy the theme to staging. Pick one way: (a) on a host with SSH, run <code>git clone git@github.com:your-team/harbor.git harbor</code> once inside <code>wp-content/themes/</code>, and <code>git pull</code> in that folder for every later deploy; (b) use the host's "deploy from Git" feature; (c) without SSH, run <code>git archive --format=zip --prefix=harbor/ -o ../harbor.zip HEAD</code> locally (a zip of exactly the committed files), then upload and unpack it over <code>wp-content/themes/harbor/</code> by SFTP. To roll back, deploy the previous tag, for example <code>git checkout v1.0.0</code> on the server.</li>
<li>In staging's <code>wp-config.php</code>, add <code>define( 'WP_ENVIRONMENT_TYPE', 'staging' );</code> and, if you use ACF PRO, the <code>ACF_PRO_LICENSE</code> line. Add <code>define( 'WP_ENVIRONMENT_TYPE', 'local' );</code> to your local site too.</li>
<li>On staging, open <strong>ACF &rsaquo; Field Groups</strong> (on SCF the menu is also labelled ACF). If you see <strong>Sync available</strong>, open it and read which groups are listed. The fields already work without a sync, because the engine reads the JSON files; sync here only to see what it does.</li>
<li>Locally, change the instructions text of <code>trainer_role</code>, save, commit the changed <code>acf-json/group_harbor_trainer.json</code>, deploy to staging and confirm the new instructions appear on a trainer's edit screen there straight after the deploy, before any sync.</li>
<li>Practise a migration: on your <strong>local</strong> site, rename <code>trainer_years</code> to <code>trainer_year</code> in the field group, enter values on two trainers, rename it back to <code>trainer_years</code>. The values look gone. Run the backup and the migration script from Learn 3 and check the values are back.</li>
<li>Add the <code>harbor_acf_show_admin</code> filter, set <code>WP_ENVIRONMENT_TYPE</code> to <code>production</code> on a test copy and confirm the field group menu is hidden; then set it back.</li>
</ol>

<p><strong>On your own:</strong> do one full update round on staging: back up, update one plugin, check the changelog first, click through the Harbor test pages, write two lines of notes per plugin. If you have both licences, also do the ACF PRO to SCF switch on staging and list everything you checked.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>I renamed my ACF field trainer_year to trainer_years and now the values are gone. Write code to move the old values to the new field.</p>

AI answer (added to functions.php)


````php
<?php
add_action( 'init', function() {
	$trainers = get_posts( array( 'post_type' => 'trainer' ) );
	foreach ( $trainers as $trainer ) {
		$old = get_post_meta( $trainer->ID, 'trainer_year', true );
		delete_post_meta( $trainer->ID, 'trainer_year' );
		update_post_meta( $trainer->ID, 'trainer_years', $old );
	}
} );
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>It runs on every page load.</strong> Hooked to <code>init</code> in <code>functions.php</code>, it runs for every visitor, forever. After the first run it overwrites good values with empty ones (the old meta is gone, so <code>$old</code> is an empty string). A migration is a one-off script you run once and delete.</li>
<li><strong>Only some trainers.</strong> <code>get_posts()</code> defaults to 5 published posts. Trainer number 6, drafts and private trainers are never migrated.</li>
<li><strong>Deletes before it writes and never checks.</strong> It deletes the old value even when it is empty, and before the new value is saved. There is no check that a value exists and no log, so you cannot see what happened.</li>
<li><strong>The field key reference is missing.</strong> <code>update_post_meta()</code> writes the value but not the <code>_trainer_years</code> row with the field key. Use <code>update_field()</code> with the key <code>field_harbor_trainer_years</code> so the engine connects the value to the field. The old <code>_trainer_year</code> row is also left behind.</li>
<li><strong>No backup step and no engine guard.</strong> A data change without <code>wp db export</code> first cannot be undone; the answer does not mention it, and code that calls engine functions must check that they exist.</li>
</ol>

<p><strong>Fixed version:</strong> the WP-CLI script in Learn 3. Its core:</p>
corrected (excerpt)

````php
<?php
$old_value = get_post_meta( $trainer_id, 'trainer_year', true );
if ( '' === $old_value ) {
	continue;
}
update_field( 'field_harbor_trainer_years', $old_value, $trainer_id );
delete_post_meta( $trainer_id, 'trainer_year' );
delete_post_meta( $trainer_id, '_trainer_year' );
````

</details>

## Common mistakes

<ul>
<li><b>Editing a field group on production "just this once".</b> The JSON file on the server changes, Git does not know, and the next deploy removes the change. Make every field change locally and deploy it.</li>
<li><b>Forgetting to commit <code>acf-json/</code>.</b> The templates arrive on staging but the field groups do not, so every <code>get_field()</code> returns nothing. Check <code>git status</code> after every field change.</li>
<li><b>Renaming a field name and expecting the data to follow.</b> Values stay under the old meta key. Plan names before content exists, or migrate with a script.</li>
<li><b>Updating all plugins at once on production.</b> When something breaks you do not know which update caused it, and you have no tested way back. Staging, one at a time, backup first.</li>
</ul>

## Self-check

<details><summary>Why is <code>acf-json/</code> committed but <code>uploads/</code> is not?</summary>
<code>acf-json/</code> is part of the code: it defines the field groups the templates need, so it must travel with the theme. <code>uploads/</code> is content created by editors on each site; it is large, changes on production, and is moved with backups or migration tools.
</details>

<details><summary>When does the Field Groups screen offer a sync?</summary>
When a JSON file has no matching field group in the database (matched by key), or when the JSON file's <code>modified</code> timestamp is newer than the database copy. Syncing copies the JSON version into the database.
</details>

<details><summary>You rename a field from <code>class_level</code> to <code>class_difficulty</code>. What happens to existing classes?</summary>
Their values stay in post meta under <code>class_level</code>. The field now reads <code>class_difficulty</code>, which is empty, so templates show nothing and editors see empty selects. You would need to back up and migrate the values with a one-off script, or (better) keep the original name.
</details>

<details><summary>Where does the ACF PRO licence key go, and why there?</summary>
In <code>wp-config.php</code> on each server, with <code>define( 'ACF_PRO_LICENSE', '...' );</code>. That file is never committed, so the key stays out of Git, out of screenshots of the code and out of AI prompts.
</details>

## Tasks

<ul>
<li>
The Harbor theme is in a private Git repository with a <code>.gitignore</code>, and the first commit contains <code>acf-json/</code> and no secrets.
</li>
<li>
Harbor runs on a staging site, and a field change made locally reaches staging through Git.
</li>
<li>
You practised a field name migration with a backup and the WP-CLI script, and the values came back.
</li>
<li>
The field group menu is hidden when the environment type is <code>production</code>.
</li>
<li>
You did one update round on staging and wrote notes per plugin.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can deploy a field change from local to staging without touching the admin on staging, explain why a renamed field loses its data and fix it safely, and list the steps of an engine switch in order.</p></blockquote>

I finished Lesson 25
