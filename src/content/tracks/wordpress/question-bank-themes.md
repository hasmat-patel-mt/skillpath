---
title: "Question bank: Themes"
description: "Interview questions about Themes, with answers."
order: 60
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>Explain the template hierarchy with an example. (Basic)</summary>

WordPress picks the most specific template that exists. For a single post of type event with slug 'launch': single-event-launch.php, single-event.php, single.php, singular.php, index.php. Pages, archives, taxonomies and the front page each have their own chain. In block themes the same logic maps to files in templates/.

</details>

<details>
<summary>Classic theme vs block theme: how do you choose? (Intermediate)</summary>

A block theme is built from HTML templates, template parts and theme.json, and clients edit layout in the Site Editor. A classic theme is PHP templates with the Customizer. Choose block themes for new builds where editors need layout control; keep classic where the project depends on PHP-heavy templating, legacy plugins or an existing codebase. Hybrid themes can mix both.

</details>

<details>
<summary>How do you correctly add CSS and JavaScript to a theme? (Basic)</summary>

Register and enqueue on the wp\_enqueue\_scripts hook, never hard-code tags in header.php. Use wp\_enqueue\_style and wp\_enqueue\_script with dependencies, a version (filemtime is handy in development) and in\_footer or the strategy argument for defer/async.

````php
add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style( 'site', get_theme_file_uri( 'style.css' ), array(), wp_get_theme()->get( 'Version' ) );
	wp_enqueue_script( 'site', get_theme_file_uri( 'app.js' ), array(), '1.0', array( 'in_footer' => true, 'strategy' => 'defer' ) );
} );
````

</details>

<details>
<summary>What does theme.json do and why is it preferred over custom CSS? (Intermediate)</summary>

It declares design settings and styles in one place: palette, typography, spacing, layout widths, per-block and per-element styles, and which controls the editor shows. WordPress generates CSS custom properties and consistent block styles from it, keeps the editor and front end in sync, and lets users override values in the Site Editor, which hand-written CSS cannot.

</details>
