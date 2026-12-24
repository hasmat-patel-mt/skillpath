---
title: "Question bank: Hooks"
description: "Interview questions about Hooks, with answers."
order: 59
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>What is the difference between an action and a filter? (Basic)</summary>

An action lets you run code at a point (do\_action / add\_action) and returns nothing meaningful. A filter receives a value, may change it and must return it (apply\_filters / add\_filter). Both take a priority (default 10) and an accepted-args count.

````php
add_action( 'init', 'my_register_things' );
add_filter( 'the_title', function ( $title ) {
	return trim( $title ); // must return
} );
````

</details>

<details>
<summary>How do hook priorities work, and how would you remove another plugin's hook? (Intermediate)</summary>

Lower numbers run earlier; equal priorities run in the order added. To remove a callback you need the exact same hook, callback and priority, and the removal must run after the original was added (for example on init or plugins\_loaded with a later priority). Closures cannot be removed without a stored reference, and class methods need the object instance.

</details>
