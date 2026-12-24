---
title: "Question bank: Queries"
description: "Interview questions about Queries, with answers."
order: 64
section: "Question bank"
minutes: 5
level: "Intermediate"
---

<details>
<summary>What is the Loop and when would you use a secondary WP\_Query? (Basic)</summary>

The Loop iterates over posts from the main query (have\_posts / the\_post). Use a new WP\_Query for additional lists, such as related posts, and call wp\_reset\_postdata afterwards. To alter the main query use the pre\_get\_posts hook instead of query\_posts.

````php
$q = new WP_Query( array( 'post_type' => 'event', 'posts_per_page' => 5, 'no_found_rows' => true ) );
while ( $q->have_posts() ) { $q->the_post(); the_title(); }
wp_reset_postdata();
````

</details>

<details>
<summary>Why is query\_posts discouraged, and what do you use instead? (Intermediate)</summary>

query\_posts replaces the main query after it ran, breaks pagination and conditional tags, and causes an extra database hit. Modify the main query with the pre\_get\_posts action (checking is\_main\_query and is\_admin), or create a separate WP\_Query for secondary lists.

</details>
