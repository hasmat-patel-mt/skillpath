---
title: "Interview lab: module 4"
description: "Questions companies ask about module 4, with model answers."
order: 49
section: "Interview labs"
minutes: 16
level: "Intermediate"
---

<p>Interviewers use block questions to see whether you can make good build-versus-buy decisions and whether you understand how block markup is stored, validated and rendered. Treat it as a trade-off conversation first and a React conversation second, and lean on your HTML/CSS/JS background to explain the parts that are really just front-end work.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
When would you use core blocks, a block plugin such as Spectra, or a custom block?</summary>

<p><strong>Model answer:</strong> I start with core blocks and patterns, because they ship with WordPress, are maintained by core, and leave nothing extra to load or to lose later. If the design needs controls core does not offer, such as advanced responsive settings or a specific component, I look at a block plugin, but only after checking its maintenance record, its asset footprint and what the content looks like if it is removed. I build a custom block when the requirement is specific to the client, needs tight control over markup and output, or the plugin would bring far more than we use. A custom block costs development and long-term maintenance, so I make that cost visible to the client. The decision is about ownership, risk and cost, not about which option is more fashionable.</p>

<p><strong>Likely follow-up:</strong> Where do block patterns and block variations fit? They are cheaper than custom blocks: a pattern is saved starter markup, and a variation is a preset of an existing block.</p>

<p><strong>Red flag:</strong> "I always install a block plugin because it is faster," or "I always code everything custom" with no mention of maintenance or lock-in.</p>
</details>

<details>
<summary>
Junior
What is <code>block.json</code> and why is it the recommended way to register a block?</summary>

<p><strong>Model answer:</strong> <code>block.json</code> is the metadata file that describes a block: its <code>name</code> (namespace/slug), <code>title</code>, <code>category</code>, <code>attributes</code>, <code>supports</code>, and the files it uses, such as <code>editorScript</code>, <code>style</code>, <code>viewScript</code> and, for dynamic blocks, <code>render</code>. PHP can read it through <code>register_block_type()</code> and register the assets automatically, and JavaScript imports the same file for <code>registerBlockType()</code>, so there is one source of truth. It also lets WordPress know about the block without loading its JavaScript, and in current versions, frontend assets listed in it can load only when the block is on the page. Tooling and the plugin directory also read it. I would describe it to a front-end team as the package manifest for a block.</p>

<p><strong>Likely follow-up:</strong> What does <code>apiVersion</code> do? It selects the block API version; version 3 (WordPress 6.3 and later) is the current one, and it affects how the editor iframe handles the block.</p>

<p><strong>Red flag:</strong> Treating it as optional config, or registering blocks only in JavaScript with no PHP-side registration.</p>
</details>

<details>
<summary>
Mid
What is the difference between a static block and a dynamic block?</summary>

<p><strong>Model answer:</strong> A static block builds its HTML in the JavaScript <code>save()</code> function, and that HTML is stored in <code>post_content</code>, wrapped in block comment delimiters. A dynamic block returns <code>null</code> from <code>save()</code>, stores only the delimiter comment and its attributes, and PHP generates the markup on each front-end request, through <code>render.php</code> (set with the <code>render</code> field in <code>block.json</code>) or a <code>render_callback</code>. Static is simple and cheap to serve, but changing the markup later risks validation errors on old content unless you write deprecations. Dynamic is right when output depends on live data, such as posts, settings or the current user, or when you expect to change markup often. The cost is PHP work per request, so I would keep queries light and cache where it makes sense.</p>

<p><strong>Likely follow-up:</strong> What variables does <code>render.php</code> get? <code>$attributes</code>, <code>$content</code> and <code>$block</code> (the <code>WP_Block</code> instance).</p>

<p><strong>Red flag:</strong> Saying dynamic blocks are "just PHP blocks" and ignoring that the editor side is still JavaScript, or being unable to name a core example such as Latest Posts.</p>
</details>

<details>
<summary>
Mid
How would you explain a block's <code>attributes</code>, <code>edit</code> and <code>save</code> to a front-end team that has never used React?</summary>

<p><strong>Model answer:</strong> <code>attributes</code> are the block's data, like the props or data-attributes of a component. <code>edit</code> is a React component that renders the editing UI inside the editor and updates attributes with <code>setAttributes</code>, much like a controlled form that re-renders when state changes. <code>save</code> is a pure function that takes the attributes and returns the final HTML to store, so it must not depend on anything except those attributes. Controls in the sidebar come from <code>InspectorControls</code>, and the wrapper element gets editor classes and supports through <code>useBlockProps</code> (and <code>useBlockProps.save()</code> in <code>save</code>). The part that surprises HTML developers is that WordPress later re-runs <code>save</code> to check the stored HTML, which is why <code>save</code> has to stay stable.</p>

<p><strong>Likely follow-up:</strong> Where does <code>InnerBlocks</code> fit? It renders a nested area for other blocks, and in static blocks <code>save</code> must output <code>InnerBlocks.Content</code>.</p>

<p><strong>Red flag:</strong> Putting random values, dates or API calls inside <code>save</code>, which makes the output non-deterministic.</p>
</details>



### Real-world scenarios



<details>
<summary>
Mid
An editor opens a page and a block shows "This block contains unexpected or invalid content." What happened and what do you do?</summary>

<p><strong>Model answer:</strong> When the editor loads a post, it runs the block's current <code>save()</code> with the stored attributes and compares the result with the HTML saved in the post. A mismatch triggers this message. Common causes are a plugin or theme update that changed the block's markup, someone hand-editing the block in the code editor, or a filter altering the output. I first check what changed recently and whether the front end still looks right, which it usually does. For one block I would copy its markup as a backup, then try "Attempt Block Recovery". If many posts are affected after our own change, the real fix is a deprecation for the old markup, or reverting the release. I would avoid "Convert to HTML" or removing the block unless needed, since those rewrite the stored content.</p>

<p><strong>Likely follow-up:</strong> How do you prevent it in your own blocks? Keep <code>save()</code> stable, add a <code>deprecated</code> entry (old <code>attributes</code>, <code>save</code> and optional <code>migrate</code>) when markup must change, or use a dynamic block.</p>

<p><strong>Red flag:</strong> Telling editors to "just click Resolve" on every page, or editing the database directly without a backup.</p>
</details>

<details>
<summary>
Senior
A client deactivated a block plugin and now their pages look broken. What remains, and how do you recover?</summary>

<p><strong>Model answer:</strong> It depends on the block type. Static blocks keep their saved HTML in <code>post_content</code>, so the content usually still renders, but the plugin's CSS and JS are gone, so styling and behaviour may break. In the editor, the unregistered blocks appear as unsupported or missing blocks. Dynamic blocks have no stored markup, so with the plugin off they may output nothing, unless the block saved an HTML fallback. My first step is to reactivate the plugin on a staging copy to confirm the cause, then take a backup. After that I inventory which blocks are used, for example by searching <code>post_content</code> for the block name with WP-CLI, and decide between keeping the plugin, rebuilding those blocks with core blocks or a custom block, or converting content with a script. I would then tell the client that this is the lock-in risk, and that removal needs a migration plan.</p>

<p><strong>Likely follow-up:</strong> How would you reduce lock-in up front? Prefer extensions on core blocks, use patterns for layout, keep the theme in charge of global styles, and document which plugin blocks are used.</p>

<p><strong>Red flag:</strong> Promising that "nothing is lost because it is all in the database" without checking dynamic blocks and styling.</p>
</details>

<details>
<summary>
Mid
A client wants a feature that a block plugin does about 80 percent of. Your team lead asks for a recommendation.</summary>

<p><strong>Model answer:</strong> I would first define the missing 20 percent and how important it is to the business, then look at options in order of risk. Can core blocks plus a block style, variation or small amount of CSS cover it? Does the plugin expose filters or settings for the gap? Is the plugin maintained and loaded only when its blocks are used? Otherwise, a small custom block may be cleaner than patching or forking the plugin, because forks make updates painful. I would give the lead a short comparison of build time, ongoing maintenance, performance impact and exit cost for each option. My recommendation is the smallest solution that the team can still maintain in two years.</p>

<p><strong>Likely follow-up:</strong> Would you ever edit the plugin's files? No; changes are lost on update, so I would use hooks, a child extension, or replace the block.</p>

<p><strong>Red flag:</strong> Modifying plugin code directly, or defaulting to custom development without costing it.</p>
</details>

<details>
<summary>
Senior
Your team lead asks you to choose between a custom block and a block pattern for a recurring "feature callout" section.</summary>

<p><strong>Model answer:</strong> I ask whether editors need to change structure and whether the section needs logic. A pattern is a saved arrangement of core blocks: it is quick to build, needs no JavaScript build, and editors can freely change it, but existing uses do not update when the pattern changes (unless it is a synced pattern, where one shared copy is edited everywhere). A custom block makes sense when the structure must be enforced, the data should be stored as clean attributes, behaviour needs code, or design changes should update the markup everywhere. For a simple icon, heading and text callout I would use a pattern, possibly with a locked structure through the template. If it grows into something with logic or strict markup, I would move to a block, ideally dynamic. I would also check how the theme's <code>theme.json</code> styles can cover the look.</p>

<p><strong>Likely follow-up:</strong> What if the design changes next year? A synced pattern or a dynamic block updates old content, while an unsynced pattern does not.</p>

<p><strong>Red flag:</strong> Building a custom block for every repeated layout because it feels more "professional".</p>
</details>

<details>
<summary>
Senior
The editor has become slow on long pages with many blocks, and the front end loads many block plugin assets. How do you investigate?</summary>

<p><strong>Model answer:</strong> I would separate the editor from the front end. For the front end, I check the network panel and Query Monitor to see which block plugin CSS and JS files load on a page, and whether they load only where their blocks appear. Block-level asset loading helps here, but some plugins still enqueue global files. I compare that against a version of the page built with core blocks, so my findings are based on measurements, not vendor claims. For the editor, I test with plugins disabled one at a time, look for heavy blocks with live previews or many nested containers, and check the browser performance profile for long scripts. The fixes are usually removing unused plugin features, splitting very long pages, simplifying nesting, replacing a heavy block with a leaner one, and using caching and sensible image handling.</p>

<p><strong>Likely follow-up:</strong> What would you tell the client? Give measured numbers from before and after, and explain the trade-off between design flexibility and weight.</p>

<p><strong>Red flag:</strong> Blaming "Gutenberg is slow" without profiling, or trusting a plugin's own "score over 90" marketing claim.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Create a dynamic block that lists the latest three posts. Show <code>block.json</code> and <code>render.php</code>.</summary>

<p><strong>Model answer:</strong> I would register the block from <code>block.json</code> with a <code>render</code> field and an attribute for the count. The editor script returns <code>null</code> from <code>save</code>, and <code>render.php</code> builds the markup on the server. In the template I escape all output, use <code>get_block_wrapper_attributes()</code> for the wrapper so supports and classes apply, and cast the attribute to an integer. I would also reset post data after the loop. If the list were large or heavy, I would think about caching.</p>
my-plugin/blocks/latest-list/block.json


````json
{
  "apiVersion": 3,
  "name": "my-plugin/latest-list",
  "title": "Latest List",
  "category": "widgets",
  "attributes": {
    "count": { "type": "number", "default": 3 }
  },
  "supports": { "html": false },
  "editorScript": "file:./index.js",
  "render": "file:./render.php"
}
````


my-plugin/blocks/latest-list/render.php


````php
<?php
/**
 * Server-side render for my-plugin/latest-list.
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Saved content (empty here).
 * @var WP_Block $block      Block instance.
 */
$count = isset( $attributes['count'] ) ? absint( $attributes['count'] ) : 3;
$query = new WP_Query(
	array(
		'posts_per_page'      => $count,
		'ignore_sticky_posts' => true,
		'no_found_rows'       => true,
	)
);
?>
<ul <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>>
	<?php while ( $query->have_posts() ) : $query->the_post(); ?>
		<li><a href="<?php echo esc_url( get_permalink() ); ?>"><?php echo esc_html( get_the_title() ); ?></a></li>
	<?php endwhile; ?>
</ul>
<?php wp_reset_postdata(); ?>
````



<p><strong>Likely follow-up:</strong> How do you show it in the editor? Use <code>ServerSideRender</code> from <code>@wordpress/server-side-render</code> in <code>edit</code>, or build a client-side preview for better performance.</p>

<p><strong>Red flag:</strong> Echoing titles or URLs without escaping, forgetting <code>wp_reset_postdata()</code>, or leaving a <code>save</code> that still outputs markup.</p>
</details>

<details>
<summary>
Mid
Write the <code>edit</code> and <code>save</code> for a static "Notice" block with an editable message and a style choice in the sidebar.</summary>

<p><strong>Model answer:</strong> The block needs a <code>message</code> attribute sourced from HTML and a <code>tone</code> attribute with a default. In <code>edit</code>, I use <code>useBlockProps</code> for the wrapper, <code>RichText</code> for the text, and <code>InspectorControls</code> with a <code>PanelBody</code> and <code>SelectControl</code> for the tone. In <code>save</code>, I output the same wrapper with <code>useBlockProps.save()</code> and <code>RichText.Content</code>. I would scaffold it with <code>npx @wordpress/create-block</code>, which sets up <code>@wordpress/scripts</code> for <code>npm start</code> and <code>npm run build</code>. The markup in <code>save</code> must stay stable, because later changes need a deprecation.</p>
notice/src/index.js (block.json already declares attributes message and tone)


````text
import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import metadata from './block.json';

registerBlockType( metadata.name, {
	edit: ( { attributes, setAttributes } ) => {
		const { message, tone } = attributes;
		const blockProps = useBlockProps( { className: `is-${ tone }` } );
		return (
			<>
				<InspectorControls>
					<PanelBody title={ __( 'Settings', 'my-plugin' ) }>
						<SelectControl
							label={ __( 'Tone', 'my-plugin' ) }
							value={ tone }
							options={ [
								{ label: 'Info', value: 'info' },
								{ label: 'Warning', value: 'warning' },
							] }
							onChange={ ( value ) => setAttributes( { tone: value } ) }
						/>
					</PanelBody>
				</InspectorControls>
				<RichText
					{ ...blockProps }
					tagName="p"
					value={ message }
					onChange={ ( value ) => setAttributes( { message: value } ) }
					placeholder={ __( 'Write a notice...', 'my-plugin' ) }
				/>
			</>
		);
	},
	save: ( { attributes } ) => {
		const blockProps = useBlockProps.save( { className: `is-${ attributes.tone }` } );
		return (
			<RichText.Content { ...blockProps } tagName="p" value={ attributes.message } />
		);
	},
} );
````



<p><strong>Likely follow-up:</strong> Where is the <code>message</code> attribute defined? In <code>block.json</code> as <code>{ "type": "string", "source": "html", "selector": "p" }</code>; <code>tone</code> is a string with default <code>"info"</code>.</p>

<p><strong>Red flag:</strong> Different wrapper markup in <code>edit</code> and <code>save</code> with no <code>useBlockProps</code>, or hard-coded unescaped HTML strings instead of attributes.</p>
</details>

<details>
<summary>
Senior
Add a "Highlight" style to the core Quote block and a preset variation of the Group block, without writing a new block.</summary>

<p><strong>Model answer:</strong> A block style only adds a CSS class (<code>is-style-highlight</code>), so I register it in PHP with <code>register_block_style()</code> and put the CSS in the theme or plugin. A block variation is a preset of attributes and inner blocks for an existing block, registered in JavaScript with <code>registerBlockVariation()</code>. I give the variation a unique <code>name</code>, set <code>scope</code> so it appears in the inserter, and add <code>isActive</code> so the editor can recognise existing instances. This is the cheapest customisation path and survives plugin changes, because the content stays in core blocks. It is often better than a custom block for design-system needs.</p>
functions.php (PHP style) and editor script (JS variation)


````php
// PHP: a block style adds the class is-style-highlight.
add_action( 'init', function () {
	register_block_style(
		'core/quote',
		array(
			'name'  => 'highlight',
			'label' => __( 'Highlight', 'my-theme' ),
		)
	);
} );
````

````js
// JS (enqueued for the editor): a preset Group.
wp.domReady( () => {
	wp.blocks.registerBlockVariation( 'core/group', {
		name: 'promo-box',
		title: 'Promo box',
		scope: [ 'inserter' ],
		attributes: { className: 'promo-box' },
		innerBlocks: [
			[ 'core/heading', { level: 3, placeholder: 'Promo title' } ],
			[ 'core/paragraph', { placeholder: 'Promo text' } ],
		],
		isActive: ( blockAttributes ) => blockAttributes.className === 'promo-box',
	} );
} );
````



<p><strong>Likely follow-up:</strong> Style versus variation? A style is one CSS class; a variation can also set starting attributes and nested blocks.</p>

<p><strong>Red flag:</strong> Building a custom block just to add a CSS class, or registering a variation without a unique name.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://developer.wordpress.org/block-editor/getting-started/fundamentals/static-dynamic-rendering/">Static or Dynamic rendering of a block (Block Editor Handbook)</a></li>
<li><a href="https://developer.wordpress.org/news/2023/02/static-vs-dynamic-blocks-whats-the-difference/">Static vs. dynamic blocks: What's the difference? (WordPress Developer Blog)</a></li>
<li><a href="https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/">Metadata in block.json (Block Editor Handbook)</a></li>
<li><a href="https://developer.wordpress.org/block-editor/reference-guides/block-api/block-deprecation/">Block deprecation (Block Editor Handbook)</a></li>
<li><a href="https://developer.wordpress.org/block-editor/reference-guides/block-api/block-variations/">Block Variations (Block Editor Handbook)</a></li>
<li><a href="https://pixelgrade.com/docs/troubleshooting/unexpected-invalid-content-block-error">Unexpected or Invalid Content Block Error (Pixelgrade docs)</a></li>
</ul></p>
