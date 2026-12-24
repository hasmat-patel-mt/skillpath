---
title: "Question bank: Security"
description: "Interview questions about Security, with answers."
order: 62
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>How do you protect against XSS in WordPress? (Basic)</summary>

Escape on output according to context: esc\_html for text nodes, esc\_attr for attributes, esc\_url for URLs, esc\_js or wp\_json\_encode for scripts, wp\_kses\_post for limited HTML. Validate and sanitize input too, but escaping at output is the rule that stops XSS.

</details>

<details>
<summary>What is a nonce and what does it protect against? (Basic)</summary>

A nonce is a time-limited token tied to a user, action and session, used to protect against CSRF: it proves the request came from your form or link. It is not authentication or authorization. Create with wp\_nonce\_field or wp\_create\_nonce and verify with check\_admin\_referer, check\_ajax\_referer or wp\_verify\_nonce, then also check capabilities.

````php
if ( ! isset( $_POST['_wpnonce'] ) || ! wp_verify_nonce( $_POST['_wpnonce'], 'save_event' ) ) {
	wp_die( 'Invalid request' );
}
if ( ! current_user_can( 'edit_post', $post_id ) ) {
	wp_die( 'Not allowed' );
}
````

</details>

<details>
<summary>How do you prevent SQL injection when writing custom queries? (Intermediate)</summary>

Prefer WP\_Query, get\_posts and the meta/tax APIs. For custom SQL, always use $wpdb-&gt;prepare with placeholders (%s, %d, %f), use $wpdb-&gt;esc\_like for LIKE patterns, and never concatenate user input. Use $wpdb-&gt;insert/update/delete which prepare for you.

````php
$rows = $wpdb->get_results( $wpdb->prepare(
	"SELECT ID FROM {$wpdb->posts} WHERE post_type = %s AND post_author = %d",
	'event', $user_id
) );
````

</details>

<details>
<summary>How do you handle capabilities and roles properly? (Intermediate)</summary>

Check the capability for the exact action (current\_user\_can( 'edit\_post', $id ), 'manage\_options', or a custom capability) rather than checking role names. Add custom capabilities to roles on activation. Check capability on every handler: admin pages, AJAX, REST callbacks, form submissions.

</details>
