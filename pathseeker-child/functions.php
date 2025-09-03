<?php
/**
 * Pathseeker Child Theme Functions
 *
 * @package PathseekerChild
 * @since 1.0.0
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Enqueue parent and child theme styles
 */
function pathseeker_child_enqueue_styles() {
    // Get parent theme version
    $parent_theme = wp_get_theme()->parent();
    $parent_version = $parent_theme ? $parent_theme->get('Version') : '1.0.0';
    
    // Enqueue parent theme style
    wp_enqueue_style(
        'twentytwentyfour-style',
        get_template_directory_uri() . '/style.css',
        array(),
        $parent_version
    );
    
    // Enqueue child theme style
    wp_enqueue_style(
        'pathseeker-child-style',
        get_stylesheet_directory_uri() . '/style.css',
        array('twentytwentyfour-style'),
        wp_get_theme()->get('Version')
    );
    
    // Enqueue custom JavaScript for interactive elements
    wp_enqueue_script(
        'pathseeker-child-script',
        get_stylesheet_directory_uri() . '/js/pathseeker.js',
        array('jquery'),
        wp_get_theme()->get('Version'),
        true
    );
}
add_action('wp_enqueue_scripts', 'pathseeker_child_enqueue_styles');

/**
 * Add custom body classes for landing page
 */
function pathseeker_child_body_class($classes) {
    if (is_page_template('page-landing.php') || is_front_page()) {
        $classes[] = 'pathseeker-landing-page';
    }
    return $classes;
}
add_filter('body_class', 'pathseeker_child_body_class');

/**
 * Register custom post type for testimonials (optional)
 */
function pathseeker_register_testimonials() {
    $args = array(
        'public' => true,
        'label' => 'Testimonials',
        'labels' => array(
            'name' => 'Testimonials',
            'singular_name' => 'Testimonial',
            'add_new' => 'Add New Testimonial',
            'add_new_item' => 'Add New Testimonial',
            'edit_item' => 'Edit Testimonial',
            'new_item' => 'New Testimonial',
            'view_item' => 'View Testimonial',
            'search_items' => 'Search Testimonials',
            'not_found' => 'No testimonials found',
            'not_found_in_trash' => 'No testimonials found in trash'
        ),
        'menu_icon' => 'dashicons-format-quote',
        'supports' => array('title', 'editor', 'thumbnail'),
        'has_archive' => false,
        'publicly_queryable' => false,
        'show_in_rest' => true,
    );
    register_post_type('testimonial', $args);
}
add_action('init', 'pathseeker_register_testimonials');

/**
 * Add custom meta boxes for testimonials
 */
function pathseeker_add_testimonial_meta_boxes() {
    add_meta_box(
        'testimonial_details',
        'Testimonial Details',
        'pathseeker_testimonial_meta_callback',
        'testimonial',
        'normal',
        'default'
    );
}
add_action('add_meta_boxes', 'pathseeker_add_testimonial_meta_boxes');

/**
 * Testimonial meta box callback
 */
function pathseeker_testimonial_meta_callback($post) {
    wp_nonce_field(basename(__FILE__), 'testimonial_nonce');
    $stored_meta = get_post_meta($post->ID);
    ?>
    <table class="form-table">
        <tr>
            <th><label for="testimonial_author">Author Name</label></th>
            <td>
                <input type="text" name="testimonial_author" id="testimonial_author" 
                       value="<?php echo isset($stored_meta['testimonial_author']) ? esc_attr($stored_meta['testimonial_author'][0]) : ''; ?>" 
                       class="regular-text" />
            </td>
        </tr>
        <tr>
            <th><label for="testimonial_position">Position/Title</label></th>
            <td>
                <input type="text" name="testimonial_position" id="testimonial_position" 
                       value="<?php echo isset($stored_meta['testimonial_position']) ? esc_attr($stored_meta['testimonial_position'][0]) : ''; ?>" 
                       class="regular-text" />
            </td>
        </tr>
        <tr>
            <th><label for="testimonial_company">Company/School</label></th>
            <td>
                <input type="text" name="testimonial_company" id="testimonial_company" 
                       value="<?php echo isset($stored_meta['testimonial_company']) ? esc_attr($stored_meta['testimonial_company'][0]) : ''; ?>" 
                       class="regular-text" />
            </td>
        </tr>
        <tr>
            <th><label for="testimonial_rating">Rating (1-5)</label></th>
            <td>
                <select name="testimonial_rating" id="testimonial_rating">
                    <option value="">Select Rating</option>
                    <?php for ($i = 1; $i <= 5; $i++) : ?>
                        <option value="<?php echo $i; ?>" 
                                <?php selected(isset($stored_meta['testimonial_rating']) ? $stored_meta['testimonial_rating'][0] : '', $i); ?>>
                            <?php echo $i; ?> Star<?php echo $i > 1 ? 's' : ''; ?>
                        </option>
                    <?php endfor; ?>
                </select>
            </td>
        </tr>
    </table>
    <?php
}

/**
 * Save testimonial meta data
 */
function pathseeker_save_testimonial_meta($post_id) {
    if (!isset($_POST['testimonial_nonce']) || !wp_verify_nonce($_POST['testimonial_nonce'], basename(__FILE__))) {
        return $post_id;
    }
    
    if (!current_user_can('edit_post', $post_id)) {
        return $post_id;
    }
    
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return $post_id;
    }
    
    $meta_fields = array('testimonial_author', 'testimonial_position', 'testimonial_company', 'testimonial_rating');
    
    foreach ($meta_fields as $field) {
        if (isset($_POST[$field])) {
            update_post_meta($post_id, $field, sanitize_text_field($_POST[$field]));
        }
    }
}
add_action('save_post', 'pathseeker_save_testimonial_meta');

/**
 * Customize WordPress admin for Pathseeker
 */
function pathseeker_admin_init() {
    // Add custom admin styles
    add_action('admin_head', 'pathseeker_admin_styles');
}
add_action('admin_init', 'pathseeker_admin_init');

/**
 * Admin styles
 */
function pathseeker_admin_styles() {
    echo '<style>
        .toplevel_page_pathseeker-settings .wp-menu-image:before {
            content: "\f238";
        }
    </style>';
}

/**
 * Add theme customizer options
 */
function pathseeker_customize_register($wp_customize) {
    // Add Pathseeker section
    $wp_customize->add_section('pathseeker_options', array(
        'title' => __('Pathseeker Options', 'pathseeker-child'),
        'priority' => 30,
    ));
    
    // Hero section text
    $wp_customize->add_setting('pathseeker_hero_title', array(
        'default' => 'Pathseeker',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    
    $wp_customize->add_control('pathseeker_hero_title', array(
        'label' => __('Hero Title', 'pathseeker-child'),
        'section' => 'pathseeker_options',
        'type' => 'text',
    ));
    
    $wp_customize->add_setting('pathseeker_hero_subtitle', array(
        'default' => 'Empowering Students to Choose Their Future with Confidence',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    
    $wp_customize->add_control('pathseeker_hero_subtitle', array(
        'label' => __('Hero Subtitle', 'pathseeker-child'),
        'section' => 'pathseeker_options',
        'type' => 'textarea',
    ));
    
    // CTA Button Text
    $wp_customize->add_setting('pathseeker_cta_primary', array(
        'default' => 'Get Started',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    
    $wp_customize->add_control('pathseeker_cta_primary', array(
        'label' => __('Primary CTA Button Text', 'pathseeker-child'),
        'section' => 'pathseeker_options',
        'type' => 'text',
    ));
    
    $wp_customize->add_setting('pathseeker_cta_secondary', array(
        'default' => 'Request A Demo',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    
    $wp_customize->add_control('pathseeker_cta_secondary', array(
        'label' => __('Secondary CTA Button Text', 'pathseeker-child'),
        'section' => 'pathseeker_options',
        'type' => 'text',
    ));
    
    // Statistics
    for ($i = 1; $i <= 3; $i++) {
        $wp_customize->add_setting("pathseeker_stat_{$i}_number", array(
            'default' => '',
            'sanitize_callback' => 'sanitize_text_field',
        ));
        
        $wp_customize->add_control("pathseeker_stat_{$i}_number", array(
            'label' => sprintf(__('Statistic %d Number', 'pathseeker-child'), $i),
            'section' => 'pathseeker_options',
            'type' => 'text',
        ));
        
        $wp_customize->add_setting("pathseeker_stat_{$i}_title", array(
            'default' => '',
            'sanitize_callback' => 'sanitize_text_field',
        ));
        
        $wp_customize->add_control("pathseeker_stat_{$i}_title", array(
            'label' => sprintf(__('Statistic %d Title', 'pathseeker-child'), $i),
            'section' => 'pathseeker_options',
            'type' => 'textarea',
        ));
        
        $wp_customize->add_setting("pathseeker_stat_{$i}_subtitle", array(
            'default' => '',
            'sanitize_callback' => 'sanitize_text_field',
        ));
        
        $wp_customize->add_control("pathseeker_stat_{$i}_subtitle", array(
            'label' => sprintf(__('Statistic %d Subtitle', 'pathseeker-child'), $i),
            'section' => 'pathseeker_options',
            'type' => 'text',
        ));
    }
}
add_action('customize_register', 'pathseeker_customize_register');

/**
 * Helper function to get customizer option with fallback
 */
function pathseeker_get_option($option, $default = '') {
    return get_theme_mod($option, $default);
}

/**
 * Add custom widget area for footer
 */
function pathseeker_widgets_init() {
    register_sidebar(array(
        'name' => __('Pathseeker Footer', 'pathseeker-child'),
        'id' => 'pathseeker-footer',
        'description' => __('Footer widget area for Pathseeker landing page', 'pathseeker-child'),
        'before_widget' => '<div class="pathseeker-footer-widget">',
        'after_widget' => '</div>',
        'before_title' => '<h3 class="pathseeker-footer-title">',
        'after_title' => '</h3>',
    ));
}
add_action('widgets_init', 'pathseeker_widgets_init');

/**
 * Remove WordPress default styles and scripts we don't need
 */
function pathseeker_dequeue_scripts() {
    if (is_page_template('page-landing.php') || is_front_page()) {
        // Remove block editor styles that might interfere
        wp_dequeue_style('wp-block-library');
        wp_dequeue_style('wp-block-library-theme');
        wp_dequeue_style('global-styles');
    }
}
add_action('wp_enqueue_scripts', 'pathseeker_dequeue_scripts', 100);

/**
 * Add support for custom logo
 */
function pathseeker_theme_support() {
    add_theme_support('custom-logo', array(
        'height' => 48,
        'width' => 200,
        'flex-height' => true,
        'flex-width' => true,
    ));
}
add_action('after_setup_theme', 'pathseeker_theme_support');