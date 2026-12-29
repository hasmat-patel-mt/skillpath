---
title: "Guide: Start here: from HTML developer to WordPress theme developer"
description: "You can already build a full page from a design: semantic HTML, responsive CSS, Bootstrap, JavaScript. A WordPress theme is that same HTML with the hard-coded text replaced by small PHP calls. This page shows the change on one real page, step by step, and tells you how to read the course at your level."
order: 28
section: "Guides"
minutes: 18
level: "Intermediate"
---

## The one idea behind everything

<p>A static site has one HTML file per page. The content (the words, the images) and the markup (the tags, the classes) are in the same file. To change a phone number you open the file.</p>

<p>WordPress separates the two:</p>



### Content lives in the database



<p>Titles, text, images, phone numbers. A person changes them in the admin screens, without touching code.</p>



### Markup lives in the theme



<p>Your HTML, CSS and JS, in PHP files. A developer changes them in a code editor, and Git tracks the changes.</p>

<p>On every page request, WordPress takes the content from the database, puts it into the holes in your markup, and sends plain HTML to the browser. The browser never sees PHP. If you open View Source on a WordPress page you see HTML you could have written by hand.</p>

<blockquote>

<p><strong>In plain words</strong> Think of a printed form letter: "Dear [name], your class is on [day]". The letter is the template. The list of names and days is the database. WordPress is the machine that prints one finished letter for each person. As the theme developer you write the letter.</p></blockquote>

## Find your level, then follow that column

<p>The course was first written for people who build with Elementor. It works for you too, but you will find some parts easy and other parts new. Pick the card that describes you today.</p>

Level 1



### HTML and CSS, little or no JavaScript



<p>You have never written a loop or a function.</p>

<ul>
<li>Read this page fully. Do not skip the seven stages.</li>
<li>Take two sittings for Lesson 2 (PHP) and type every example.</li>
<li>Do every "Build it" step. Skip the "On your own" parts on the first pass, and come back to them.</li>
<li>Plan about 8 weeks.</li>
</ul>

Level 2



### Senior HTML developer with JavaScript



<p>You know variables, arrays, objects, loops, functions and <code>fetch()</code>. You may have edited a theme file before.</p>

<ul>
<li>Read "You know this from HTML" at the top of each lesson first. It tells you what is the same.</li>
<li>Follow the pace column in the lesson table: go fast where it says fast.</li>
<li>Never skip "Check the AI" or the escaping rules in Lesson 7.</li>
<li>Plan about 5 to 6 weeks.</li>
</ul>

Level 3



### You already ship WordPress themes



<p>You have built themes, perhaps with AI help, and want to be sure of what you ship.</p>

<ul>
<li>Start with the self-check questions of each lesson. Read the lesson only where you cannot answer.</li>
<li>Use Route 2: build first.</li>
<li>Work through the Senior questions in the interview bank.</li>
<li>Plan about 3 weeks.</li>
</ul>

## What you bring, and what is new



### You are ahead here



<ul>
<li><strong>Markup quality.</strong> Headings in order, landmarks, alt text, real buttons and links. Many PHP developers are weak at this.</li>
<li><strong>Responsive CSS and Bootstrap.</strong> The course theme uses Bootstrap 5, so the classes are familiar.</li>
<li><strong>Browser developer tools.</strong> You will use them every day to compare the output with your design.</li>
<li><strong>Knowing where a value lands.</strong> Text node, attribute or URL. That is exactly what escaping (Lesson 7) depends on.</li>
</ul>



### This is new for you



<ul>
<li><strong>Code that runs on the server.</strong> PHP runs before the browser gets anything. You cannot inspect it in DevTools; you read a log file.</li>
<li><strong>A database.</strong> Content is rows in tables, and you ask for it with queries.</li>
<li><strong>Other people type the content.</strong> A field can be empty, very long, or contain something harmful. Your template must handle all three.</li>
<li><strong>The WordPress rules.</strong> Which file name WordPress looks for, which function to call, and when your code is allowed to run (hooks).</li>
</ul>

## HTML to WordPress dictionary

<p>Keep this table open during Phases 0 to 2. Each row is something you do today and what replaces it.</p>

<table>
<thead><tr><th>In a static site you</th><th>In a WordPress theme you</th><th>Lesson</th></tr></thead>
<tbody>
<tr><td>Make one <code>.html</code> file per page</td><td>Make one template per <em>kind</em> of page. <code>single-trainer.php</code> renders every trainer</td><td>1</td></tr>
<tr><td>Copy the header and footer into every file</td><td>Write <code>header.php</code> and <code>footer.php</code> once, and call <code>get_header()</code> and <code>get_footer()</code></td><td>3</td></tr>
<tr><td>Write <code>&lt;link&gt;</code> and <code>&lt;script&gt;</code> tags in the head</td><td>Enqueue the files in <code>functions.php</code>. WordPress prints the tags</td><td>3</td></tr>
<tr><td>Write <code>src="assets/img/logo.svg"</code></td><td>Write <code>get_theme_file_uri( 'assets/img/logo.svg' )</code>, because the page URL is not the theme folder</td><td>3</td></tr>
<tr><td>Type the menu as a <code>&lt;ul&gt;</code> and move <code>class="active"</code> by hand</td><td>Call <code>wp_nav_menu()</code>. The admin user builds the menu; WordPress marks the current item</td><td>3</td></tr>
<tr><td>Copy a card six times and change the text</td><td>Write the card once inside the Loop. WordPress repeats it for each post</td><td>4</td></tr>
<tr><td>Type the heading text into the <code>&lt;h1&gt;</code></td><td>Print a field: <code>echo esc_html( get_field( 'hero_heading' ) );</code></td><td>6, 7</td></tr>
<tr><td>Type <code>&amp;amp;</code> and <code>&amp;lt;</code> for special characters</td><td>Wrap each value in an escaping function, which does it for you</td><td>7</td></tr>
<tr><td>Write <code>srcset</code> and <code>sizes</code> by hand</td><td>Call <code>wp_get_attachment_image()</code>, which writes them from the uploaded image</td><td>7</td></tr>
<tr><td>Keep a list of similar items (team, services) as repeated markup</td><td>Create a custom post type, one post per item</td><td>5</td></tr>
<tr><td>Add a table row by copying a <code>&lt;tr&gt;</code></td><td>Give the editor a Repeater field and loop its rows</td><td>11</td></tr>
<tr><td>Find and replace the phone number in 20 files</td><td>Store it once on an options page and read it everywhere</td><td>12</td></tr>
<tr><td>Keep a snippets library of sections and paste them in order</td><td>Build Flexible Content: one PHP file per section, the editor picks the order</td><td>13</td></tr>
<tr><td>Filter cards with JavaScript by hiding elements</td><td>Ask the database for only the matching posts, or fetch JSON from your own REST route</td><td>20, 23</td></tr>
<tr><td>Upload the folder by FTP to publish</td><td>Deploy code with Git. Content stays in the live database</td><td>25</td></tr>
</tbody>
</table>

## One static page becomes a theme, in seven stages

<p>This is the complete journey in small form. Every stage is taught properly in a lesson; here you only need to see that nothing in it is magic. We start from a page you could have written yesterday.</p>

index.html (the static page we start from)



````html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Harbor Fitness</title>
  <link rel="stylesheet" href="assets/lib/bootstrap/bootstrap.min.css">
  <link rel="stylesheet" href="assets/css/app.css">
</head>
<body>
  <header class="site-header">
    <nav class="navbar navbar-expand-lg">
      <a class="navbar-brand" href="index.html">Harbor Fitness</a>
      <ul class="navbar-nav">
        <li class="nav-item"><a class="nav-link active" href="index.html">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="classes.html">Classes</a></li>
      </ul>
      <a class="btn btn-primary" href="tel:+15550100">Call 555 0100</a>
    </nav>
  </header>

  <main>
    <section class="hero">
      <div class="container">
        <h1>Train by the water</h1>
        <p>Small classes, real coaches.</p>
        <a class="btn btn-primary" href="classes.html">See classes</a>
        <img src="assets/img/hero.jpg" alt="Members rowing at sunrise">
      </div>
    </section>

    <section class="trainers">
      <div class="container">
        <h2>Our trainers</h2>
        <div class="row">
          <div class="col-md-4">
            <article class="card">
              <img src="assets/img/maya.jpg" alt="Maya Lopez">
              <h3>Maya Lopez</h3>
              <p>Head coach</p>
            </article>
          </div>
          <!-- the same card two more times, with other names -->
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><p>&copy; 2026 Harbor Fitness</p></footer>
  <script src="assets/lib/bootstrap/bootstrap.bundle.min.js"></script>
</body>
</html>
````





### 1 Sort every piece of the page into four kinds



<p>Before any code, look at the page and decide who owns each piece. This is the most important skill in the course, and you can do it today on any design.</p>

<table>
<thead><tr><th>Kind</th><th>In this page</th><th>Where it will live</th></tr></thead>
<tbody>
<tr><td><strong>Same on every page</strong> </td><td>Head, header, navigation, footer</td><td><code>header.php</code> and <code>footer.php</code></td></tr>
<tr><td><strong>Site-wide value</strong> </td><td>The phone number, the site name</td><td>An options page (Theme Settings) and the WordPress site title</td></tr>
<tr><td><strong>Content of this page only</strong> </td><td>Hero heading, text, button and image</td><td>Fields on the Home page</td></tr>
<tr><td><strong>A list of similar things</strong> </td><td>The three trainer cards</td><td>A custom post type <code>trainer</code>, one post per trainer</td></tr>
</tbody>
</table>

<p><b>In plain words:</b> ask of every text and image "who will change this, and how often?". If the answer is "the client", it becomes a field or a post. If the answer is "only a developer", it stays in the code.</p>



### 2 Cut the file into three



<p>Everything from <code>&lt;!doctype&gt;</code> to <code>&lt;/header&gt;</code> goes into <code>header.php</code>. Everything from <code>&lt;footer&gt;</code> to <code>&lt;/html&gt;</code> goes into <code>footer.php</code>. The middle goes into <code>front-page.php</code>, the file name WordPress looks for when someone opens the home page.</p>

wp-content/themes/harbor/front-page.php



````php
<?php get_header(); ?>

<main>
  <!-- the hero section and the trainers section, unchanged for now -->
</main>

<?php get_footer(); ?>
````



<p><code>get_header()</code> means "paste <code>header.php</code> here". <code>get_footer()</code> does the same for <code>footer.php</code>. The page looks exactly as before. You have only moved HTML between files.</p>

<p><b>In plain words:</b> it is the same idea as an include or a partial in any build tool you have used. Lesson 3 covers it.</p>



### 3 Let WordPress print the head and the assets



<p>Remove the <code>&lt;title&gt;</code>, <code>&lt;link&gt;</code> and <code>&lt;script&gt;</code> tags. WordPress prints them where you call <code>wp_head()</code> and <code>wp_footer()</code>, from a list you give it in <code>functions.php</code>.</p>

wp-content/themes/harbor/header.php (top part)



````php
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
````



wp-content/themes/harbor/functions.php



````php
function harbor_assets() {
	wp_enqueue_style( 'bootstrap', get_theme_file_uri( 'assets/lib/bootstrap/bootstrap.min.css' ), array(), '5.3.3' );
	wp_enqueue_style( 'harbor-main', get_theme_file_uri( 'assets/css/app.css' ), array( 'bootstrap' ), HARBOR_VERSION );
	wp_enqueue_script( 'bootstrap', get_theme_file_uri( 'assets/lib/bootstrap/bootstrap.bundle.min.js' ), array(), '5.3.3', array( 'in_footer' => true ) );
}
add_action( 'wp_enqueue_scripts', 'harbor_assets' );
````



<p>Each file gets a name (the <strong>handle</strong>), a URL, a list of files it needs first, and a version. <code>array( 'bootstrap' )</code> on the second line says "load <code>app.css</code> after Bootstrap", which is the order you had in the static head. <code>body_class()</code> adds classes such as <code>home</code> or <code>single-trainer</code> to the body, which you can use in CSS.</p>

<p><b>In plain words:</b> you stop writing the tags and start keeping a list. The reason is that plugins add their own CSS and JS, and WordPress needs one list to print everything once and in the right order. Lesson 3.</p>



### 4 Replace the hand-written menu



wp-content/themes/harbor/header.php (the navigation)



````php
<header class="site-header">
	<nav class="navbar navbar-expand-lg" aria-label="<?php esc_attr_e( 'Main', 'harbor' ); ?>">
		<a class="navbar-brand" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php bloginfo( 'name' ); ?></a>
		<?php
		wp_nav_menu(
			array(
				'theme_location' => 'header_menu',
				'container'      => false,
				'menu_class'     => 'navbar-nav',
				'fallback_cb'    => false,
			)
		);
		?>
	</nav>
</header>
````



<p><code>wp_nav_menu()</code> prints a <code>&lt;ul class="navbar-nav"&gt;</code> with one <code>&lt;li&gt;</code> per item of the menu that the admin user built under Appearance &rsaquo; Menus. The current page gets the class <code>current-menu-item</code>, so nobody moves <code>active</code> by hand again. Bootstrap wants <code>nav-item</code> and <code>nav-link</code> on the items; the starter theme adds them with a small helper in <code>inc/nav-walker.php</code>.</p>

<p><b>In plain words:</b> the theme decides <em>where</em> the menu sits and how it looks. The client decides <em>what</em> is in it.</p>



### 5 Turn the hero text into fields



<p>In the ACF or SCF admin you create a field group for the Home page with four fields. Each field has a <strong>name</strong>, which works like the <code>name</code> attribute of a form input. (The names below are for this example. In the course the hero becomes a Flexible Content section, Lesson 13.)</p>

before: static



````html
<section class="hero">
  <div class="container">
    <h1>Train by the water</h1>
    <p>Small classes, real coaches.</p>
    <a class="btn btn-primary"
       href="classes.html">See classes</a>
    <img src="assets/img/hero.jpg"
         alt="Members rowing at sunrise">
  </div>
</section>
````



after: front-page.php



````php
<?php
$heading = get_field( 'home_heading' );
$text    = get_field( 'home_text' );
$button  = get_field( 'home_button' ); // link: url, title, target
$image   = get_field( 'home_image' );  // image: the ID

if ( $heading ) : ?>
<section class="hero">
  <div class="container">
    <h1><?php echo esc_html( $heading ); ?></h1>
    <?php if ( $text ) : ?>
      <p><?php echo esc_html( $text ); ?></p>
    <?php endif; ?>
    <?php if ( $button ) : ?>
      <a class="btn btn-primary"
         href="<?php echo esc_url( $button['url'] ); ?>"><?php echo esc_html( $button['title'] ); ?></a>
    <?php endif; ?>
    <?php
    if ( $image ) {
      echo wp_get_attachment_image( $image, 'large' );
    }
    ?>
  </div>
</section>
<?php endif; ?>
````



<p>Read the "after" column against the "before" column. The tags and classes are the same. Three things were added:</p>

<ol>
<li><strong>Read.</strong> <code>get_field( 'home_heading' )</code> fetches the value the editor typed.</li>
<li><strong>Guard.</strong> <code>if ( $text )</code> prints the <code>&lt;p&gt;</code> only when there is text, so an empty field never leaves an empty tag in your layout.</li>
<li><strong>Escape.</strong> <code>esc_html()</code> for text between tags, <code>esc_url()</code> for a link. If the editor types <code>Tom &amp; Maya &lt;3</code>, the visitor sees exactly that and the HTML stays valid.</li>
</ol>

<p><code>wp_get_attachment_image()</code> prints the whole <code>&lt;img&gt;</code> tag with <code>width</code>, <code>height</code>, <code>srcset</code>, <code>sizes</code> and the alt text from the Media Library.</p>

<p>See this hero rendered, with its CSS, and change the code yourself: Section library, Hero.</p>

<p><b>In plain words:</b> read, guard, escape. You will write these three steps for every field in every template. Lessons 6 and 7.</p>



### 6 Write the trainer card once and loop it



<p>The three copied cards become one card inside a loop. The trainers are posts of the type <code>trainer</code>, and each has the fields <code>trainer_role</code> and <code>trainer_photo</code>.</p>

wp-content/themes/harbor/front-page.php (trainers section)



````php
<?php
$trainers = new WP_Query(
	array(
		'post_type'      => 'trainer',
		'posts_per_page' => 3,
		'no_found_rows'  => true,
	)
);

if ( $trainers->have_posts() ) : ?>
<section class="trainers">
	<div class="container">
		<h2><?php esc_html_e( 'Our trainers', 'harbor' ); ?></h2>
		<div class="row">
			<?php
			while ( $trainers->have_posts() ) :
				$trainers->the_post();
				$role  = get_field( 'trainer_role' );
				$photo = get_field( 'trainer_photo' );
				?>
				<div class="col-md-4">
					<article class="card">
						<?php
						if ( $photo ) {
							echo wp_get_attachment_image( $photo, 'medium' );
						}
						?>
						<h3><?php the_title(); ?></h3>
						<?php if ( $role ) : ?>
							<p><?php echo esc_html( $role ); ?></p>
						<?php endif; ?>
					</article>
				</div>
			<?php endwhile; ?>
		</div>
	</div>
</section>
	<?php
endif;
wp_reset_postdata();
````



<p><code>new WP_Query( ... )</code> asks the database: "give me 3 posts of the type trainer". <code>while ( $trainers-&gt;have_posts() )</code> means "repeat while there is another trainer". <code>the_post()</code> moves to the next one, so <code>the_title()</code> and <code>get_field()</code> inside the loop always speak about the current trainer. <code>wp_reset_postdata()</code> at the end tells WordPress "I am finished, go back to the page itself".</p>

<p><b>In plain words:</b> it is a <code>for...of</code> over an array of trainers, with your card markup as the body. When the client adds a fourth trainer in the admin, the card appears without any code change. Lessons 4 and 5.</p>



### 7 Read the phone number from one place



wp-content/themes/harbor/header.php (the call button)



````php
<?php
$phone = get_field( 'site_phone', 'option' );

if ( $phone ) : ?>
	<a class="btn btn-primary" href="<?php echo esc_url( 'tel:' . preg_replace( '/[^0-9+]/', '', $phone ) ); ?>">
		<?php echo esc_html( $phone ); ?>
	</a>
<?php endif; ?>
````



<p>The second argument <code>'option'</code> says "do not read from the current page, read from the Theme Settings page". <code>preg_replace( '/[^0-9+]/', '', $phone )</code> removes everything except digits and the plus sign, so <code>555 0100</code> on screen becomes <code>tel:5550100</code> in the link.</p>

<p><b>In plain words:</b> it works like a CSS custom property for content. Define it once, use it in the header, the footer and the contact page. Lesson 12.</p>

<blockquote>

<p><strong>What changed, and what did not</strong> Count the HTML tags and classes in the finished templates: they are the ones you wrote in the static page. What changed is that every hard-coded value became a function call, every value got a guard and an escape, and every repeated block became a loop. That is theme development. The other lessons add detail, safety and scale to these seven stages.</p></blockquote>

## The mistakes HTML developers make first

<ul>
<li><b>Relative paths.</b> <code>src="assets/img/logo.svg"</code> works in a static folder and breaks in a theme, because the page URL is <code>/trainers/maya-lopez/</code> and not the theme folder. Use <code>get_theme_file_uri()</code>.</li>
<li><b>Pasting <code>&lt;link&gt;</code> and <code>&lt;script&gt;</code> into <code>header.php</code>.</b> It works until a plugin loads the same library a second time, or a cache keeps an old file. Enqueue instead.</li>
<li><b>Deleting <code>wp_head()</code> or <code>wp_footer()</code> to get "clean" markup.</b> Styles, scripts, the admin bar and most plugins stop working.</li>
<li><b>One template per page.</b> Copying <code>page-about.php</code>, <code>page-team.php</code>, <code>page-contact.php</code> as you would copy HTML files. Use one <code>page.php</code> with fields or sections, and page templates only for a really different layout.</li>
<li><b>Printing a value without escaping.</b> In static HTML you typed the text, so it was safe. Now someone else types it. Every value is escaped at output.</li>
<li><b>Forgetting the empty case.</b> The design always shows a subtitle. The editor leaves it empty, and the page keeps an empty <code>&lt;p&gt;</code> with its margin. Guard every field.</li>
<li><b>Making everything a field.</b> Forty fields on one page is as hard to use as no fields. A field exists only for something the client really changes.</li>
<li><b>Hard-coding content in a template "for now".</b> The client asks to change it, and nobody remembers which file it is in.</li>
<li><b>Testing only with the design's text.</b> Try a heading of 120 characters, a missing image, and one item instead of three. You already do this for responsive layouts; do it for content too.</li>
<li><b>Editing files on the live server.</b> There is no undo. Work locally, commit to Git, deploy. Lesson 25.</li>
</ul>

## The 26 lessons, read as an HTML developer

<p>"Home ground" is what you already do well. "New ground" is where to spend your time. Pace is for Level 2 readers; at Level 1 read every lesson at normal pace or slower.</p>

<table>
<thead><tr><th>Lesson</th><th>Home ground</th><th>New ground</th><th>Pace</th></tr></thead>
<tbody>
<tr><td>1 &middot; Local site, how a page is built</td><td>Folders, files, URLs</td><td>A URL is not a file; the template hierarchy; the debug log</td><td>Normal</td></tr>
<tr><td>2 &middot; The PHP you need</td><td>If you know JS: variables, arrays, loops, functions</td><td>PHP spelling, <code>echo</code> against <code>return</code>, reading error messages</td><td>Slow</td></tr>
<tr><td>3 &middot; Theme anatomy</td><td>Partials, CSS and JS files, Bootstrap navbar</td><td>Enqueueing, template parts with arguments, menus</td><td>Normal</td></tr>
<tr><td>4 &middot; The Loop, WP_Query, hooks</td><td>Card markup; event listeners in JS</td><td>The Loop, custom queries, actions and filters</td><td>Slow</td></tr>
<tr><td>5 &middot; Data and post types</td><td>Thinking of content as a list of similar items</td><td>Database tables, registering post types and a taxonomy</td><td>Slow</td></tr>
<tr><td>6 &middot; First field group</td><td>Form inputs, labels, the <code>name</code> attribute</td><td>Field groups, location rules, how values are stored</td><td>Normal</td></tr>
<tr><td>7 &middot; Output fields safely</td><td>Text node, attribute, URL: the three places a value lands</td><td>Return formats, guards, the escaping functions</td><td>Slow</td></tr>
<tr><td>8 &middot; Choice and relational fields</td><td><code>&lt;select&gt;</code> values and labels</td><td>Relationship fields, reverse lookups</td><td>Normal</td></tr>
<tr><td>9 &middot; Field design, Local JSON</td><td>Form usability; config files in Git</td><td>Field settings for editors, Local JSON and sync</td><td>Normal</td></tr>
<tr><td>10 &middot; Milestone: trainers and classes</td><td>Listing pages, cards, empty states, accessibility</td><td>Archive templates, taxonomy filter by URL</td><td>Fast</td></tr>
<tr><td>11 &middot; Repeater</td><td>Tables and lists with repeated rows</td><td><code>have_rows()</code>, sub fields, sorting rows</td><td>Normal</td></tr>
<tr><td>12 &middot; Options pages</td><td>Header and footer markup</td><td>Global values, the <code>'option'</code> argument</td><td>Fast</td></tr>
<tr><td>13 &middot; Flexible content</td><td>Building pages from a section library</td><td>Layouts, one template part per section, the render loop</td><td>Slow</td></tr>
<tr><td>14 &middot; Clone and gallery</td><td>Reusable button component, image grids</td><td>Clone field, gallery of image IDs</td><td>Fast</td></tr>
<tr><td>15 &middot; Milestone: landing page</td><td>QA of a page with real content</td><td>Testing as an Editor, role limits</td><td>Fast</td></tr>
<tr><td>16 &middot; First ACF block</td><td>A component in its own folder with markup and CSS</td><td>How the block editor stores content, <code>block.json</code></td><td>Slow</td></tr>
<tr><td>17 &middot; Better blocks</td><td>CSS for alignment, colour and spacing classes</td><td>Block supports, previews, inner blocks</td><td>Normal</td></tr>
<tr><td>18 &middot; Editor governance</td><td>Design system rules</td><td>Patterns, allowed blocks, locking</td><td>Fast</td></tr>
<tr><td>19 &middot; Milestone: block library</td><td>A documented component library</td><td>Blocks that query posts; blocks or flexible content</td><td>Normal</td></tr>
<tr><td>20 &middot; Query by field values</td><td>Reading the Network panel for slow pages</td><td><code>meta_query</code>, date comparison, query cost, caching</td><td>Slow</td></tr>
<tr><td>21 &middot; ACF hooks</td><td>Form events and validation in JS</td><td><code>acf/load_field</code>, <code>acf/validate_value</code>, <code>acf/save_post</code></td><td>Slow</td></tr>
<tr><td>22 &middot; Front-end forms and security</td><td>Form markup, labels, client-side validation</td><td>Server-side checks, nonces, sanitising, spam</td><td>Slow</td></tr>
<tr><td>23 &middot; REST API and a live filter</td><td><code>fetch()</code>, JSON, updating the DOM</td><td>Writing the endpoint in PHP, permissions</td><td>Normal</td></tr>
<tr><td>24 &middot; ACF with Elementor</td><td>Judging markup quality and page weight</td><td>Dynamic tags, when a page builder is the right tool</td><td>Fast</td></tr>
<tr><td>25 &middot; Deploy and maintain</td><td>Git, uploading a build</td><td>Code and database move in opposite directions; updates</td><td>Slow</td></tr>
<tr><td>26 &middot; Capstone and hand-over</td><td>Final QA, a README</td><td>An editor guide, scoring your own work</td><td>Normal</td></tr>
</tbody>
</table>

## What to open next

Section library: preview and code
Each Harbor section rendered next to its HTML, CSS, JavaScript and PHP. Edit the code and watch the preview.

Structure and key topics
Diagrams of the install, the theme, the database and a project, the 12 topics that matter most, and a glossary.

Phase 0, Lesson 1
Set up the local site and the starter theme.

Interview questions
Basic, intermediate and senior questions with model answers, to test yourself after each phase.

Cheat sheet
Functions, return values and escaping on one page.
