---
title: "The Loop and WP_Query"
description: "Print posts from the database, split templates into parts, and fetch your own selection of content."
order: 7
section: "Module 2: PHP, the loop, hooks, and a first theme"
minutes: 7
level: "Beginner"
---

## Full lesson plan (4 hours)

<em>Hour 1 · Learn</em> <b>The Loop</b> Main loop, template tags, template parts.

<em>Hour 2 · Guided</em> <b>Fill a theme</b> Use a practice theme to print posts and thumbnails.

<em>Hour 3 · Build alone</em> <b>Custom query</b> Show the 3 newest posts of one category.

<em>Hour 4 · Review</em> <b>Inspect</b> Check the queries in Query Monitor.

## Senior HTML developer fast-track

<p>Lesson 7 shares <strong>Day 4</strong> of the 30-day plan with Lesson 8. Budget about 2 hours here: skim what is marked skim, do the first 3 hands-on tasks, and keep tasks 4 and 5 for later.</p>

<strong>Skim (you already know this)</strong> 

<p>Markup for a card or list. You will write that in your sleep.</p>

<strong>Spend your time on</strong> 

<p>The Loop and WP_Query: how WordPress feeds data into your markup, and how to reset after a custom query.</p>

<table><thead><tr><th>You already know</th><th>In WordPress</th></tr></thead><tbody><tr><td>posts.map(post =&gt; html)</td><td>while ( have_posts() ) { the_post(); ... }</td></tr><tr><td>fetch('/items?cat=3&amp;limit=6')</td><td>new WP_Query( array( 'cat' =&gt; 3, 'posts_per_page' =&gt; 6 ) )</td></tr><tr><td>Pagination component</td><td>the_posts_pagination() and the paged query var</td></tr></tbody></table>

<p><b>Senior challenge (optional):</b> Build a related-posts function using tax_query with a fallback, no plugin, with escaped output and no extra queries per card.</p>

## Watch & learn (YouTube searches)

<ul><li><a href="https://www.youtube.com/results?search_query=wordpress+loop+explained">The WordPress Loop explained</a></li><li><a href="https://www.youtube.com/results?search_query=wp_query+tutorial+custom+query">WP_Query tutorial</a></li><li><a href="https://www.youtube.com/results?search_query=wordpress+custom+query+pagination">Custom query pagination</a></li><li><a href="https://learn.wordpress.org/">Official: Learn WordPress (free courses)</a></li></ul>

These open YouTube search results so they never go stale. Prefer recent videos from official or well-reviewed channels, and check them against the official docs.

## What you'll learn

## 1 What the Loop is

<p>You saw in Module 1 that WordPress runs the <em>main query</em> before it picks a template. The result sits in memory as a list of posts. <strong>The Loop</strong> is the PHP code that walks through that list and prints each post. Without it, a template shows nothing from the database.</p>

index.php (core idea)


````php
<?php if ( have_posts() ) : ?>

	<?php while ( have_posts() ) : the_post(); ?>

		<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
			<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
			<?php the_excerpt(); ?>
		</article>

	<?php endwhile; ?>

<?php else : ?>

	<p><?php esc_html_e( 'Nothing found.', 'mytheme' ); ?></p>

<?php endif; ?>
````


<ul>
<li><code>have_posts()</code> asks: is there another post waiting? It returns true or false.</li>
<li><code>the_post()</code> moves to the next post and sets up the global data, so template tags like <code>the_title()</code> know <em>which</em> post to describe. If you forget it, tags print the wrong data or nothing.</li>
<li>The <code>else</code> branch handles the empty case. Always include it; an empty search result should say so.</li>
</ul>

## 2 Template tags you will use constantly

<p>A <em>template tag</em> is a function designed to be used inside the Loop. The naming pattern is helpful: <code>the_*</code> prints, <code>get_*</code> returns.</p>

<table>
<thead><tr><th>Tag</th><th>What it does</th><th>Note</th></tr></thead>
<tbody>
<tr><td><code>the_title()</code> / <code>get_the_title()</code></td><td>The post title</td><td>Wrap in <code>esc_html()</code> if you build your own output with <code>get_the_title()</code>.</td></tr>
<tr><td><code>the_permalink()</code> / <code>get_permalink()</code></td><td>The post URL</td><td><code>the_permalink()</code> escapes the URL for you. Escape <code>get_permalink()</code> with <code>esc_url()</code>.</td></tr>
<tr><td><code>the_content()</code></td><td>The full content, with filters (blocks, paragraphs, embeds)</td><td>Safe to echo as-is.</td></tr>
<tr><td><code>the_excerpt()</code></td><td>The manual or automatic summary</td><td>Length is changed with the <code>excerpt_length</code> filter (Lesson 8).</td></tr>
<tr><td><code>the_post_thumbnail( 'medium' )</code></td><td>The featured image at a registered size</td><td>Needs <code>post-thumbnails</code> theme support. Check with <code>has_post_thumbnail()</code>.</td></tr>
<tr><td><code>get_the_date( 'j F Y' )</code> / <code>the_date()</code></td><td>The publish date</td><td>Prefer <code>get_the_date()</code> and escape it.</td></tr>
<tr><td><code>the_author()</code>, <code>the_category()</code>, <code>the_tags()</code></td><td>Author and taxonomy output</td><td>Fine for simple output.</td></tr>
<tr><td><code>the_ID()</code>, <code>post_class()</code></td><td>The post ID and CSS classes for the wrapper</td><td>Handy for styling and for JavaScript hooks.</td></tr>
</tbody>
</table>

A fuller post card


````php
<article id="post-<?php the_ID(); ?>" <?php post_class( 'card' ); ?>>
	<?php if ( has_post_thumbnail() ) : ?>
		<a href="<?php the_permalink(); ?>">
			<?php the_post_thumbnail( 'medium' ); ?>
		</a>
	<?php endif; ?>

	<h2 class="card__title">
		<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
	</h2>

	<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>">
		<?php echo esc_html( get_the_date() ); ?>
	</time>

	<?php the_excerpt(); ?>
</article>
````


## 3 get\_template\_part: reuse markup

<p>If the same card appears on the blog, archive, and search pages, write it once in <code>template-parts/content.php</code> and load it from each template.</p>

index.php


````php
<?php while ( have_posts() ) : the_post(); ?>
	<?php get_template_part( 'template-parts/content', get_post_type() ); ?>
<?php endwhile; ?>
````


<p><code>get_template_part( 'template-parts/content', 'page' )</code> looks for <code>template-parts/content-page.php</code> first and falls back to <code>template-parts/content.php</code>. Passing <code>get_post_type()</code> lets you add a special card for a custom post type later without touching <code>index.php</code>. Since WordPress 5.5 you can pass a third argument, an array of data, that the part receives as <code>$args</code>.</p>


````text
mytheme/
├─ index.php
└─ template-parts/
   ├─ content.php          default card
   ├─ content-page.php     used when the post type is "page"
   └─ content-none.php     "nothing found" message
````


## 4 A custom WP\_Query

<p>The main query decides what the URL shows. When you want <em>extra</em> content (for example the three newest news posts on the home page), create your own <code>WP_Query</code> object by passing an array of arguments. Always prefer <code>WP_Query</code> for this. Do not use <code>query_posts()</code>; it overwrites the main query and is discouraged.</p>

front-page.php (excerpt)


````php
<?php
$news = new WP_Query(
	array(
		'post_type'           => 'post',
		'posts_per_page'      => 3,
		'orderby'             => 'date',
		'order'               => 'DESC',
		'ignore_sticky_posts' => true,
		'tax_query'           => array(
			array(
				'taxonomy' => 'category',
				'field'    => 'slug',
				'terms'    => 'news',
			),
		),
	)
);
?>

<?php if ( $news->have_posts() ) : ?>
	<?php while ( $news->have_posts() ) : $news->the_post(); ?>
		<?php get_template_part( 'template-parts/content', 'card' ); ?>
	<?php endwhile; ?>
	<?php wp_reset_postdata(); ?>
<?php else : ?>
	<p><?php esc_html_e( 'No news yet.', 'mytheme' ); ?></p>
<?php endif; ?>
````


<table>
<thead><tr><th>Argument</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>post_type</code></td><td><code>'post'</code>, <code>'page'</code>, a custom post type slug, or an array of them.</td></tr>
<tr><td><code>posts_per_page</code></td><td>How many to fetch. <code>-1</code> means all, which is risky on big sites.</td></tr>
<tr><td><code>orderby</code> / <code>order</code></td><td>For example <code>date</code>, <code>title</code>, <code>menu_order</code>, <code>rand</code>; and <code>ASC</code> or <code>DESC</code>.</td></tr>
<tr><td><code>tax_query</code></td><td>An array of arrays that filters by taxonomy terms (categories, tags, custom taxonomies).</td></tr>
<tr><td><code>category_name</code></td><td>Shortcut for a single category slug when you do not need the full <code>tax_query</code>.</td></tr>
<tr><td><code>paged</code></td><td>Which page of results to fetch (see subtopic 6).</td></tr>
</tbody>
</table>

## 5 wp\_reset\_postdata

<p>Inside a custom loop, <code>$news-&gt;the_post()</code> replaces the global "current post". If you do not restore it, anything printed after your loop (a sidebar, the footer, a page template's own content) can use the wrong post. <strong>Call <code>wp_reset_postdata()</code> after every custom <code>WP_Query</code> loop.</strong> </p>

<blockquote>

<p><strong>Remember the object</strong> Inside a custom loop call the methods on your object: <code>$news-&gt;have_posts()</code> and <code>$news-&gt;the_post()</code>. If you write plain <code>have_posts()</code> you are looping the <em>main</em> query again by accident.</p></blockquote>

## 6 Pagination basics

<p>When there are more posts than one page can show, you need previous/next links. For the main query, call <code>the_posts_pagination()</code> after the loop. It prints a numbered navigation block and works automatically on the blog, archives, and search results.</p>

index.php / archive.php (after the loop)


````php
<?php
the_posts_pagination(
	array(
		'mid_size'  => 2,
		'prev_text' => esc_html__( 'Previous', 'mytheme' ),
		'next_text' => esc_html__( 'Next', 'mytheme' ),
	)
);
````


<p>Posts per page for the main query comes from <strong>Settings → Reading → Blog pages show at most</strong>. For a <em>custom</em> query you must pass the page number yourself and print the links with <code>paginate_links()</code>:</p>

Custom query with pagination


````php
<?php
$paged = max( 1, get_query_var( 'paged' ) );   // use 'page' instead on a static front page

$q = new WP_Query(
	array(
		'post_type'      => 'post',
		'posts_per_page' => 6,
		'paged'          => $paged,
	)
);

// ... run the loop with $q, then:

echo wp_kses_post(
	paginate_links(
		array(
			'total'   => $q->max_num_pages,
			'current' => $paged,
		)
	)
);
wp_reset_postdata();
````


<blockquote>

<p><strong>Static front page</strong> On a page set as the static front page, WordPress uses the query variable <code>page</code> instead of <code>paged</code>. Custom pagination on the front page is a classic source of "page 2 shows page 1" bugs, so test it.</p></blockquote>

## Hands-on tasks

<ul>
<li>
Create at least 12 quick sample posts in two categories, some with featured images.
</li>
<li>
In a scratch theme folder with only <code>style.css</code> and <code>index.php</code>, write the main Loop that prints title (linked), date, thumbnail, and excerpt; include the empty-state message.
</li>
<li>
Move the post card into <code>template-parts/content.php</code> and load it with <code>get_template_part()</code>.
</li>
<li>
Add a custom <code>WP_Query</code> that shows the 3 newest posts from one category, and call <code>wp_reset_postdata()</code> afterwards.
</li>
<li>
Set posts per page to 5 in Settings → Reading, add <code>the_posts_pagination()</code>, and open Query Monitor to confirm each page runs one main posts query.
</li>
</ul>

## Common mistakes

<ul>
<li><b>Forgetting the_post().</b> The loop runs forever or prints the same data because the pointer never advances and the globals never update.</li>
<li><b>No wp_reset_postdata().</b> Elements after your custom query behave as if they belong to the last post of that query.</li>
<li><b>Using posts_per_page =&gt; -1 everywhere.</b> It loads every post into memory. Set a sensible limit and paginate.</li>
</ul>

## Self-check

<details><summary>What does the_post() do that have_posts() does not?</summary>
<code>have_posts()</code> only checks whether another post exists. <code>the_post()</code> advances to it and sets up the global post data used by template tags.
</details>

<details><summary>When should you create a custom WP_Query instead of using the main Loop?</summary>
When you need content that the URL did not ask for, such as latest news on a front page, related posts, or a list of a custom post type in a side section.
</details>

<details><summary>Why is paginate_links() needed for a custom query?</summary>
<code>the_posts_pagination()</code> reads the main query. A custom query has its own page count (<code>max_num_pages</code>) and current page, so you pass those to <code>paginate_links()</code> yourself.
</details>

Mark Lesson 7 complete
