---
title: "Interview lab: module 5"
description: "Questions companies ask about module 5, with model answers."
order: 50
section: "Interview labs"
minutes: 16
level: "Intermediate"
---

<p>Elementor interviews rarely stop at "can you drag widgets". Agencies want to hear that you understand what the builder stores, what it costs in DOM and CSS, how far Pro goes, and when you would refuse to use it. Come in as a front-end developer who treats Elementor as a tool with a cost, not as a religion.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
What is the practical difference between Elementor Free and Elementor Pro, and which features would you tell a client they need Pro for?</summary>

<p><strong>Model answer:</strong> Free gives you the editor, the core widgets, containers (including the grid container in recent versions), global colours and fonts in Site Settings, and responsive controls. Pro adds the Theme Builder (header, footer, single and archive templates with display conditions), dynamic tags, the Loop Grid and Loop Builder, the Form widget with submissions, popups, custom CSS per element, and more. So a brochure page built by hand can live on Free, but the moment a client wants a templated blog, a custom post type listing, a site-wide header or a popup, it is Pro. I always check the current feature list before quoting, because Elementor moves features between plans over time. I also remind the client that Pro is a licence they renew for updates and support.</p>

<p><strong>Likely follow-up:</strong> "Can you build a custom post type single template on Free?" Not through the builder; you would use a theme template file or another approach, because single and archive templates are Theme Builder, a Pro feature.</p>

<p><strong>Red flag:</strong> Promising the client a feature without checking the plan, or being unable to say which parts of a typical site (header, forms, dynamic content) are Pro-gated.</p>
</details>

<details>
<summary>
Junior
How would you explain Elementor containers to a front-end team? How do they differ from the old section and column structure?</summary>

<p><strong>Model answer:</strong> A container is a div that behaves like a flex box (or, with the grid option, a CSS grid), and you set direction, wrap, gap, alignment and justification in the panel, which map to the CSS properties you already know. Containers nest, so a layout is a tree of flex or grid parents instead of the fixed section, column, inner section, column hierarchy. The old structure produced several wrapper divs per row; Elementor's own benchmark showed fewer elements for the same design with containers, although that comparison covered HTML only, not CSS. I would add that the mental model is just CSS: if you can reason about <code>display:flex</code>, <code>gap</code> and <code>flex-wrap</code>, you can reason about containers. Existing sites built with sections can be converted, but I would test each page after conversion.</p>

<p><strong>Likely follow-up:</strong> "When would you choose a grid container?" For true two-dimensional layouts such as card grids or dashboards where rows and columns must align; flex for one-dimensional rows or stacks.</p>

<p><strong>Red flag:</strong> Treating containers as magic boxes, nesting five levels deep for simple spacing, or not knowing that a container boxed inside a boxed parent adds wrapper elements.</p>
</details>

<details>
<summary>
Mid
What are global colours and global fonts in Elementor, and how do they help on a multi-page site?</summary>

<p><strong>Model answer:</strong> They live in the Site Settings (the "kit"), where you define named colours and typography presets once. Widgets then reference those globals instead of storing hard-coded values, so changing the brand blue in one place updates every element that points to it. Under the hood the kit is a special post and Elementor outputs the globals as CSS custom properties, which also means your own custom CSS can use them with <code>var()</code>. The kit also holds default body typography, layout width and breakpoints, so it is the first thing I configure on a new project. Elements that have their own override ignore the global, which is how sites drift away from the design system.</p>

<p><strong>Likely follow-up:</strong> "Where do you stop editors changing the brand colours?" Limit who can open Site Settings with role restrictions and do not give clients the administrator role; I would confirm the exact controls available in the current Elementor version.</p>

<p><strong>Red flag:</strong> Setting hex values on every widget, so a rebrand means touching hundreds of elements.</p>
</details>

<details>
<summary>
Mid
How does Elementor store a page's data, and what is the generated CSS?</summary>

<p><strong>Model answer:</strong> The layout is saved as JSON in the <code>_elementor_data</code> post meta of the page, a tree of containers and widgets with their settings. The page content itself is flagged as built with Elementor via post meta, and the rendered output is produced from that JSON at request time, so the editor is the source of truth rather than <code>post_content</code>. For styling, Elementor generates CSS from those settings and, by default, writes it to files in <code>wp-content/uploads/elementor/css</code>; there is also an option to print CSS inline instead. Static CSS is regenerated when the page is saved, and dynamic values are handled separately, because dynamic tags can change without anyone editing the page. After a migration or a domain change, Elementor Tools has a regenerate CSS and data action, and a search and replace tool for URLs.</p>

<p><strong>Likely follow-up:</strong> "What happens to your content if you deactivate Elementor?" Much of the layout is lost or left as shortcode-like leftovers, because the structure lives in post meta rather than in clean HTML in the editor content.</p>

<p><strong>Red flag:</strong> Believing the content is plain HTML in <code>post_content</code>, or running a database search and replace on serialised meta with a naive SQL <code>REPLACE</code> that can corrupt it.</p>
</details>



### Real-world scenarios



<details>
<summary>
Mid
A client says their Elementor homepage scores poorly on Lighthouse on mobile. How do you approach it?</summary>

<p><strong>Model answer:</strong> I measure first and read the report instead of guessing: which metric is poor (LCP, total blocking time, layout shift), what the largest contentful element is, and how large the DOM is. Common Elementor causes are an oversized hero image or a background image loaded late, too many nested containers and widgets, heavy third-party add-on widgets, many fonts, sliders and animations, and unneeded CSS and JS. My fixes are in order of impact: properly sized and compressed images with a preload for the LCP image, no lazy loading on that image, flattening unneeded nesting (full-width containers where the boxed inner wrapper is not needed), replacing slider and animation widgets, trimming fonts, and removing add-on plugins I do not use. Then I add page caching and test again on a throttled mobile profile. I report before and after numbers to the client.</p>

<p><strong>Likely follow-up:</strong> "Would you just install an optimisation plugin?" Only after fixing the content; a plugin that defers or combines assets can break widgets, so I test each change.</p>

<p><strong>Red flag:</strong> Answering "install a caching plugin and a CDN" without ever reading what the audit says.</p>
</details>

<details>
<summary>
Senior
A client wants to leave Elementor after four years. What do you tell them and how do you plan the migration?</summary>

<p><strong>Model answer:</strong> I first explain honestly that this is a rebuild, not a switch: the layout lives in <code>_elementor_data</code>, so templates, popups, forms and styling do not transfer to another builder or a block theme automatically. I start with an audit of page count, template types, custom widgets, dynamic content and forms, and then group pages by type. Content such as text, images and custom fields can be moved or scripted across; layouts get rebuilt as a block theme with patterns, or as theme templates. I would migrate by template type (blog posts first, then landing pages), keep Elementor active until the last page is done so nothing renders broken, and keep URLs, redirects and SEO fields the same. Finally I compare screenshots page by page and stage everything before cutover.</p>

<p><strong>Likely follow-up:</strong> "Is there a one-click converter?" I would not rely on one; at best an export script helps with text, and the design still has to be rebuilt and checked by a person.</p>

<p><strong>Red flag:</strong> Promising a quick conversion plugin, or deactivating Elementor on the live site to "see what happens".</p>
</details>

<details>
<summary>
Mid
You changed a style in Elementor and the live site still shows the old design, even though the editor looks right. How do you debug it?</summary>

<p><strong>Model answer:</strong> I work from the outside in. First I rule out caches by checking in a private window and purging the page cache, any CDN and the browser cache, since a cached CSS file is the most common cause. Then I check whether Elementor's own CSS file is stale: from Elementor Tools I regenerate CSS and data, and I re-save the page. I also check that the generated file exists and that the uploads folder is writable; if not, I can switch the CSS print method to inline while I investigate. If the symptom is only for dynamic values, I remember dynamic CSS is handled separately from the static file. If it persists, I look for competing CSS from the theme or a minification plugin that combined files.</p>

<p><strong>Likely follow-up:</strong> "Why does CSS become stale after moving a site?" Generated files contain old absolute URLs and old paths, so after a migration you update URLs and regenerate.</p>

<p><strong>Red flag:</strong> Editing the generated CSS file by hand, which is overwritten on the next save or regeneration.</p>
</details>

<details>
<summary>
Senior
The marketing section of a site needs a different header from the rest, and one custom post type needs its own archive layout. How do you build that in the Theme Builder?</summary>

<p><strong>Model answer:</strong> I create a default header template with the condition "entire site", then a second header for the marketing section with a more specific condition, for example a particular page parent, post type or taxonomy term. When several templates match, Elementor applies the most specific one, which is why I name templates clearly and keep a list of conditions. For the post type archive I create an archive template with a condition for that post type, add a Loop Grid, and set the query source to the post type. I then check front-end results for edge cases: search results, 404s, empty archives and pagination. If the conditions get complicated, I document them for the next developer, because misfiring conditions are the number one confusion in Theme Builder sites.</p>

<p><strong>Likely follow-up:</strong> "Two templates both claim the same page. Which wins?" The more specific condition generally takes priority; I verify by testing, and exclude conditions to remove doubt.</p>

<p><strong>Red flag:</strong> Creating a header per page by hand, or being surprised when a template shows up on the wrong URLs.</p>
</details>

<details>
<summary>
Senior
Your team lead asks you to choose between Elementor and a custom block theme for a new brief. What do you ask and how do you decide?</summary>

<p><strong>Model answer:</strong> I ask who edits the site and how often, what the budget and timeline are, how many unique templates and dynamic data types exist, what performance and accessibility targets apply, and how long the site must live. Elementor fits when non-technical staff need visual control, the design changes often, the schedule is short, and the team already knows it. A block theme fits when there is a strong design system, many templates driven by content, strict performance targets, or you want the layout in version-controlled code with less lock-in. I also weigh lock-in, licence renewals and the cost of the DOM and CSS it generates. I would say it is a trade-off, state my recommendation, and write it down with the risks so the decision can be revisited.</p>

<p><strong>Likely follow-up:</strong> "Can you mix them?" Yes, for instance a block theme with Elementor limited to landing pages, but I would keep the split clear so editors know which tool owns what.</p>

<p><strong>Red flag:</strong> Declaring one tool always right, or deciding based only on personal preference.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Using a custom post type <code>event</code>, show how you would limit a Loop Grid to upcoming events ordered by date. The Loop Grid has the Query ID <code>upcoming_events</code>.</summary>

<p><strong>Model answer:</strong> In the Loop Grid's Query section I set the Source to the post type and give the grid a Query ID. Elementor then runs an action named after that ID, and I modify the <code>WP_Query</code> in a small plugin. I filter on an <code>event_date</code> meta field stored as <code>Ymd</code> so comparison is a numeric string compare, and order by that meta. I keep it in a plugin, not in the theme, so it survives a theme change. I also note that the field must be in a sortable format; a free-text date would give the wrong order.</p>
wp-content/plugins/site-events/site-events.php


````php
<?php
/**
 * Plugin Name: Site Events Query
 */

add_action( 'elementor/query/upcoming_events', function ( $query ) {
	$query->set( 'post_type', 'event' );
	$query->set( 'meta_key', 'event_date' );
	$query->set( 'orderby', 'meta_value' );
	$query->set( 'order', 'ASC' );
	$query->set(
		'meta_query',
		array(
			array(
				'key'     => 'event_date',
				'value'   => gmdate( 'Ymd' ),
				'compare' => '>=',
				'type'    => 'NUMERIC',
			),
		)
	);
} );
````



<p><strong>Likely follow-up:</strong> "Why a hook and not a custom query in the widget?" The hook keeps one source of truth in code and still lets editors place and style the grid.</p>

<p><strong>Red flag:</strong> Querying the database directly with SQL, or sorting by a date saved as free text.</p>
</details>

<details>
<summary>
Senior
Write a minimal custom Elementor widget that prints a headline and an escaped CTA link. Explain how you would register it safely.</summary>

<p><strong>Model answer:</strong> I extend <code>\Elementor\Widget_Base</code>, define the name, title, icon and categories, register controls in <code>register_controls()</code> and print in <code>render()</code>, escaping every value. I register it on the <code>elementor/widgets/register</code> action, which exists in recent versions (the older registration hook is deprecated). The widget lives in a plugin so it is not tied to the theme. I check that the class is loaded only when Elementor is active, so deactivating the builder does not cause a fatal error.</p>
wp-content/plugins/site-widgets/class-cta-widget.php


````php
<?php
class Site_CTA_Widget extends \Elementor\Widget_Base {

	public function get_name() {
		return 'site_cta';
	}

	public function get_title() {
		return esc_html__( 'Site CTA', 'site-widgets' );
	}

	public function get_icon() {
		return 'eicon-button';
	}

	public function get_categories() {
		return array( 'general' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'content_section',
			array( 'label' => esc_html__( 'Content', 'site-widgets' ) )
		);
		$this->add_control(
			'headline',
			array(
				'label'   => esc_html__( 'Headline', 'site-widgets' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Get in touch',
			)
		);
		$this->add_control(
			'link',
			array(
				'label' => esc_html__( 'Link', 'site-widgets' ),
				'type'  => \Elementor\Controls_Manager::URL,
			)
		);
		$this->end_controls_section();
	}

	protected function render() {
		$settings = $this->get_settings_for_display();
		$url      = ! empty( $settings['link']['url'] ) ? $settings['link']['url'] : '#';
		?>
		<div class="site-cta">
			<h2><?php echo esc_html( $settings['headline'] ); ?></h2>
			<a href="<?php echo esc_url( $url ); ?>">
				<?php esc_html_e( 'Learn more', 'site-widgets' ); ?>
			</a>
		</div>
		<?php
	}
}

add_action( 'elementor/widgets/register', function ( $widgets_manager ) {
	$widgets_manager->register( new Site_CTA_Widget() );
} );
````



<p><strong>Likely follow-up:</strong> "Why not copy the markup into an HTML widget?" It is not reusable, has no controls for editors, and bypasses escaping and translation.</p>

<p><strong>Red flag:</strong> Echoing control values without escaping, or putting the class in the theme's <code>functions.php</code>.</p>
</details>

<details>
<summary>
Mid
The Elementor Pro Form widget should also add a note to a log whenever a submission arrives. How would you hook in, and how do you treat the submitted data?</summary>

<p><strong>Model answer:</strong> Elementor Pro fires the <code>elementor_pro/forms/new_record</code> action after a submission, passing the record and the AJAX handler. I read the fields from the record, sanitise each one according to its type, and only then use it. Here I only log a count and the form name, avoiding personal data in logs. If I need to send data to an external service, I use a server-side call with a timeout and handle failure so the visitor still sees a success or a clear error. I would also confirm the form's own spam protection (honeypot or captcha) is enabled.</p>
wp-content/plugins/site-forms/site-forms.php


````php
<?php
add_action( 'elementor_pro/forms/new_record', function ( $record, $ajax_handler ) {
	$form_name = sanitize_text_field( $record->get_form_settings( 'form_name' ) );
	$fields    = $record->get( 'fields' );

	$email = isset( $fields['email']['value'] )
		? sanitize_email( $fields['email']['value'] )
		: '';

	if ( ! is_email( $email ) ) {
		$ajax_handler->add_error_message( esc_html__( 'Please enter a valid email.', 'site-forms' ) );
		return;
	}

	// Log only non-personal data.
	error_log( sprintf( 'Form "%s" submitted.', $form_name ) );
}, 10, 2 );
````



<p><strong>Likely follow-up:</strong> "Where are submissions stored?" Elementor Pro keeps them in a Submissions area when that feature is enabled; check the current settings, and plan a retention policy for personal data.</p>

<p><strong>Red flag:</strong> Trusting field values as clean, or logging the whole submission including emails and messages.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://developers.elementor.com/css-rendering-performance-improvement/">Elementor Developers: CSS rendering performance improvement</a></li>
<li><a href="https://developers.elementor.com/docs/dynamic-tags/">Elementor Developers: Dynamic Tags</a></li>
<li><a href="https://elementor.com/help/container-performance-a-closer-look/">Elementor Help: Analyze Flexbox container performance (partially read)</a></li>
<li><a href="https://elementor.com/help/?p=31334">Elementor Help: Customize which items appear in your loop (partially read)</a></li>
<li><a href="https://hirevire.com/pre-screening-interview-questions/senior-wordpress-developer">Hirevire: Senior WordPress developer prescreening questions</a></li>
</ul></p>
