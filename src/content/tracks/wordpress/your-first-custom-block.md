---
title: "Your first custom block"
description: "Set up Node.js, scaffold a block with create-block, and understand every file it generates."
order: 17
section: "Module 4: Spectra and custom blocks"
minutes: 11
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Tooling &amp; block.json</b> Node, scaffold, metadata.

<em>Hour 2 · Guided</em> <b>Scaffold a block</b> Run create-block, activate, insert.

<em>Hour 3 · Build alone</em> <b>Edit your block</b> Add attributes and RichText.

<em>Hour 4 · Review</em> <b>Break it on purpose</b> Trigger and fix a validation error.

## Senior HTML developer fast-track

<p>Lesson 17 shares <strong>Day 10</strong> of the 30-day plan with Lesson 16. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>JavaScript, ES modules, npm and build tools. If you have never used React, spend one hour on React basics first.</p>

<strong>Spend your time on</strong> 

<p>block.json, attributes, edit vs save vs render, and why block validation errors happen.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>React component</td><td>edit() function for the editor UI</td></tr><tr><td>props / state</td><td>attributes and setAttributes</td></tr><tr><td>npm scripts + bundler</td><td>@wordpress/scripts (npm start / npm run build)</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Deliberately change save() output and read the block validation error. Then explain why dynamic blocks avoid the problem.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+create+block+tutorial">create-block tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=gutenberg+block+development+for+beginners">Gutenberg block development</a></li><li><a href="https://www.youtube.com/results?search_query=block.json+explained+wordpress">block.json explained</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 Why blocks need a build step

<p>A block's editor interface is written in JavaScript using <strong>React</strong> and a syntax called <strong>JSX</strong> (HTML-like tags inside JavaScript). Browsers cannot run JSX directly, so a <em>build tool</em> converts it into plain JavaScript, bundles imports, and compiles Sass. WordPress packages all of this in <code>@wordpress/scripts</code> (often called <code>wp-scripts</code>), so you do not configure webpack yourself.</p>

<p><strong>Node.js and npm.</strong> Node runs JavaScript on your computer and <code>npm</code> installs packages. Install the current <strong>LTS</strong> version of Node from nodejs.org (current WordPress tooling needs a recent LTS), then check it:</p>

Terminal


````text
node --version
npm --version
````


<p>Both should print version numbers. If the commands are not found, restart your terminal (or computer) after installing.</p>

<blockquote>

<p><strong>Where does the code run?</strong> Your block's <code>edit()</code> function runs in the browser inside the editor. The front end is rendered either from the HTML your <code>save()</code> function produced (static block) or by PHP at request time (dynamic block). Keep that split in mind all week.</p></blockquote>

## 2 Scaffolding with @wordpress/create-block

<p><code>create-block</code> generates a complete plugin containing one block. Open a terminal <strong>inside</strong> <code>wp-content/plugins</code> of your local site and run:</p>

Terminal (inside wp-content/plugins)


````text
npx @wordpress/create-block@latest callout-note --namespace=wpdev --title="Callout Note"
cd callout-note
npm start
````


<p><code>npx</code> downloads and runs the tool once; no global install is needed. The first argument is the plugin folder name and block slug; <code>--namespace</code> is the prefix for your block name (so the block is <code>wpdev/callout-note</code>); <code>--title</code> is the label shown in the inserter. If you omit options it asks you questions. Other options exist (for example a <code>--variant dynamic</code> option and <code>--template</code> to use another starter); run <code>npx @wordpress/create-block --help</code> to see what your version supports.</p>

<p>What it generates (names may vary slightly by version; compare with your own folder):</p>


````text
callout-note/
├─ callout-note.php      main plugin file: header comment + register_block_type()
├─ package.json         scripts: start, build, format, lint:js, plugin-zip
├─ readme.txt            WordPress.org style readme
├─ src/                   ★ the code you edit
│  ├─ block.json          block metadata (the source of truth)
│  ├─ index.js            registers the block in the editor
│  ├─ edit.js             editor UI (React)
│  ├─ save.js             markup saved to the database (static blocks)
│  ├─ editor.scss         styles loaded in the editor only
│  ├─ style.scss          styles loaded in editor AND front end
│  └─ view.js             optional JS for the front end (newer scaffolds)
├─ build/                 ★ generated output; WordPress loads from here
│  ├─ block.json  index.js  index.css  style-index.css  index.asset.php
└─ node_modules/         installed tools (large; never edit, never commit)
````


<p>Activate the plugin in <strong>Plugins → Installed Plugins</strong>, then add the block to a page by searching its title in the inserter. If you do not see it, check that <code>npm start</code> or <code>npm run build</code> has created the <code>build/</code> folder.</p>

## 3 Build commands: npm start vs npm run build

<table>
<thead><tr><th>Command</th><th>What it does</th><th>When</th></tr></thead>
<tbody>
<tr><td><code>npm start</code></td><td>Development build that watches <code>src/</code> and rebuilds on every save. Leave it running. Reload the editor to see changes.</td><td>While coding</td></tr>
<tr><td><code>npm run build</code></td><td>One-off production build: minified, optimised output in <code>build/</code>.</td><td>Before deploying or zipping</td></tr>
<tr><td><code>npm run format</code></td><td>Formats your code to WordPress style.</td><td>Before committing</td></tr>
<tr><td><code>npm run lint:js</code></td><td>Checks JavaScript for errors and style issues.</td><td>Before committing</td></tr>
<tr><td><code>npm run plugin-zip</code></td><td>Creates an installable zip containing only the needed files (not <code>node_modules</code>).</td><td>Delivering the plugin</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Edit src, not build</strong> The <code>build/</code> folder is overwritten on every build. WordPress loads your block from <code>build/</code>, but you always edit files in <code>src/</code>. If a change does not appear, confirm the watcher is running and hard-refresh the editor.</p></blockquote>

## 4 block.json: the block's metadata

<p><code>block.json</code> describes your block in one declarative file. WordPress reads it on the PHP side (to register the block and enqueue its assets) and the JavaScript side (to register it in the editor). The field names below are all valid; the scaffold already creates most of them.</p>

src/block.json


````json
{
	"$schema": "https://schemas.wp.org/trunk/block.json",
	"apiVersion": 3,
	"name": "wpdev/callout-note",
	"version": "0.1.0",
	"title": "Callout Note",
	"category": "text",
	"icon": "megaphone",
	"description": "A highlighted note with editable text.",
	"keywords": [ "note", "callout" ],
	"example": {},
	"attributes": {
		"message": {
			"type": "string",
			"source": "html",
			"selector": "p"
		}
	},
	"supports": {
		"html": false,
		"color": { "background": true, "text": true },
		"spacing": { "padding": true }
	},
	"textdomain": "callout-note",
	"editorScript": "file:./index.js",
	"editorStyle": "file:./index.css",
	"style": "file:./style-index.css"
}
````


<table>
<thead><tr><th>Field</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>apiVersion</code></td><td>Block API version. Use <code>3</code> for new blocks (current WordPress); it requires <code>useBlockProps</code> in your markup, which the scaffold already does.</td></tr>
<tr><td><code>name</code></td><td>Unique <code>namespace/slug</code>. Appears in the saved comment: <code>&lt;!-- wp:wpdev/callout-note --&gt;</code>. Never rename it once content exists.</td></tr>
<tr><td><code>title</code>, <code>description</code>, <code>keywords</code></td><td>What editors see and search for in the inserter.</td></tr>
<tr><td><code>category</code></td><td>Inserter group, for example <code>text</code>, <code>media</code>, <code>design</code>, <code>widgets</code>, <code>theme</code>, <code>embed</code>.</td></tr>
<tr><td><code>icon</code></td><td>A Dashicon name (without the <code>dashicons-</code> prefix) or, in JavaScript, an SVG element.</td></tr>
<tr><td><code>attributes</code></td><td>The block's data. Each has a <code>type</code> and optionally a <code>default</code> and a <code>source</code> (next subtopic).</td></tr>
<tr><td><code>supports</code></td><td>Switches on built-in features (colour, spacing, typography, alignment, anchor, and more) with no code. <code>"html": false</code> hides the "Edit as HTML" option.</td></tr>
<tr><td><code>editorScript</code></td><td>JS loaded in the editor only. <code>file:./index.js</code> is resolved relative to <code>block.json</code> (the one in <code>build/</code>).</td></tr>
<tr><td><code>editorStyle</code> / <code>style</code></td><td>CSS for the editor only, and CSS for both editor and front end. <code>style</code> is loaded on the front end only when the block is on the page.</td></tr>
<tr><td><code>render</code></td><td>Path to a PHP file for dynamic blocks (<code>file:./render.php</code>). Tomorrow's topic.</td></tr>
<tr><td><code>viewScript</code></td><td>JS loaded on the front end only when the block is used.</td></tr>
<tr><td><code>styles</code>, <code>variations</code>, <code>example</code>, <code>parent</code>, <code>ancestor</code></td><td>Style choices, preset variations, inserter preview data, and where the block may be placed. Use only when needed.</td></tr>
</tbody>
</table>

<blockquote>

<p><strong>Teach it back</strong> Being able to explain <code>block.json</code> to a teammate is a module checkpoint. Practise by reading it aloud: "This block is named X, it stores these attributes, supports these features, and loads these files."</p></blockquote>

## 5 Attributes, edit(), and save()

<p><strong>Attributes</strong> are the block's data. For a <em>static</em> block, an attribute can have a <code>source</code> that tells WordPress where to find the value inside the saved HTML:</p>

<ul>
<li><code>"source": "html"</code> with a <code>selector</code>: the value is the inner HTML of that element.</li>
<li><code>"source": "attribute"</code> with <code>selector</code> and <code>attribute</code>: the value is an HTML attribute (for example an image <code>src</code>).</li>
<li><strong>No source:</strong> the value is stored as JSON inside the block comment: <code>&lt;!-- wp:wpdev/callout-note {"level":2} --&gt;</code>.</li>
</ul>

<p><strong><code>edit()</code></strong> is a React component that draws the block in the editor. <strong><code>save()</code></strong> returns the HTML stored in the database. Here is a complete static Callout Note:</p>

src/edit.js


````text
import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText } from '@wordpress/block-editor';
import './editor.scss';

export default function Edit( { attributes, setAttributes } ) {
	const blockProps = useBlockProps();

	return (
		<div { ...blockProps }>
			<RichText
				tagName="p"
				value={ attributes.message }
				onChange={ ( message ) => setAttributes( { message } ) }
				placeholder={ __( 'Write your note...', 'callout-note' ) }
				allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] }
			/>
		</div>
	);
}
````


src/save.js


````text
import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const blockProps = useBlockProps.save();

	return (
		<div { ...blockProps }>
			<RichText.Content tagName="p" value={ attributes.message } />
		</div>
	);
}
````


src/index.js


````text
import { registerBlockType } from '@wordpress/blocks';
import './style.scss';
import Edit from './edit';
import save from './save';
import metadata from './block.json';

registerBlockType( metadata.name, {
	edit: Edit,
	save,
} );
````


<ul>
<li><code>useBlockProps()</code> returns the wrapper's props (class name such as <code>wp-block-wpdev-callout-note</code>, colour and spacing classes from <code>supports</code>, and editor behaviour). You must spread it onto the root element. In <code>save()</code> use <code>useBlockProps.save()</code>.</li>
<li><code>RichText</code> is the editable text component. It stores formatting as HTML. In <code>save()</code> use <code>RichText.Content</code>, never <code>RichText</code> itself.</li>
<li><code>setAttributes</code> updates data; the editor re-renders and the post becomes dirty.</li>
<li>The JavaScript receives <code>name</code>, <code>attributes</code>, and so on from <code>block.json</code> automatically; you do not repeat them in <code>registerBlockType</code>.</li>
</ul>

## 6 PHP registration, front end, and block validation errors

<p>The scaffold's main plugin file registers the block from the <code>build</code> folder. It reads <code>build/block.json</code> and registers the block and all assets it declares:</p>

callout-note.php (generated, trimmed)


````php
<?php
/**
 * Plugin Name: Callout Note
 * Description: A highlighted note block.
 * Version:     0.1.0
 * Text Domain: callout-note
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function wpdev_callout_note_block_init() {
	register_block_type( __DIR__ . '/build' );
}
add_action( 'init', 'wpdev_callout_note_block_init' );
````


<p>Newer versions of the scaffold may use a different registration helper (for example one based on a block manifest in WordPress 6.7 and later). The idea is the same: the PHP side points at the built metadata. Read the file your version generated.</p>

<p><strong>On the front end.</strong> Save a page with the block and view the source. For a static block you will see exactly the HTML that <code>save()</code> returned, wrapped in comments in the database only (the comments are stripped on output):</p>

What is stored in post_content


````html
<!-- wp:wpdev/callout-note -->
<div class="wp-block-wpdev-callout-note"><p>Remember to back up first.</p></div>
<!-- /wp:wpdev/callout-note -->
````


<p><strong>Block validation errors.</strong> When the editor loads a post, it runs your <code>save()</code> function on the stored attributes and compares the result to the HTML in the database. If they differ, you see <em>"This block contains unexpected or invalid content"</em> with an <strong>Attempt Block Recovery</strong> button. Typical causes:</p>

<ul>
<li>You changed <code>save()</code> (a class, a tag, an attribute) after posts already existed.</li>
<li>You changed an attribute's <code>selector</code>, <code>source</code>, or <code>type</code> in <code>block.json</code>.</li>
<li>Someone edited the saved HTML by hand in the code editor.</li>
<li>A plugin or filter alters the block's saved output.</li>
</ul>

<p>The professional fix when you must change a static block's markup on a live site is the <code>deprecated</code> array in <code>registerBlockType</code>: you keep the old <code>attributes</code> and old <code>save</code> there so WordPress can recognise and migrate old content. This is one reason <strong>dynamic blocks</strong> (tomorrow) are easier to maintain: with <code>save()</code> returning <code>null</code> there is no saved markup to invalidate.</p>

<blockquote>

<p><strong>Do it on purpose once</strong> Insert and save your Callout Note, then change a class name in <code>save.js</code> and reload the editor. Seeing the validation error once, in a safe place, means you will recognise it instantly at work.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Install Node.js LTS and confirm <code>node --version</code> and <code>npm --version</code> both print versions.
</li>
<li>
Scaffold <code>callout-note</code> with create-block, run <code>npm start</code>, activate the plugin, and insert the block on a page.
</li>
<li>
Replace the generated edit/save with the RichText version; type a note, save, and inspect it in the Code editor and on the front end.
</li>
<li>
Add <code>supports</code> for colour and spacing in <code>src/block.json</code> and confirm the sidebar shows the new controls.
</li>
<li>
Trigger a block validation error by editing <code>save.js</code>, then fix it and click Attempt Block Recovery on the broken block.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Editing files in <code>build/</code>.</b> They are regenerated every build, so your changes vanish. Edit <code>src/</code> only.</li>
<li><b>Forgetting <code>useBlockProps</code>.</b> Without spreading it on the root element, wrapper classes, supports (colours, spacing), and selection behaviour do not work.</li>
<li><b>Changing <code>save()</code> or the block <code>name</code> after content exists.</b> It causes validation errors on every existing instance. Add a <code>deprecated</code> entry, or make the block dynamic.</li>
</ul>

## Self-check

<details><summary>Which file does WordPress read to register your block on the PHP side?</summary>
The <code>block.json</code> inside <code>build/</code> (copied from <code>src/block.json</code> by the build). <code>register_block_type( __DIR__ . '/build' )</code> points at that folder.
</details>

<details><summary>What is the difference between <code>npm start</code> and <code>npm run build</code>?</summary>
<code>npm start</code> runs a development watcher that rebuilds on save. <code>npm run build</code> makes a one-off optimised production build. Use start while coding, build before shipping.
</details>

<details><summary>Why does a static block show "unexpected or invalid content" after you edit save.js?</summary>
The editor re-runs <code>save()</code> and compares its output with the HTML stored in the database. If they differ, validation fails. Existing content needs a <code>deprecated</code> definition to migrate cleanly.
</details>

Mark Lesson 17 complete
