---
title: "Interview lab: module 2"
description: "Questions companies ask about module 2, with model answers."
order: 47
section: "Interview labs"
minutes: 15
level: "Intermediate"
---

<p>Interviewers use this module to check that you write safe, idiomatic WordPress PHP: escape on output, extend through hooks instead of editing core or parent files, and load assets the WordPress way. Your 8 years of HTML, CSS and JavaScript are an advantage, so connect every answer to what you already know about the browser, the cascade and the DOM.</p>

<b>30 min · Read</b> Read every question and model answer. Mark the ones you could not answer.

<b>60 min · Answer aloud</b> Cover the answer, say yours out loud or record it, then compare.

<b>30 min · Mock + gaps</b> Pick 3 questions at random, answer in 2 minutes each, then revisit weak lessons.



### Fundamentals



<details>
<summary>
Junior
What is the difference between an action and a filter, and how would you explain it to a front-end team?</summary>

<p><strong>Model answer:</strong> Both are hooks, which are named points in WordPress execution where your callback can run. An action says "something is happening, do extra work", for example <code>add_action( 'wp_enqueue_scripts', ... )</code> or <code>init</code>. The callback usually outputs or saves something and its return value is ignored. A filter says "here is a value, give me back a version you changed", for example <code>add_filter( 'the_content', ... )</code>. The callback must always return the value, otherwise you blank it out. To a front-end team I would say actions are like DOM events you listen to for side effects, and filters are like a pure function in a <code>.map()</code> pipeline or a middleware that receives data and passes it on. Internally both live in the same hook system, which is why <code>add_action</code> and <code>add_filter</code> are close cousins.</p>

<p><strong>Likely follow-up:</strong> What do the third and fourth arguments of <code>add_filter</code> do? Third is priority (lower runs earlier, default 10), fourth is the number of arguments your callback accepts (default 1), so you must raise it to receive extra arguments.</p>

<p><strong>Red flag:</strong> Saying they are "basically the same", or writing a filter callback that echoes output or forgets to <code>return</code>.</p>
</details>

<details>
<summary>
Junior
You know JavaScript well. What PHP habits or gotchas matter most when writing WordPress code?</summary>

<p><strong>Model answer:</strong> PHP runs on the server and finishes before the browser sees anything, so there is no shared state with the page between requests. Variables start with <code>$</code>, arrays are the equivalent of both JS arrays and objects (associative arrays), and strings concatenate with <code>.</code> rather than <code>+</code>. Comparisons should use <code>===</code>, as in JS, and I would use modern PHP 8 features such as typed parameters and the null coalescing operator. In WordPress specifically, everything lives in the global function namespace unless you use namespaces or classes, so I prefix function names (for example <code>acme_</code>) or use a namespace to avoid collisions with plugins, and I wrap legacy helpers in <code>function_exists()</code> only when overriding is intended. Finally I turn on <code>WP_DEBUG</code> in development, because PHP notices and deprecations are the equivalent of console warnings.</p>

<p><strong>Likely follow-up:</strong> What happens if your function has the same name as one in a plugin? PHP throws a fatal "cannot redeclare" error and the site can white-screen, which is why prefixes or namespaces are essential.</p>

<p><strong>Red flag:</strong> Writing generic function names such as <code>get_posts_list()</code> or <code>init()</code> in a theme, or not knowing how to read a PHP error log.</p>
</details>

<details>
<summary>
Mid
Which escaping function would you use for each of these outputs: text in a tag, an attribute, a URL, and post-like HTML? Why do you escape on output instead of on input?</summary>

<p><strong>Model answer:</strong> For plain text inside an element I use <code>esc_html()</code>, for attribute values <code>esc_attr()</code>, for URLs in <code>href</code> or <code>src</code> <code>esc_url()</code>, and for content that is allowed to contain a safe subset of HTML <code>wp_kses_post()</code> (or <code>wp_kses()</code> with a custom allowed list). Escaping is context specific, so the right function depends on where the string lands in the HTML. I escape late, at the moment of output, because data can come from many places (database, options, API, user input) and the safe form depends on the context. Input is a separate job: I sanitise and validate it with functions such as <code>sanitize_text_field()</code> before saving. For a front-end developer this is the same thinking as never assigning untrusted strings to <code>innerHTML</code>. The primary risk this prevents is cross-site scripting.</p>

<p><strong>Likely follow-up:</strong> Is <code>the_title()</code> already escaped? The title goes through core filters and is generally safe to print, but for values I fetch myself, such as with <code>get_the_title()</code> inside an attribute, I still wrap it in <code>esc_attr()</code>.</p>

<p><strong>Red flag:</strong> Saying "I sanitise on the way in so it is safe everywhere", or echoing <code>$_GET</code> values directly.</p>
</details>

<details>
<summary>
Mid
What is the minimum a classic theme needs, and what do <code>add_theme_support()</code>, nav menus and template parts do?</summary>

<p><strong>Model answer:</strong> A classic theme needs a <code>style.css</code> with a header comment (the theme name at minimum) and an <code>index.php</code>, which is the final fallback in the template hierarchy. In practice I add <code>functions.php</code>, <code>header.php</code>, <code>footer.php</code>, and the templates I need such as <code>single.php</code>, <code>page.php</code>, <code>archive.php</code> and <code>404.php</code>. In <code>functions.php</code> I hook <code>after_setup_theme</code> and call <code>add_theme_support()</code> for features such as <code>title-tag</code>, <code>post-thumbnails</code>, <code>html5</code> and <code>custom-logo</code>, because those features are opt-in. <code>register_nav_menus()</code> declares menu locations, and in templates I print them with <code>wp_nav_menu()</code> using a <code>theme_location</code>. Template parts, loaded with <code>get_template_part( 'template-parts/content', get_post_type() )</code>, let me reuse markup, like partials or components, and they are overridable by a child theme. The theme must also call <code>wp_head()</code> and <code>wp_footer()</code>, or enqueued assets and many plugins will not work.</p>

<p><strong>Likely follow-up:</strong> Why <code>title-tag</code> support instead of writing a <code>&lt;title&gt;</code> in <code>header.php</code>? Core then generates the title and plugins such as SEO tools can filter it consistently.</p>

<p><strong>Red flag:</strong> Hardcoding the menu in HTML, hardcoding stylesheet links in <code>header.php</code>, or leaving out <code>wp_head()</code>.</p>
</details>



### Real-world scenarios



<details>
<summary>
Mid
A plugin's CSS is overriding your theme styles on the front end. How do you fix it properly?</summary>

<p><strong>Model answer:</strong> I would first open DevTools to see which rule wins and why. It is usually either specificity or source order. Because my stylesheet is enqueued with <code>wp_enqueue_style()</code>, I can control order: give it the plugin's handle as a dependency so it prints after, or enqueue on <code>wp_enqueue_scripts</code> with a later priority. That fixes order without hacks. If specificity is the cause, I scope my selector (for example under a theme wrapper class) rather than reaching for <code>!important</code>. If the plugin offers a setting or filter to disable its default CSS, I prefer that. As a last resort I can <code>wp_dequeue_style()</code> the plugin handle, but only after confirming I replace everything the plugin needs, and I note it for the team because plugin updates may change the handle.</p>

<p><strong>Likely follow-up:</strong> How do you find the plugin's handle? Look at the <code>id</code> on the printed <code>&lt;link&gt;</code> tag, which is the handle plus <code>-css</code>.</p>

<p><strong>Red flag:</strong> Pasting <code>!important</code> everywhere, or editing the plugin file directly.</p>
</details>

<details>
<summary>
Mid
After you added a custom <code>WP_Query</code> in a template, the rest of the page shows the wrong title and sidebar content. What happened?</summary>

<p><strong>Model answer:</strong> A custom loop that calls <code>the_post()</code> overwrites the global <code>$post</code> and related template data. If I do not restore it, anything after my loop, such as the page title, comments or a sidebar, reads the last post of my custom query. The fix is to call <code>wp_reset_postdata()</code> right after the loop. I also check that I used a separate variable such as <code>$related</code> and did not assign to <code>$wp_query</code>. A related mistake is using <code>query_posts()</code>, which replaces the main query and should be avoided. If I need to change the main query itself, for example excluding a category on the blog index, the right tool is the <code>pre_get_posts</code> action, checking <code>$query-&gt;is_main_query()</code> and <code>! is_admin()</code>.</p>

<p><strong>Likely follow-up:</strong> When would you use <code>wp_reset_query()</code>? Essentially only after <code>query_posts()</code>, which I avoid, so almost never.</p>

<p><strong>Red flag:</strong> Using <code>query_posts()</code>, or not knowing that the main loop and secondary loops are different.</p>
</details>

<details>
<summary>
Senior
You built a paginated custom query for a "News" section and page 2 returns a 404. Walk me through your diagnosis.</summary>

<p><strong>Model answer:</strong> First I check how the page is generated. If I am running a secondary <code>WP_Query</code> on a Page template, the main query for that page only knows about one page of a single Page, so asking for <code>/news/page/2/</code> can 404 even though my custom query has more posts. Then I look at the usual causes. I must pass <code>paged</code> into my query, reading <code>get_query_var( 'paged' )</code>, or <code>'page'</code> when the template is a static front page. I must render links with <code>paginate_links()</code> using my query's <code>max_num_pages</code>, not the main query's. If the situation allows it, the more robust approach is to avoid a secondary query and change the main query with <code>pre_get_posts</code> on a real archive, because core then handles pagination and the 404 logic. I also check for a mismatch between <code>posts_per_page</code> in my args and the global Reading setting, and for a custom post type whose rewrite rules need flushing by saving Permalinks.</p>

<p><strong>Likely follow-up:</strong> Why does the main query matter if mine works? Core decides whether to serve a 404 based on the main query, not on your secondary one.</p>

<p><strong>Red flag:</strong> Suggesting to set <code>posts_per_page</code> to <code>-1</code> to "fix" it, which loads everything and removes pagination.</p>
</details>

<details>
<summary>
Mid
You enqueued a script that uses jQuery, but the console says <code>$ is not a function</code> or <code>jQuery is not defined</code>. What do you check?</summary>

<p><strong>Model answer:</strong> WordPress ships jQuery in "no conflict" mode, so the global <code>$</code> is not available by default. I wrap my code in <code>jQuery( function ( $ ) { ... } );</code> or an IIFE that passes <code>jQuery</code> in as <code>$</code>. Then I confirm that my script declared <code>array( 'jquery' )</code> as a dependency in <code>wp_enqueue_script()</code>, since that guarantees jQuery prints first. I also check whether my script is in the footer while an inline snippet in the head tries to use jQuery earlier, and whether some plugin or theme code deregistered the core jQuery and loaded a different copy. In the browser I look at the Network tab and the print order of the script tags. I would not hardcode a jQuery CDN tag, because multiple copies cause exactly this type of conflict. For new work I would consider whether I need jQuery at all, since a front-end developer can do most things in vanilla JavaScript.</p>

<p><strong>Likely follow-up:</strong> How do you pass PHP data to the script? Use <code>wp_add_inline_script()</code> with <code>wp_json_encode()</code>, or <code>wp_localize_script()</code> for simple data.</p>

<p><strong>Red flag:</strong> Pasting a second jQuery from a CDN into <code>header.php</code>.</p>
</details>

<details>
<summary>
Senior
A client wants template and style changes to a purchased theme, and says the changes must survive theme updates. What do you recommend?</summary>

<p><strong>Model answer:</strong> Editing the purchased theme directly means an update will overwrite the changes, so I would not do that. For visual and template changes I would create a child theme: a folder with a <code>style.css</code> whose header has a <code>Template:</code> line matching the parent folder name, plus a <code>functions.php</code>. The child can override a parent template file by providing a file with the same name, and its <code>functions.php</code> loads before the parent's, so I attach to hooks rather than redefine parent functions. Stylesheet loading depends on how the parent enqueues, so I read the parent's code and enqueue the child stylesheet with the parent handle as a dependency if needed. For behaviour that is not about presentation, such as custom post types or business logic, I would put it in a small custom plugin so it survives a theme switch. I also tell the client that overridden template files can drift from the parent after updates, so we should compare them when the parent changes.</p>

<p><strong>Likely follow-up:</strong> What about a block theme? Child themes still work there, and for small style changes the Site Editor's saved customisations and <code>theme.json</code> may be enough.</p>

<p><strong>Red flag:</strong> "Just copy the whole parent theme into a new folder and edit it", or putting all custom logic in the child theme.</p>
</details>



### Live coding and take-home



<details>
<summary>
Mid
Write the code to correctly enqueue a theme stylesheet and a script that depends on jQuery, with cache busting, loaded in the footer.</summary>

<p><strong>Model answer:</strong> I hook <code>wp_enqueue_scripts</code>, never print tags directly. Each asset gets a unique handle, a dependency array, a version and, for the script, the footer flag. Using <code>filemtime()</code> as the version makes the browser fetch the file again whenever it changes. In recent versions (6.3 and later) the last argument can also be an array that sets <code>in_footer</code> and a loading <code>strategy</code> such as <code>defer</code>.</p>
wp-content/themes/acme/functions.php


````php
<?php
function acme_enqueue_assets() {
	$dir = get_template_directory();
	$uri = get_template_directory_uri();

	wp_enqueue_style(
		'acme-main',
		$uri . '/assets/css/main.css',
		array(),
		filemtime( $dir . '/assets/css/main.css' )
	);

	wp_enqueue_script(
		'acme-main',
		$uri . '/assets/js/main.js',
		array( 'jquery' ),
		filemtime( $dir . '/assets/js/main.js' ),
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);
}
add_action( 'wp_enqueue_scripts', 'acme_enqueue_assets' );
````



<p><strong>Likely follow-up:</strong> What if the version is left as the default? WordPress appends its own version number, so your file will not be refetched when you change it.</p>

<p><strong>Red flag:</strong> Hardcoding <code>&lt;link&gt;</code> and <code>&lt;script&gt;</code> tags in <code>header.php</code>, or hooking <code>init</code> instead of <code>wp_enqueue_scripts</code>.</p>
</details>

<details>
<summary>
Mid
Show a safe, paginated loop of the latest "news" posts using <code>WP_Query</code>, with every value escaped.</summary>

<p><strong>Model answer:</strong> I read the current page, build the args with an explicit <code>posts_per_page</code>, keep the query in its own variable, render with template tags, escape output, render pagination from <code>max_num_pages</code>, and reset post data. I assume a custom post type named <code>news</code> here.</p>
wp-content/themes/acme/template-parts/news-list.php


````php
<?php
$paged = max( 1, get_query_var( 'paged' ), get_query_var( 'page' ) );

$news = new WP_Query(
	array(
		'post_type'      => 'news',
		'posts_per_page' => 6,
		'paged'          => $paged,
	)
);

if ( $news->have_posts() ) :
	while ( $news->have_posts() ) :
		$news->the_post();
		?>
		<article id="post-<?php echo esc_attr( get_the_ID() ); ?>">
			<h2><a href="<?php echo esc_url( get_permalink() ); ?>"><?php echo esc_html( get_the_title() ); ?></a></h2>
			<?php echo wp_kses_post( get_the_excerpt() ); ?>
		</article>
		<?php
	endwhile;

	echo wp_kses_post(
		paginate_links(
			array(
				'total'   => $news->max_num_pages,
				'current' => $paged,
			)
		)
	);

	wp_reset_postdata();
else :
	echo '<p>' . esc_html__( 'No news yet.', 'acme' ) . '</p>';
endif;
````



<p><strong>Likely follow-up:</strong> How would you cut the database cost? Set <code>no_found_rows</code> to <code>true</code> when pagination is not needed, and avoid querying more posts than are displayed.</p>

<p><strong>Red flag:</strong> Using <code>query_posts()</code>, <code>posts_per_page =&gt; -1</code> on a large site, or omitting <code>wp_reset_postdata()</code>.</p>
</details>

<details>
<summary>
Senior
Using hooks only, append a notice to single post content and then show how you would remove a hook that a parent theme or plugin added.</summary>

<p><strong>Model answer:</strong> For the notice I use the <code>the_content</code> filter, restrict it to the main query on single posts so it does not run in widgets or feeds, and return the original value with my addition. To remove a hook I must call <code>remove_action()</code> (or <code>remove_filter()</code>) with the same hook name, the same callback and the same priority it was added with, and I must call it after the original was added, so I hook <code>after_setup_theme</code> or <code>init</code> with a later priority. If the callback is a method on an object, I need the same object instance, which is often not accessible. A child theme's <code>functions.php</code> loads before the parent's, so removing a parent hook immediately in the child file would run too early.</p>
wp-content/themes/acme-child/functions.php


````php
<?php
function acme_append_notice( $content ) {
	if ( is_singular( 'post' ) && in_the_loop() && is_main_query() ) {
		$content .= '<p class="notice">' . esc_html__( 'Prices may change.', 'acme' ) . '</p>';
	}
	return $content;
}
add_filter( 'the_content', 'acme_append_notice', 20 );

// Remove a parent theme hook after it has been registered.
function acme_remove_parent_hooks() {
	remove_action( 'wp_footer', 'parent_print_banner', 10 );
}
add_action( 'after_setup_theme', 'acme_remove_parent_hooks', 20 );
````



<p><strong>Likely follow-up:</strong> Why priority 20 on the filter? It runs after core's default priority-10 filters such as <code>wpautop</code>, so my markup is not reformatted by them.</p>

<p><strong>Red flag:</strong> Forgetting to <code>return $content</code>, or calling <code>remove_action()</code> with a different priority and wondering why nothing happens.</p>
</details>

<p><strong>Sources reviewed</strong> (questions and answers are original, written after reading these):

<ul>
<li><a href="https://developer.wordpress.org/reference/functions/wp_enqueue_script/">wp_enqueue_script() reference, WordPress Developer Resources</a></li>
<li><a href="https://developer.wordpress.org/themes/advanced-topics/child-themes/">Child Themes, Theme Handbook</a></li>
<li><a href="https://developer.wordpress.org/plugins/hooks/">Hooks, Plugin Handbook</a></li>
<li><a href="https://www.revelo.com/interview-questions/wordpress-developer">WordPress Developer Interview Questions, Revelo</a></li>
<li><a href="https://developer.wordpress.org/reference/classes/wp_query/">WP_Query class reference, WordPress Developer Resources (page only partly readable)</a></li>
</ul></p>
