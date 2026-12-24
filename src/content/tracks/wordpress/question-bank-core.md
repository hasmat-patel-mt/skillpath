---
title: "Question bank: Core"
description: "Interview questions about Core, with answers."
order: 58
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>What happens, in order, when a visitor requests a WordPress page? (Basic)</summary>

The web server routes the request to index.php, which loads wp-blog-header.php and wp-load.php. wp-config.php is read, core is loaded, active plugins load, then the theme's functions.php. WordPress parses the URL into query vars (WP::parse\_request), builds the main WP\_Query, selects a template using the template hierarchy, and runs the Loop to print HTML. Hooks fire throughout (plugins\_loaded, init, wp, template\_redirect, wp\_head, wp\_footer).

</details>

<details>
<summary>What is the difference between a post, a page and a custom post type? (Basic)</summary>

All are rows in wp\_posts distinguished by post\_type. Posts are chronological and use categories and tags; pages are hierarchical and standalone. A custom post type (register\_post\_type) is your own content model, such as event or product, and can have its own taxonomies, capabilities, archive and REST support.

</details>

<details>
<summary>Explain the main database tables and how meta data is stored. (Intermediate)</summary>

wp\_posts holds content of every post type; wp\_postmeta stores key/value pairs per post; wp\_users and wp\_usermeta hold users; wp\_options stores site settings (with an autoload flag); wp\_terms, wp\_term\_taxonomy and wp\_term\_relationships store taxonomies; wp\_comments and wp\_commentmeta store comments. Meta is an EAV structure, so meta queries on large tables can be slow and need care.

</details>
