---
title: "Interview lab: module 6"
description: "Questions companies ask about module 6, with model answers."
order: 51
section: "Interview labs"
minutes: 15
level: "Intermediate"
---

<p>For Elementor roles, interviewers want to see that you can bridge a visual builder and real WordPress data (ACF, custom post types, templates), and that you know where the builder stops and PHP starts. Treat Elementor as a rendering layer on top of the data model you already understand, and answer with trade-offs, not feature lists.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
How do you show an ACF field value inside an Elementor widget, and what do you need installed for that?</summary>

<p><strong>Model answer:</strong> Dynamic tags are Elementor's mechanism for filling a static control with live data. In a widget such as Heading, Image or Button, you click the dynamic (database) icon next to the control, choose the ACF tag (ACF Field, ACF Image, ACF URL and so on, depending on the control type), then pick the field. Dynamic tags need Elementor Pro, because the free version does not run them. The field must also belong to a field group whose location rules match the post or template you are editing, otherwise it will not be offered. The tag type has to suit the control: an image field goes to an image control, a link or URL field goes to a button link. When a value is empty, I set a fallback in the tag settings or hide the widget conditionally so the layout does not show blank gaps.</p>

<p><strong>Likely follow-up:</strong> The field is missing from the picker, why? Usually location rules do not match the preview post, the field type does not suit the control, or the editor needs a refresh or cache regeneration.</p>

<p><strong>Red flag:</strong> Saying dynamic tags work in free Elementor, or hard-coding the value into the widget and calling it dynamic.</p>
</details>

<details>
<summary>
Mid
A client wants a phone number and opening hours in the header and footer of every page, editable in one place. How do you set that up with ACF and Elementor?</summary>

<p><strong>Model answer:</strong> I register an ACF options page with <code>acf_add_options_page()</code> (an ACF Pro feature) and attach a field group to it using the location rule for that options page. The client edits the values once under that admin menu. In the header and footer templates I bind widgets to those fields. How the options values appear in Elementor's picker depends on the Elementor and ACF versions, so I would verify it on the actual site first. If the native picker does not list them, I have two reliable fallbacks: the ACF shortcode with <code>post_id="option"</code> inside a Shortcode widget, or a small custom dynamic tag that calls <code>get_field( 'phone', 'option' )</code>. The options page keeps global content out of individual pages, which makes handoff and audits much easier.</p>

<p><strong>Likely follow-up:</strong> Why not a Global Widget or a hard-coded template? Because the content then lives in layout, so editors must open the builder to change a phone number; the options page gives a plain form.</p>

<p><strong>Red flag:</strong> Copying the phone number into each page, or suggesting editors change the header template directly.</p>
</details>

<details>
<summary>
Mid
You have a "Team Member" custom post type. How do you build the listing page and the single page in Elementor, and which parts are Pro?</summary>

<p><strong>Model answer:</strong> I register the CPT with <code>show_in_rest</code> and a proper archive or a normal page for the listing. For the listing I create a Loop Item template (a design for one card) and use the Loop Grid widget pointing at the CPT, with the card bound to featured image, title and ACF fields through dynamic tags. For the single page I use the Theme Builder to create a Single template with a display condition for that CPT. Theme Builder, Loop Grid and dynamic tags are Elementor Pro features, so I confirm the licence first. A Query ID on the Loop Grid lets me alter the query later in PHP, for example for ordering by an ACF field or filtering. I also check the post count and image sizes, so the grid does not ship huge images.</p>

<p><strong>Likely follow-up:</strong> How do you order by an ACF field? Use the <code>elementor/query/{$query_id}</code> action with <code>meta_key</code> and <code>orderby</code>; the field must be stored as a comparable value such as a number or date.</p>

<p><strong>Red flag:</strong> Building the cards by hand, one section per person, instead of one Loop Item template.</p>
</details>

<details>
<summary>
Mid
Explain how a custom Elementor widget is built, as you would to a front-end team that only knows HTML, CSS and JS.</summary>

<p><strong>Model answer:</strong> Think of a widget as a component with a props schema and a template. It is a PHP class extending <code>\Elementor\Widget_Base</code>. <code>get_name()</code> returns a unique slug, <code>get_title()</code> the label in the panel, plus usually <code>get_icon()</code> and <code>get_categories()</code>. <code>register_controls()</code> declares the props: each control (text, color, repeater, select) becomes an editor field, and selectors in the style tab write scoped CSS using the <code>{{WRAPPER}}</code> placeholder. <code>render()</code> is the server-side template: it reads <code>$this->get_settings_for_display()</code> and prints escaped HTML. Optionally <code>content_template()</code> gives a JavaScript preview that mirrors it. The class is registered in a plugin on the <code>elementor/widgets/register</code> action using <code>$widgets_manager->register( new My_Widget() )</code>. The big difference from front-end components is that it is PHP-rendered, so escaping is on you.</p>

<p><strong>Likely follow-up:</strong> Where do the widget's CSS and JS load? Declare handles in <code>get_style_depends()</code> and <code>get_script_depends()</code>, after registering them with <code>wp_register_style()</code> and <code>wp_register_script()</code>, so they load only where the widget is used.</p>

<p><strong>Red flag:</strong> Putting the widget code in the theme's <code>functions.php</code>, or enqueuing its assets on every page.</p>
</details>



### Real-world scenarios



<details>
<summary>
Mid
A client needs an ACF repeater (for example a list of services with icon, title and text) rendered inside Elementor. The dynamic tags do not show the sub-fields. What do you do?</summary>

<p><strong>Model answer:</strong> That is a known limitation: Elementor's native dynamic tags work on single values and do not expose repeater rows, so you cannot bind a repeater to a widget directly. My options, in order of preference: first, a small custom widget (or a shortcode) that loops with <code>have_rows()</code> and renders escaped markup, which I style with Elementor's controls and the theme CSS. Second, if the content is really a list of items, a different data model: a CPT per item rendered with Loop Grid, which dynamic tags handle well. Third, a reputable third-party add-on that adds repeater tags, accepting the dependency and update risk. For a one-off, an HTML widget with a shortcode works but is harder to maintain. I choose based on how many places it appears, who will edit it, and whether the team can maintain a plugin.</p>

<p><strong>Likely follow-up:</strong> Why not just use the HTML widget with PHP? The HTML widget does not execute PHP; you need a shortcode or widget to run the loop.</p>

<p><strong>Red flag:</strong> Promising it can be done with a dynamic tag, or installing three add-ons without comparing maintenance cost.</p>
</details>

<details>
<summary>
Senior
Your custom widget plugin breaks the editor after an Elementor update. How do you diagnose and prevent this?</summary>

<p><strong>Model answer:</strong> First I reproduce it on staging, enable <code>WP_DEBUG</code>, and read the PHP log and the browser console, because editor failures are usually a fatal in a widget class or a JavaScript error. I check the Elementor changelog and developer docs for deprecations, since methods and hooks get renamed over time; for example, older code used the <code>_register_controls()</code> method and the older registration hook, and current docs use <code>register_controls()</code> and <code>elementor/widgets/register</code>. I roll Elementor back on staging to confirm the cause, fix the deprecated calls, and test again. To prevent repeats: declare the Elementor requirement in the plugin header, guard the bootstrap code, keep a staging site, update plugins on a schedule with backups, and keep a short regression checklist for each custom widget.</p>

<p><strong>Likely follow-up:</strong> How do you stop a fatal when Elementor is deactivated? Hook your bootstrap on <code>elementor/init</code> or check <code>did_action( 'elementor/loaded' )</code> before touching Elementor classes.</p>

<p><strong>Red flag:</strong> Updating directly on production, or telling the client to freeze updates forever.</p>
</details>

<details>
<summary>
Senior
A security review flags your custom widget: user-entered text and a URL setting are printed unescaped. How do you respond?</summary>

<p><strong>Model answer:</strong> I treat it as a real finding. Widget settings are stored data that anyone with editor access can change, so they are untrusted when printed; unescaped output allows stored XSS. I audit <code>render()</code> and escape late, at the point of output: <code>esc_html()</code> for text, <code>esc_url()</code> for URLs, <code>esc_attr()</code> for attributes, and <code>wp_kses_post()</code> where limited HTML is intended, such as a WYSIWYG control. For links from the URL control I use the array it returns and also respect its nofollow and target options. I search the whole plugin for <code>echo</code> and fix every case, then add the pattern to a code-review checklist and run PHPCS with the WordPress standards so it cannot slip through again. I would also say in the reply what was fixed and how I verified it.</p>

<p><strong>Likely follow-up:</strong> Is escaping on save enough? No. Escape on output, because the context (HTML, attribute, URL) decides the function.</p>

<p><strong>Red flag:</strong> Arguing that only admins can edit so it is safe, or sanitising on input and never escaping on output.</p>
</details>

<details>
<summary>
Senior
Your team lead asks you to choose between a custom widget and assembling the design with existing Elementor widgets plus CSS. How do you decide?</summary>

<p><strong>Model answer:</strong> I start with the cheapest option that meets the requirement: native widgets, containers, global styles and a little scoped CSS. A custom widget earns its place when the component repeats across many pages, needs logic the builder lacks (a repeater loop, a custom query, an API call), has strict markup or accessibility needs, or must be locked down so editors cannot break it. The cost is real: code to maintain, tests after each Elementor update, a developer needed for every change, and a plugin to hand over. For a one-off section I would stay with native widgets. I write down the decision, including who maintains it, so the choice survives staff changes.</p>

<p><strong>Likely follow-up:</strong> Where would you keep the code? In a dedicated plugin, never the theme, so the component survives a theme change.</p>

<p><strong>Red flag:</strong> Always reaching for custom code, or refusing it even when it is clearly the maintainable answer.</p>
</details>

<details>
<summary>
Senior
You are handing an Elementor site to a non-technical client, and the pages already feel heavy. What do you restrict and clean up before launch?</summary>

<p><strong>Model answer:</strong> For handoff, I set Global Colors, Fonts and reusable templates so editors do not restyle by hand, give content editors a role without the Elementor capabilities they should not have (Elementor has role manager settings; in recent versions, check Elementor settings for editor access limits), and move repeatable content to ACF fields or CPTs so most edits happen in forms. For performance hygiene: use containers instead of deep nested sections, avoid stacking heavy animations and many widgets per page, keep image sizes and formats sensible, load custom widget assets conditionally, remove unused add-ons, and check results with a lab test and Query Monitor. I deliver a short guide and a recorded walkthrough, and agree on a maintenance plan for updates.</p>

<p><strong>Likely follow-up:</strong> How do you keep editors from breaking a layout? Lock content into fields and templates, and limit role access to the builder.</p>

<p><strong>Red flag:</strong> Giving the client the administrator account with no documentation, or ignoring performance until launch day.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Write the skeleton of a custom Elementor widget plugin: a "Callout" widget with a title control and a link control, registered correctly, with escaped output.</summary>

<p><strong>Model answer:</strong> A plugin file loads the class on <code>elementor/widgets/register</code>; the widget declares its controls and escapes every value in <code>render()</code>. I use <code>get_settings_for_display()</code> so dynamic tags also work.</p>
wp-content/plugins/acme-callout/acme-callout.php


````php
<?php
/**
 * Plugin Name: Acme Callout Widget
 * Requires Plugins: elementor
 */

defined( 'ABSPATH' ) || exit;

function acme_register_callout_widget( $widgets_manager ) {
	require_once __DIR__ . '/class-acme-callout-widget.php';
	$widgets_manager->register( new \Acme_Callout_Widget() );
}
add_action( 'elementor/widgets/register', 'acme_register_callout_widget' );
````


wp-content/plugins/acme-callout/class-acme-callout-widget.php


````php
<?php
defined( 'ABSPATH' ) || exit;

class Acme_Callout_Widget extends \Elementor\Widget_Base {

	public function get_name() {
		return 'acme_callout';
	}

	public function get_title() {
		return esc_html__( 'Callout', 'acme-callout' );
	}

	public function get_icon() {
		return 'eicon-info-box';
	}

	public function get_categories() {
		return array( 'general' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'content_section',
			array(
				'label' => esc_html__( 'Content', 'acme-callout' ),
				'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
			)
		);

		$this->add_control(
			'title',
			array(
				'label'   => esc_html__( 'Title', 'acme-callout' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => esc_html__( 'Read more', 'acme-callout' ),
			)
		);

		$this->add_control(
			'link',
			array(
				'label' => esc_html__( 'Link', 'acme-callout' ),
				'type'  => \Elementor\Controls_Manager::URL,
			)
		);

		$this->end_controls_section();
	}

	protected function render() {
		$settings = $this->get_settings_for_display();

		if ( empty( $settings['title'] ) ) {
			return;
		}

		if ( ! empty( $settings['link']['url'] ) ) {
			$this->add_link_attributes( 'link', $settings['link'] );
		}
		?>
		<div class="acme-callout">
			<a <?php $this->print_render_attribute_string( 'link' ); ?>>
				<?php echo esc_html( $settings['title'] ); ?>
			</a>
		</div>
		<?php
	}
}
````



<p><strong>Likely follow-up:</strong> How do you add its stylesheet only when used? Register the style on <code>wp_enqueue_scripts</code> or the Elementor frontend hook, then return its handle from <code>get_style_depends()</code>.</p>

<p><strong>Red flag:</strong> Echoing <code>$settings['title']</code> directly, or extending the wrong class and registering on <code>init</code> before Elementor loads.</p>
</details>

<details>
<summary>
Mid
Write a render function that outputs an ACF repeater field "services" (sub-fields <code>title</code> and <code>text</code>) safely, for use in a widget or shortcode.</summary>

<p><strong>Model answer:</strong> I loop with <code>have_rows()</code> and <code>the_row()</code>, read each sub-field with <code>get_sub_field()</code>, and escape on output. Returning a string from a function lets me reuse it in a shortcode, and a widget's <code>render()</code> can print it. I use <code>ob_start()</code> sparingly; building the string is clearer.</p>
wp-content/plugins/acme-callout/services-shortcode.php


````php
<?php
function acme_render_services( $post_id = false ) {
	if ( ! function_exists( 'have_rows' ) || ! have_rows( 'services', $post_id ) ) {
		return '';
	}

	$html = '<ul class="acme-services">';

	while ( have_rows( 'services', $post_id ) ) {
		the_row();
		$title = get_sub_field( 'title' );
		$text  = get_sub_field( 'text' );

		$html .= '<li>';
		$html .= '<h3>' . esc_html( $title ) . '</h3>';
		$html .= '<p>' . esc_html( $text ) . '</p>';
		$html .= '</li>';
	}

	$html .= '</ul>';

	return $html;
}

add_shortcode(
	'acme_services',
	static function () {
		return acme_render_services();
	}
);
````



<p><strong>Likely follow-up:</strong> How would you read the same repeater from an options page? Pass <code>'option'</code> as the post ID: <code>acme_render_services( 'option' )</code>.</p>

<p><strong>Red flag:</strong> Not checking that ACF is active, using <code>echo</code> without escaping, or mixing <code>have_rows()</code> loops with the main query by accident.</p>
</details>

<details>
<summary>
Senior
A "Team Members" Loop Grid must show only people marked "Featured" (an ACF true/false field), sorted by an ACF number field "sort_order". Show how you do it.</summary>

<p><strong>Model answer:</strong> I give the Loop Grid a Query ID in its Query settings (for example <code>team_featured</code>), then hook <code>elementor/query/team_featured</code> and change the <code>WP_Query</code> object. An ACF true/false field is stored as <code>1</code> or <code>0</code>, and a number field sorts correctly with <code>meta_value_num</code>. The hook name is built from the Query ID I typed in the widget. Loop Grid and this hook need Elementor Pro.</p>
wp-content/plugins/acme-callout/team-query.php


````php
<?php
add_action(
	'elementor/query/team_featured',
	static function ( $query ) {
		$query->set(
			'meta_query',
			array(
				array(
					'key'     => 'featured',
					'value'   => '1',
					'compare' => '=',
				),
			)
		);
		$query->set( 'meta_key', 'sort_order' );
		$query->set( 'orderby', 'meta_value_num' );
		$query->set( 'order', 'ASC' );
	}
);
````



<p><strong>Likely follow-up:</strong> What if the client wants visitor-facing filters by department? Use a taxonomy and a filter UI (Elementor or a plugin), or read a sanitised query-string value in the same hook; never trust it raw.</p>

<p><strong>Red flag:</strong> Filtering the posts in PHP after the query runs, which breaks pagination and loads every record.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://developers.elementor.com/docs/widgets/add-new-widget">Elementor Developers: Add New Widget</a></li>
<li><a href="https://developers.elementor.com/docs/managers/registering-widgets">Elementor Developers: Registering Widgets</a></li>
<li><a href="https://developers.elementor.com/docs/getting-started/first-addon/">Elementor Developers: Creating Your First Addon</a></li>
<li><a href="https://developers.elementor.com/docs/dynamic-tags/">Elementor Developers: Dynamic Tags</a></li>
<li><a href="https://www.codeable.io/blog/elementor-widget-development/">Codeable: Elementor widget development</a></li>
</ul></p>
