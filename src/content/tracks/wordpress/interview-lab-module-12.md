---
title: "Interview lab: module 12"
description: "Questions companies ask about module 12, with model answers."
order: 57
section: "Interview labs"
minutes: 14
level: "Intermediate"
---

<p>At this level interviewers are testing judgement, not syntax: can you pick an approach for a brief, defend it with evidence, and explain what you would change. As a career-changer, use your 8 years of front-end work as the spine of every answer, and rehearse your capstone as a story with numbers, trade-offs and honest regrets.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
You built the same site as a block theme, in Elementor and as a custom theme with ACF Pro. In one minute, how do the three differ?</summary>

<p><strong>Model answer:</strong> In the block theme, layout and design tokens live in templates, patterns and <code>theme.json</code>, and editors work with core blocks, so there is no extra plugin for layout. In Elementor, layout is stored as builder data and rendered by the plugin, which gives editors very fine visual control but ties the site to Elementor. Some features, such as the Theme Builder, are Pro. In the custom theme, PHP templates own the markup and ACF Pro field groups and blocks give editors structured inputs, so the HTML is exactly what I write. The trade is up-front effort and developer dependence in exchange for clean output and control. None is universally best; each fits a different mix of budget, editor needs and longevity.</p>

<p><strong>Likely follow-up:</strong> Which did you enjoy least? Say honestly which one fought you and why, for example Elementor wrapper markup versus hand-written HTML.</p>

<p><strong>Red flag:</strong> Declaring one approach "the best" or "dead", or describing them only by tool features rather than by who edits the site and who maintains it.</p>
</details>

<details>
<summary>
Junior
Which criteria did you use to compare the three builds?</summary>

<p><strong>Model answer:</strong> I fixed the criteria before building so the comparison was not biased by taste. Mine were front-end performance (Lighthouse scores, total page weight, request count), accessibility, build time in hours, editor experience for a non-technical user, maintainability (updates, plugin dependencies, how readable the code is to a new developer), and cost of licences. I tested on the same host, with the same content and images, and ran each page several times because single Lighthouse runs vary. I recorded results in a table so claims could be checked. Anything I could not measure, like editor comfort, I labelled as judgement and backed with a short test task given to a non-developer.</p>

<p><strong>Likely follow-up:</strong> How do you keep the test fair? Same content, same hosting, same caching state, several runs, and record the median.</p>

<p><strong>Red flag:</strong> Quoting a single Lighthouse number from one run, or comparing builds with different images and plugins and calling it a result.</p>
</details>

<details>
<summary>
Mid
How would you explain to a front-end team why design tokens should be defined once and shared across builds?</summary>

<p><strong>Model answer:</strong> It is the same reason we use CSS custom properties or a Sass variables file: one source of truth for colour, type scale, spacing and radii, so a rebrand is a change in one place. In a block theme, <code>theme.json</code> is that source and WordPress outputs its values as CSS custom properties. In the other builds I map the same values into the builder's global settings or into a small stylesheet that declares the same properties, so components read variables rather than hard-coded hex values. Naming matters, so I use semantic names such as "primary" and "surface", not "blue". The benefit I could point to in my capstone is that the three builds looked consistent and the comparison was about the platform, not about drifting styles.</p>

<p><strong>Likely follow-up:</strong> What if the builder does not read your variables? Keep a thin mapping layer and document which values are duplicated and where.</p>

<p><strong>Red flag:</strong> Pasting hex codes into every widget and block, then saying "the client can change it later".</p>
</details>

<details>
<summary>
Mid
What does "technical debt" mean in a WordPress project, and where does each approach accumulate it?</summary>

<p><strong>Model answer:</strong> Technical debt is any shortcut that makes future change slower or riskier. In a block theme it tends to collect as one-off block styles and patterns that drift from the tokens. In an Elementor site it collects as per-widget overrides, custom CSS scattered across widgets, plugin add-ons and heavy dependence on the builder version. In a custom ACF theme it collects as undocumented field groups, logic inside templates, and fields that editors fill inconsistently. The common cure is conventions, documentation and tests, not choosing a magic tool. I also treat unused plugins and unpinned versions as debt, because each is a future update risk.</p>

<p><strong>Likely follow-up:</strong> How do you pay it down? Allocate scheduled time per release, remove dead code and plugins first, and record decisions in a changelog.</p>

<p><strong>Red flag:</strong> Claiming your own code has no debt, or treating debt only as "messy code" and ignoring dependencies and documentation.</p>
</details>



### Real-world scenarios



<details>
<summary>
Mid
A prospective client wants one quote for a 12-page marketing site and asks whether to use Elementor, the block editor or a fully custom theme. How do you answer?</summary>

<p><strong>Model answer:</strong> I would not name a tool first; I would ask who will edit the site and how often, how unusual the design is, what the budget and timeline are, whether there is structured content such as case studies or staff, and what performance or accessibility targets exist. For a standard brochure site with a modest budget, a block theme with a few good patterns is usually cost-effective and lightweight. If the team already works in Elementor and needs rapid visual changes, Elementor can be a legitimate choice, and I would be open about the plugin dependency and Pro licence costs. For a distinctive design or rich content models, a custom theme with ACF Pro is worth the higher initial cost. I would present two options with scope, price, timeline and long-term cost side by side, and give a recommendation with reasons.</p>

<p><strong>Likely follow-up:</strong> The client says "just pick the cheapest". Offer the cheapest option that still meets the stated needs and list explicitly what it will not do.</p>

<p><strong>Red flag:</strong> Defaulting to whatever you know best, or giving a single fixed price before asking a single question.</p>
</details>

<details>
<summary>
Senior
A budget-focused client asks why they should pay for custom code when a page builder could do it. How do you justify it?</summary>

<p><strong>Model answer:</strong> I would turn it into total cost of ownership, not a build price. I show the actual numbers from comparable builds: build hours, page weight, Lighthouse results and licence fees per year. Then I ask what the custom work buys them: structured content that editors cannot break, faster pages, fewer plugins to update, and no per-site licence. I would also say plainly when custom does not pay off, such as a short-lived campaign site, and recommend the cheaper route there. If the budget is hard, I propose phasing, for example a block theme now and custom ACF blocks only for the two components that need them. Honesty builds trust, and a client who understands the trade-off rarely feels sold to.</p>

<p><strong>Likely follow-up:</strong> What if they still choose the builder? Do it well, document the setup and agree who owns updates.</p>

<p><strong>Red flag:</strong> Dismissing page builders as "bad", or inflating custom work with jargon the client cannot evaluate.</p>
</details>

<details>
<summary>
Senior
Your team inherits a heavy Elementor site and wants to modernise it. What is your plan?</summary>

<p><strong>Model answer:</strong> First I audit instead of rewriting: measure Lighthouse and page weight, list plugins, find which templates and widgets are used, and ask editors what they actually change. Then I classify pages. Rarely edited, high-traffic pages are candidates for rebuilding as templates or blocks. Pages that editors tweak daily may be best left in Elementor for now. I would migrate in slices, not as a big bang, running both on a staging copy, setting up redirects, and comparing metrics after each slice. In parallel I would clean up quick wins like unused widgets, oversized images and duplicate global styles. The goal is measurable improvement with low risk, and I would agree success measures with the client before starting.</p>

<p><strong>Likely follow-up:</strong> How do you protect SEO? Keep URLs, titles and structured content stable, redirect anything that moves, and compare before and after.</p>

<p><strong>Red flag:</strong> Proposing a full rewrite on day one with no audit or metrics.</p>
</details>

<details>
<summary>
Mid
Editors say the CMS you built is confusing and they keep breaking layouts. What do you do?</summary>

<p><strong>Model answer:</strong> I treat it as a usability bug in my work. First I watch two editors do a real task, because their actual pain points differ from my assumptions. Then I reduce freedom where it causes damage: lock layouts with templates, restrict allowed blocks, replace free-form fields with structured ACF fields, add clear labels and instructions, and hide options they never need. I would add a few ready-made patterns for common pages and a short training video or a one-page guide. After the changes I re-test with the same task. If the problem is that they need more flexibility, I would say so and look for a balance rather than defend my first design.</p>

<p><strong>Likely follow-up:</strong> Where is the balance? Structure for repeatable content, freedom for editorial pages.</p>

<p><strong>Red flag:</strong> Blaming the editors for not following the documentation.</p>
</details>

<details>
<summary>
Senior
A project is two weeks late and the client keeps adding requests. How do you handle it?</summary>

<p><strong>Model answer:</strong> I would stop and make the situation visible. I compare the agreed scope with the current list, separate genuine clarifications from new work, and give the client a short written summary: what is done, what is added and the time impact. Then I offer options: drop or defer something, extend the timeline, or add budget through a change request. I do not quietly absorb the extra work and I do not hide the delay. I would also check whether my estimate missed things, such as review rounds, content delays or QA, and fix the process for the next project. Early honest communication usually preserves the relationship better than a rushed delivery.</p>

<p><strong>Likely follow-up:</strong> What would have prevented it? A clear scope document with assumptions, a change process and a defined number of review rounds.</p>

<p><strong>Red flag:</strong> Working extra hours silently until the deadline slips anyway, or saying "the client is difficult" without proposing a process fix.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Whiteboard the content model for a "case study" section that all three builds must share. Show how you would register it.</summary>

<p><strong>Model answer:</strong> I would model case studies as a custom post type with a taxonomy for industry, so the same content works in the block theme, Elementor and the ACF theme. I enable REST support so the block editor works with it and give it its own archive. The ACF field group (client name, result summary, gallery) would be created in the ACF UI or in code. Registering in a plugin, not in the theme, means the content survives a theme change. The same model is the contract between builds: each one only differs in how it renders it.</p>
plugins/site-content/site-content.php


````php
<?php
/**
 * Plugin Name: Site Content Model
 */

add_action( 'init', 'sc_register_case_study' );

function sc_register_case_study() {
	register_post_type(
		'case_study',
		array(
			'labels'       => array(
				'name'          => __( 'Case studies', 'site-content' ),
				'singular_name' => __( 'Case study', 'site-content' ),
			),
			'public'       => true,
			'has_archive'  => true,
			'show_in_rest' => true,
			'menu_icon'    => 'dashicons-portfolio',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
			'rewrite'      => array( 'slug' => 'case-studies' ),
		)
	);

	register_taxonomy(
		'industry',
		'case_study',
		array(
			'label'        => __( 'Industry', 'site-content' ),
			'hierarchical' => true,
			'show_in_rest' => true,
		)
	);
}
````



<p><strong>Likely follow-up:</strong> Why a plugin and not <code>functions.php</code>? Content types should outlive the theme. After registering, flush permalinks by visiting Settings, Permalinks, or on plugin activation.</p>

<p><strong>Red flag:</strong> Putting content types in the theme, or using plain pages with custom layouts for repeating content.</p>
</details>

<details>
<summary>
Mid
Show how you would define shared design tokens in a block theme and use the same values in a custom stylesheet.</summary>

<p><strong>Model answer:</strong> I define colours, font sizes and spacing in <code>theme.json</code>. WordPress turns palette entries into CSS custom properties named like <code>--wp--preset--color--primary</code>, so any stylesheet, including the one used in the ACF theme or injected alongside the builder, can read them. Components then use <code>var()</code> and never hard-code a value. If a build cannot read <code>theme.json</code>, I keep a short mapping file and note it in the README so the duplicate is known.</p>
theme.json


````json
{
  "$schema": "https://schemas.wp.org/trunk/theme.json",
  "version": 3,
  "settings": {
    "color": {
      "palette": [
        { "slug": "primary", "name": "Primary", "color": "#0b5cab" },
        { "slug": "surface", "name": "Surface", "color": "#f6f7f9" }
      ]
    },
    "spacing": {
      "spacingSizes": [
        { "slug": "m", "name": "Medium", "size": "1.5rem" }
      ]
    }
  }
}
````


assets/css/card.css


````text
.case-card {
  background: var(--wp--preset--color--surface);
  border-left: 4px solid var(--wp--preset--color--primary);
  padding: var(--wp--preset--spacing--m);
}
````



<p><strong>Likely follow-up:</strong> Which <code>theme.json</code> version should you use? Use the version current for your WordPress release, and check the handbook rather than copying old snippets.</p>

<p><strong>Red flag:</strong> Hard-coding hex values in CSS and also in the palette, so the two inevitably drift.</p>
</details>

<details>
<summary>
Senior
Take-home: in 5 minutes, present your capstone comparison and defend a recommendation. Then show the template code that renders the case study safely in the custom build.</summary>

<p><strong>Model answer:</strong> The talk follows a fixed shape: the brief and constraints, the three approaches, the measured results table, the recommendation by scenario (not one winner), and what I would change. I state numbers first, then interpret them, and I admit where my test was limited, for example a single host and one design. The code part shows I treat output as untrusted: the ACF field values are escaped at output, and a missing value does not break the page. This template is for the ACF Pro theme and uses <code>get_field()</code>, so the field names must match the field group.</p>
single-case_study.php


````php
<?php
get_header();

while ( have_posts() ) :
	the_post();
	$client = get_field( 'client_name' );
	$result = get_field( 'result_summary' );
	?>
	<article <?php post_class( 'case-study' ); ?>>
		<h1><?php the_title(); ?></h1>
		<?php if ( $client ) : ?>
			<p class="case-study__client"><?php echo esc_html( $client ); ?></p>
		<?php endif; ?>
		<?php if ( $result ) : ?>
			<p class="case-study__result"><?php echo esc_html( $result ); ?></p>
		<?php endif; ?>
		<?php the_content(); ?>
	</article>
	<?php
endwhile;

get_footer();
````



<p><strong>Likely follow-up:</strong> What would you do differently? Name one real thing, such as measuring on throttled mobile earlier or writing the content model before any design work.</p>

<p><strong>Red flag:</strong> A presentation that is a feature tour with no numbers, no limits of the test and no regrets, or echoing field values without escaping.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://kinsta.com/blog/gutenberg-vs-elementor/">Kinsta: Gutenberg vs Elementor</a></li>
<li><a href="https://birmingham.wordcamp.org/2019/session/why-the-pad-is-bad-a-practical-guide-to-estimating-wordpress-projects">WordCamp Birmingham 2019: Why the Pad is Bad (estimating WordPress projects)</a></li>
<li><a href="https://www.revelo.com/interview-questions/wordpress-developer">Revelo: WordPress developer interview questions</a></li>
<li><a href="https://developer.wordpress.org/themes/block-themes/">WordPress Theme Handbook: Block themes</a></li>
<li><a href="https://www.advancedcustomfields.com/resources/acf-blocks/">ACF: ACF Blocks resource page</a></li>
</ul></p>
