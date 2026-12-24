---
title: "Mini-project: a custom Elementor widget plugin"
description: "Write a Team Card widget, then learn the limits, handoff, and performance habits of an Elementor site."
order: 24
section: "Module 6: Elementor with ACF and custom widgets"
minutes: 17
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Widget anatomy</b> Subtopics 1–5 below: structure, hooks, controls.

<em>Hour 2 · Guided</em> <b>Plugin skeleton</b> Main file, loader, register the widget.

<em>Hour 3 · Build alone</em> <b>Controls &amp; render</b> Controls, safe render, CSS, no copying.

<em>Hour 4 · Review</em> <b>Test &amp; handoff</b> Accept criteria, performance audit, handoff note.

## Senior HTML developer fast-track

<p>Lesson 24 shares <strong>Day 14</strong> of the 30-day plan with Lesson 23. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Styling the card.</p>

<strong>Spend your time on</strong> 

<p>Writing a widget class in PHP: controls, render, style dependencies and registration on elementor/widgets/register.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Web component / UI component</td><td>A class extending Widget_Base</td></tr><tr><td>Component props</td><td>Controls registered in register_controls()</td></tr><tr><td>Component render</td><td>render() with escaped settings</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Add a style tab with typography and colour selectors, and make the widget editable with live preview.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=create+custom+elementor+widget+tutorial">Custom Elementor widget</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+custom+widget+development+php">Elementor widget development</a></li><li><a href="https://www.youtube.com/results?search_query=elementor+developers+documentation+widgets">Elementor developer docs walkthrough</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Why write a widget, and the plugin layout

<p>Build with the editor first. Write a widget when you need something that Elementor cannot express: a reusable component with its own markup, a list from a repeater, or a design with controls you want to give editors. A widget is a PHP class registered with Elementor; it belongs in a <strong>plugin</strong> (never in a theme) so it survives theme changes.</p>


````text
wp-content/plugins/team-card-widget/
├─ team-card-widget.php      main file: header, constants, loads the plugin class
├─ includes/
│  └─ plugin.php              checks Elementor, hooks, registers widget and styles
├─ widgets/
│  └─ team-card.php           the widget class (one file per widget)
└─ assets/
   └─ css/
      └─ team-card.css        front-end styles
````


<p>This is the layout used in Elementor's own developer docs: a thin main file, one class that wires things up, and one file per widget.</p>

## 2 Main file, and checking Elementor is loaded

<p>Your plugin must not run if Elementor is missing or too old, or it will trigger fatal errors. WordPress 6.5 added a <code>Requires Plugins:</code> header, which makes WordPress itself block activation until a plugin slug is installed. Keep a runtime check too, because Elementor can be deactivated later and the header only protects activation.</p>

team-card-widget/team-card-widget.php


````php
<?php
/**
 * Plugin Name:       Team Card Widget for Elementor
 * Description:       Adds a Team Card widget to the Elementor editor.
 * Version:           0.1.0
 * Requires at least: 6.4
 * Requires PHP:      7.4
 * Requires Plugins:  elementor
 * Author:            Your Name
 * Text Domain:       team-card-widget
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'TCW_VERSION', '0.1.0' );
define( 'TCW_URL', plugin_dir_url( __FILE__ ) );
define( 'TCW_PATH', plugin_dir_path( __FILE__ ) );

require_once TCW_PATH . 'includes/plugin.php';

\TCW\Plugin::instance();
````


<blockquote>

<p><strong>Check the header</strong> <code>Requires Plugins</code> needs the dependency's wordpress.org slug (<code>elementor</code>) and is only enforced on WordPress 6.5 and later. On older sites it is ignored, which is why the runtime check below still matters.</p></blockquote>

team-card-widget/includes/plugin.php


````php
<?php
namespace TCW;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

final class Plugin {

	const MINIMUM_ELEMENTOR_VERSION = '3.5.0';
	const MINIMUM_PHP_VERSION       = '7.4';

	private static $instance = null;

	public static function instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	private function __construct() {
		add_action( 'plugins_loaded', array( $this, 'init' ) );
	}

	public function init() {
		if ( ! did_action( 'elementor/loaded' ) ) {
			add_action( 'admin_notices', array( $this, 'notice_missing_elementor' ) );
			return;
		}

		if ( ! version_compare( ELEMENTOR_VERSION, self::MINIMUM_ELEMENTOR_VERSION, '>=' ) ) {
			add_action( 'admin_notices', array( $this, 'notice_old_elementor' ) );
			return;
		}

		if ( version_compare( PHP_VERSION, self::MINIMUM_PHP_VERSION, '<' ) ) {
			add_action( 'admin_notices', array( $this, 'notice_old_php' ) );
			return;
		}

		add_action( 'wp_enqueue_scripts', array( $this, 'register_styles' ) );
		add_action( 'elementor/widgets/register', array( $this, 'register_widgets' ) );
	}

	public function register_styles() {
		wp_register_style(
			'tcw-team-card',
			TCW_URL . 'assets/css/team-card.css',
			array(),
			TCW_VERSION
		);
	}

	public function register_widgets( $widgets_manager ) {
		require_once TCW_PATH . 'widgets/team-card.php';
		$widgets_manager->register( new Widgets\Team_Card() );
	}

	public function notice_missing_elementor() {
		echo '<div class="notice notice-warning"><p>'
			. esc_html__( 'Team Card Widget needs Elementor to be installed and active.', 'team-card-widget' )
			. '</p></div>';
	}

	public function notice_old_elementor() {
		echo '<div class="notice notice-warning"><p>'
			. esc_html(
				sprintf(
					/* translators: %s: minimum Elementor version */
					__( 'Team Card Widget needs Elementor %s or newer.', 'team-card-widget' ),
					self::MINIMUM_ELEMENTOR_VERSION
				)
			)
			. '</p></div>';
	}

	public function notice_old_php() {
		echo '<div class="notice notice-warning"><p>'
			. esc_html(
				sprintf(
					/* translators: %s: minimum PHP version */
					__( 'Team Card Widget needs PHP %s or newer.', 'team-card-widget' ),
					self::MINIMUM_PHP_VERSION
				)
			)
			. '</p></div>';
	}
}
````


<ul>
<li>The <code>elementor/loaded</code> action fires once Elementor is ready; checking <code>did_action()</code> on <code>plugins_loaded</code> is the pattern Elementor's docs use.</li>
<li><code>ELEMENTOR_VERSION</code> is a constant Elementor defines. The <code>elementor/widgets/register</code> hook and <code>$widgets_manager-&gt;register()</code> exist from Elementor 3.5, so that is a sensible floor. Older code samples use <code>elementor/widgets/widgets_registered</code> and <code>register_widget_type()</code>; both are deprecated, so avoid them.</li>
<li>The widget file is required <em>inside</em> the hook, because it extends an Elementor class that does not exist before Elementor loads.</li>
</ul>

## 3 The widget class: the five methods that matter

<p>Every widget extends <code>\Elementor\Widget_Base</code>. Four small methods describe it to the editor; the larger two define its controls and its output.</p>

<table>
<thead><tr><th>Method</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><code>get_name()</code></td><td>Unique machine name, lowercase, no spaces (<code>team_card</code>). Saved in the page data, so never change it after release.</td></tr>
<tr><td><code>get_title()</code></td><td>Name shown in the panel. Translatable.</td></tr>
<tr><td><code>get_icon()</code></td><td>An Elementor icon class, such as <code>eicon-person</code>.</td></tr>
<tr><td><code>get_categories()</code></td><td>Panel group, for example <code>general</code>.</td></tr>
<tr><td><code>get_keywords()</code></td><td>Optional search terms.</td></tr>
<tr><td><code>get_style_depends()</code></td><td>Handles of registered styles to load only when the widget is on the page.</td></tr>
<tr><td><code>register_controls()</code></td><td>Defines settings (content and style tabs). Runs when the editor loads.</td></tr>
<tr><td><code>render()</code></td><td>PHP that outputs the front-end HTML from the saved settings.</td></tr>
</tbody>
</table>

<p>Why <code>get_style_depends()</code> matters: Elementor only enqueues the style when the widget is actually used on the page being shown. Enqueueing it globally from your plugin would load the CSS on every page.</p>

## 4 Controls: the editor's inputs

<p>Controls are fields in the Elementor panel. Group them in <strong>sections</strong> on the <em>Content</em> or <em>Style</em> tab: <code>start_controls_section()</code>, one or more <code>add_control()</code> calls, then <code>end_controls_section()</code>. Each control has a unique id, a type, and defaults. The values the editor saves are read back in <code>render()</code>.</p>

<table>
<thead><tr><th>Type constant</th><th>Saved value</th><th>Use for</th></tr></thead>
<tbody>
<tr><td><code>Controls_Manager::TEXT</code></td><td>string</td><td>A name, title or short label.</td></tr>
<tr><td><code>Controls_Manager::TEXTAREA</code></td><td>string</td><td>A longer plain-text bio.</td></tr>
<tr><td><code>Controls_Manager::MEDIA</code></td><td>array with <code>url</code> and <code>id</code></td><td>Photo from the media library.</td></tr>
<tr><td><code>Controls_Manager::URL</code></td><td>array with <code>url</code>, <code>is_external</code>, <code>nofollow</code></td><td>A profile link.</td></tr>
<tr><td><code>Controls_Manager::SWITCHER</code></td><td><code>'yes'</code> or empty string</td><td>Show or hide the bio.</td></tr>
<tr><td><code>Controls_Manager::SELECT</code></td><td>the chosen key</td><td>Heading tag (h2 to h6).</td></tr>
<tr><td><code>Controls_Manager::COLOR</code></td><td>colour string</td><td>Text and background colours (style tab).</td></tr>
</tbody>
</table>

<p>Two key options:</p>

<ul>
<li><code>'dynamic' =&gt; array( 'active' =&gt; true )</code> on a control lets Elementor Pro users click the dynamic-tag icon on it. This is what lets <em>your</em> widget accept ACF fields from Lesson 23 with no ACF code at all.</li>
<li><code>'selectors'</code> on a <strong>style</strong> control maps the value to CSS: <code>'{{WRAPPER}} .tcw-card__name' =&gt; 'color: {{VALUE}};'</code>. Elementor writes that CSS into its own stylesheet scoped to this widget instance, so two cards can have different colours.</li>
</ul>

## 5 Render safely

<p>In <code>render()</code>, call <code>$this-&gt;get_settings_for_display()</code>. It returns all saved settings <em>with dynamic tags already resolved</em>, which is why you use it rather than <code>get_settings()</code> when dynamic is active. Treat every value as untrusted text: editors, and ACF fields filled by editors, can contain markup.</p>

<ul>
<li>Text → <code>esc_html()</code>. Attributes → <code>esc_attr()</code>. URLs → <code>esc_url()</code>.</li>
<li>Multi-line text that may include basic formatting → <code>wp_kses_post( wpautop( $text ) )</code>.</li>
<li>HTML tags chosen by an editor (a <code>SELECT</code> for h2 to h6) must be validated: <code>\Elementor\Utils::validate_html_tag()</code> returns a safe tag name.</li>
<li>Links: <code>$this-&gt;add_link_attributes( 'link', $settings['link'] )</code> builds <code>href</code>, <code>target</code> and <code>rel</code> correctly; print them with <code>$this-&gt;print_render_attribute_string( 'link' )</code>.</li>
<li>Images: <code>wp_get_attachment_image()</code> returns escaped markup with <code>srcset</code> and a native lazy-load attribute.</li>
</ul>

<blockquote>

<p><strong>Editor preview</strong> While you edit, Elementor re-renders the widget by calling PHP, so a PHP error shows as a broken widget in the editor. Keep <code>WP_DEBUG_LOG</code> on and watch <code>debug.log</code>. There is an optional JavaScript <code>content_template()</code> for instant previews; you will skip it in this project and rely on the PHP render.</p></blockquote>

## 6 Front-end CSS and the style tab

<p>Two layers of styling work together. <strong>Base CSS</strong> in your <code>assets/css</code> file defines the structure and defaults, scoped by BEM-style classes (<code>.tcw-card__name</code>) to avoid clashing with themes. <strong>Style-tab controls</strong> then override colours, spacing, and typography per instance through <code>selectors</code>. Keep structural rules (layout, image sizing) in the file and let editors change only the things they should.</p>

<p>Register the style with <code>wp_register_style()</code> on <code>wp_enqueue_scripts</code> (already done in <code>Plugin::register_styles()</code>), and return its handle from <code>get_style_depends()</code>. Registering is not enqueueing: Elementor does the enqueue only for pages that use the widget.</p>

<blockquote>

<p><strong>Namespace everything</strong> Use a short prefix (<code>tcw-</code>) on class names, style handles, and function or class names. Generic classes such as <code>.card</code> or <code>.name</code> will collide with the theme.</p></blockquote>

## What you'll build: the Team Card widget

## 1 The widget class

<p>Create <code>widgets/team-card.php</code>. Type it rather than pasting, and read each line as you go.</p>

team-card-widget/widgets/team-card.php


````php
<?php
namespace TCW\Widgets;

use Elementor\Controls_Manager;
use Elementor\Group_Control_Typography;
use Elementor\Utils;
use Elementor\Widget_Base;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Team_Card extends Widget_Base {

	public function get_name() {
		return 'team_card';
	}

	public function get_title() {
		return esc_html__( 'Team Card', 'team-card-widget' );
	}

	public function get_icon() {
		return 'eicon-person';
	}

	public function get_categories() {
		return array( 'general' );
	}

	public function get_keywords() {
		return array( 'team', 'person', 'staff', 'card' );
	}

	public function get_style_depends() {
		return array( 'tcw-team-card' );
	}

	protected function register_controls() {

		/* ---------- Content tab ---------- */
		$this->start_controls_section(
			'content_section',
			array(
				'label' => esc_html__( 'Content', 'team-card-widget' ),
				'tab'   => Controls_Manager::TAB_CONTENT,
			)
		);

		$this->add_control(
			'photo',
			array(
				'label'   => esc_html__( 'Photo', 'team-card-widget' ),
				'type'    => Controls_Manager::MEDIA,
				'default' => array(
					'url' => Utils::get_placeholder_image_src(),
				),
				'dynamic' => array( 'active' => true ),
			)
		);

		$this->add_control(
			'name',
			array(
				'label'       => esc_html__( 'Name', 'team-card-widget' ),
				'type'        => Controls_Manager::TEXT,
				'default'     => esc_html__( 'Alex Morgan', 'team-card-widget' ),
				'label_block' => true,
				'dynamic'     => array( 'active' => true ),
			)
		);

		$this->add_control(
			'name_tag',
			array(
				'label'   => esc_html__( 'Name HTML tag', 'team-card-widget' ),
				'type'    => Controls_Manager::SELECT,
				'default' => 'h3',
				'options' => array(
					'h2' => 'H2',
					'h3' => 'H3',
					'h4' => 'H4',
					'h5' => 'H5',
					'h6' => 'H6',
				),
			)
		);

		$this->add_control(
			'role',
			array(
				'label'       => esc_html__( 'Role', 'team-card-widget' ),
				'type'        => Controls_Manager::TEXT,
				'default'     => esc_html__( 'Senior Designer', 'team-card-widget' ),
				'label_block' => true,
				'dynamic'     => array( 'active' => true ),
			)
		);

		$this->add_control(
			'show_bio',
			array(
				'label'        => esc_html__( 'Show bio', 'team-card-widget' ),
				'type'         => Controls_Manager::SWITCHER,
				'label_on'     => esc_html__( 'Show', 'team-card-widget' ),
				'label_off'    => esc_html__( 'Hide', 'team-card-widget' ),
				'return_value' => 'yes',
				'default'      => 'yes',
			)
		);

		$this->add_control(
			'bio',
			array(
				'label'     => esc_html__( 'Bio', 'team-card-widget' ),
				'type'      => Controls_Manager::TEXTAREA,
				'rows'      => 4,
				'dynamic'   => array( 'active' => true ),
				'condition' => array( 'show_bio' => 'yes' ),
			)
		);

		$this->add_control(
			'link',
			array(
				'label'   => esc_html__( 'Profile link', 'team-card-widget' ),
				'type'    => Controls_Manager::URL,
				'dynamic' => array( 'active' => true ),
			)
		);

		$this->end_controls_section();

		/* ---------- Style tab ---------- */
		$this->start_controls_section(
			'style_section',
			array(
				'label' => esc_html__( 'Card style', 'team-card-widget' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);

		$this->add_control(
			'card_background',
			array(
				'label'     => esc_html__( 'Background colour', 'team-card-widget' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .tcw-card' => 'background-color: {{VALUE}};',
				),
			)
		);

		$this->add_control(
			'name_color',
			array(
				'label'     => esc_html__( 'Name colour', 'team-card-widget' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .tcw-card__name' => 'color: {{VALUE}};',
				),
			)
		);

		$this->add_group_control(
			Group_Control_Typography::get_type(),
			array(
				'name'     => 'name_typography',
				'label'    => esc_html__( 'Name typography', 'team-card-widget' ),
				'selector' => '{{WRAPPER}} .tcw-card__name',
			)
		);

		$this->add_control(
			'role_color',
			array(
				'label'     => esc_html__( 'Role colour', 'team-card-widget' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .tcw-card__role' => 'color: {{VALUE}};',
				),
			)
		);

		$this->end_controls_section();
	}

	protected function render() {
		$settings = $this->get_settings_for_display();

		$name_tag = Utils::validate_html_tag( $settings['name_tag'] );
		$image_id = ! empty( $settings['photo']['id'] ) ? (int) $settings['photo']['id'] : 0;
		$has_link = ! empty( $settings['link']['url'] );

		$this->add_render_attribute( 'card', 'class', 'tcw-card' );

		if ( $has_link ) {
			$this->add_link_attributes( 'link', $settings['link'] );
			$this->add_render_attribute( 'link', 'class', 'tcw-card__link' );
		}
		?>
		<div <?php $this->print_render_attribute_string( 'card' ); ?>>

			<?php if ( $image_id ) : ?>
				<?php echo wp_get_attachment_image( $image_id, 'medium', false, array( 'class' => 'tcw-card__photo' ) ); ?>
			<?php elseif ( ! empty( $settings['photo']['url'] ) ) : ?>
				<img class="tcw-card__photo" src="<?php echo esc_url( $settings['photo']['url'] ); ?>" alt="">
			<?php endif; ?>

			<div class="tcw-card__body">
				<?php if ( ! empty( $settings['name'] ) ) : ?>
					<<?php echo esc_html( $name_tag ); ?> class="tcw-card__name"><?php echo esc_html( $settings['name'] ); ?></<?php echo esc_html( $name_tag ); ?>>
				<?php endif; ?>

				<?php if ( ! empty( $settings['role'] ) ) : ?>
					<p class="tcw-card__role"><?php echo esc_html( $settings['role'] ); ?></p>
				<?php endif; ?>

				<?php if ( 'yes' === $settings['show_bio'] && ! empty( $settings['bio'] ) ) : ?>
					<div class="tcw-card__bio"><?php echo wp_kses_post( wpautop( $settings['bio'] ) ); ?></div>
				<?php endif; ?>

				<?php if ( $has_link ) : ?>
					<a <?php $this->print_render_attribute_string( 'link' ); ?>><?php echo esc_html__( 'View profile', 'team-card-widget' ); ?></a>
				<?php endif; ?>
			</div>

		</div>
		<?php
	}
}
````


<p>Line by line, the points to notice: the file starts with the <code>ABSPATH</code> guard (Module 1); the class lives in a namespace and imports Elementor classes with <code>use</code>; <code>$settings['photo']</code> is an array while <code>$settings['show_bio']</code> is <code>'yes'</code> or empty; every printed value passes through an escaping function; and nothing prints if a value is empty, so a half-filled card never shows blank tags.</p>

## 2 The stylesheet

team-card-widget/assets/css/team-card.css


````text
.tcw-card {
	display: flex;
	flex-direction: column;
	overflow: hidden;
	border: 1px solid #e1e6ef;
	border-radius: 14px;
	background-color: #fff;
}

.tcw-card__photo {
	display: block;
	width: 100%;
	aspect-ratio: 1 / 1;
	object-fit: cover;
}

.tcw-card__body {
	display: grid;
	gap: 6px;
	padding: 16px 18px 20px;
}

.tcw-card__name {
	margin: 0;
	font-size: 1.15rem;
}

.tcw-card__role {
	margin: 0;
	color: #657086;
	font-size: .9rem;
}

.tcw-card__bio p {
	margin: 0 0 .6em;
}

.tcw-card__link {
	justify-self: start;
	font-weight: 700;
}
````


<p><code>aspect-ratio</code> reserves space for the photo, which prevents layout shift while images load. This is a small performance habit that costs nothing.</p>

## 3 Activate, test, and connect it to ACF

<ol>
<li>Activate <em>Team Card Widget for Elementor</em> in Plugins. Open any page with Elementor; search “Team Card” in the panel.</li>
<li>Drag it in. Change the name, role, and photo; toggle <em>Show bio</em>; style the colours in the Style tab.</li>
<li>Click the dynamic icon on Name and choose <em>Post Title</em>; on Role choose <em>ACF Text → role</em>; on Photo choose <em>ACF Image → photo</em>; on Profile link choose <em>Post URL</em>. (Dynamic tags are an Elementor Pro feature; the widget itself works in free Elementor.)</li>
<li>Place the widget in your Loop Item or single Team template from Lesson 23 and confirm each team member shows their own data.</li>
<li>Open <code>debug.log</code>; it should contain no new notices from your plugin.</li>
</ol>

<p><strong>Break it on purpose.</strong> Temporarily set a member's role to <code>&lt;script&gt;alert(1)&lt;/script&gt;</code>. It must appear as visible text, not run. That is escaping doing its job.</p>

## 4 Acceptance criteria and stretch goals

<p><strong>Acceptance criteria</strong> (all must be true):</p>

<ul>
<li>The plugin activates cleanly; deactivating Elementor shows an admin notice and no fatal error.</li>
<li>The Team Card appears in the Elementor panel under the General category with the <code>eicon-person</code> icon.</li>
<li>It has at least 3 content controls (here: photo, name, role, tag, bio switch, link) and at least 2 style controls.</li>
<li>Photo, name, role and link accept dynamic tags; an ACF-driven card renders correctly inside a Loop Grid.</li>
<li>Every output is escaped; the script test in step 3 shows as text.</li>
<li>CSS loads only on pages that contain the widget (check the page source).</li>
<li>No PHP notices or warnings in <code>debug.log</code>, and the code uses tabs and spaces inside parentheses (WordPress coding standards).</li>
</ul>

<p><strong>Stretch goals:</strong> </p>

<ul>
<li>Add an <em>ACF source</em> switcher: when on, render <code>get_field( 'role' )</code> from the current post (guard with <code>function_exists( 'get_field' )</code> and escape it).</li>
<li>Replace the single link with a <code>Controls_Manager::REPEATER</code> of social links (network name plus URL) and loop it in <code>render()</code>.</li>
<li>Add a <code>Group_Control_Border</code> and <code>Controls_Manager::DIMENSIONS</code> padding control to the Style tab.</li>
<li>Write a short <code>README</code> for the plugin listing requirements and the widget's controls.</li>
</ul>

## Limits, handoff, and performance hygiene

## 5 Locking things down for a client

<p>Clients break things, usually by accident. Plan the guard rails before handoff:</p>

<ul>
<li><strong>Roles.</strong> Give clients the Editor role rather than Administrator. Elementor has a <em>Role Manager</em> screen (Elementor menu) for controlling which roles can use the editor. Which options are free and which need Pro has changed over time, so check your own install before promising a client a particular restriction.</li>
<li><strong>Structure lives in templates.</strong> Headers, footers, single templates and Loop Items are Theme Builder templates. Only administrators should be able to open <em>Templates</em>; editors then change content (ACF fields, text, images) but cannot restructure the site.</li>
<li><strong>Prefer fields over widgets for content.</strong> The more of the site that is ACF-driven, the fewer reasons a client has to open Elementor at all.</li>
<li><strong>Global styles.</strong> Put colours and fonts into the Site Settings (global colours and typography) so that changes are made once.</li>
<li><strong>Backups and staging.</strong> Take a backup before the client's first editing session and before every update. Deploy approach is Phase 6.</li>
</ul>

<blockquote>

<p><strong>Handoff note (template)</strong> One page for the client: what each Theme Builder template does and which pages it affects; where to edit team members (Team post type, ACF fields) and what image sizes to use; what <em>not</em> to touch; which plugins are required (Elementor, Elementor Pro, ACF Pro, your widget plugin) and where licences are held; how to take and restore a backup; who to contact.</p></blockquote>

## 6 Performance hygiene

<p>A page builder trades some speed for convenience. You can win most of it back with discipline.</p>

<ul>
<li><strong>Keep the DOM shallow.</strong> Every nested container, column and wrapper adds elements. Use one container with flex or grid settings instead of a stack of containers; avoid deep nesting just to add spacing.</li>
<li><strong>Turn off what you do not use.</strong> In the Elementor settings, review the <em>Features</em> and <em>Performance</em> options and the widget-disabling options (names and availability differ by version; check Elementor → Settings). Fewer widgets and assets means fewer files to load. Also deactivate add-on plugins you no longer use.</li>
<li><strong>Lazy-load below-the-fold images, not the hero.</strong> WordPress adds <code>loading="lazy"</code> to images by default. The largest above-the-fold image (usually the hero) should <em>not</em> be lazy-loaded; it should load as soon as possible.</li>
<li><strong>Right-size images.</strong> Use the registered image sizes (<code>wp_get_attachment_image()</code> does, as in your widget) rather than a 4000 px original.</li>
<li><strong>Watch loops.</strong> A Loop Grid that renders 50 items with images and dynamic tags is heavy. Paginate, and measure queries with Query Monitor.</li>
<li><strong>Load assets conditionally.</strong> Your widget uses <code>get_style_depends()</code> so its CSS only ships where needed; do the same for scripts.</li>
</ul>

## 7 Elementor's limits and migration risks

<table>
<thead><tr><th>Risk</th><th>What happens</th><th>Mitigation</th></tr></thead>
<tbody>
<tr><td>Lock-in</td><td>Layouts live in <code>_elementor_data</code> JSON. Deactivate Elementor and the front-end layout is largely lost; there is no clean export to another builder.</td><td>Keep real content in ACF fields and post content, not in layout-only widgets.</td></tr>
<tr><td>Pro dependency</td><td>Dynamic tags, Theme Builder and Loop Builder stop working if the Pro licence lapses or the plugin is removed.</td><td>Document licences; budget for renewals; know the fallback (PHP templates, Module 7).</td></tr>
<tr><td>Custom widget dependency</td><td>Pages using your widget show empty space if your plugin is deactivated. Renaming <code>get_name()</code> orphans existing instances.</td><td>Keep widget names stable, version your plugin, treat it as part of the site.</td></tr>
<tr><td>Version drift</td><td>Elementor 3.x moves fast; deprecated hooks and control behaviour change. Add-ons may lag behind core.</td><td>Test updates on staging, pin a minimum version in code, read release notes.</td></tr>
<tr><td>Performance</td><td>Large DOM, extra CSS and JS, and per-item queries in loops.</td><td>The hygiene list above, plus caching and a lean theme.</td></tr>
<tr><td>Structured-data gaps</td><td>No native repeaters or flexible fields.</td><td>Shortcodes or custom widgets; or ACF Blocks in the hybrid approach (Module 9).</td></tr>
</tbody>
</table>

<p>None of these means “do not use Elementor”. They mean you recommend it where it fits (marketing sites, fast client edits) and design the data layer (ACF, CPTs) so the site is portable if the builder ever changes.</p>

## Hands-on tasks

<ul>
<li>
Create the plugin folder with the main file, <code>includes/plugin.php</code>, <code>widgets/team-card.php</code> and <code>assets/css/team-card.css</code>. Activate it and see the version check and notice work (test by deactivating Elementor).
</li>
<li>
Register <code>Team_Card</code> on <code>elementor/widgets/register</code> and find it in the Elementor panel.
</li>
<li>
Add at least three content controls (photo MEDIA, name TEXT, role TEXT) and a SWITCHER, plus two COLOR style controls; render them with <code>get_settings_for_display()</code> and full escaping.
</li>
<li>
Bind the widget to ACF through dynamic tags inside your Loop Item template and confirm the Loop Grid shows all four members.
</li>
<li>
Write a one-page client handoff note and a list of three performance risks you found on your own team page (check with Query Monitor and the browser DevTools Network tab).
</li>
</ul>

## Common mistakes

<ul>
<li><b>Echoing settings without escaping.</b> Values from controls and dynamic tags are untrusted. Always <code>esc_html()</code>, <code>esc_url()</code> or <code>wp_kses_post()</code> at output.</li>
<li><b>Loading the widget file too early.</b> Requiring a class that extends <code>Widget_Base</code> before Elementor has loaded causes a fatal error. Require it inside the registration callback.</li>
<li><b>Changing <code>get_name()</code> or a control id after release.</b> Saved pages store those names, so existing widgets lose their settings or vanish. Pick final names before real content depends on them.</li>
</ul>

## Self-check

<details><summary>Which hook registers a widget and which method adds it?</summary>
The <code>elementor/widgets/register</code> action passes <code>$widgets_manager</code>; call <code>$widgets_manager-&gt;register( new Your_Widget() )</code>.
</details>

<details><summary>Why use get_settings_for_display() instead of get_settings()?</summary>
It returns settings after dynamic tags are resolved, so values coming from ACF or the post title reach your markup.
</details>

<details><summary>Why return a handle from get_style_depends() rather than enqueueing the CSS yourself on every page?</summary>
Elementor then loads the stylesheet only on pages where the widget is actually used, which keeps other pages lighter.
</details>

Mark Lesson 24 complete
