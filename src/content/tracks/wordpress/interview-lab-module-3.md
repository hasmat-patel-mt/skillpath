---
title: "Interview lab: module 3"
description: "Questions companies ask about module 3, with model answers."
order: 48
section: "Interview labs"
minutes: 13
level: "Intermediate"
---

<p>Interviewers use this topic to check that you understand the modern WordPress editing model (blocks, patterns, theme.json, the Site Editor) and, above all, where each customisation lives and who wins when two layers disagree. As an experienced front-end developer, lean on what you already know about design tokens, CSS custom properties and component libraries, then show you can map them to WordPress terms.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
What is the difference between a block theme and a classic theme?</summary>

<p><strong>Model answer:</strong> A classic theme builds pages with PHP template files such as <code>header.php</code>, <code>single.php</code> and <code>footer.php</code>, and design options usually live in the Customizer or PHP. A block theme builds templates and template parts out of block markup (HTML files in <code>templates/</code> and <code>parts/</code>) and is configured mainly through <code>theme.json</code>, so site owners can edit headers, footers and templates visually in the Site Editor. The practical difference is who can change what: with a block theme, much of the structure and design is editable without code. Classic themes still give you full PHP control, which suits very custom logic, and they remain supported. A block theme needs at minimum <code>style.css</code> and <code>templates/index.html</code>.</p>

<p><strong>Likely follow-up:</strong> Can a classic theme use <code>theme.json</code>? Yes, it can be added to a classic theme to control editor settings and global styles, which is how hybrid themes work, but the Site Editor template editing is only available to block themes.</p>

<p><strong>Red flag:</strong> Saying block themes "have no PHP" or that classic themes are deprecated. Block themes can still use <code>functions.php</code>, and both types are supported.</p>
</details>

<details>
<summary>
Junior
How is a block stored in the database, and why does the editor save comment delimiters in the markup?</summary>

<p><strong>Model answer:</strong> Block content is stored in <code>post_content</code> as HTML with special comments, for example <code>&lt;!-- wp:paragraph --&gt;</code> followed by the HTML and a closing comment. Attributes that cannot be derived from the HTML go into the opening comment as JSON. The comments let WordPress parse the content into a block tree without guessing. Static blocks save their final HTML, which the editor validates against the block's <code>save</code> function when it loads. Dynamic blocks keep little or nothing in the HTML and render through PHP on each request. Because the markup is plain HTML, the content still displays if the plugin is deactivated, though dynamic blocks will disappear.</p>

<p><strong>Likely follow-up:</strong> What causes "This block contains unexpected or invalid content"? The saved HTML no longer matches what the current <code>save</code> function would output, often after a code change; a deprecation entry lets old markup migrate.</p>

<p><strong>Red flag:</strong> Believing blocks are stored in a separate table, or editing the comment JSON by hand in production without understanding validation.</p>
</details>

<details>
<summary>
Mid
In <code>theme.json</code>, what is the difference between <code>settings</code> and <code>styles</code>?</summary>

<p><strong>Model answer:</strong> <code>settings</code> controls what the editor offers: which controls appear, the colour palette, font sizes, spacing sizes, content width and so on. <code>styles</code> applies actual style values, at the root, per element (links, headings, buttons) or per block under <code>blocks</code>. Presets declared in <code>settings</code> generate CSS custom properties and utility classes, and <code>styles</code> can then reference them. For example I define a palette entry in settings and set the body background to <code>var(--wp--preset--color--base)</code> in styles. Keeping them separate means I can restrict what editors may change without hard-coding values.</p>

<p><strong>Likely follow-up:</strong> Where would you disable custom colour picking? In <code>settings.color</code>, for example by turning off custom colours so editors can pick only from the palette.</p>

<p><strong>Red flag:</strong> Putting raw hex values everywhere in styles and treating <code>theme.json</code> as just another stylesheet.</p>
</details>

<details>
<summary>
Mid
Explain synced and unsynced patterns. When would you use each?</summary>

<p><strong>Model answer:</strong> A pattern is a reusable arrangement of blocks. An unsynced pattern is inserted as a copy: once placed, those blocks are ordinary blocks and can be edited independently, so it is a starting layout. A synced pattern (formerly reusable blocks) is stored once, as a <code>wp_block</code> post, and every place it appears reflects edits made to the source. I use unsynced patterns for page sections that should vary, such as a hero or pricing table, and synced ones for content that must be identical everywhere, such as a legal notice or a site-wide call to action. In recent versions, overrides let editors change selected content inside a synced pattern while the layout stays shared.</p>

<p><strong>Likely follow-up:</strong> Can a pattern registered by the theme be synced? No, theme or plugin registered patterns are unsynced; synced patterns are created and stored in the database.</p>

<p><strong>Red flag:</strong> Using a synced pattern for something that needs per-page variation, then being surprised that one edit changes the whole site.</p>
</details>



### Real-world scenarios



<details>
<summary>
Mid
A client says: "Please change our brand blue everywhere." How do you do this in a block theme, and what could go wrong?</summary>

<p><strong>Model answer:</strong> I would first check how the blue is used. If the theme defines it as a colour preset in <code>theme.json</code> and content uses the preset, changing the palette value updates headings, buttons and backgrounds through <code>--wp--preset--color--*</code>. That is the design-token benefit. Things that can go wrong are hard-coded hex values in block attributes or custom CSS, colours set in a user's Styles customisation (which override the theme), and old content that used custom colours instead of presets. I would search content and CSS for the old hex value, check Styles in the Site Editor for user overrides, and test the front end and the editor. I would also tell the client which approach they will use in future, edit in Styles or ask me to change the theme file.</p>

<p><strong>Likely follow-up:</strong> Why did the theme.json change not show on the site? A user-level value saved in the database (global styles) overrides the theme file, so you reset or edit that customisation.</p>

<p><strong>Red flag:</strong> Find-and-replace of hex codes in the database as the first move, with no mention of presets or the user layer.</p>
</details>

<details>
<summary>
Senior
You deploy a header change in your theme's template part file, but the live site still shows the old header. What is happening?</summary>

<p><strong>Model answer:</strong> Most likely someone edited that template part in the Site Editor. User edits are saved in the database as <code>wp_template_part</code> (and <code>wp_template</code> for templates) posts, and the saved version takes priority over the file in the theme. Global style changes work the same way through a <code>wp_global_styles</code> post. I would open Appearance, Editor, then the template part, and look for the customised indicator; resetting or clearing the customisation falls back to the theme file. Longer term, I would agree a policy: structural changes through code and version control, content-like tweaks in the editor, and a process to review or export customisations before a deploy. Caching can also hide changes, so I would rule that out too.</p>

<p><strong>Likely follow-up:</strong> How do you move customisations into code? Use the Site Editor export (or inspect the customised template), then commit the markup to the theme files.</p>

<p><strong>Red flag:</strong> Overwriting files repeatedly, or clearing caches only, without realising the database copy takes precedence.</p>
</details>

<details>
<summary>
Senior
Your team lead asks how you would migrate a client's classic theme to a block theme. How do you approach it, and how would you explain it to a front-end team?</summary>

<p><strong>Model answer:</strong> I would audit first: templates, template parts, widgets, menus, Customizer settings, shortcodes, custom post types and plugin integrations. Then decide between a full block theme and a hybrid, because a hybrid (classic templates plus <code>theme.json</code>) is a safe first step. For a full migration I map each PHP template to an HTML template and each header or footer to a template part, move colours, type scales and spacing into <code>theme.json</code> presets, and replace widget areas and Customizer options with patterns or global styles. For the front-end team I describe it as: <code>theme.json</code> is the design-token file that generates CSS custom properties, patterns are reusable component markup, and templates are layout compositions of blocks instead of PHP partials. I would migrate on staging, compare screenshots, and keep complex dynamic logic as custom blocks or server-rendered blocks.</p>

<p><strong>Likely follow-up:</strong> What happens to widgets and the Customizer? Widgets are replaced by template parts and blocks; Customizer settings must be rebuilt as styles or options.</p>

<p><strong>Red flag:</strong> Promising a one-click conversion, or switching themes on production without a content and plugin audit.</p>
</details>

<details>
<summary>
Mid
Editors keep breaking page layouts by dragging blocks and changing spacing. What do you do?</summary>

<p><strong>Model answer:</strong> I would reduce the freedom rather than blame the editors. In <code>theme.json</code> I can disable custom spacing, colours or font sizes and offer only presets, so every choice stays on the design system. For key pages I would provide patterns, or locked templates with <code>templateLock</code> or block locking, so structure cannot be moved or removed while content stays editable. I can set layout constraints (content and wide sizes) so alignment is controlled, and I would remove blocks that are not needed from the inserter. Finally I would write a short editor guide and check role permissions. The aim is guard rails that preserve flexibility where it matters.</p>

<p><strong>Likely follow-up:</strong> Does locking stop admins? Not necessarily; lock settings can be changed by users with sufficient capability, so locking is a guard rail, not security.</p>

<p><strong>Red flag:</strong> Removing the block editor entirely, or relying on CSS <code>!important</code> hacks to undo editor choices.</p>
</details>

<details>
<summary>
Senior
A client has a block theme and wants custom changes to it. Should you edit the theme directly or build a child theme, and what changes for a block child theme?</summary>

<p><strong>Model answer:</strong> If it is a third-party theme that receives updates, I would use a child theme so updates do not wipe customisations. A block child theme needs a <code>style.css</code> with a <code>Template:</code> header naming the parent. Its <code>theme.json</code> is merged with the parent's, and child templates, template parts and patterns override files of the same path. That makes it a good place for palette changes, extra patterns and a few template overrides. For a theme the agency fully owns, a child theme adds needless layers. I would also warn that Site Editor customisations are stored in the database and sit above both themes.</p>

<p><strong>Likely follow-up:</strong> Does the child need <code>functions.php</code>? Not unless you need PHP, and it loads in addition to the parent's.</p>

<p><strong>Red flag:</strong> Editing a vendor theme in place, or copying the whole parent theme into the child.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Write a <code>theme.json</code> fragment that defines a brand palette, a content width, and a button style that uses the palette. Show the generated CSS variable name.</summary>

<p><strong>Model answer:</strong> Settings define presets, and styles reference them. WordPress generates <code>--wp--preset--color--{slug}</code> properties plus utility classes. Using the variable in styles keeps one source of truth, so a palette change flows everywhere.</p>
theme.json


````json
{
  "$schema": "https://schemas.wp.org/trunk/theme.json",
  "version": 3,
  "settings": {
    "color": {
      "custom": false,
      "palette": [
        { "slug": "brand", "name": "Brand", "color": "#0b5fff" },
        { "slug": "ink",   "name": "Ink",   "color": "#14161a" },
        { "slug": "paper", "name": "Paper", "color": "#ffffff" }
      ]
    },
    "layout": { "contentSize": "720px", "wideSize": "1200px" }
  },
  "styles": {
    "color": {
      "background": "var(--wp--preset--color--paper)",
      "text": "var(--wp--preset--color--ink)"
    },
    "blocks": {
      "core/button": {
        "color": {
          "background": "var(--wp--preset--color--brand)",
          "text": "var(--wp--preset--color--paper)"
        }
      }
    }
  }
}
````



<p>The brand colour is available as <code>--wp--preset--color--brand</code>, and as the class <code>has-brand-color</code> or <code>has-brand-background-color</code>.</p>

<p><strong>Likely follow-up:</strong> What is <code>settings.custom</code> for? Your own tokens, output as <code>--wp--custom--*</code> with camelCase converted to kebab-case.</p>

<p><strong>Red flag:</strong> Writing invalid JSON, hard-coding hex in styles, or not knowing the variable naming convention.</p>
</details>

<details>
<summary>
Mid
Register a block pattern from PHP in a plugin or theme, and explain the alternative that needs no PHP registration.</summary>

<p><strong>Model answer:</strong> I register categories and patterns on <code>init</code> with a namespaced name. The alternative in block themes is to drop a PHP file into the <code>/patterns</code> folder with a comment header (Title, Slug, Categories and so on); it is registered automatically. Use only one method per pattern. Pattern content is block markup, and any text should be translated and escaped when generated through PHP.</p>
functions.php


````php
add_action( 'init', 'mytheme_register_patterns' );
function mytheme_register_patterns() {
	register_block_pattern_category(
		'mytheme-sections',
		array( 'label' => __( 'Theme sections', 'mytheme' ) )
	);

	register_block_pattern(
		'mytheme/cta',
		array(
			'title'      => __( 'Call to action', 'mytheme' ),
			'categories' => array( 'mytheme-sections' ),
			'content'    => '<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group">
<!-- wp:heading --><h2 class="wp-block-heading">' . esc_html__( 'Ready to start?', 'mytheme' ) . '</h2><!-- /wp:heading -->
</div>
<!-- /wp:group -->',
		)
	);
}
````



<p><strong>Likely follow-up:</strong> What does the <code>/patterns</code> file header look like? A PHP comment with <code>Title:</code>, <code>Slug: mytheme/cta</code> and <code>Categories:</code>, followed by the markup.</p>

<p><strong>Red flag:</strong> Registering outside <code>init</code>, forgetting a namespace in the slug, or registering the same pattern twice.</p>
</details>

<details>
<summary>
Senior
Show how you would register a custom block style variation for the Button block and style it, so editors get a one-click "Outline" option.</summary>

<p><strong>Model answer:</strong> I register the style in PHP (or in the block's <code>block.json</code>), which adds an <code>is-style-outline</code> class. Then I style it either in CSS or through <code>theme.json</code> under <code>styles.blocks.core/button.variations</code>. Only registered variations are styled. Using <code>theme.json</code> means the style appears in the Styles UI and uses presets, which is better for token consistency than a separate stylesheet.</p>
functions.php


````php
add_action( 'init', 'mytheme_register_button_style' );
function mytheme_register_button_style() {
	register_block_style(
		'core/button',
		array(
			'name'  => 'outline-brand',
			'label' => __( 'Outline brand', 'mytheme' ),
		)
	);
}
````


theme.json (excerpt)


````text
"styles": {
  "blocks": {
    "core/button": {
      "variations": {
        "outline-brand": {
          "color": {
            "background": "transparent",
            "text": "var(--wp--preset--color--brand)"
          },
          "border": {
            "width": "2px",
            "style": "solid",
            "color": "var(--wp--preset--color--brand)"
          }
        }
      }
    }
  }
}
````



<p><strong>Likely follow-up:</strong> How is this different from a theme style variation? A block style changes one block's look; a theme style variation (a file in <code>/styles</code>) swaps a whole set of global styles such as colours and typography.</p>

<p><strong>Red flag:</strong> Adding the class name by hand in editors, or styling without registering the variation.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://developer.wordpress.org/block-editor/how-to-guides/themes/global-settings-and-styles/">Block Editor Handbook: Global Settings and Styles (theme.json)</a></li>
<li><a href="https://developer.wordpress.org/themes/features/block-patterns/">Theme Handbook: Block Patterns</a></li>
<li><a href="https://developer.wordpress.org/themes/global-settings-and-styles/">Theme Handbook: Global Settings and Styles overview</a></li>
<li><a href="https://developer.wordpress.org/themes/block-themes/templates-and-template-parts/">Theme Handbook: Templates and Template Parts overview</a></li>
</ul></p>
