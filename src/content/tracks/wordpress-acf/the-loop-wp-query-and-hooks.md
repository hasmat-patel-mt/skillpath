---
title: "The Loop, WP_Query and hooks"
description: "Display posts with the main Loop and a custom query, and change WordPress behaviour with actions and filters."
order: 4
section: "Phase 0: WordPress under the hood"
minutes: 11
level: "Beginner"
---

<em>45 min &middot; Learn</em> <b>Queries and hooks</b> The Loop, WP_Query, actions, filters, pre_get_posts.

<em>45 min &middot; Guided</em> <b>Latest posts on the front page</b> A custom query with the card part, two filters.

<em>40 min &middot; Alone</em> <b>Change the blog query</b> pre_get_posts and query arguments.

<em>20 min &middot; Check</em> <b>AI check and self-check</b> A query answer with five problems.

<strong>You know this from HTML, CSS and JS</strong>

<p>You have copied a card six times and changed the text in each copy. The Loop is the end of that: you write the card once and WordPress repeats it for each post. Hooks are <code>addEventListener</code> for the server: <code>add_action( 'init', 'my_function' )</code> reads like <code>document.addEventListener( 'DOMContentLoaded', myFunction )</code>. A filter is a listener that is handed a value and must give it back.</p>

<strong>You know this from Elementor</strong>

<p>Elementor Pro's Posts widget and Loop Grid widget have a Query section: source (post type), include and exclude rules, order by, order, and a posts-per-page number. Those settings are <code>WP_Query</code> arguments with a user interface. The table below maps them. Elementor Pro also has a <strong>Query ID</strong> field: developers use it to change that widget's query in PHP with a hook, which is exactly the kind of code you learn in this lesson.</p>

## Learn

## 1 The main query and the Loop

<p>The <strong>Loop</strong> is the standard code that walks through the posts of the main query. You saw it in <code>index.php</code>:</p>

wp-content/themes/harbor/index.php


````php
<?php if ( have_posts() ) : ?>
	<?php
	while ( have_posts() ) :
		the_post();
		get_template_part( 'template-parts/card', null, array( 'show_excerpt' => true ) );
	endwhile;
	?>
<?php else : ?>
	<p><?php esc_html_e( 'Nothing found.', 'harbor' ); ?></p>
<?php endif; ?>
````


<p><code>have_posts()</code> is true while there are posts left. <code>the_post()</code> moves to the next post and makes it the <strong>current post</strong>: from that moment, template tags like <code>the_title()</code> and <code>the_permalink()</code> refer to it. The <code>else</code> branch handles the empty case. A single post template has the same Loop; it just runs once.</p>

## 2 A custom query with WP\_Query

<p>When a template needs posts that are <em>not</em> in the main query (the front page shows a page, but you also want the latest posts), you create a second query with <code>new WP_Query( $args )</code>.</p>

wp-content/themes/harbor/front-page.php (after the page content)


````php
<?php
$latest = new WP_Query(
	array(
		'post_type'           => 'post',
		'posts_per_page'      => 3,
		'ignore_sticky_posts' => true,
		'no_found_rows'       => true,
	)
);

if ( $latest->have_posts() ) : ?>
	<section class="latest-posts">
		<h2><?php esc_html_e( 'Latest news', 'harbor' ); ?></h2>
		<div class="cards">
			<?php
			while ( $latest->have_posts() ) :
				$latest->the_post();
				get_template_part( 'template-parts/card', null, array( 'show_excerpt' => false ) );
			endwhile;
			?>
		</div>
	</section>
	<?php
endif;
wp_reset_postdata();
````


<p><strong>What this prints.</strong> The "Latest news" section with the three newest posts as cards without excerpts, inside the front page's wrap. Edit the HTML or CSS and the preview follows.</p>


````html
<div class="wrap">
	<section class="latest-posts">
		<h2>Latest news</h2>
		<div class="cards">
			<article class="card post-31 post type-post status-publish format-standard has-post-thumbnail hentry category-news">
				<a class="card-media" href="/new-rowing-machines/"><img width="300" height="200" src="rowing.jpg" class="attachment-medium size-medium wp-post-image" alt="" decoding="async" loading="lazy"></a>
				<h3 class="card-title"><a href="/new-rowing-machines/">New rowing machines</a></h3>
			</article>
			<article class="card post-27 post type-post status-publish format-standard has-post-thumbnail hentry category-news">
				<a class="card-media" href="/summer-opening-hours/"><img width="300" height="200" src="harbour.jpg" class="attachment-medium size-medium wp-post-image" alt="" decoding="async" loading="lazy"></a>
				<h3 class="card-title"><a href="/summer-opening-hours/">Summer opening hours</a></h3>
			</article>
			<article class="card post-24 post type-post status-publish format-standard hentry category-news">
				<h3 class="card-title"><a href="/meet-our-new-yoga-teacher/">Meet our new yoga teacher</a></h3>
			</article>
		</div>
	</section>
</div>
````



````text
.latest-posts { padding: 32px 0; }
.latest-posts h2 { margin: 0 0 16px; font-size: 1.6rem; line-height: 1.2; }

.cards {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
	gap: 24px;
}

.card {
	position: relative;
	overflow: hidden;
	border: 1px solid #e3e8ee;
	border-radius: 12px;
	background: #fff;
}

.card-media { display: block; aspect-ratio: 1; background: var(--soft); }
.card-media img { display: block; width: 100%; height: 100%; object-fit: cover; }

/* No excerpt here, so the title gets room below */
.card-title { margin: 14px 16px; font-size: 1.15rem; }
.card-title a { color: var(--ink); text-decoration: none; }
.card-title a:hover { text-decoration: underline; }
````


<p>Line by line: <code>new WP_Query( ... )</code> runs a database query with your arguments and stores the result in <code>$latest</code>. <code>ignore_sticky_posts</code> stops sticky posts from being added on top of your 3. <code>no_found_rows</code> skips counting all matching posts, which is only needed for pagination, so the query is faster. <code>$latest-&gt;have_posts()</code> and <code>$latest-&gt;the_post()</code> are the same Loop, but on your query (<code>-&gt;</code> calls a method of an object). <code>the_post()</code> changes the global current post; <code>wp_reset_postdata()</code> puts the main query's post back, so anything after this block (or a sidebar, or the footer) shows the right post again.</p>

<table>
<thead><tr><th>Elementor Pro Loop Grid / Posts setting</th><th>WP_Query argument</th></tr></thead>
<tbody>
<tr><td>Source: Posts, Pages, a custom post type</td><td><code>'post_type' =&gt; 'trainer'</code></td></tr>
<tr><td>Items per page</td><td><code>'posts_per_page' =&gt; 6</code></td></tr>
<tr><td>Order by / Order</td><td><code>'orderby' =&gt; 'title'</code>, <code>'order' =&gt; 'ASC'</code></td></tr>
<tr><td>Include by term</td><td><code>'tax_query' =&gt; array( ... )</code> (Lesson 5 and later)</td></tr>
<tr><td>Exclude: current post</td><td><code>'post__not_in' =&gt; array( get_the_ID() )</code></td></tr>
<tr><td>Ignore sticky posts</td><td><code>'ignore_sticky_posts' =&gt; true</code></td></tr>
<tr><td>Order by an ACF field (via Query ID code)</td><td><code>'meta_key'</code>, <code>'orderby' =&gt; 'meta_value'</code> (Phase 4)</td></tr>
</tbody>
</table>

## 3 Actions and filters

<p>There are two kinds of hooks. An <strong>action</strong> says "something is happening, run your code now" (<code>add_action()</code>); your function does work and returns nothing. A <strong>filter</strong> says "here is a value, you may change it" (<code>add_filter()</code>); your function receives the value and <strong>must return it</strong>, changed or not. Forgetting the return in a filter erases the value.</p>

wp-content/themes/harbor/functions.php


````text
/**
 * Add a class to <body> on the front page.
 */
function harbor_body_classes( $classes ) {
	if ( is_front_page() ) {
		$classes[] = 'harbor-front';
	}
	return $classes;
}
add_filter( 'body_class', 'harbor_body_classes' );

/**
 * Add a note after the content of single blog posts.
 */
function harbor_post_note( $content ) {
	if ( is_singular( 'post' ) && in_the_loop() && is_main_query() ) {
		$content .= '<p class="post-note">' . esc_html__( 'Questions about training? Ask at the Harbor front desk.', 'harbor' ) . '</p>';
	}
	return $content;
}
add_filter( 'the_content', 'harbor_post_note' );
````


<p><code>body_class</code> passes an array of class names; you add one with <code>$classes[] = ...</code> and return the array. <code>the_content</code> passes the post content as a string; <code>.=</code> appends text to it. The three checks make sure the note is only added to the main content of a single blog post, not to excerpts, widgets or other loops that also run this filter. <code>add_action()</code> and <code>add_filter()</code> accept a third argument, the <strong>priority</strong> (default 10): lower numbers run earlier.</p>

## 4 A first look at pre\_get\_posts

<p>To change the <em>main</em> query (for example, 6 posts on the Blog page instead of the number in Settings &rsaquo; Reading), do not create a new query in the template. Change the main query before it runs, with the <code>pre_get_posts</code> action.</p>

wp-content/themes/harbor/functions.php


````php
function harbor_blog_query( $query ) {
	if ( is_admin() || ! $query->is_main_query() ) {
		return;
	}
	if ( $query->is_home() ) {
		$query->set( 'posts_per_page', 6 );
	}
}
add_action( 'pre_get_posts', 'harbor_blog_query' );
````


<p><code>pre_get_posts</code> runs for <em>every</em> query: admin lists, menus, your <code>$latest</code> query, widgets. The first check stops immediately in the admin and for any query that is not the main one. <code>is_home()</code> is true for the blog posts index (your Blog page), not for the front page. <code>$query-&gt;set()</code> changes one argument. Lesson 20 moves this kind of code to <code>inc/queries.php</code>.</p>

<blockquote>

<p><strong>Watch out</strong> Inside <code>pre_get_posts</code>, use the methods of <code>$query</code> (<code>$query-&gt;is_home()</code>) rather than the global <code>is_home()</code>. The global functions describe the main query, which may not be the one being prepared.</p></blockquote>

## Build it on Harbor Fitness

<ol>
<li>Open <code>front-page.php</code>. Replace the line marked "Lesson 4" (after the page Loop, inside the wrap) with the <code>WP_Query</code> block from Learn 2. The block ends in PHP, so add a closing <code>?&gt;</code> on a new line after <code>wp_reset_postdata();</code>, before the <code>&lt;/div&gt;</code>.</li>
<li>Reload the front page. Below the Home content, you see "Latest news" and three cards without excerpts.</li>
<li>Test sticky posts: in <strong>Posts</strong>, make your oldest post ("Hello world!") sticky (Quick Edit &rsaquo; "Make this post sticky"). The front page still shows exactly 3 cards. Remove <code>'ignore_sticky_posts' =&gt; true</code> for a moment and reload: there are now 4 cards, with the sticky post first. Put the line back. (A sticky post that is already one of the 3 newest only moves to the top, so the count would not change.)</li>
<li>Add <code>harbor_body_classes()</code> to <code>functions.php</code>. View the page source of the front page (<kbd>Ctrl</kbd>+<kbd>U</kbd>) and find <code>harbor-front</code> in the <code>&lt;body&gt;</code> tag.</li>
<li>Add <code>harbor_post_note()</code>. Open a single blog post: the note appears after the content. Open the Blog page: the cards do not show it.</li>
<li>Add <code>harbor_blog_query()</code>. Create enough posts to have 7 or more, open the Blog page and confirm it shows 6 cards and pagination links.</li>
<li>Go to <strong>Posts &rsaquo; All Posts</strong> in the admin and confirm the admin list still uses its own number of items. That proves the <code>is_admin()</code> check works.</li>
</ol>

<p><strong>On your own:</strong> on single posts, show "More news" below the content: a <code>WP_Query</code> with 2 posts that excludes the current post (<code>post__not_in</code>), ordered by date, using the card part. Put it in <code>single.php</code>, after the Loop, and remember <code>wp_reset_postdata()</code>. Then change the <code>the_content</code> filter priority to 5 and to 20 and think about when that would matter.</p>

## Check the AI

<p>A learner asked an AI assistant for this code. It runs, but it is not production quality. Find the problems before you open the answer.</p>

<p>On my WordPress front page, show the 3 latest posts below the page content. Also make the blog page show 6 posts.</p>

AI answer


````php
<?php
// front-page.php
$latest = new WP_Query( array( 'posts_per_page' => 3 ) );
while ( $latest->have_posts() ) : $latest->the_post(); ?>
	<a href="<?php the_permalink(); ?>" title="<?php the_title(); ?>"><?php the_title(); ?></a>
<?php endwhile; ?>
<p>Page: <?php the_title(); ?></p>

<?php
// functions.php
add_action( 'pre_get_posts', function ( $query ) {
	$query->set( 'posts_per_page', 6 );
} );
````


<details><summary>Show the problems (5)</summary>

<ol>
<li><strong>No <code>wp_reset_postdata()</code>.</strong> After the loop, the current post is still the last news post. The "Page:" line prints that post's title instead of the Home page title.</li>
<li><strong>Unescaped title in an attribute.</strong> <code>the_title()</code> inside <code>title="..."</code> breaks the HTML if a title contains a quote. Use <code>the_title_attribute()</code>, which escapes for attributes (or drop the redundant <code>title</code> attribute).</li>
<li><strong>Sticky posts not ignored.</strong> With a sticky post, WordPress can return more than 3 posts. Add <code>'ignore_sticky_posts' =&gt; true</code>.</li>
<li><strong>No empty state.</strong> There is no <code>have_posts()</code> check around the section, so a heading or wrapper you add later shows even with no posts.</li>
<li><strong><code>pre_get_posts</code> changes every query.</strong> Without checks, it also changes admin lists, the front-page query (it becomes 6 posts, overriding the 3) and any other query. It needs <code>is_admin()</code>, <code>is_main_query()</code> and <code>is_home()</code> checks.</li>
</ol>

<p><strong>Fixed version:</strong> </p>
corrected

````php
<?php
// front-page.php
$latest = new WP_Query(
	array(
		'posts_per_page'      => 3,
		'ignore_sticky_posts' => true,
		'no_found_rows'       => true,
	)
);
if ( $latest->have_posts() ) :
	while ( $latest->have_posts() ) :
		$latest->the_post();
		?>
		<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
		<?php
	endwhile;
endif;
wp_reset_postdata();

// functions.php
function harbor_blog_query( $query ) {
	if ( is_admin() || ! $query->is_main_query() ) {
		return;
	}
	if ( $query->is_home() ) {
		$query->set( 'posts_per_page', 6 );
	}
}
add_action( 'pre_get_posts', 'harbor_blog_query' );
````

</details>

## Common mistakes

<ul>
<li><b>Using <code>query_posts()</code>.</b> Older tutorials (and some AI answers) use it. It replaces the main query and breaks pagination and conditional tags. Use <code>WP_Query</code> for extra lists and <code>pre_get_posts</code> to change the main query.</li>
<li><b>A filter without <code>return</code>.</b> A <code>the_content</code> filter that forgets <code>return $content;</code> makes every post body disappear.</li>
<li><b>Running a query inside another loop.</b> A <code>WP_Query</code> inside a loop of 20 posts runs 20 extra database queries. Fetch what you need once, before the loop, when you can.</li>
<li><b>Confusing <code>is_home()</code> and <code>is_front_page()</code>.</b> With a static front page, <code>is_front_page()</code> is the Home page and <code>is_home()</code> is the Blog page.</li>
</ul>

## Self-check

<details><summary>What does <code>the_post()</code> do, and why does that make <code>wp_reset_postdata()</code> necessary?</summary>
It moves to the next post and sets it as the global current post, which all template tags read. After a custom loop, the global post is the last post of your query. <code>wp_reset_postdata()</code> restores the main query's current post.
</details>

<details><summary>When do you use <code>new WP_Query</code> and when <code>pre_get_posts</code>?</summary>
Use <code>WP_Query</code> for an additional list on a page (latest posts on the front page). Use <code>pre_get_posts</code> to change the main query of a page (the Blog page's posts per page). Creating a new query to replace the main one wastes a query and breaks pagination.
</details>

<details><summary>What is the difference between an action and a filter?</summary>
An action runs your function at a moment and ignores its return value. A filter passes a value to your function and uses what you return. In a filter you must always return the value.
</details>

<details><summary>Why does <code>harbor_post_note()</code> check <code>in_the_loop()</code> and <code>is_main_query()</code>?</summary>
<code>the_content</code> also runs for other loops and places that render content. The checks make sure the note is only added once, to the main content of the single post page.
</details>

## Tasks

<ul>
<li>
The front page shows the Home content and the 3 latest posts as cards, with <code>wp_reset_postdata()</code> after the query.
</li>
<li>
The <code>body_class</code> and <code>the_content</code> filters work and you saw their output.
</li>
<li>
The Blog page shows 6 posts per page through <code>pre_get_posts</code>, and admin lists are unchanged.
</li>
<li>
Single posts show "More news" with 2 other posts, excluding the current one.
</li>
</ul>

<blockquote>

<p><strong>Done when</strong> You can write a custom <code>WP_Query</code> loop with an empty check and a reset without notes, and explain in two sentences why <code>pre_get_posts</code> needs the <code>is_admin()</code> and <code>is_main_query()</code> checks.</p></blockquote>

I finished Lesson 4
