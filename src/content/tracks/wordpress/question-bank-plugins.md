---
title: "Question bank: Plugins"
description: "Interview questions about Plugins, with answers."
order: 61
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>What belongs in a plugin versus the theme's functions.php? (Basic)</summary>

Anything that must survive a theme change (custom post types, shortcodes, business logic, integrations) belongs in a plugin. Presentation-only code (template tags, enqueues, menus, theme supports) belongs in the theme. Mixing them locks content to the theme.

</details>

<details>
<summary>What should happen on plugin activation, deactivation and uninstall? (Intermediate)</summary>

Activation: create tables or default options and flush rewrite rules after registering post types. Deactivation: clear scheduled events and flush rewrites; keep user data. Uninstall (uninstall.php or register\_uninstall\_hook): delete options, tables and meta that the plugin created, after confirming WP\_UNINSTALL\_PLUGIN is defined.

</details>

<details>
<summary>How do you structure a medium-sized plugin? (Intermediate)</summary>

A main file with the header that only bootstraps; classes autoloaded by Composer (PSR-4) or a simple loader; separate classes for admin, public, REST and blocks; prefixed or namespaced names; assets built into a build/ folder; translations in /languages; tests and a README. Hooks are registered in one place so the plugin is easy to read.

</details>
