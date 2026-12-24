---
title: "Mini-project: a dynamic Testimonial block"
description: "Build a block with an inspector panel, a media avatar, a PHP render file, block styles, and a pattern."
order: 18
section: "Module 4: Spectra and custom blocks"
minutes: 13
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Static vs dynamic</b> Plan the block and its data.

<em>Hour 2 · Guided</em> <b>Scaffold + edit()</b> Attributes, RichText, inspector.

<em>Hour 3 · Build alone</em> <b>render.php + styles</b> Escaped output, block style.

<em>Hour 4 · Review</em> <b>Test as an editor</b> Run the acceptance checklist.

## Senior HTML developer fast-track

<p>Lesson 18 is the whole of <strong>Day 11</strong> of the 30-day plan. Do all the hands-on tasks.</p>

<strong>Skim (you already know this)</strong> 

<p>Markup and styling for the testimonial.</p>

<strong>Spend your time on</strong> 

<p>A dynamic block end to end: attributes, Inspector controls, media upload, render.php with escaped output.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>Props passed to a component</td><td>$attributes passed to render.php</td></tr><tr><td>Settings panel UI</td><td>InspectorControls with PanelBody</td></tr><tr><td>Image upload field</td><td>MediaUpload / MediaPlaceholder</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Add a block variation and a pattern that uses your block, and make sure the block is fully keyboard accessible.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+dynamic+block+render+php+tutorial">Dynamic blocks with render.php</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+innerblocks+tutorial">InnerBlocks tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=gutenberg+inspectorcontrols+tutorial">InspectorControls tutorial</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll build

## 1 Static vs dynamic, and the plan

<table>
<thead><tr><th></th><th>Static block</th><th>Dynamic block</th></tr></thead>
<tbody>
<tr><td>Front-end HTML comes from</td><td><code>save()</code> in JavaScript, stored in <code>post_content</code></td><td>A PHP file (<code>render.php</code>) at every page view</td></tr>
<tr><td>Saved in the database</td><td>Block comment + full HTML</td><td>Block comment with attributes only (<code>save</code> returns <code>null</code>)</td></tr>
<tr><td>Change the markup later</td><td>Needs <code>deprecated</code> to avoid validation errors</td><td>Edit PHP; every existing block updates immediately</td></tr>
<tr><td>Can use live data (posts, options, current user)</td><td>No, markup is frozen at save time</td><td>Yes</td></tr>
<tr><td>Works if the plugin is removed</td><td>HTML stays visible (unstyled)</td><td>Outputs nothing without the plugin</td></tr>
</tbody>
</table>

<p>The Testimonial is a good dynamic block: its markup is ours to improve later, and the avatar should be rendered from the media library so the correct responsive image sizes are used. Planned attributes:</p>

<table>
<thead><tr><th>Attribute</th><th>Type</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><code>quote</code></td><td>string</td><td>The testimonial text (may include bold/italic/link).</td></tr>
<tr><td><code>author</code></td><td>string</td><td>Person's name.</td></tr>
<tr><td><code>role</code></td><td>string</td><td>Job title or company.</td></tr>
<tr><td><code>avatarId</code></td><td>number</td><td>Attachment ID of the avatar. The front end uses this.</td></tr>
<tr><td><code>avatarUrl</code></td><td>string</td><td>URL used only for the editor preview.</td></tr>
<tr><td><code>showAvatar</code></td><td>boolean</td><td>Toggle the avatar on or off.</td></tr>
</tbody>
</table>

<p><strong>InnerBlocks?</strong> Not here. A testimonial has fixed parts, so plain attributes are the right tool. <code>InnerBlocks</code> is for blocks that wrap <em>other blocks</em> (a card that can hold any heading, image, or button). If you used it in a dynamic block, <code>save()</code> would return <code>&lt;InnerBlocks.Content /&gt;</code> and your <code>render.php</code> would receive the inner HTML in <code>$content</code>.</p>

## 2 Scaffold and block.json

Terminal (inside wp-content/plugins)


````text
npx @wordpress/create-block@latest testimonial-block --namespace=wpdev --title="Testimonial" --variant=dynamic
cd testimonial-block
npm start
````


<p>The <code>dynamic</code> variant creates a <code>render.php</code> and configures <code>block.json</code> for it. If your version does not offer that option, scaffold normally and add the <code>render</code> field yourself. Then edit <code>src/block.json</code>:</p>

src/block.json


````json
{
	"$schema": "https://schemas.wp.org/trunk/block.json",
	"apiVersion": 3,
	"name": "wpdev/testimonial",
	"version": "0.1.0",
	"title": "Testimonial",
	"category": "text",
	"icon": "format-quote",
	"description": "A customer quote with name, role, and avatar.",
	"keywords": [ "quote", "review", "customer" ],
	"attributes": {
		"quote":      { "type": "string", "default": "" },
		"author":     { "type": "string", "default": "" },
		"role":       { "type": "string", "default": "" },
		"avatarId":   { "type": "number", "default": 0 },
		"avatarUrl":  { "type": "string", "default": "" },
		"showAvatar": { "type": "boolean", "default": true }
	},
	"supports": {
		"html": false,
		"align": [ "wide", "full" ],
		"color": { "background": true, "text": true },
		"spacing": { "padding": true },
		"typography": { "fontSize": true }
	},
	"styles": [
		{ "name": "default", "label": "Default", "isDefault": true },
		{ "name": "card", "label": "Card" }
	],
	"textdomain": "testimonial-block",
	"editorScript": "file:./index.js",
	"editorStyle": "file:./index.css",
	"style": "file:./style-index.css",
	"render": "file:./render.php"
}
````


<p>Because the block is dynamic, none of the attributes use a <code>source</code>: there is no saved HTML to read them from, so WordPress stores them as JSON in the block comment. The <code>styles</code> array registers two block styles; the selected style adds a class like <code>is-style-card</code> to the wrapper, which you style in CSS.</p>

## 3 edit(): RichText, InspectorControls, and the avatar

<p>The editor UI uses three layers: the block canvas (RichText for quote and author), the sidebar (<code>InspectorControls</code> with a <code>PanelBody</code> holding a <code>TextControl</code>, a <code>ToggleControl</code>, and the avatar picker), and the media library via <code>MediaUpload</code> wrapped in <code>MediaUploadCheck</code> (which hides the control from users without upload permission).</p>

src/edit.js


````text
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import { PanelBody, TextControl, ToggleControl, Button } from '@wordpress/components';
import './editor.scss';

export default function Edit( { attributes, setAttributes } ) {
	const { quote, author, role, avatarId, avatarUrl, showAvatar } = attributes;
	const blockProps = useBlockProps();

	const onSelectAvatar = ( media ) => {
		setAttributes( {
			avatarId: media.id,
			avatarUrl: media.sizes?.thumbnail?.url || media.url,
		} );
	};

	const removeAvatar = () => setAttributes( { avatarId: 0, avatarUrl: '' } );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Testimonial settings', 'testimonial-block' ) }>
					<TextControl
						label={ __( 'Role or company', 'testimonial-block' ) }
						value={ role }
						onChange={ ( value ) => setAttributes( { role: value } ) }
					/>
					<ToggleControl
						label={ __( 'Show avatar', 'testimonial-block' ) }
						checked={ showAvatar }
						onChange={ ( value ) => setAttributes( { showAvatar: value } ) }
					/>
					<MediaUploadCheck>
						<MediaUpload
							onSelect={ onSelectAvatar }
							allowedTypes={ [ 'image' ] }
							value={ avatarId }
							render={ ( { open } ) => (
								<Button variant="secondary" onClick={ open }>
									{ avatarId
										? __( 'Replace avatar', 'testimonial-block' )
										: __( 'Choose avatar', 'testimonial-block' ) }
								</Button>
							) }
						/>
					</MediaUploadCheck>
					{ avatarId ? (
						<Button variant="link" isDestructive onClick={ removeAvatar }>
							{ __( 'Remove avatar', 'testimonial-block' ) }
						</Button>
					) : null }
				</PanelBody>
			</InspectorControls>

			<figure { ...blockProps }>
				{ showAvatar && avatarUrl ? (
					<img className="wpdev-testimonial__avatar" src={ avatarUrl } alt="" />
				) : null }
				<blockquote>
					<RichText
						tagName="p"
						value={ quote }
						onChange={ ( value ) => setAttributes( { quote: value } ) }
						placeholder={ __( 'Write the testimonial...', 'testimonial-block' ) }
						allowedFormats={ [ 'core/bold', 'core/italic' ] }
					/>
				</blockquote>
				<figcaption>
					<RichText
						tagName="span"
						className="wpdev-testimonial__author"
						value={ author }
						onChange={ ( value ) => setAttributes( { author: value } ) }
						placeholder={ __( 'Author name', 'testimonial-block' ) }
						allowedFormats={ [] }
					/>
					{ role ? <span className="wpdev-testimonial__role">{ role }</span> : null }
				</figcaption>
			</figure>
		</>
	);
}
````


<p>Alternative: <code>MediaPlaceholder</code> (from <code>@wordpress/block-editor</code>) shows a large "Upload / Media Library" box on the canvas, which suits blocks where the image is the star. We use the sidebar <code>MediaUpload</code> because the avatar is secondary.</p>

<p>The scaffold's <code>save</code> must return <code>null</code> for a dynamic block. Make <code>src/index.js</code> look like this (and delete <code>src/save.js</code> if it exists):</p>

src/index.js


````text
import { registerBlockType } from '@wordpress/blocks';
import './style.scss';
import Edit from './edit';
import metadata from './block.json';

registerBlockType( metadata.name, {
	edit: Edit,
	save: () => null, // Front-end HTML is produced by render.php.
} );
````


<blockquote>

<p><strong>Why store avatarId and avatarUrl?</strong> The editor can preview from the URL instantly. The front end uses the <strong>ID</strong> so WordPress can build a proper responsive image tag (<code>srcset</code>, dimensions, lazy loading). The stored URL can go stale after a site move, so PHP never trusts it.</p></blockquote>

## 4 render.php: dynamic, escaped output

<p>For a block with <code>"render": "file:./render.php"</code>, WordPress includes that file for each block instance and gives it three variables:</p>

<ul>
<li><code>$attributes</code>: array of the block's attributes.</li>
<li><code>$content</code>: the saved inner content (empty here; filled with inner blocks' HTML if you used <code>InnerBlocks</code>).</li>
<li><code>$block</code>: the <code>WP_Block</code> object (name, context, inner blocks).</li>
</ul>

<p>Remember the rule from Module 2: <strong>escape late, at output</strong>. Attribute values are user input, even though only editors can set them.</p>

src/render.php


````php
<?php
/**
 * Front-end render for the Testimonial block.
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Inner content (unused).
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$quote      = isset( $attributes['quote'] ) ? $attributes['quote'] : '';
$author     = isset( $attributes['author'] ) ? $attributes['author'] : '';
$role       = isset( $attributes['role'] ) ? $attributes['role'] : '';
$avatar_id  = isset( $attributes['avatarId'] ) ? absint( $attributes['avatarId'] ) : 0;
$show_image = ! empty( $attributes['showAvatar'] ) && $avatar_id > 0;

// Nothing to show without a quote.
if ( '' === trim( wp_strip_all_tags( $quote ) ) ) {
	return;
}

$wrapper_attributes = get_block_wrapper_attributes();
?>
<figure <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by get_block_wrapper_attributes(). ?>>
	<?php if ( $show_image ) : ?>
		<?php
		echo wp_get_attachment_image(
			$avatar_id,
			'thumbnail',
			false,
			array(
				'class' => 'wpdev-testimonial__avatar',
				'alt'   => '',
			)
		);
		?>
	<?php endif; ?>

	<blockquote class="wpdev-testimonial__quote">
		<p><?php echo wp_kses_post( $quote ); ?></p>
	</blockquote>

	<?php if ( '' !== $author ) : ?>
		<figcaption class="wpdev-testimonial__caption">
			<span class="wpdev-testimonial__author"><?php echo esc_html( wp_strip_all_tags( $author ) ); ?></span>
			<?php if ( '' !== $role ) : ?>
				<span class="wpdev-testimonial__role"><?php echo esc_html( $role ); ?></span>
			<?php endif; ?>
		</figcaption>
	<?php endif; ?>
</figure>
````


<ul>
<li><code>get_block_wrapper_attributes()</code> is the PHP twin of <code>useBlockProps</code>: it outputs <code>class="wp-block-wpdev-testimonial ..."</code> plus colour, spacing, and style classes. Its result is already escaped; you can also pass extra attributes, for example <code>get_block_wrapper_attributes( array( 'class' =&gt; 'is-featured' ) )</code>.</li>
<li><code>wp_get_attachment_image()</code> returns a complete, escaped <code>&lt;img&gt;</code> with <code>srcset</code>. It returns an empty string for an invalid ID, so a deleted image fails safely.</li>
<li>The quote can include bold/italic, so it goes through <code>wp_kses_post()</code>; plain-text fields use <code>esc_html()</code>.</li>
<li>The early <code>return</code> outputs nothing when there is no quote, so an unfinished block never shows an empty box to visitors.</li>
</ul>

<blockquote>

<p><strong>Where is render.php?</strong> Source files in <code>src/</code> are copied to <code>build/</code> by the build tool. With the dynamic variant, <code>render.php</code> is copied alongside <code>block.json</code>. If the front end shows nothing, confirm <code>build/render.php</code> exists and <code>build/block.json</code> contains the <code>render</code> field.</p></blockquote>

## 5 Styles: layout, block style, and editor parity

<p><code>style.scss</code> loads on the front end and in the editor, so a single set of rules keeps both identical. Use the theme's colours through the <code>supports</code> controls (background and text colour), and keep your CSS to layout and typography.</p>

src/style.scss


````text
.wp-block-wpdev-testimonial {
	margin: 2rem 0;
	padding: 1.5rem;

	.wpdev-testimonial__avatar {
		width: 72px;
		height: 72px;
		border-radius: 50%;
		object-fit: cover;
	}

	blockquote {
		margin: 1rem 0;
		padding: 0;
		border: 0;
		font-size: 1.15em;
		line-height: 1.6;
	}

	.wpdev-testimonial__caption {
		display: flex;
		flex-direction: column;
		font-size: .9em;
	}

	.wpdev-testimonial__author {
		font-weight: 700;
	}

	.wpdev-testimonial__role {
		opacity: .75;
	}

	/* Block style: "Card" (adds is-style-card to the wrapper) */
	&.is-style-card {
		border: 1px solid currentColor;
		border-radius: 12px;
		box-shadow: 0 4px 14px rgba(0, 0, 0, .08);
	}
}
````


<p>Select the block in the editor and look in the sidebar for <strong>Styles</strong> (under the block settings): <em>Default</em> and <em>Card</em> appear, because of the <code>styles</code> array in <code>block.json</code>.</p>

## 6 A variation and a pattern that use your block

<p>A <strong>variation</strong> is a preset version of your block in the inserter. Register one in JavaScript (add to <code>src/index.js</code> after <code>registerBlockType</code>):</p>

src/index.js (addition)


````text
import { registerBlockVariation } from '@wordpress/blocks';
import { __ } from '@wordpress/i18n';

registerBlockVariation( metadata.name, {
	name: 'testimonial-no-avatar',
	title: __( 'Testimonial (no avatar)', 'testimonial-block' ),
	description: __( 'A testimonial without a photo.', 'testimonial-block' ),
	attributes: { showAvatar: false },
	scope: [ 'inserter' ],
} );
````


<p>A <strong>pattern</strong> is a saved arrangement of blocks. Register one in PHP so editors can insert a section containing your block. The content string is block markup; a dynamic block needs only its comment:</p>

testimonial-block.php (addition)


````php
function wpdev_testimonial_register_pattern() {
	register_block_pattern(
		'wpdev/testimonial-section',
		array(
			'title'      => __( 'Testimonial section', 'testimonial-block' ),
			'categories' => array( 'text' ),
			'content'    => '<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group">
<!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">What customers say</h2>
<!-- /wp:heading -->
<!-- wp:wpdev/testimonial {"quote":"Sample quote.","author":"Alex Example","role":"Customer","showAvatar":false} /-->
</div>
<!-- /wp:group -->',
		)
	);
}
add_action( 'init', 'wpdev_testimonial_register_pattern' );
````


<p>Insert the pattern from the inserter's <strong>Patterns</strong> tab and confirm the Testimonial inside it is editable. (If you ever need a pattern without a plugin, block themes can also load pattern files from a theme's <code>patterns/</code> folder; that is Module 3 territory.)</p>

## 7 Test it as an editor, then acceptance criteria

<p>A developer's job is not done when the code compiles. Switch to thinking like the person who will use the block every week. Run <code>npm run build</code>, then log in as a user with the <em>Editor</em> role (create one under Users) and go through this checklist.</p>

<p><strong>Acceptance criteria</strong> (all must pass):</p>

<ul>
<li>The block appears in the inserter as <strong>Testimonial</strong>, with the quote icon and a sensible description.</li>
<li>Typing a quote, author, and role updates the block live; the role field and show-avatar toggle are in the sidebar.</li>
<li>Choosing an avatar from the media library shows a preview in the editor; Remove avatar clears it.</li>
<li>The front end outputs a <code>figure</code> with <code>blockquote</code>, caption, and (if enabled) a responsive image with an empty <code>alt</code> because it is decorative next to the visible name.</li>
<li>A quote containing <code>&lt;script&gt;alert(1)&lt;/script&gt;</code> typed into the code editor is rendered harmlessly (the script tag is removed by <code>wp_kses_post</code>).</li>
<li>An empty block prints nothing on the front end; no PHP warnings appear in <code>debug.log</code> (Module 1 debugging).</li>
<li>The <em>Card</em> block style changes the appearance; colour and padding supports from the sidebar work.</li>
<li>The "Testimonial (no avatar)" variation and the "Testimonial section" pattern both insert correctly.</li>
<li>After deactivating and reactivating the plugin, saved testimonials still render and no validation error appears.</li>
<li><code>npm run lint:js</code> reports no errors.</li>
</ul>

<p><strong>Stretch goals.</strong> </p>

<ul>
<li>Register a third block style (for example <em>Minimal</em>) and style it.</li>
<li>Add a <code>rating</code> number attribute (1 to 5) with a <code>RangeControl</code> and render stars with accessible text in PHP.</li>
<li>Add <code>viewScript</code> and a tiny <code>view.js</code> that does something on the front end (for example toggling a "Read more" for long quotes).</li>
<li><strong>Block Bindings API (read-only mention).</strong> WordPress 6.5 introduced block bindings, which connect a block attribute to a data source such as a custom field. Binding support was initially limited to certain core blocks and attributes, so read the Block Bindings page in the official block-editor handbook before assuming your custom block can use it. It is a good bridge to Module 9 (ACF Blocks).</li>
</ul>

<blockquote>

<p><strong>Ship it</strong> Run <code>npm run plugin-zip</code> and install the resulting zip on a second local site. If the block works there with no <code>node_modules</code>, your plugin is properly self-contained.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Scaffold <code>testimonial-block</code> and write <code>block.json</code> with the six attributes, supports, and two styles.
</li>
<li>
Build <code>edit.js</code> with RichText, a PanelBody (TextControl + ToggleControl), and the MediaUpload avatar picker.
</li>
<li>
Write <code>render.php</code> using <code>get_block_wrapper_attributes()</code>, <code>wp_kses_post()</code>, <code>esc_html()</code>, and <code>wp_get_attachment_image()</code>.
</li>
<li>
Add the Card block style CSS, a "no avatar" variation, and a registered pattern that contains the block.
</li>
<li>
Log in as an Editor and tick every acceptance criterion; note any failure and fix it.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Using a <code>source</code> on attributes in a dynamic block.</b> There is no saved HTML to read from, so those attributes come back empty. Leave them as plain JSON attributes.</li>
<li><b>Echoing attributes unescaped in <code>render.php</code>.</b> Every value must go through <code>esc_html()</code>, <code>esc_attr()</code>, <code>esc_url()</code>, or <code>wp_kses_post()</code> at the point of output.</li>
<li><b>Forgetting <code>save: () =&gt; null</code>.</b> A leftover static <code>save()</code> writes markup into the database, and the front end may show it instead of your PHP output, or fail validation later.</li>
</ul>

## Self-check

<details><summary>Why does the avatar use an attachment ID on the front end instead of the stored URL?</summary>
With an ID, <code>wp_get_attachment_image()</code> produces a proper responsive <code>img</code> (srcset, sizes, dimensions) and survives site moves. A stored URL can become wrong and has no responsive sizes.
</details>

<details><summary>What are <code>$attributes</code>, <code>$content</code>, and <code>$block</code> in render.php?</summary>
<code>$attributes</code> is the block's data array, <code>$content</code> is the inner blocks' rendered HTML (empty if there are none), and <code>$block</code> is the <code>WP_Block</code> instance with name, context, and inner blocks.
</details>

<details><summary>When would you add InnerBlocks to this block?</summary>
If editors needed to place arbitrary blocks inside it (for example a heading and a button under the quote). The testimonial has fixed fields, so attributes are simpler and safer.
</details>

Mark Lesson 18 complete
