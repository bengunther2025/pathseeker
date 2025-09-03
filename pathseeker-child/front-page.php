<?php
/**
 * Front Page Template - Pathseeker Landing Page
 * 
 * @package PathseekerChild
 * @since 1.0.0
 */

// Remove default WordPress elements
remove_action('wp_head', 'wp_generator');
?>

<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div class="pathseeker-landing-page">
    <!-- Hero Section -->
    <section class="pathseeker-hero">
        <div class="pathseeker-hero-content">
            <h1><?php echo esc_html(pathseeker_get_option('pathseeker_hero_title', 'Pathseeker')); ?></h1>
            <h2><?php echo esc_html(pathseeker_get_option('pathseeker_hero_subtitle', 'Empowering Students to Choose Their Future with Confidence')); ?></h2>
        </div>
        
        <!-- Statistics Section -->
        <div class="pathseeker-stats">
            <?php for ($i = 1; $i <= 3; $i++) : ?>
                <?php 
                $stat_number = pathseeker_get_option("pathseeker_stat_{$i}_number", '');
                $stat_title = pathseeker_get_option("pathseeker_stat_{$i}_title", '');
                $stat_subtitle = pathseeker_get_option("pathseeker_stat_{$i}_subtitle", '');
                
                if (!$stat_number || !$stat_title) {
                    // Default values for demo
                    switch($i) {
                        case 1:
                            $stat_number = '80%';
                            $stat_title = 'Students report feeling more confident about their educational choices';
                            $stat_subtitle = 'Confidence Rate';
                            break;
                        case 2:
                            $stat_number = '90%';
                            $stat_title = 'Educators find our platform improves their ability to guide students';
                            $stat_subtitle = 'Educator Satisfaction';
                            break;
                        case 3:
                            $stat_number = '95%';
                            $stat_title = 'Students who use Pathseeker make more informed educational decisions';
                            $stat_subtitle = 'Decision Quality';
                            break;
                    }
                }
                ?>
                <div class="pathseeker-stat-card">
                    <h3><?php echo esc_html($stat_title); ?></h3>
                    <div class="pathseeker-stat-bottom">
                        <div class="pathseeker-stat-info">
                            <div class="pathseeker-stat-number"><?php echo esc_html($stat_number); ?></div>
                            <?php if ($stat_subtitle) : ?>
                                <div class="pathseeker-stat-subtitle"><?php echo esc_html($stat_subtitle); ?></div>
                            <?php endif; ?>
                        </div>
                        <div class="pathseeker-stat-button">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="7" y1="17" x2="17" y2="7"></line>
                                <polyline points="7,7 17,7 17,17"></polyline>
                            </svg>
                        </div>
                    </div>
                </div>
            <?php endfor; ?>
        </div>
    </section>

    <!-- Challenge Section -->
    <section class="pathseeker-section">
        <h2>The Current Challenge</h2>
        <p>Educational decisions are complex, and with limited support and information, many students struggle to make the best choices for their future. Pathseeker bridges this gap with comprehensive insights and personalized guidance.</p>
        
        <div class="pathseeker-features">
            <div class="pathseeker-feature">
                <div class="pathseeker-feature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="3"></circle>
                        <path d="M12 1v6m0 6v6"></path>
                        <path d="m21 12-6-3-6 3-6-3"></path>
                    </svg>
                </div>
                <p>Data-driven insights to guide your educational journey</p>
            </div>
            
            <div class="pathseeker-feature">
                <div class="pathseeker-feature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M9 11H1l8-8 8 8"></path>
                        <path d="M9 21V9a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12"></path>
                    </svg>
                </div>
                <p>Personalized recommendations based on your goals and interests</p>
            </div>
            
            <div class="pathseeker-feature">
                <div class="pathseeker-feature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"></polyline>
                    </svg>
                </div>
                <p>Real-time market analysis and career outlook forecasting</p>
            </div>
        </div>

        <div style="text-align: center; margin-top: 48px;">
            <a href="#demo" class="pathseeker-btn pathseeker-btn-primary">
                <?php echo esc_html(pathseeker_get_option('pathseeker_cta_primary', 'Get Started')); ?>
            </a>
            <a href="#contact" class="pathseeker-btn pathseeker-btn-outline" style="margin-left: 16px; color: var(--pathseeker-primary-blue); border-color: var(--pathseeker-primary-blue);">
                <?php echo esc_html(pathseeker_get_option('pathseeker_cta_secondary', 'Request A Demo')); ?>
            </a>
        </div>
    </section>

    <!-- Demo Section -->
    <section id="demo" class="pathseeker-section" style="background-color: var(--pathseeker-gray-light);">
        <h2>See Pathseeker in Action</h2>
        <p>Discover how our platform transforms educational decision-making with intelligent insights and personalized guidance.</p>
        
        <div style="text-align: center; margin-top: 48px;">
            <div style="background: white; padding: 60px; border-radius: 16px; max-width: 800px; margin: 0 auto; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
                <h3 style="font-size: 24px; color: var(--pathseeker-text-dark); margin-bottom: 24px;">Interactive Platform Demo</h3>
                <p style="font-size: 16px; color: var(--pathseeker-gray-medium); margin-bottom: 32px;">Experience our comprehensive educational guidance system</p>
                <a href="#contact" class="pathseeker-btn pathseeker-btn-primary">Schedule Demo</a>
            </div>
        </div>
    </section>

    <!-- Educator Section -->
    <section class="pathseeker-section">
        <h2>Built for Educators</h2>
        <p>Pathseeker provides educators with the tools they need to guide students effectively, backed by comprehensive data and insights.</p>
        
        <div style="text-align: center; margin-top: 48px;">
            <a href="#contact" class="pathseeker-btn pathseeker-btn-primary">Learn More for Educators</a>
        </div>
    </section>

    <!-- FAQ Section -->
    <section class="pathseeker-section" style="background-color: var(--pathseeker-gray-light);">
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about Pathseeker and how it can help you make better educational decisions.</p>
        
        <div style="max-width: 800px; margin: 0 auto;">
            <div class="pathseeker-faq-item" style="background: white; margin-bottom: 16px; border-radius: 8px; overflow: hidden;">
                <div class="pathseeker-faq-question" style="padding: 24px; cursor: pointer; font-weight: 600; font-size: 18px; color: var(--pathseeker-text-dark);">
                    How does Pathseeker help students make better educational decisions?
                </div>
                <div class="pathseeker-faq-answer" style="padding: 0 24px 24px; color: var(--pathseeker-gray-medium); line-height: 1.6; display: none;">
                    Pathseeker combines comprehensive data analysis with personalized guidance to help students understand their options, assess potential outcomes, and make informed decisions about their educational journey.
                </div>
            </div>
            
            <div class="pathseeker-faq-item" style="background: white; margin-bottom: 16px; border-radius: 8px; overflow: hidden;">
                <div class="pathseeker-faq-question" style="padding: 24px; cursor: pointer; font-weight: 600; font-size: 18px; color: var(--pathseeker-text-dark);">
                    What data sources does Pathseeker use?
                </div>
                <div class="pathseeker-faq-answer" style="padding: 0 24px 24px; color: var(--pathseeker-gray-medium); line-height: 1.6; display: none;">
                    We aggregate data from multiple educational institutions, labor market statistics, industry reports, and career outcome databases to provide comprehensive insights.
                </div>
            </div>
            
            <div class="pathseeker-faq-item" style="background: white; margin-bottom: 16px; border-radius: 8px; overflow: hidden;">
                <div class="pathseeker-faq-question" style="padding: 24px; cursor: pointer; font-weight: 600; font-size: 18px; color: var(--pathseeker-text-dark);">
                    Is Pathseeker suitable for all education levels?
                </div>
                <div class="pathseeker-faq-answer" style="padding: 0 24px 24px; color: var(--pathseeker-gray-medium); line-height: 1.6; display: none;">
                    Yes, Pathseeker supports decision-making across all education levels, from high school course selection to graduate program choices and career transitions.
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="pathseeker-section">
        <h2>Get Started Today</h2>
        <p>Ready to transform educational decision-making? Contact us to learn more about Pathseeker and how it can benefit your students or institution.</p>
        
        <div style="text-align: center; margin-top: 48px;">
            <a href="mailto:contact@pathseeker.com" class="pathseeker-btn pathseeker-btn-primary" style="margin-right: 16px;">Contact Us</a>
            <a href="#demo" class="pathseeker-btn pathseeker-btn-outline" style="color: var(--pathseeker-primary-blue); border-color: var(--pathseeker-primary-blue);">Request Demo</a>
        </div>
    </section>

    <!-- Footer -->
    <footer style="background: var(--pathseeker-very-dark-blue); color: white; padding: 60px 100px 40px;">
        <div style="text-align: center;">
            <h3 style="font-size: 24px; margin-bottom: 16px; color: white;">Pathseeker</h3>
            <p style="color: #90d2dc; margin-bottom: 32px;">Empowering Educational Decisions</p>
            <div style="border-top: 1px solid rgba(255,255,255,0.2); padding-top: 24px; font-size: 14px; color: #90d2dc;">
                © <?php echo date('Y'); ?> Pathseeker. All rights reserved.
            </div>
        </div>
    </footer>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    // FAQ Toggle functionality
    const faqQuestions = document.querySelectorAll('.pathseeker-faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isOpen = answer.style.display === 'block';
            
            // Close all other answers
            document.querySelectorAll('.pathseeker-faq-answer').forEach(ans => {
                ans.style.display = 'none';
            });
            
            // Toggle current answer
            answer.style.display = isOpen ? 'none' : 'block';
        });
    });
});
</script>

<?php wp_footer(); ?>
</body>
</html>