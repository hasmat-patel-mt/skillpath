---
title: "theme.json deep dive"
description: "Define your design system once (colours, fonts, spacing, widths) and let WordPress generate the CSS and the editor controls from it."
order: 14
section: "Module 3: Gutenberg editor and block themes"
minutes: 11
level: "Intermediate"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>Settings vs styles</b> Read subtopics 1–5.

<em>Hour 2 · Guided</em> <b>Build the tokens</b> Palette, fonts, sizes, spacing, widths.

<em>Hour 3 · Build alone</em> <b>Style the blocks</b> Elements, button, style variation.

<em>Hour 4 · Review</em> <b>Verify</b> Inspect generated CSS variables in DevTools.

## Senior HTML developer fast-track

<p>Lesson 14 shares <strong>Day 8</strong> of the 30-day plan with Lesson 13. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>CSS custom properties, type scales and spacing systems.</p>

<strong>Spend your time on</strong> 

<p>theme.json as a design-token source: settings vs styles, generated --wp--preset variables, per-block styles, style variations.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>CSS custom properties</td><td>--wp--preset--color--primary and friends, generated from theme.json</td></tr><tr><td>Design tokens JSON / Style Dictionary</td><td>theme.json settings</td></tr><tr><td>Sass maps and mixins</td><td>theme.json styles.blocks and elements</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Define a full token set (colours, fluid type scale, spacing scale) and create three style variations (light, dark, brand).</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=theme.json+tutorial+wordpress">theme.json tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+theme.json+explained+settings+styles">theme.json explained</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+theme+style+variations">Style variations</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 What theme.json is and how it is structured

<p><code>theme.json</code> is a configuration file at the theme root. WordPress reads it to (a) decide which editor controls exist and what presets are offered, and (b) generate global CSS. Think of it as your theme's design tokens plus default styling.</p>

theme.json (skeleton)


````json
{
	"$schema": "https://schemas.wp.org/trunk/theme.json",
	"version": 3,
	"settings": { },
	"styles": { },
	"customTemplates": [ ],
	"templateParts": [ ]
}
````


<ul>
<li><strong><code>version</code></strong>: the schema version. Version 3 is current from WordPress 6.6; version 2 is still read by newer releases. For a new theme use 3, and read the handbook's note on differences before upgrading an older theme, because default presets behave slightly differently.</li>
<li><strong><code>settings</code></strong>: what is <em>available</em>: palette, font sizes, spacing sizes, content widths, and which controls are on or off. Presets here create CSS variables and CSS classes.</li>
<li><strong><code>styles</code></strong>: what is <em>applied</em>: the actual colours, fonts, and spacing on the site, on elements, and on specific blocks.</li>
<li>The <code>$schema</code> line gives VS Code autocompletion and warnings while you type. It costs nothing, so always include it.</li>
</ul>

<blockquote>

<p><strong>Precedence</strong> Settings and styles are merged in this order: WordPress core defaults, then the theme (parent, then child), then <strong>user changes made in the Styles panel</strong> (stored in the database). The last one wins. That is why a colour you changed in the Site Editor can hide a change you make in the file.</p></blockquote>

## 2 Colour: palette, gradients and duotone

theme.json → settings.color


````text
"settings": {
	"color": {
		"defaultPalette": false,
		"defaultGradients": false,
		"defaultDuotone": false,
		"custom": false,
		"palette": [
			{ "slug": "base",     "color": "#ffffff", "name": "Base" },
			{ "slug": "contrast", "color": "#111827", "name": "Contrast" },
			{ "slug": "primary",  "color": "#0b5fff", "name": "Primary" },
			{ "slug": "accent",   "color": "#f59e0b", "name": "Accent" }
		],
		"gradients": [
			{
				"slug": "primary-to-accent",
				"gradient": "linear-gradient(135deg, #0b5fff 0%, #f59e0b 100%)",
				"name": "Primary to accent"
			}
		],
		"duotone": [
			{
				"slug": "brand-duotone",
				"colors": [ "#111827", "#f59e0b" ],
				"name": "Brand duotone"
			}
		]
	}
}
````


<ul>
<li>Every palette entry becomes a <strong>CSS variable</strong> <code>--wp--preset--color--primary</code> and helper classes <code>.has-primary-color</code> and <code>.has-primary-background-color</code>. Blocks use these when an editor picks the colour.</li>
<li><code>defaultPalette: false</code> hides the WordPress default colours, so editors only see yours. <code>custom: false</code> removes the free colour picker, which is how you enforce brand colours.</li>
<li><strong>Duotone</strong> filters recolour an image with two colours (dark and light). Editors can pick one in the Image block's settings; you can also apply one by default under <code>styles.blocks</code>.</li>
<li>Keep contrast accessible: text on background should reach at least 4.5:1 (WCAG AA). Use a contrast checker on every text/background pair you ship.</li>
</ul>

<blockquote>

<p><strong>Checkpoint idea</strong> Because blocks reference the palette by slug, changing the <code>color</code> value of <code>primary</code> in this one place changes the brand colour site-wide, including already-published content.</p></blockquote>

## 3 Typography: font families, sizes and fluid type

theme.json → settings.typography


````text
"settings": {
	"typography": {
		"fluid": true,
		"fontFamilies": [
			{
				"slug": "system",
				"name": "System",
				"fontFamily": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
			},
			{
				"slug": "inter",
				"name": "Inter",
				"fontFamily": "Inter, sans-serif",
				"fontFace": [
					{
						"fontFamily": "Inter",
						"fontWeight": "400 700",
						"fontStyle": "normal",
						"fontDisplay": "swap",
						"src": [ "file:./assets/fonts/inter-variable.woff2" ]
					}
				]
			}
		],
		"fontSizes": [
			{ "slug": "small",  "name": "Small",  "size": "0.875rem" },
			{ "slug": "medium", "name": "Medium", "size": "1.125rem" },
			{
				"slug": "large", "name": "Large", "size": "2rem",
				"fluid": { "min": "1.5rem", "max": "2rem" }
			},
			{
				"slug": "x-large", "name": "Extra large", "size": "3rem",
				"fluid": { "min": "2rem", "max": "3rem" }
			}
		]
	}
}
````


<ul>
<li><code>fontFamilies</code> create <code>--wp--preset--font-family--inter</code>. The <code>fontFace</code> array lets you <strong>self-host</strong> a font from your theme (<code>file:./</code> points inside the theme folder), which avoids a third-party request to a font CDN and helps privacy and speed. Only include font files whose licence allows it.</li>
<li><code>fontSizes</code> create <code>--wp--preset--font-size--large</code>. Use <code>rem</code> so sizes respect the visitor's browser settings.</li>
<li><strong>Fluid typography</strong>: with <code>typography.fluid</code> on, sizes scale smoothly between a minimum and a maximum as the viewport changes. Each size can set its own <code>fluid.min</code> and <code>fluid.max</code>, or let WordPress calculate them. This is the closest thing to “per-breakpoint font size” without writing media queries.</li>
</ul>

## 4 Spacing and layout widths

theme.json → settings.spacing and settings.layout


````text
"settings": {
	"layout": {
		"contentSize": "720px",
		"wideSize": "1200px"
	},
	"spacing": {
		"units": [ "px", "rem", "%", "vw" ],
		"padding": true,
		"margin": true,
		"blockGap": true,
		"spacingSizes": [
			{ "slug": "20", "name": "XS", "size": "0.5rem" },
			{ "slug": "30", "name": "S",  "size": "1rem" },
			{ "slug": "40", "name": "M",  "size": "1.5rem" },
			{ "slug": "50", "name": "L",  "size": "2.5rem" },
			{ "slug": "60", "name": "XL", "size": "4rem" }
		]
	}
}
````


<ul>
<li><strong><code>layout.contentSize</code></strong> is the width of Constrained layouts (the column of readable text). <strong><code>wideSize</code></strong> is the width of blocks aligned Wide. Full-aligned blocks go edge to edge. Both are exposed as <code>--wp--style--global--content-size</code> and <code>--wp--style--global--wide-size</code>.</li>
<li><code>spacingSizes</code> become <code>--wp--preset--spacing--40</code> and show as a stepped slider in padding, margin, and gap controls. Using presets keeps spacing consistent across blocks. (<code>spacingScale</code> is an alternative that generates steps automatically from a start value and increment.)</li>
<li>Turning <code>padding</code>, <code>margin</code>, or <code>blockGap</code> off removes those controls for editors, useful to protect a design.</li>
</ul>

## 5 Custom CSS variables with settings.custom

<p>Anything that does not have a built-in preset type can live in <code>settings.custom</code>. WordPress converts the nested keys to kebab-case CSS variables with the <code>--wp--custom--</code> prefix:</p>

theme.json


````text
"settings": {
	"custom": {
		"lineHeight": { "body": 1.6, "heading": 1.2 },
		"radius": { "card": "12px" },
		"shadow": { "card": "0 6px 20px rgba(17, 24, 39, 0.12)" }
	}
}
````



````text
Generated CSS variables
--wp--custom--line-height--body:    1.6;
--wp--custom--line-height--heading: 1.2;
--wp--custom--radius--card:         12px;
--wp--custom--shadow--card:         0 6px 20px rgba(17, 24, 39, 0.12);
````


<p>Note how <code>lineHeight</code> (camelCase) became <code>line-height</code>. Use these variables in <code>styles</code> (shown next) or in any CSS file.</p>

## 6 The styles section: global, elements, and blocks

<p>Presets are the <em>menu</em>; <code>styles</code> is the <em>order</em>. Inside <code>styles</code> you can refer to a preset with either <code>var(--wp--preset--color--primary)</code> or the shorthand <code>var:preset|color|primary</code>.</p>

theme.json → styles


````text
"styles": {
	"color": {
		"background": "var:preset|color|base",
		"text": "var:preset|color|contrast"
	},
	"typography": {
		"fontFamily": "var:preset|font-family|inter",
		"fontSize": "var:preset|font-size|medium",
		"lineHeight": "var(--wp--custom--line-height--body)"
	},
	"spacing": {
		"blockGap": "var:preset|spacing|40",
		"padding": {
			"left": "var:preset|spacing|40",
			"right": "var:preset|spacing|40"
		}
	},
	"elements": {
		"link": {
			"color": { "text": "var:preset|color|primary" },
			":hover": { "typography": { "textDecoration": "none" } }
		},
		"heading": {
			"typography": { "fontWeight": "700", "lineHeight": "var(--wp--custom--line-height--heading)" }
		},
		"h1": { "typography": { "fontSize": "var:preset|font-size|x-large" } },
		"h2": { "typography": { "fontSize": "var:preset|font-size|large" } },
		"button": {
			"color": {
				"background": "var:preset|color|primary",
				"text": "var:preset|color|base"
			},
			"border": { "radius": "var(--wp--custom--radius--card)" },
			"spacing": { "padding": { "top": "0.75rem", "bottom": "0.75rem", "left": "1.5rem", "right": "1.5rem" } }
		}
	},
	"blocks": {
		"core/post-title": {
			"typography": { "fontSize": "var:preset|font-size|x-large" }
		},
		"core/image": {
			"border": { "radius": "var(--wp--custom--radius--card)" }
		},
		"core/button": {
			"variations": {
				"outline": {
					"color": { "background": "transparent", "text": "var:preset|color|primary" },
					"border": { "color": "var:preset|color|primary", "width": "2px", "style": "solid" }
				}
			}
		}
	}
}
````


<ul>
<li><strong>Global styles</strong> (top-level <code>color</code>, <code>typography</code>, <code>spacing</code>) are the body defaults.</li>
<li><strong>Elements</strong> (<code>link</code>, <code>heading</code>, <code>h1</code>–<code>h6</code>, <code>button</code>, <code>caption</code>, <code>cite</code>) style HTML-level things everywhere. Pseudo-classes such as <code>:hover</code> and <code>:focus</code> are supported on links and buttons.</li>
<li><strong>Blocks</strong> (<code>core/post-title</code>, <code>core/image</code>…) style one block type. The most specific rule wins, so a block rule overrides an element rule.</li>
<li><strong>Block style variations</strong>: a registered block style such as the Button's <em>Outline</em> can be restyled under <code>variations</code> as above. Support for defining variations purely in <code>theme.json</code> and in separate files arrived in the 6.x series; if your version ignores it, fall back to CSS targeting <code>.is-style-outline</code>.</li>
<li>Cannot express something? Add a raw <code>"css"</code> string under <code>styles</code> (or under a block) as an escape hatch. Prefer structured properties first.</li>
</ul>

## 7 Style variations in styles/

<p>A <strong>style variation</strong> is a whole alternate design stored as a JSON file in <code>styles/</code>. Editors switch between them under <strong>Styles → Browse styles</strong>. A variation contains the same keys as <code>theme.json</code> plus a <code>title</code>:</p>

styles/midnight.json


````json
{
	"$schema": "https://schemas.wp.org/trunk/theme.json",
	"version": 3,
	"title": "Midnight",
	"settings": {
		"color": {
			"palette": [
				{ "slug": "base",     "color": "#0b1220", "name": "Base" },
				{ "slug": "contrast", "color": "#f3f4f6", "name": "Contrast" },
				{ "slug": "primary",  "color": "#6ea8ff", "name": "Primary" }
			]
		}
	},
	"styles": {
		"color": {
			"background": "var:preset|color|base",
			"text": "var:preset|color|contrast"
		}
	}
}
````


<p>Because blocks use slugs, the variation recolours the entire site with no markup changes. This is the payoff of using presets everywhere. More recent releases also support smaller partial variations (for example colour-only or typography-only files in subfolders of <code>styles/</code>); see the handbook for the exact folder names your WordPress version expects.</p>

## 8 Using the generated CSS in your own code

<p>Every preset becomes a variable available to all CSS on the page, including your own stylesheet or a plugin:</p>

style.css or Additional CSS


````text
.promo-card {
	background: var(--wp--preset--color--accent);
	color: var(--wp--preset--color--contrast);
	padding: var(--wp--preset--spacing--40);
	border-radius: var(--wp--custom--radius--card);
	font-size: var(--wp--preset--font-size--medium);
	max-width: var(--wp--style--global--content-size);
}
````


<table>
<thead><tr><th>Defined in settings…</th><th>Variable pattern</th><th>Example</th></tr></thead>
<tbody>
<tr><td><code>color.palette</code></td><td><code>--wp--preset--color--{slug}</code></td><td><code>--wp--preset--color--primary</code></td></tr>
<tr><td><code>color.gradients</code></td><td><code>--wp--preset--gradient--{slug}</code></td><td><code>--wp--preset--gradient--primary-to-accent</code></td></tr>
<tr><td><code>typography.fontFamilies</code></td><td><code>--wp--preset--font-family--{slug}</code></td><td><code>--wp--preset--font-family--inter</code></td></tr>
<tr><td><code>typography.fontSizes</code></td><td><code>--wp--preset--font-size--{slug}</code></td><td><code>--wp--preset--font-size--large</code></td></tr>
<tr><td><code>spacing.spacingSizes</code></td><td><code>--wp--preset--spacing--{slug}</code></td><td><code>--wp--preset--spacing--40</code></td></tr>
<tr><td><code>custom.*</code></td><td><code>--wp--custom--{path-in-kebab-case}</code></td><td><code>--wp--custom--radius--card</code></td></tr>
</tbody>
</table>

<p>To see the real output, open DevTools on the front end and inspect the <code>body</code> element, or look for the inline <code>global-styles-inline-css</code> style tag in the page source.</p>

## 9 Validation and getting unstuck

<ul>
<li><strong>Invalid JSON is silent.</strong> A trailing comma or missing quote can make WordPress ignore the file. Keep the <code>$schema</code> line so VS Code underlines errors, or paste into a JSON validator.</li>
<li><strong>Use the official reference.</strong> The Global Settings and Styles reference in the Theme Handbook lists every valid property and which blocks support it. If a property does nothing, the block may not support that feature, or your version may be older.</li>
<li><strong>Still no change?</strong> Check whether a user customisation in Site Editor → Styles is overriding the file, hard-refresh to avoid cached CSS, and look for the variable in DevTools.</li>
</ul>

## Hands-on tasks

<ul>
<li>
Write a complete <code>settings</code> block: a 4–6 colour palette, 2 font families, 4 font sizes (two fluid), 5 spacing sizes, and content/wide widths. Open the editor and confirm each appears.
</li>
<li>
Style global text and background, link and heading elements, and the Button element using only preset variables.
</li>
<li>
Change the <code>primary</code> colour value once and verify buttons, links, and a block coloured with Primary all update.
</li>
<li>
Add a style variation file (for example <code>styles/midnight.json</code>) and switch to it under Styles → Browse styles.
</li>
<li>
Inspect the front end in DevTools and write down 6 generated variables and where each comes from in your <code>theme.json</code>.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Hard-coding hex colours inside blocks and templates.</b> Brand changes then need many edits. Use palette slugs everywhere.</li>
<li><b>Putting style values in <code>settings</code> or presets in <code>styles</code>.</b> Settings define options; styles apply them. A <code>background</code> key under <code>settings.color</code> does nothing.</li>
<li><b>Forgetting that Site Editor Styles override the file.</b> Reset your user customisations while testing <code>theme.json</code> changes.</li>
</ul>

## Self-check

<details><summary>What is the difference between settings and styles?</summary>
<code>settings</code> declare the available options and presets (and generate variables and controls). <code>styles</code> apply values to the site, elements, and blocks.
</details>

<details><summary>Which CSS variable does a palette colour with slug "accent" create?</summary>
<code>--wp--preset--color--accent</code>.
</details>

<details><summary>How do you limit editors to your brand colours only?</summary>
Set <code>defaultPalette</code> to <code>false</code> and <code>custom</code> to <code>false</code> under <code>settings.color</code>, and define your own palette.
</details>

Mark Lesson 14 complete
