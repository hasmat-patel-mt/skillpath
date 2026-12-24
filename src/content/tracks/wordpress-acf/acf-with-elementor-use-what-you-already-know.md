---
title: "ACF with Elementor: use what you already know"
description: "Show Harbor fields in Elementor in three ways, and decide when Elementor is the right tool at all."
order: 24
section: "Phase 5: Ship it"
minutes: 15
level: "Advanced"
---

<em>35 min &middot; Learn</em> <b>Three routes</b> Dynamic tags, a shortcode, a custom widget, and when to use each.

<em>55 min &middot; Guided</em> <b>Build with the steps</b> The <code>[harbor_field]</code> shortcode and the Trainer Cards widget.

<em>40 min &middot; Alone</em> <b>Build without help</b> A Class Cards widget with a class type control.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> Review a flawed shortcode and answer the questions.

<strong>You know this from HTML, CSS and JS</strong>

<p>As an HTML developer you can judge what a page builder produces: open the page source and compare the nesting, the class names and the weight with your own template. This lesson shows how fields and a builder work together, so you can advise a client with reasons and not with taste.</p>

<strong>You know this from Elementor</strong>

<p>You have built many pages by dragging widgets and typing text into them. With Elementor Pro you may also have used dynamic tags: the small database icon next to a control that fills it from the post title, the featured image or a custom field. Nothing about the Elementor side is new in this lesson. The new part is where the data comes from: the trainer role, photo and Instagram link now live in Harbor's field groups, edited in one place, and Elementor only displays them.</p>

## Learn

## 1 Route 1: Elementor Pro dynamic tags

<p>A <strong>dynamic tag</strong> is Elementor Pro's way to fill a widget control with data from the database instead of typed text. Elementor Pro has ACF tags in its dynamic tags list (for example an ACF field tag for text controls, and ACF URL and image tags for link and image controls). Free Elementor does not have dynamic tags.</p>

<p>Elementor's help article "Elementor Integration With ACF" lists the ACF field types it supports, in groups:</p>

<table>
<thead><tr><th>Control type</th><th>ACF field types listed by Elementor</th><th>Harbor fields that fit</th></tr></thead>
<tbody>
<tr><td>Text</td><td>text, textarea, number, email, password, wysiwyg, select, checkbox, radio, true_false (plus some marked Pro, such as date_picker and time_picker)</td><td><code>trainer_role</code>, <code>trainer_bio</code>, <code>trainer_years</code>, <code>class_intro</code>, <code>class_level</code></td></tr>
<tr><td>URL</td><td>email, image, text, file, page_link, post_object, relationship, taxonomy, url</td><td><code>trainer_instagram</code></td></tr>
<tr><td>Image</td><td>image, gallery</td><td><code>trainer_photo</code>, <code>class_image</code></td></tr>
</tbody>
</table>

<p>The same article says fields that are not in the list, such as repeaters, are not supported. So <code>class_schedule</code> (a repeater) and <code>page_sections</code> (flexible content) cannot be shown with a dynamic tag. Elementor changes this list over time, and its newer editor has its own support, so <strong>check Elementor's current list</strong> before you promise a client a specific field type.</p>

<blockquote>

<p><strong>SCF is not verified</strong> Elementor documents its integration with ACF. Whether Elementor Pro's ACF dynamic tags also work when SCF is the engine was not verified for this course. Test it before you rely on it: on a staging site with SCF active and Elementor Pro installed, open a trainer template in <strong>Templates &rsaquo; Theme Builder</strong>, add a Heading widget, click the dynamic tags icon and look for the ACF group. If it is there, pick <code>trainer_role</code> and preview a trainer. If the ACF group is missing or shows no Harbor fields, use Route 2 or Route 3.</p></blockquote>

## 2 Route 2: free Elementor and a small shortcode

<p>A <strong>shortcode</strong> is a tag in square brackets, such as <code>[harbor_field name="trainer_role"]</code>, that WordPress replaces with the output of a PHP function. Free Elementor has a Shortcode widget, so a shortcode is the simplest way to put a field into a free Elementor layout.</p>

wp-content/themes/harbor/inc/shortcodes.php


````php
<?php
/**
 * [harbor_field name="trainer_role"] shows one allowed Harbor field.
 *
 * @package Harbor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function harbor_field_shortcode( $atts ) {
	if ( ! function_exists( 'get_field' ) ) {
		return '';
	}

	$atts = shortcode_atts(
		array(
			'name' => '',
			'post' => 0,
		),
		$atts,
		'harbor_field'
	);

	// Only these fields can be shown. The value says how to print it.
	$allowed = array(
		'trainer_role'      => 'text',
		'trainer_years'     => 'text',
		'trainer_bio'       => 'text',
		'trainer_instagram' => 'url',
		'trainer_photo'     => 'image',
		'class_intro'       => 'text',
		'class_duration'    => 'text',
		'site_phone'        => 'option',
		'site_email'        => 'option',
	);

	$name = sanitize_key( $atts['name'] );
	if ( ! isset( $allowed[ $name ] ) ) {
		return '';
	}
	$type = $allowed[ $name ];

	if ( 'option' === $type ) {
		$value = get_field( $name, 'option' );
	} else {
		$post_id = $atts['post'] ? absint( $atts['post'] ) : get_the_ID();
		if ( ! $post_id || 'publish' !== get_post_status( $post_id ) ) {
			return '';
		}
		$value = get_field( $name, $post_id );
	}

	if ( empty( $value ) ) {
		return '';
	}

	if ( 'image' === $type ) {
		return wp_get_attachment_image( $value, 'medium' );
	}
	if ( 'url' === $type ) {
		return '<a href="' . esc_url( $value ) . '">' . esc_html__( 'Instagram', 'harbor' ) . '</a>';
	}
	return nl2br( esc_html( $value ) );
}
add_shortcode( 'harbor_field', 'harbor_field_shortcode' );
````


<p>Line by line, the parts that matter:</p>

<ul>
<li><code>shortcode_atts()</code> merges what the editor typed with defaults, so <code>$atts['name']</code> and <code>$atts['post']</code> always exist. The third argument, the shortcode name, lets other code filter the attributes.</li>
<li><code>$allowed</code> is an <strong>allowlist</strong>: a list of the only names that are accepted. Without it, anyone who can write a shortcode (contributors can) could print any field from any post.</li>
<li><code>sanitize_key()</code> keeps only lowercase letters, numbers, dashes and underscores, so the name is safe to compare.</li>
<li>The <code>publish</code> check stops the shortcode from showing fields of drafts and private posts.</li>
<li>Every branch <strong>returns</strong> a string. A shortcode must never <code>echo</code>: WordPress places the returned string where the shortcode was. Echoed output appears in the wrong place, often at the top of the page.</li>
<li>Each type is escaped its own way: image IDs go through <code>wp_get_attachment_image()</code>, URLs through <code>esc_url()</code>, text through <code>esc_html()</code> (and <code>nl2br()</code> turns line breaks of a textarea into <code>&lt;br&gt;</code> after escaping).</li>
</ul>

## 3 Route 3: a custom Elementor widget

<p>A <strong>custom widget</strong> is your own widget in the Elementor panel. It is a PHP class that <strong>extends</strong> (builds on) <code>\Elementor\Widget_Base</code>. Elementor's developer docs describe its main methods: <code>get_name()</code>, <code>get_title()</code>, <code>get_icon()</code>, <code>get_categories()</code> and <code>get_keywords()</code> describe the widget; <code>register_controls()</code> adds the settings the editor sees; <code>render()</code> prints the HTML. You register the class on the <code>elementor/widgets/register</code> action, which passes you the widgets manager. (Older tutorials use <code>elementor/widgets/widgets_registered</code> and <code>register_widget_type()</code>; Elementor renamed both in version 3.5.)</p>

wp-content/themes/harbor/inc/elementor.php


````php
<?php
/**
 * Elementor integration. Runs only when Elementor fires its hook.
 *
 * @package Harbor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function harbor_register_elementor_widgets( $widgets_manager ) {
	require_once get_theme_file_path( 'inc/elementor/class-harbor-trainer-cards-widget.php' );
	$widgets_manager->register( new Harbor_Trainer_Cards_Widget() );
}
add_action( 'elementor/widgets/register', 'harbor_register_elementor_widgets' );
````


<p>The class file is loaded inside the callback. That callback only runs when Elementor is active, so <code>\Elementor\Widget_Base</code> always exists when PHP reads the class. Without Elementor, nothing happens and nothing breaks.</p>

wp-content/themes/harbor/inc/elementor/class-harbor-trainer-cards-widget.php


````php
<?php
/**
 * Elementor widget: Harbor trainer cards.
 *
 * @package Harbor
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Harbor_Trainer_Cards_Widget extends \Elementor\Widget_Base {

	public function get_name(): string {
		return 'harbor_trainer_cards';
	}

	public function get_title(): string {
		return esc_html__( 'Harbor Trainer Cards', 'harbor' );
	}

	public function get_icon(): string {
		return 'eicon-posts-grid';
	}

	public function get_categories(): array {
		return array( 'general' );
	}

	public function get_keywords(): array {
		return array( 'trainer', 'team', 'harbor' );
	}

	protected function register_controls(): void {
		$this->start_controls_section(
			'content_section',
			array(
				'label' => esc_html__( 'Trainers', 'harbor' ),
				'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
			)
		);
		$this->add_control(
			'count',
			array(
				'label'   => esc_html__( 'Number of trainers', 'harbor' ),
				'type'    => \Elementor\Controls_Manager::NUMBER,
				'min'     => 1,
				'max'     => 12,
				'default' => 3,
			)
		);
		$this->add_control(
			'featured_only',
			array(
				'label'        => esc_html__( 'Featured only', 'harbor' ),
				'type'         => \Elementor\Controls_Manager::SWITCHER,
				'return_value' => 'yes',
				'default'      => '',
			)
		);
		$this->end_controls_section();
	}

	protected function render(): void {
		if ( ! function_exists( 'get_field' ) ) {
			return;
		}
		$settings = $this->get_settings_for_display();
		$count    = max( 1, min( 12, absint( $settings['count'] ) ) );

		$args = array(
			'post_type'      => 'trainer',
			'posts_per_page' => $count,
			'no_found_rows'  => true,
		);
		if ( 'yes' === $settings['featured_only'] ) {
			$args['meta_query'] = array(
				array(
					'key'   => 'trainer_featured',
					'value' => '1',
				),
			);
		}

		$trainers = new WP_Query( $args );
		if ( ! $trainers->have_posts() ) {
			echo '<p>' . esc_html__( 'No trainers found.', 'harbor' ) . '</p>';
			return;
		}

		echo '<div class="trainer-grid">';
		while ( $trainers->have_posts() ) {
			$trainers->the_post();
			$photo_id = get_field( 'trainer_photo' );
			$role     = get_field( 'trainer_role' );
			echo '<article class="trainer-card">';
			if ( $photo_id ) {
				echo wp_get_attachment_image( $photo_id, 'medium' );
			}
			echo '<h3><a href="' . esc_url( get_permalink() ) . '">' . esc_html( get_the_title() ) . '</a></h3>';
			if ( $role ) {
				echo '<p class="trainer-role">' . esc_html( $role ) . '</p>';
			}
			echo '</article>';
		}
		echo '</div>';
		wp_reset_postdata();
	}
}
````


<p><strong>What this prints.</strong> Three trainers, the last one without a photo; Elementor adds its own widget wrapper around this markup. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="trainer-grid">
	<article class="trainer-card">
		<img width="300" height="300" src="maya.jpg" class="attachment-medium size-medium" alt="Maya Lopez coaching a class" decoding="async" loading="lazy">
		<h3><a href="https://example.com/trainers/maya-lopez/">Maya Lopez</a></h3>
		<p class="trainer-role">Head coach</p>
	</article>
	<article class="trainer-card">
		<img width="300" height="300" src="sam.jpg" class="attachment-medium size-medium" alt="Sam Okafor at the squat rack" decoding="async" loading="lazy">
		<h3><a href="https://example.com/trainers/sam-okafor/">Sam Okafor</a></h3>
		<p class="trainer-role">Strength coach</p>
	</article>
	<article class="trainer-card">
		<h3><a href="https://example.com/trainers/lena-fischer/">Lena Fischer</a></h3>
		<p class="trainer-role">Yoga teacher</p>
	</article>
</div>
````



````text
.trainer-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
	gap: 24px;
	padding: 24px 16px;
}

.trainer-card {
	overflow: hidden;
	border: 1px solid #e3e8ee;
	border-radius: 12px;
	background: #fff;
}

.trainer-card img {
	display: block;
	width: 100%;
	aspect-ratio: 1;
	object-fit: cover;
}

.trainer-card h3 {
	margin: 14px 16px 2px;
	font-size: 1.15rem;
}

.trainer-card h3 a {
	color: var(--ink);
	text-decoration: none;
}

.trainer-role {
	margin: 0 16px 16px;
	color: var(--muted);
}
````


<p>What is new compared with the trainer grid you built in earlier phases: only the wrapper. <code>register_controls()</code> is the Elementor version of block fields: <code>Controls_Manager::NUMBER</code> and <code>Controls_Manager::SWITCHER</code> are control types, like ACF field types. <code>get_settings_for_display()</code> returns what the editor chose. Inside <code>render()</code> you write the same <code>WP_Query</code> loop, escaping and <code>wp_reset_postdata()</code> as in any template. Because the widget has no <code>content_template()</code>, Elementor asks the server to run <code>render()</code> for the editor preview too. The return types (<code>: string</code>, <code>: void</code>) follow Elementor's current widget structure page.</p>

## 4 Which tool for which job

<table>
<thead><tr><th>Use</th><th>When</th><th>Harbor example</th></tr></thead>
<tbody>
<tr><td>Elementor + ACF (dynamic tags, shortcode or widget)</td><td>The client already uses Elementor and wants to change layouts visually; the data is simple (text, image, URL); a marketing team owns the page design.</td><td>A campaign page that shows three featured trainers with the Trainer Cards widget.</td></tr>
<tr><td>Theme templates (PHP)</td><td>The layout must stay the same for every item; the data is structured or repeating (repeaters, relationships, dates); performance and full control of the HTML matter.</td><td><code>single-trainer.php</code>, the class schedule, <code>archive-event.php</code> with upcoming events only.</td></tr>
<tr><td>ACF blocks</td><td>Editors build content in the block editor and need fixed, safe sections they can reorder; no page builder licence; the design system is in the theme.</td><td><code>harbor/hero</code>, <code>harbor/pricing</code>, <code>harbor/trainer-grid</code> on a normal page.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Watch out</strong> Do not mix all three on one page type. Pick one owner per template: if <code>single-trainer.php</code> renders trainers, do not also build an Elementor Pro single template for trainers, or editors will not know which one they are changing.</p></blockquote>

## Build it on Harbor Fitness

<ol>
<li>Install and activate Elementor (free) on your local site in <strong>Plugins &rsaquo; Add New Plugin</strong>. Keep Harbor as the active theme.</li>
<li>Create <code>wp-content/themes/harbor/inc/shortcodes.php</code> and type the shortcode code from Learn 2.</li>
<li>Open <code>functions.php</code> and add <code>'inc/shortcodes.php',</code> and <code>'inc/elementor.php',</code> to the <code>$harbor_includes</code> array (each lesson file is loaded only when it exists).</li>
<li>Create a new page in <strong>Pages &rsaquo; Add New Page</strong>, click <strong>Edit with Elementor</strong>, add a Shortcode widget and type <code>[harbor_field name="site_phone"]</code>. Add a second one with <code>[harbor_field name="trainer_role" post="123"]</code>, using the ID of a published trainer (hover the trainer in <strong>Trainers</strong> and read <code>post=</code> in the edit link).</li>
<li>Preview the page. You should see the phone number from <strong>Theme Settings</strong> and the trainer role. Try <code>[harbor_field name="trainer_featured"]</code>: it must print nothing, because the name is not in the allowlist.</li>
<li>Create the folder <code>inc/elementor/</code>, then type <code>inc/elementor.php</code> and <code>inc/elementor/class-harbor-trainer-cards-widget.php</code> from Learn 3.</li>
<li>Reload the Elementor editor. Search the widget panel for "trainer": <strong>Harbor Trainer Cards</strong> appears in the General category. Drag it onto the page.</li>
<li>Change <strong>Number of trainers</strong> to 2 and switch on <strong>Featured only</strong>. The preview updates and shows only trainers whose "featured" switch is on.</li>
<li>Deactivate Elementor for a moment and reload the front page of the site. Harbor must still work without errors. Reactivate Elementor.</li>
<li>If you have Elementor Pro, do the SCF test from Learn 1 (or the same test with ACF PRO) and write down what you saw.</li>
</ol>

<p><strong>On your own:</strong> build a <strong>Harbor Class Cards</strong> widget for <code>fitness_class</code> posts with a count control and a SELECT control for the class type (Yoga, Strength, Cardio, or All). Use a <code>tax_query</code> on <code>class_type</code>, show <code>class_image</code>, the title and <code>class_level</code>. Hint for the control: <code>'type' =&gt; \Elementor\Controls_Manager::SELECT, 'options' =&gt; array( '' =&gt; 'All', 'yoga' =&gt; 'Yoga', 'strength' =&gt; 'Strength', 'cardio' =&gt; 'Cardio' ), 'default' =&gt; ''</code>. When the chosen value is not empty, add <code>'tax_query' =&gt; array( array( 'taxonomy' =&gt; 'class_type', 'field' =&gt; 'slug', 'terms' =&gt; $settings['class_type'] ) )</code> to the query arguments.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>I use free Elementor. Write a shortcode so I can show any ACF field from my Harbor theme in the Shortcode widget, including images.</p>

AI answer


````php
<?php
add_shortcode( 'acf_field', function( $atts ) {
	$atts = shortcode_atts(
		array(
			'name'    => '',
			'post_id' => get_the_ID(),
		),
		$atts
	);

	$value = get_field( $atts['name'], $atts['post_id'] );

	if ( is_array( $value ) ) {
		echo '<img src="' . $value['url'] . '" alt="' . $value['alt'] . '">';
	} else {
		echo $value;
	}
} );
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>It echoes instead of returning.</strong> Shortcode output must be returned. Echoed HTML is printed before the page content, so the value appears in the wrong place (often at the top of the Elementor section or the page).</li>
<li><strong>No allowlist and no status check.</strong> Any field name from any post ID can be printed, including drafts, private posts and the <code>enquiry</code> post type that holds members' emails and messages. A contributor can type a shortcode, so this is a real data leak.</li>
<li><strong>No escaping.</strong> <code>echo $value</code> and the raw <code>url</code> and <code>alt</code> print whatever is stored. One quote in an alt text breaks the HTML; stored script tags would run.</li>
<li><strong>Wrong return format assumption.</strong> Harbor image fields return the attachment <strong>ID</strong>, so <code>trainer_photo</code> is not an array: this code prints the number. And the arrays it does meet are link fields like <code>event_link</code>, which have no <code>url</code> image, so it prints a broken <code>&lt;img&gt;</code>.</li>
<li><strong>No engine check and an unprefixed name.</strong> Without <code>function_exists( 'get_field' )</code> the page crashes when the engine is off. The tag <code>acf_field</code> is generic and may clash with another plugin; Harbor code uses the <code>harbor_</code> prefix.</li>
</ol>

<p><strong>Fixed version:</strong> the shortcode in Learn 2 (<code>inc/shortcodes.php</code>). Its key lines:</p>
corrected (excerpt)

````php
<?php
if ( ! isset( $allowed[ $name ] ) ) {
	return '';
}
if ( ! $post_id || 'publish' !== get_post_status( $post_id ) ) {
	return '';
}
if ( 'image' === $type ) {
	return wp_get_attachment_image( $value, 'medium' );
}
return nl2br( esc_html( $value ) );
````

</details>

## Common mistakes

<ul>
<li><b>Using a dynamic tag for a repeater.</b> Elementor's list does not include repeaters, so the class schedule shows nothing. Render repeaters in a template, a block or a custom widget.</li>
<li><b>Loading the widget class at the top of a theme file.</b> When Elementor is off, <code>\Elementor\Widget_Base</code> does not exist and the whole site shows a fatal error. Require the class inside the <code>elementor/widgets/register</code> callback.</li>
<li><b>Copying a tutorial with <code>widgets_registered</code>.</b> That is the old hook name from before Elementor 3.5. Check the hook against Elementor's developer docs.</li>
<li><b>Forgetting <code>wp_reset_postdata()</code> in <code>render()</code>.</b> Elementor renders other widgets after yours; without the reset they use the last trainer as "the current post".</li>
</ul>

## Self-check

<details><summary>Why must a shortcode function return its HTML instead of echoing it?</summary>
WordPress replaces the shortcode text with the returned string, in the right place in the content. Shortcodes run while content is being built, so anything echoed is printed immediately, before the surrounding content, and ends up in the wrong place.
</details>

<details><summary>The shortcode has an allowlist. What would go wrong without it?</summary>
Any user who can write a shortcode could print any field of any post, for example enquiry messages or emails. The allowlist limits output to fields meant to be public and tells the function how to escape each one.
</details>

<details><summary>Why is the widget class file required inside the hook callback?</summary>
The class extends <code>\Elementor\Widget_Base</code>, which only exists when Elementor is active. The <code>elementor/widgets/register</code> hook only fires when Elementor is loaded, so loading the file there means the parent class always exists and the theme still runs without Elementor.
</details>

<details><summary>A client wants the weekly class schedule on an Elementor page. Which route do you choose?</summary>
Not a dynamic tag: the schedule is a repeater, which Elementor's ACF list does not support. Use a custom widget (or a shortcode) that loops over <code>class_schedule</code> with <code>have_rows()</code> and escapes each value, or keep the schedule in the theme template.
</details>

## Tasks

<ul>
<li>
The <code>[harbor_field]</code> shortcode shows <code>site_phone</code> and a trainer role in free Elementor, and prints nothing for a name outside the allowlist.
</li>
<li>
The Harbor Trainer Cards widget appears in the Elementor panel, and both controls change the output.
</li>
<li>
With Elementor deactivated, the Harbor site loads without errors.
</li>
<li>
You built the Class Cards widget on your own, with a class type control.
</li>
<li>
You wrote down, in one paragraph, which route you would choose for trainers, the schedule and a campaign page, and why.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can show a Harbor field in free Elementor, add your own widget to the panel, explain why the shortcode returns and uses an allowlist, and choose between Elementor, templates and blocks for a given page with a reason.</p></blockquote>

I finished Lesson 24
