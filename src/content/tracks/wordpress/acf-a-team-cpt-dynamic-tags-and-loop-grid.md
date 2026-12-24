---
title: "ACF, a Team CPT, dynamic tags, and Loop Grid"
description: "Model structured data once, then let Elementor display it everywhere."
order: 23
section: "Module 6: Elementor with ACF and custom widgets"
minutes: 16
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Data model &amp; tags</b> Read subtopics 1–4: CPT, fields, dynamic tags.

<em>Hour 2 · Guided</em> <b>Build the data</b> Register the CPT, field group, and 4 members.

<em>Hour 3 · Build alone</em> <b>Loop &amp; single</b> Loop Item, Loop Grid, single template, no peeking.

<em>Hour 4 · Review</em> <b>Repeater &amp; query</b> Add the shortcode, order and filter the grid.

## Senior HTML developer fast-track

<p>Lesson 23 shares <strong>Day 14</strong> of the 30-day plan with Lesson 24. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Layout of team cards.</p>

<strong>Spend your time on</strong> 

<p>Connecting ACF data to Elementor dynamic tags, building a CPT listing and single, and the repeater limitation workarounds.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Data binding in a component</td><td>ACF dynamic tag on a widget</td></tr><tr><td>Detail page template</td><td>Single template via Theme Builder</td></tr><tr><td>Repeating rows</td><td>Repeater needs a shortcode, custom widget or loop workaround</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Render an ACF repeater inside Elementor with a small shortcode you write yourself, with escaped output.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=elementor+acf+dynamic+tags+tutorial">ACF with Elementor</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+loop+grid+custom+post+type+acf">Custom post type with Loop Grid</a></li><li><a href="https://www.youtube.com/results?search_query=acf+custom+post+type+ui+tutorial">ACF custom post types UI</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Why ACF plus Elementor

<p>Elementor is a layout tool: it stores a page's design as JSON in the <code>_elementor_data</code> post meta. If you type a team member's name straight into a heading widget, the data and the design are glued together. ACF separates them: the person's name, role, and photo live in <em>fields</em> (also post meta, Module 1), and the design is a template that reads those fields. Change the template once and every team member updates. Add a new person and no one touches the design.</p>


````text
ACF field group "Team member"        defines the fields (photo, role, bio...)
   └─ saved as wp_postmeta on each team post
        └─ Elementor dynamic tag        "fetch field X of the current post"
             ├─ Loop Item template     one card, repeated by Loop Grid
             └─ Single Team template    one full profile page (Theme Builder)
````


<p>Set up before you start:</p>

<ul>
<li><strong>ACF Pro</strong> installed and activated (Plugins → Add New Plugin, or upload the licensed zip). The free ACF plugin covers most fields in this module but not repeaters, galleries, or options pages.</li>
<li><strong>Elementor</strong> and <strong>Elementor Pro</strong> active on your local site, with a lightweight theme such as Hello Elementor.</li>
<li><strong>Query Monitor</strong> from Module 1, to see queries and templates.</li>
</ul>

<blockquote>

<p><strong>Where does Elementor stand?</strong> ACF stores the <em>content</em>. Elementor Pro's dynamic tags are the bridge. Without Elementor Pro the dynamic-tag controls are not available, and you would output ACF values with PHP templates instead (Module 7).</p></blockquote>

## 2 Register the Team post type and a taxonomy

<p>You have two supported routes. Pick one; do not do both or you will register the same post type twice.</p>

<p><strong>Route A: ACF's built-in UI</strong> (ACF 6.1 or later, in both free and Pro). Go to <em>ACF → Post Types → Add New</em>. Set the plural label <code>Team</code>, singular <code>Team Member</code>, post type key <code>team</code>. Under supports, tick <strong>Title</strong>, <strong>Featured Image</strong>, and <strong>Page Attributes</strong> (this enables the <em>Order</em> number, used later for sorting). Then <em>ACF → Taxonomies → Add New</em>: key <code>department</code>, attach it to <code>team</code>, hierarchical on.</p>

<p><strong>Route B: code.</strong> Put this in a small site plugin (not the theme), so your content type survives a theme change:</p>

wp-content/plugins/site-team/site-team.php


````php
<?php
/**
 * Plugin Name: Site Team Content
 * Description: Registers the Team post type and Department taxonomy.
 * Version:     0.1.0
 * Text Domain: site-team
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function site_team_register_content() {
	register_post_type(
		'team',
		array(
			'labels'       => array(
				'name'          => __( 'Team', 'site-team' ),
				'singular_name' => __( 'Team Member', 'site-team' ),
			),
			'public'       => true,
			'has_archive'  => true,
			'menu_icon'    => 'dashicons-groups',
			'show_in_rest' => true,
			'supports'     => array( 'title', 'thumbnail', 'page-attributes', 'revisions' ),
			'rewrite'      => array( 'slug' => 'team' ),
		)
	);

	register_taxonomy(
		'department',
		array( 'team' ),
		array(
			'labels'       => array(
				'name'          => __( 'Departments', 'site-team' ),
				'singular_name' => __( 'Department', 'site-team' ),
			),
			'hierarchical' => true,
			'public'       => true,
			'show_in_rest' => true,
			'rewrite'      => array( 'slug' => 'department' ),
		)
	);
}
add_action( 'init', 'site_team_register_content' );
````


<ul>
<li>After registering, open <em>Settings → Permalinks</em> and click <strong>Save Changes</strong> once, otherwise <code>/team/...</code> URLs 404 (Module 1, Lesson 4).</li>
<li>The post type must be <code>public</code> for Theme Builder single templates and archive conditions to find it.</li>
<li>Add four team members and two departments (for example Design and Engineering). Give each a title, a featured image, and a department.</li>
</ul>

## 3 Build the field group

<p>In <em>ACF → Field Groups → Add New</em> create a group called <em>Team member details</em> and set the <strong>Location</strong> rule to <em>Post Type is equal to Team</em>. Use clear, lowercase <em>field names</em> (the name is what code and Elementor read; the label is just for editors).</p>

<table>
<thead><tr><th>Label</th><th>Field name</th><th>Type</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Photo</td><td><code>photo</code></td><td>Image</td><td>Return format: <strong>Image Array</strong> (or Image ID). Add an instruction about minimum size, e.g. 600 × 600 px.</td></tr>
<tr><td>Role</td><td><code>role</code></td><td>Text</td><td>Required. Example: “Senior Designer”.</td></tr>
<tr><td>Bio</td><td><code>bio</code></td><td>Text Area</td><td>Short plain-text bio. Use WYSIWYG only if editors really need formatting.</td></tr>
<tr><td>Email</td><td><code>email</code></td><td>Email</td><td>Optional.</td></tr>
<tr><td>Sort order</td><td><code>sort_order</code></td><td>Number</td><td>Used later for custom ordering.</td></tr>
<tr><td>Social links</td><td><code>social_links</code></td><td>Repeater (Pro)</td><td>Sub fields: <code>network</code> (Select) and <code>url</code> (URL). The hard one for Elementor; see subtopic 7.</td></tr>
<tr><td>LinkedIn</td><td><code>linkedin_url</code></td><td>URL</td><td>A simple, Elementor-friendly alternative to the repeater.</td></tr>
</tbody>
</table>

<p>Edit each team member and fill the fields. In the database each value is a <code>wp_postmeta</code> row such as <code>role = "Senior Designer"</code>, plus a hidden <code>_role</code> row holding the field key (Module 1, Lesson 3).</p>

<blockquote>

<p><strong>Name fields once, keep them</strong> If you rename a field's <em>name</em> later, existing values stop matching and Elementor tags that were bound to it show nothing. Decide names before building templates.</p></blockquote>

## 4 Dynamic tags: how Elementor Pro reads ACF

<p>In Elementor Pro, controls that can take dynamic data show a small <strong>database icon</strong> (Dynamic Tags) at the right of the control. Click it, choose a tag, and Elementor fetches the value at render time instead of using a fixed one. ACF fields appear under the <strong>ACF</strong> group in that list, and Elementor Pro also ships non-ACF tags such as Post Title, Featured Image, and Post Excerpt.</p>

<p>The tag you pick must match the kind of control. As of Elementor Pro 3.x the ACF group contains tags along these lines (the list in your editor is the authority; names can change between versions):</p>

<table>
<thead><tr><th>Control kind</th><th>ACF tag</th><th>Works with ACF field types</th></tr></thead>
<tbody>
<tr><td>Text, heading, text area, rich-text editor</td><td>ACF Text</td><td>Text-like fields: Text, Text Area, Number, Email and similar. Test WYSIWYG fields before relying on them.</td></tr>
<tr><td>Image widget, image/media controls, background image</td><td>ACF Image</td><td>Image field</td></tr>
<tr><td>Link / URL controls (button link, image link)</td><td>ACF URL</td><td>URL, and URL-like fields</td></tr>
<tr><td>Gallery controls (Basic Gallery, Image Carousel)</td><td>ACF Gallery</td><td>Gallery field (ACF Pro)</td></tr>
<tr><td>Colour controls</td><td>ACF Color</td><td>Color Picker field</td></tr>
<tr><td>File-link controls</td><td>ACF File</td><td>File field</td></tr>
</tbody>
</table>

<p><strong>Not supported by a ready-made tag:</strong> Repeater, Flexible Content, Group (as a whole), Relationship, and other structured fields. A tag returns <em>one</em> simple value for one control, and a repeater is a list of rows. That is the reason subtopic 7 exists.</p>

<p>To bind a field:</p>

<ol>
<li>Drop a <strong>Heading</strong> widget onto a template. Click its Title control's dynamic icon and pick <em>ACF Text</em>.</li>
<li>Click the tag's name (the small settings popover). In the <em>Key</em> dropdown choose <code>role</code>.</li>
<li>Use the tag's <strong>Before</strong> / <strong>After</strong> options to add punctuation, and <strong>Fallback</strong> for text shown when the field is empty.</li>
</ol>

<p><strong>Options-page fields.</strong> A field group with the location <em>Options Page is equal to ...</em> stores values site-wide (in <code>wp_options</code>), for example a global phone number, a footer address, or a default team photo. Create the options page in ACF Pro (<em>ACF → Options Pages</em>), attach a field group to it, and fill the values. Elementor Pro's ACF tags can list those fields in the same Key dropdown; if a field does not appear in your version, use the ACF shortcode <code>[acf field="phone" post_id="option"]</code> in a Shortcode widget. (ACF 6.2.5+ ships with its shortcode disabled by default for security; enable it in ACF's settings and read the current ACF docs before relying on it.)</p>

<blockquote>

<p><strong>Context decides the value</strong> A dynamic tag reads the <em>current post</em>. In a Loop Item it is the item being rendered; in a single template it is the viewed post; on a normal page it is that page. A tag in the wrong template returns an empty value, which is the most common “ACF is not showing” report.</p></blockquote>

## 5 Loop Item and Loop Grid

<p>The <strong>Loop Builder</strong> (Elementor Pro) splits a listing into two parts: a <em>Loop Item</em> template (one card) and a <em>Loop Grid</em> widget (the repeating container and its query).</p>


````text
Templates → Theme Builder → Loop Item → Add New → Post
└─ Loop Item template "Team card"
   ├─ Image widget      dynamic: ACF Image → photo
   ├─ Heading widget    dynamic: Post Title
   ├─ Heading widget    dynamic: ACF Text → role
   └─ Button / link     dynamic: Post URL (to the single page)

Any page or template → Loop Grid widget
└─ Layout: choose "Team card" template, columns, posts per page
   └─ Query: Source = Team, filters, order
````


<ol>
<li>Open <em>Templates → Theme Builder → Loop Item</em> and add a new one. In the wizard choose the content type that matches your data (post, then the <strong>Team</strong> post type if the wizard offers a selector). Name it “Team card”.</li>
<li>Build the card with a container, Image, two Headings, and a Button, binding each to a dynamic tag as in subtopic 4. The editor can preview with a sample team post (the preview selector in the editor settings).</li>
<li>Publish the template. Open the page that should list the team and add a <strong>Loop Grid</strong> widget. Choose your template, set the columns, and under <em>Query</em> choose <em>Source: Team</em>.</li>
<li>Set posts per page, and decide whether you want pagination or a “load more” option (check which options your Elementor version offers).</li>
</ol>

<p><strong>Query by taxonomy and ordering</strong> are in the widget's Query section:</p>

<ul>
<li><em>Include by</em> / <em>Exclude by</em>: filter by <strong>Term</strong> and pick terms in <em>Department</em>. This gives you a “Designers only” grid.</li>
<li><em>Order by</em> and <em>Order</em>: choose from options such as date, title, and menu order (menu order is the <em>Order</em> number on the Team edit screen; it needs <code>page-attributes</code> support, which you enabled).</li>
<li>Ordering by an <strong>ACF field</strong> (for example <code>sort_order</code>) is not offered as a plain control. Do it with a custom query hook (below).</li>
</ul>

<p>Give the Loop Grid a <strong>Query ID</strong> (in its Query section; the exact label may vary), for example <code>team_by_order</code>, and add this to your site plugin. Elementor Pro runs the action <code>elementor/query/{$query_id}</code> and passes the <code>WP_Query</code> so you can change it:</p>

site-team.php (continued)


````php
/**
 * Order the Loop Grid with Query ID "team_by_order" by the ACF
 * sort_order field, then alphabetically by title.
 *
 * @param WP_Query $query The query Elementor is about to run.
 */
function site_team_order_query( $query ) {
	$query->set( 'meta_key', 'sort_order' );
	$query->set(
		'orderby',
		array(
			'meta_value_num' => 'ASC',
			'title'          => 'ASC',
		)
	);
}
add_action( 'elementor/query/team_by_order', 'site_team_order_query' );
````


<blockquote>

<p><strong>Missing values</strong> Because the query sets <code>meta_key</code>, WordPress only returns posts that <em>have</em> a <code>sort_order</code> value. Fill the field for every member, or the grid will quietly omit people.</p></blockquote>

## 6 A single Team template with Theme Builder

<p>A <strong>Single</strong> template in Theme Builder controls how every post of one type looks, so you never design 40 profile pages by hand.</p>

<ol>
<li><em>Templates → Theme Builder → Single → Add New → Single Post</em> (Elementor's wizard may call it “Single Post” even for custom types). Name it “Team member”.</li>
<li>Build the layout: photo (ACF Image), name (Post Title), role (ACF Text), bio (ACF Text on a Text Editor widget), contact button (ACF URL or <code>mailto:</code> via the Email field).</li>
<li>On publish, set the <strong>Display Condition</strong>: <em>Include → Team</em>. Optionally exclude nothing else. If several templates match, the more specific condition wins.</li>
<li>In the editor settings, choose a <em>Preview</em> post (a real Team member) so tags show real values while you design.</li>
<li>Open a team member on the front end. You should see your template, not the theme's default <code>single.php</code>.</li>
</ol>


````text
/team/jane-doe/
├─ Theme Builder "Team member" (condition: Team)   ← Elementor Pro takes over
└─ (no condition match) → single-team.php → single.php → index.php   ← the Module 1 hierarchy
````


<p>Also build a <strong>Team archive</strong> template if you want <code>/team/</code> and <code>/department/design/</code> to look right (Theme Builder → Archive, condition: Team archive, with a Loop Grid set to <em>Current Query</em> so it follows the URL's filter).</p>

## 7 Repeater fields: the Elementor limitation

<p>A repeater (our <code>social_links</code> field) holds several rows of sub fields. Elementor Pro's standard ACF tags return one value, so you cannot drop a repeater into a Heading or Button and get a list. There is no point fighting this; choose a workaround:</p>

<table>
<thead><tr><th>Approach</th><th>Effort</th><th>Use when</th></tr></thead>
<tbody>
<tr><td><strong>Flatten the data.</strong> Use separate simple fields (<code>linkedin_url</code>, <code>github_url</code>) and bind each to a Button or Icon.</td><td>Lowest</td><td>A fixed, small set (2–4 networks). Recommended whenever it is enough.</td></tr>
<tr><td><strong>Custom shortcode.</strong> PHP loops over the repeater and returns HTML; place it with Elementor's Shortcode widget.</td><td>Low</td><td>Variable lists such as links, awards, or schedule rows.</td></tr>
<tr><td><strong>Custom Elementor widget.</strong> A widget reads the repeater and renders it with its own style controls (Lesson 24).</td><td>Medium</td><td>Reusable component with design controls for non-developers.</td></tr>
<tr><td><strong>Loop sources for structured data.</strong> Newer Elementor Pro releases have been extending the Loop Builder beyond posts. Check <em>your</em> version's Loop Grid source list for repeater or relationship options before building your own.</td><td>Varies</td><td>I am not certain which sources your build offers, so verify in the editor rather than assuming.</td></tr>
</tbody>
</table>

<p>Here is the shortcode approach. It reads the repeater for a post, validates each URL, and escapes everything it prints:</p>

site-team.php (continued)


````php
/**
 * [team_social] prints the social_links repeater as a list.
 * Optional attribute: post_id (defaults to the current post).
 *
 * @param array $atts Shortcode attributes.
 * @return string
 */
function site_team_social_shortcode( $atts ) {
	$atts    = shortcode_atts( array( 'post_id' => 0 ), $atts, 'team_social' );
	$post_id = $atts['post_id'] ? absint( $atts['post_id'] ) : get_the_ID();

	if ( ! $post_id || ! function_exists( 'have_rows' ) ) {
		return '';
	}

	$out = '';

	if ( have_rows( 'social_links', $post_id ) ) {
		$out .= '<ul class="team-social">';
		while ( have_rows( 'social_links', $post_id ) ) {
			the_row();
			$network = get_sub_field( 'network' );
			$url     = get_sub_field( 'url' );
			if ( ! $url ) {
				continue;
			}
			$out .= sprintf(
				'<li><a href="%1$s" rel="noopener">%2$s</a></li>',
				esc_url( $url ),
				esc_html( $network )
			);
		}
		$out .= '</ul>';
	}

	return $out;
}
add_shortcode( 'team_social', 'site_team_social_shortcode' );
````


<p>In the Loop Item or single template add a <strong>Shortcode</strong> widget containing <code>[team_social]</code>. Because it defaults to the current post, it works in both places. Your own shortcode is not affected by ACF's own shortcode setting.</p>

<blockquote>

<p><strong>Escape every value</strong> ACF returns what editors typed. Printing it raw lets a pasted <code>&lt;script&gt;</code> run on your site. Use <code>esc_url()</code> for URLs, <code>esc_html()</code> for text, <code>esc_attr()</code> for attributes, and <code>wp_kses_post()</code> for rich text. Elementor's own dynamic tags escape their output, which is one reason to prefer them when they fit.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Install ACF Pro, then register the <code>team</code> post type and <code>department</code> taxonomy (ACF UI or the code route, not both). Save permalinks and add four team members.
</li>
<li>
Create the <em>Team member details</em> field group (photo, role, bio, email, sort_order, linkedin_url, and the <code>social_links</code> repeater) and fill it for every member.
</li>
<li>
Build a <em>Team card</em> Loop Item with ACF Image, Post Title, ACF Text (role) and a button to the member page. Add a Loop Grid to a page, 3 columns.
</li>
<li>
Build the single Team template in Theme Builder with condition <em>Include → Team</em> and verify it on the front end.
</li>
<li>
Add the <code>team_social</code> shortcode and the <code>team_by_order</code> query hook; filter one grid to a single department and confirm the order follows <code>sort_order</code>.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Binding a tag in the wrong context.</b> An ACF tag in a plain page template reads that page's meta, not the team member's. Build the template with the right type and a preview post.</li>
<li><b>Typing content into widgets instead of fields.</b> Hard-coded names in a Loop Item defeat the whole point. Every changing value comes from a dynamic tag.</li>
<li><b>Renaming ACF field names after building.</b> Existing values and tag bindings stop matching, and the grid silently shows blanks.</li>
</ul>

## Self-check

<details><summary>Why can you not bind a repeater field directly to an Elementor widget with a standard dynamic tag?</summary>
A tag returns one simple value for one control; a repeater is a list of rows. Use flattened fields, a shortcode, or a custom widget that loops the rows.
</details>

<details><summary>Which two Elementor templates make a listing of team members?</summary>
A Loop Item template (one card) and a Loop Grid widget that repeats it using a query for the Team post type.
</details>

<details><summary>How would you order a Loop Grid by an ACF number field?</summary>
Set a Query ID on the Loop Grid and hook <code>elementor/query/{query_id}</code>, setting <code>meta_key</code> and <code>orderby</code> on the <code>WP_Query</code>. Make sure every post has a value.
</details>

Mark Lesson 23 complete
