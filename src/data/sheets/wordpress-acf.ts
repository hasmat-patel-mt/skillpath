/**
 * The WordPress and ACF course's cheat sheet. The PHP was linted and run against stand-ins for the
 * WordPress and ACF functions, so keep the comment after a line in step with what it prints.
 */
import type { Section } from '../cheatsheet';

export const intro =
  'The PHP you reach for most in a theme. It was linted and run with small stand-ins for WordPress and ACF, not inside a real WordPress site, and checked against the official docs in December 2026; server commands were not run.';
export const placeholder = 'Filter: escape, repeater, block…';

const wp = 'https://developer.wordpress.org';
const acf = 'https://www.advancedcustomfields.com/resources';

export const sections: Section[] = [
  {
    id: 'start',
    title: 'Templates, debugging and PHP',
    lesson: ['the-php-you-need-for-themes', 'The PHP you need'],
    source: ['WordPress: Debugging', `${wp}/advanced-administration/debug/debug-wordpress/`],
    icon: 'iconoir:bug',
    note: 'WordPress picks one template file for each address, and PHP fills it. Turn on the debug log on your own computer first, so errors tell you the file and line.',
    items: [
      {
        label: 'Turn on the debug log (wp-config.php)',
        lang: 'php',
        code: `// put these ABOVE "That's all, stop editing!", on a local site only
define( 'WP_DEBUG', true );          // report notices and warnings
define( 'WP_DEBUG_LOG', true );      // write them to wp-content/debug.log
define( 'WP_DEBUG_DISPLAY', false ); // do not print them inside the page`,
      },
      {
        label: 'Which template file WordPress uses',
        lang: 'text',
        code: `Front page    front-page.php, when the theme has it
A page        its page template > page-{slug}.php > page-{id}.php > page.php
A blog post   single-post-{slug}.php > single-post.php > single.php
One trainer   single-trainer-{slug}.php > single-trainer.php > single.php
Trainer list  archive-trainer.php > archive.php
If none fit   singular.php (one post or page), and index.php for everything`,
      },
      {
        label: 'Arrays: one trainer, and a list of rows',
        lang: 'php',
        code: `$trainer = array(
    'title'               => 'Maya Lopez',
    'trainer_specialties' => array( 'strength', 'mobility' ),
);
echo esc_html( $trainer['title'] );                  // Maya Lopez
echo esc_html( $trainer['trainer_specialties'][0] ); // strength

$schedule = array(
    array( 'schedule_day' => 'mon', 'schedule_start' => '07:00' ),
    array( 'schedule_day' => 'wed', 'schedule_start' => '18:30' ),
);
echo esc_html( $schedule[1]['schedule_start'] );     // 18:30`,
      },
      {
        label: 'empty() counts 0 as empty',
        lang: 'php',
        code: `$years = 0;
var_dump( empty( $years ) );    // bool(true)
var_dump( empty( '0' ) );       // bool(true)
var_dump( empty( array() ) );   // bool(true)
var_dump( isset( $years ) );    // bool(true)  (it exists, and is not null)
var_dump( isset( $missing ) );  // bool(false)`,
      },
      {
        label: 'Return a value, then print it',
        lang: 'php',
        code: `function harbor_day_label( $day ) {
    $labels = array( 'mon' => 'Monday', 'wed' => 'Wednesday' );
    if ( isset( $labels[ $day ] ) ) {
        return $labels[ $day ];
    }
    return $day; // an unknown code comes back unchanged
}
echo esc_html( harbor_day_label( 'mon' ) ); // Monday
echo esc_html( harbor_day_label( 'xyz' ) ); // xyz`,
      },
    ],
  },
  {
    id: 'theme',
    title: 'Theme files and assets',
    lesson: ['theme-anatomy-templates-template-parts-and-assets', 'Theme anatomy'],
    source: ['WordPress: get_template_part()', `${wp}/reference/functions/get_template_part/`],
    icon: 'iconoir:folder',
    note: 'Split a page into files, and give WordPress a list of CSS and JavaScript files instead of writing the tags yourself.',
    items: [
      {
        label: 'A template part with $args',
        lang: 'php',
        code: `// in a template, inside the Loop:
get_template_part( 'template-parts/card', null, array( 'show_excerpt' => true ) );

// template-parts/card.php reads it like this:
$show_excerpt = ! empty( $args['show_excerpt'] );`,
      },
      {
        label: 'Load a stylesheet and a script',
        lang: 'php',
        code: `function harbor_assets() {
    wp_enqueue_style( 'harbor-app', get_theme_file_uri( 'assets/css/app.css' ),
        array(), HARBOR_VERSION );
    wp_enqueue_script( 'harbor-app', get_theme_file_uri( 'assets/js/app.js' ),
        array(), HARBOR_VERSION,
        array( 'strategy' => 'defer', 'in_footer' => true ) );
}
add_action( 'wp_enqueue_scripts', 'harbor_assets' );`,
      },
      {
        label: 'Menus: name a place, then print it',
        lang: 'php',
        code: `// functions.php
add_action( 'after_setup_theme', function () {
    register_nav_menus( array( 'header_menu' => 'Header Menu' ) );
} );

// header.php: shows the menu that the admin assigned to this place
wp_nav_menu( array( 'theme_location' => 'header_menu', 'fallback_cb' => false ) );`,
      },
    ],
  },
  {
    id: 'loop',
    title: 'The Loop, queries and hooks',
    lesson: ['the-loop-wp-query-and-hooks', 'The Loop and hooks'],
    source: ['WordPress: WP_Query', `${wp}/reference/classes/wp_query/`],
    icon: 'iconoir:refresh-double',
    note: 'The Loop prints the posts WordPress already found. Use `new WP_Query` for an extra list, and `pre_get_posts` to change the main one.',
    table: {
      head: ['Question', 'Action', 'Filter'],
      rows: [
        ['Added with', '`add_action()`', '`add_filter()`'],
        ['Your function', 'Does some work', 'Gets a value'],
        ['It returns', 'Nothing', 'The value, always'],
        ['Example', '`pre_get_posts`', '`body_class`'],
      ],
    },
    items: [
      {
        label: 'The Loop, with an empty state',
        lang: 'php',
        code: `if ( have_posts() ) {
    while ( have_posts() ) {
        the_post(); // make the next post the current one
        the_title( '<h2>', '</h2>' );
    }
} else {
    esc_html_e( 'Nothing found.', 'harbor' );
}`,
      },
      {
        label: 'An extra list with WP_Query',
        lang: 'php',
        code: `$latest = new WP_Query( array(
    'post_type'           => 'post',
    'posts_per_page'      => 3,
    'ignore_sticky_posts' => true,
    'no_found_rows'       => true, // no page numbers, so do not count all matches
) );
while ( $latest->have_posts() ) {
    $latest->the_post();
    get_template_part( 'template-parts/card' );
}
wp_reset_postdata(); // give the main query's post back`,
      },
      {
        label: 'A filter changes a value and returns it',
        lang: 'php',
        code: `function harbor_body_classes( $classes ) {
    if ( is_front_page() ) {
        $classes[] = 'harbor-front';
    }
    return $classes; // forget this and the value is lost
}
add_filter( 'body_class', 'harbor_body_classes' );`,
      },
      {
        label: 'Change the main query',
        lang: 'php',
        code: `function harbor_blog_query( $query ) {
    if ( is_admin() || ! $query->is_main_query() ) {
        return; // leave admin lists and extra queries alone
    }
    if ( $query->is_home() ) { // the blog posts page
        $query->set( 'posts_per_page', 6 );
    }
}
add_action( 'pre_get_posts', 'harbor_blog_query' );`,
      },
    ],
  },
  {
    id: 'types',
    title: 'Post types and saved fields',
    lesson: ['where-data-lives-and-post-types-in-code', 'Post types in code'],
    source: ['WordPress: register_post_type()', `${wp}/reference/functions/register_post_type/`],
    icon: 'iconoir:database',
    note: 'A trainer or a class is a post of your own type, and its field values are rows in `wp_postmeta`. Run only one field plugin at a time.',
    table: {
      head: ['Plugin', 'Cost', 'Repeater, options, blocks'],
      rows: [
        ['ACF', 'Free', 'No'],
        ['ACF PRO', 'Paid', 'Yes'],
        ['SCF', 'Free', 'Yes'],
      ],
    },
    items: [
      {
        label: 'Register a post type',
        lang: 'php',
        code: `add_action( 'init', function () {
    register_post_type( 'trainer', array( // the key: 20 characters at most
        'labels'       => array( 'name' => 'Trainers', 'singular_name' => 'Trainer' ),
        'public'       => true,
        'has_archive'  => 'trainers',     // the list lives at /trainers/
        'rewrite'      => array( 'slug' => 'trainers', 'with_front' => false ),
        'supports'     => array( 'title', 'thumbnail', 'revisions' ),
        'show_in_rest' => true,
    ) );
} );
// after adding a type, click Save Changes once in Settings > Permalinks`,
      },
      {
        label: 'Register a taxonomy',
        lang: 'php',
        code: `add_action( 'init', function () {
    register_taxonomy( 'class_type', array( 'fitness_class' ), array(
        'labels'            => array( 'name' => 'Class types' ),
        'hierarchical'      => false, // works like tags
        'show_admin_column' => true,
        'show_in_rest'      => true,
    ) );
} );`,
      },
      {
        label: 'The two rows behind one field',
        lang: 'sql',
        code: `-- look, do not edit: the field rows of the trainer with ID 42
SELECT meta_key, meta_value FROM wp_postmeta
WHERE post_id = 42 AND meta_key IN ('trainer_role', '_trainer_role');
-- trainer_role    Head coach
-- _trainer_role   field_harbor_trainer_role  (the field key)`,
      },
      {
        label: 'Warn when no field plugin is active',
        lang: 'php',
        code: `add_action( 'admin_notices', function () {
    if ( function_exists( 'get_field' ) || ! current_user_can( 'activate_plugins' ) ) {
        return;
    }
    echo '<div class="notice notice-warning"><p>Activate ACF or SCF.</p></div>';
} );`,
      },
    ],
  },
  {
    id: 'fields',
    title: 'Read, check, escape',
    lesson: ['output-fields-safely', 'Output fields safely'],
    source: ['ACF: get_field()', `${acf}/get_field/`],
    icon: 'iconoir:shield-check',
    note: '`get_field()` does not escape what it returns. Check that there is a value, then escape it at the moment you print it.',
    table: {
      head: ['You are printing', 'Escape with'],
      rows: [
        ['Text between tags', '`esc_html()`'],
        ['A value inside an attribute', '`esc_attr()`'],
        ['A URL in `href` or `src`', '`esc_url()`'],
        ['Rich text (WYSIWYG)', '`wp_kses_post()`'],
        ['A whole number', '`absint()` or `(int)`'],
        ['Data for JavaScript', '`wp_json_encode()`'],
      ],
    },
    items: [
      {
        label: 'The pattern for every field',
        lang: 'php',
        code: `$role = get_field( 'trainer_role' );         // 1. read
if ( $role ) {                               // 2. check
    echo '<p>' . esc_html( $role ) . '</p>'; // 3. escape
}`,
      },
      {
        label: 'Escape and keep a price of 0',
        lang: 'php',
        code: `$price = get_field( 'event_price' ); // here the editor typed 0
if ( $price ) {
    echo 'never printed: 0 counts as false';
}
if ( is_numeric( $price ) ) {        // true for 0, false for an empty field
    echo 'Price: ' . esc_html( $price ); // Price: 0
}`,
      },
      {
        label: 'Image field that returns an ID',
        lang: 'php',
        code: `$photo_id = get_field( 'trainer_photo' ); // Return Format: Image ID
if ( $photo_id ) {
    // builds the <img> with alt text, srcset and sizes, already escaped
    echo wp_get_attachment_image( $photo_id, 'medium' );
}`,
      },
      {
        label: 'Link field that returns an array',
        lang: 'php',
        code: `$link = get_field( 'event_link' ); // url, title and target
if ( ! empty( $link['url'] ) ) :
    $title  = $link['title'] ? $link['title'] : 'Book now';
    $target = $link['target'] ? $link['target'] : '_self';
    ?>
    <a href="<?php echo esc_url( $link['url'] ); ?>"
       target="<?php echo esc_attr( $target ); ?>"><?php echo esc_html( $title ); ?></a>
<?php endif; ?>`,
      },
      {
        label: 'Plain text area and rich text',
        lang: 'php',
        code: `$bio = get_field( 'trainer_bio' );   // New Lines: No Formatting
if ( $bio ) {
    echo wpautop( esc_html( $bio ) ); // escape first, then add <p> tags
}

$text = get_field( 'ti_text' );      // WYSIWYG: the value is HTML
if ( $text ) {
    echo wp_kses_post( $text );      // keeps safe tags, removes scripts
}`,
      },
      {
        label: 'Checkbox: a list of values',
        lang: 'php',
        code: `$specialties = get_field( 'trainer_specialties' ); // Return Format: Label
if ( $specialties ) {
    echo esc_html( implode( ', ', $specialties ) ); // Strength, Mobility
}`,
      },
    ],
  },
  {
    id: 'relations',
    title: 'Choices and related posts',
    lesson: ['choice-and-relational-fields', 'Choice and relation fields'],
    source: ['ACF: Relationship field', `${acf}/relationship/`],
    icon: 'iconoir:link',
    note: 'A choice field can return the stored value, the label, or both. A relationship field set to return IDs gives you a list of post IDs.',
    items: [
      {
        label: 'Select that returns Both (Array)',
        lang: 'php',
        code: `$level = get_field( 'class_level' ); // array with 'value' and 'label'
if ( $level ) {
    printf(
        '<p class="level-%1$s">%2$s</p>',
        esc_attr( $level['value'] ),
        esc_html( $level['label'] )
    ); // <p class="level-beginner">Beginner</p>
}`,
      },
      {
        label: 'Relationship: go through the IDs',
        lang: 'php',
        code: `$ids = get_field( 'class_trainers' ) ?: array(); // Return Format: Post ID
foreach ( $ids as $id ) {
    if ( 'publish' !== get_post_status( $id ) ) {
        continue; // skip drafts and trashed trainers
    }
    printf( '<a href="%s">%s</a>', esc_url( get_permalink( $id ) ),
        esc_html( get_the_title( $id ) ) );
    echo esc_html( get_field( 'trainer_role', $id ) ); // pass the ID
}`,
      },
      {
        label: 'Taxonomy terms of the current post',
        lang: 'php',
        code: `$types = get_the_terms( get_the_ID(), 'class_type' );
if ( $types && ! is_wp_error( $types ) ) {
    foreach ( $types as $type ) {
        echo esc_html( $type->name ); // Yoga
    }
}`,
      },
      {
        label: 'Reverse query: classes of one trainer',
        lang: 'php',
        code: `$classes = new WP_Query( array(
    'post_type'      => 'fitness_class',
    'posts_per_page' => 20,
    'no_found_rows'  => true,
    'meta_query'     => array( array(
        'key'     => 'class_trainers',
        'value'   => '"' . get_the_ID() . '"', // the quotes stop 42 matching 142
        'compare' => 'LIKE',
    ) ),
) );`,
      },
    ],
  },
  {
    id: 'rows',
    title: 'Repeater and Theme Settings',
    lesson: ['repeater-the-class-schedule', 'The repeater field'],
    source: ['ACF: Repeater field', `${acf}/repeater/`],
    icon: 'iconoir:list',
    note: 'A repeater is a list of rows the editor adds; an options page holds values for the whole site. Both need ACF PRO or SCF.',
    table: {
      head: ['You want', 'Call'],
      rows: [
        ['A field of the current post', "`get_field( 'name' )`"],
        ['A field of another post', "`get_field( 'name', $id )`"],
        ['A Theme Settings value', "`get_field( 'name', 'option' )`"],
        ['A sub field of the current row', "`get_sub_field( 'name' )`"],
      ],
    },
    items: [
      {
        label: 'Loop over repeater rows',
        lang: 'php',
        code: `if ( have_rows( 'class_schedule' ) ) {
    while ( have_rows( 'class_schedule' ) ) {
        the_row(); // without this the loop never ends
        $day   = get_sub_field( 'schedule_day' );
        $start = get_sub_field( 'schedule_start' );
        echo '<li>' . esc_html( $day . ' ' . $start ) . '</li>';
    }
} else {
    echo '<p>No sessions yet.</p>';
}`,
      },
      {
        label: 'Repeater rows as an array, to sort them',
        lang: 'php',
        code: `$rows = get_field( 'class_schedule' ) ?: array(); // no rows: an empty list
usort( $rows, function ( $a, $b ) {
    return strcmp( $a['schedule_start'], $b['schedule_start'] ); // H:i sorts as text
} );
foreach ( $rows as $row ) {
    echo esc_html( $row['schedule_start'] ) . ' '; // 07:00 18:30
}`,
      },
      {
        label: 'Register the Theme Settings page',
        lang: 'php',
        code: `add_action( 'acf/init', function () {
    if ( ! function_exists( 'acf_add_options_page' ) ) {
        return; // free ACF has no options pages
    }
    acf_add_options_page( array(
        'page_title' => 'Theme Settings',
        'menu_slug'  => 'theme-general-settings',
        'capability' => 'manage_options', // administrators only
        'redirect'   => false,
    ) );
} );`,
      },
      {
        label: 'Read a setting and make a phone link',
        lang: 'php',
        code: `$phone = get_field( 'site_phone', 'option' ); // +44 20 7946 0000
if ( $phone ) {
    $tel = 'tel:' . preg_replace( '/[^0-9+]/', '', $phone ); // tel:+442079460000
    echo '<a href="' . esc_url( $tel ) . '">' . esc_html( $phone ) . '</a>';
}`,
      },
      {
        label: 'A group field is an array',
        lang: 'php',
        code: `$bar = get_field( 'site_announcement', 'option' ); // enabled, text, link
if ( ! empty( $bar['enabled'] ) && ! empty( $bar['text'] ) ) {
    echo '<p class="announcement">' . esc_html( $bar['text'] ) . '</p>';
}`,
      },
    ],
  },
  {
    id: 'sections',
    title: 'Flexible content, clone and gallery',
    lesson: ['flexible-content-build-your-own-page-builder', 'Flexible content'],
    source: ['ACF: Flexible Content', `${acf}/flexible-content/`],
    icon: 'iconoir:view-grid',
    note: 'Editors stack the sections you built, in any order. Load a section file only for a layout name that is on your own list.',
    items: [
      {
        label: 'Render the layouts on your list',
        lang: 'php',
        code: `$allowed = array( 'hero', 'text_image', 'class_grid', 'cta', 'faq' );

while ( have_rows( 'page_sections' ) ) {
    the_row();
    $layout = get_row_layout(); // the layout's name, for example 'hero'
    if ( ! in_array( $layout, $allowed, true ) ) {
        continue;
    }
    get_template_part( 'template-parts/sections/' . $layout, null,
        array( 'index' => get_row_index() ) );
}`,
      },
      {
        label: 'One section file (hero.php)',
        lang: 'php',
        code: `// template-parts/sections/hero.php runs while its row is current
$heading = get_sub_field( 'hero_heading' );
if ( ! $heading ) {
    return; // no heading: print nothing
}
?>
<section class="section section--hero">
    <h1><?php echo esc_html( $heading ); ?></h1>
</section>`,
      },
      {
        label: 'A cloned button (Group display)',
        lang: 'php',
        code: `$button = get_sub_field( 'hero_button' ); // button_link and button_style
$style  = 'secondary' === ( $button['button_style'] ?? '' ) ? 'secondary' : 'primary';

get_template_part( 'template-parts/cta-button', null, array(
    'link'  => $button['button_link'] ?? null,
    'class' => 'cta-btn cta-btn--' . $style,
) );`,
      },
      {
        label: 'A gallery that returns image IDs',
        lang: 'php',
        code: `$gallery_ids = get_field( 'class_gallery' ) ?: array(); // Return Format: ID
foreach ( $gallery_ids as $image_id ) {
    echo wp_get_attachment_image( $image_id, 'medium_large' );
}`,
      },
      {
        label: "Chosen posts, in the editor's order",
        lang: 'php',
        code: `$ids = get_sub_field( 'tm_items' ); // relationship, Return Format: Post ID
if ( empty( $ids ) ) {
    return; // an empty post__in would list any testimonials
}
$testimonials = get_posts( array(
    'post_type'      => 'testimonial',
    'post__in'       => $ids,
    'orderby'        => 'post__in',
    'posts_per_page' => count( $ids ),
) );`,
      },
    ],
  },
  {
    id: 'blocks',
    title: 'ACF blocks',
    lesson: ['the-block-editor-for-elementor-users-and-your-first-acf', 'Your first ACF block'],
    source: ['ACF: Blocks in block.json', `${acf}/acf-block-configuration-via-block-json/`],
    icon: 'iconoir:cube',
    note: 'An ACF PRO or SCF block is a folder with `block.json` and a PHP template. By default its values are saved in the post content, so `meta_query` cannot search them.',
    items: [
      {
        label: 'block.json (blocks/hero/)',
        lang: 'json',
        code: `{
  "apiVersion": 3,
  "name": "harbor/hero",
  "title": "Hero",
  "category": "design",
  "icon": "cover-image",
  "supports": { "align": ["full"], "anchor": true, "jsx": true },
  "acf": { "mode": "preview", "renderTemplate": "render.php" }
}`,
      },
      {
        label: 'Register every block folder',
        lang: 'php',
        code: `add_action( 'init', function () {
    $files = glob( get_template_directory() . '/blocks/*/block.json' );
    foreach ( $files ?: array() as $file ) {
        register_block_type( dirname( $file ) ); // the folder of each block.json
    }
} );`,
      },
      {
        label: 'The render template of a block',
        lang: 'php',
        code: `$heading = get_field( 'hero_heading' ); // no post ID: this block's own value
if ( ! $heading ) {
    if ( $is_preview ) {
        echo '<p>Add a heading in the sidebar.</p>';
    }
    return;
}
$wrapper = $is_preview ? 'class="harbor-hero"'
    : get_block_wrapper_attributes( array( 'class' => 'harbor-hero' ) );
?>
<section <?php echo wp_kses_data( $wrapper ); ?>>
    <h2><?php echo esc_html( $heading ); ?></h2>
</section>`,
      },
      {
        label: 'Let editors add text inside a block',
        lang: 'php',
        code: `<?php
// only one InnerBlocks per block; block.json needs "supports": { "jsx": true }
$allowed = array( 'core/paragraph', 'core/list', 'core/list-item' );
?>
<InnerBlocks allowedBlocks="<?php echo esc_attr( wp_json_encode( $allowed ) ); ?>" />`,
      },
      {
        label: 'Limit the blocks on pages',
        lang: 'php',
        code: `function harbor_allowed_blocks( $allowed, $context ) {
    if ( empty( $context->post ) || 'page' !== $context->post->post_type ) {
        return $allowed; // other screens keep every block
    }
    return array( 'harbor/hero', 'harbor/cta', 'core/paragraph', 'core/heading' );
}
add_filter( 'allowed_block_types_all', 'harbor_allowed_blocks', 10, 2 );`,
      },
    ],
  },
  {
    id: 'queries',
    title: 'Queries by field value',
    lesson: ['query-by-field-values-and-performance', 'Queries and performance'],
    source: ['WordPress: pre_get_posts', `${wp}/reference/hooks/pre_get_posts/`],
    icon: 'iconoir:search',
    note: 'A `meta_query` filters by a field value inside the database. Cache a list that is slow to build, and clear it when the content changes.',
    items: [
      {
        label: 'Only the featured trainers',
        lang: 'php',
        code: `$featured = new WP_Query( array(
    'post_type'      => 'trainer',
    'posts_per_page' => 3,
    'no_found_rows'  => true,
    'meta_query'     => array( array(
        'key'   => 'trainer_featured',
        'value' => '1', // a True / False field saves 1 or 0
    ) ),
) );`,
      },
      {
        label: 'Events archive: upcoming, soonest first',
        lang: 'php',
        code: `add_action( 'pre_get_posts', function ( $query ) {
    if ( is_admin() || ! $query->is_main_query()
        || ! $query->is_post_type_archive( 'event' ) ) {
        return;
    }
    $query->set( 'meta_key', 'event_date' ); // saved as Ymd, such as 20261231
    $query->set( 'orderby', 'meta_value_num' );
    $query->set( 'order', 'ASC' );
    $query->set( 'meta_query', array( array(
        'key'     => 'event_date',
        'value'   => wp_date( 'Ymd' ), // today, in the site's time zone
        'compare' => '>=',
        'type'    => 'NUMERIC',
    ) ) );
} );`,
      },
      {
        label: 'Print a stored date for people',
        lang: 'php',
        code: `$date = (string) get_field( 'event_date' ); // Return Format Ymd: 20261231
$day  = DateTimeImmutable::createFromFormat( '!Ymd', $date, wp_timezone() );
if ( $day ) {
    echo esc_html( wp_date( 'j F Y', $day->getTimestamp() ) ); // 31 December 2026
}`,
      },
      {
        label: 'Cache a list with a transient',
        lang: 'php',
        code: `function harbor_event_ids() {
    $ids = get_transient( 'harbor_events' );
    if ( false !== $ids ) {
        return $ids; // an empty list is a real answer, so compare with false
    }
    $ids = get_posts( array( 'post_type' => 'event', 'fields' => 'ids' ) );
    set_transient( 'harbor_events', $ids, 6 * HOUR_IN_SECONDS );
    return $ids;
}
add_action( 'save_post_event', function () {
    delete_transient( 'harbor_events' ); // an event changed: build it again
} );`,
      },
    ],
  },
  {
    id: 'hooks',
    title: 'Field hooks and front-end forms',
    lesson: ['acf-hooks-make-fields-smart', 'ACF hooks'],
    source: ['ACF: acf/validate_value', `${acf}/acf-validate_value/`],
    icon: 'iconoir:flash',
    note: 'Hooks let your code fill choices, refuse bad input and react after a save. `acf_form()` builds a form on the site from the same fields.',
    items: [
      {
        label: 'Fill a select from code',
        lang: 'php',
        code: `add_filter( 'acf/load_field/name=schedule_room', function ( $field ) {
    $field['choices'] = array( 'Studio A' => 'Studio A', 'Studio B' => 'Studio B' );
    return $field; // a filter must return
} );`,
      },
      {
        label: 'Refuse a bad value with a message',
        lang: 'php',
        code: `add_filter( 'acf/validate_value/name=site_phone', function ( $valid, $value ) {
    if ( true !== $valid || '' === $value || null === $value ) {
        return $valid; // keep an earlier error, and allow an empty field
    }
    if ( ! preg_match( '/^\\+?[0-9 ()-]{7,20}$/', $value ) ) {
        return 'Use digits, spaces, brackets and dashes.';
    }
    return $valid;
}, 10, 2 ); // 10 is the priority, 2 the number of arguments`,
      },
      {
        label: 'Act after the values are saved',
        lang: 'php',
        code: `function harbor_testimonial_title( $post_id ) {
    if ( 'testimonial' !== get_post_type( $post_id ) ) {
        return;
    }
    $name = get_field( 'testimonial_name', $post_id );
    if ( ! $name ) {
        return;
    }
    remove_action( 'acf/save_post', 'harbor_testimonial_title', 20 ); // no loop
    $title = sanitize_text_field( $name );
    wp_update_post( array( 'ID' => $post_id, 'post_title' => $title ) );
    add_action( 'acf/save_post', 'harbor_testimonial_title', 20 );
}
add_action( 'acf/save_post', 'harbor_testimonial_title', 20 ); // 20: ACF saves at 10`,
      },
      {
        label: 'A form that creates a post',
        lang: 'php',
        code: `acf_form_head(); // must run before any HTML
get_header();
acf_form( array(
    'post_id'      => 'new_post',
    'new_post'     => array( 'post_type' => 'enquiry', 'post_status' => 'pending' ),
    'field_groups' => array( 'group_harbor_enquiry' ),
    'submit_value' => 'Send enquiry',
    'return'       => add_query_arg( 'sent', '1', get_permalink( get_queried_object_id() ) ),
) );
get_footer();`,
      },
      {
        label: 'Sanitize on the way in, escape on the way out',
        lang: 'php',
        code: `// $input holds what a visitor sent
$name    = sanitize_text_field( $input['name'] );        // one line, tags removed
$email   = sanitize_email( $input['email'] );
$message = sanitize_textarea_field( $input['message'] ); // keeps line breaks

echo '<p>' . esc_html( $name ) . '</p>';                 // escape when you print
echo nl2br( esc_html( $message ) );`,
      },
    ],
  },
  {
    id: 'ship',
    title: 'Field groups in code, REST and deploy',
    lesson: ['deploy-and-maintain', 'Deploy and maintain'],
    source: ['ACF: Local JSON', `${acf}/local-json/`],
    icon: 'iconoir:cloud-upload',
    note: 'Field groups travel with the theme as files in `acf-json/`. Change fields on your computer, commit and deploy; do not edit them on the live site.',
    items: [
      {
        label: 'Register a field group in PHP',
        lang: 'php',
        code: `add_action( 'acf/include_fields', function () {
    acf_add_local_field_group( array(
        'key'      => 'group_harbor_testimonial', // starts with group_
        'title'    => 'Testimonial',
        'fields'   => array( array(
            'key'   => 'field_harbor_testimonial_name', // starts with field_
            'label' => 'Member name',
            'name'  => 'testimonial_name',
            'type'  => 'text',
        ) ),
        'location' => array( array( array(
            'param' => 'post_type', 'operator' => '==', 'value' => 'testimonial',
        ) ) ),
    ) );
} );`,
      },
      {
        label: 'A REST route that checks its argument',
        lang: 'php',
        code: `add_action( 'rest_api_init', function () {
    register_rest_route( 'harbor/v1', '/schedule', array(
        'methods'             => 'GET',
        'callback'            => 'harbor_rest_schedule', // your function
        'permission_callback' => '__return_true',        // public on purpose
        'args'                => array( 'day' => array(
            'required'          => true,
            'sanitize_callback' => 'sanitize_key',
            'validate_callback' => function ( $day ) {
                $days = array( 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun' );
                return in_array( $day, $days, true );
            },
        ) ),
    ) );
} );`,
      },
      {
        label: 'Show the answer with textContent',
        lang: 'js',
        code: `const list = document.querySelector('#schedule-list');
// PHP puts rest_url( 'harbor/v1/schedule' ) in harborSchedule.url; do not hard-code it
const url = new URL(window.harborSchedule.url);
url.searchParams.set('day', 'mon');
const response = await fetch(url);
if (!response.ok) throw new Error('HTTP ' + response.status);

for (const row of await response.json()) {
  const item = document.createElement('li');
  item.textContent = row.start + ' ' + row.title; // text, never innerHTML
  list.append(item);
}`,
      },
      {
        label: 'A shortcode that shows allowed fields only',
        lang: 'php',
        code: `add_shortcode( 'harbor_field', function ( $atts ) {
    $atts    = shortcode_atts( array( 'name' => '' ), $atts, 'harbor_field' );
    $allowed = array( 'trainer_role', 'class_intro' );
    if ( ! in_array( $atts['name'], $allowed, true ) ) {
        return '';
    }
    return esc_html( (string) get_field( $atts['name'] ) ); // return, never echo
} );
// in a page or an Elementor Shortcode widget: [harbor_field name="trainer_role"]`,
      },
      {
        label: 'Server commands for a deploy (WP-CLI and Git)',
        lang: 'bash',
        code: `wp db export ../backup.sql   # back up first, outside the site folder
cd wp-content/themes/harbor
git pull                     # brings the templates and acf-json/

# after moving a site to a new address: try it first with --dry-run
wp search-replace 'https://staging.example.com' 'https://www.example.com' --dry-run`,
      },
    ],
  },
];
