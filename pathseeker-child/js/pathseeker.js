/**
 * Pathseeker Child Theme JavaScript
 * 
 * @package PathseekerChild
 * @since 1.0.0
 */

(function($) {
    'use strict';

    $(document).ready(function() {
        
        // FAQ Toggle functionality
        $('.pathseeker-faq-question').on('click', function() {
            const $answer = $(this).next('.pathseeker-faq-answer');
            const $allAnswers = $('.pathseeker-faq-answer');
            const $allQuestions = $('.pathseeker-faq-question');
            
            // Remove active state from all questions
            $allQuestions.removeClass('active');
            
            // Close all other answers
            $allAnswers.not($answer).slideUp(300);
            
            // Toggle current answer and add active state
            if ($answer.is(':visible')) {
                $answer.slideUp(300);
                $(this).removeClass('active');
            } else {
                $answer.slideDown(300);
                $(this).addClass('active');
            }
        });

        // Smooth scrolling for anchor links
        $('a[href^="#"]').on('click', function(e) {
            const target = $(this.getAttribute('href'));
            
            if (target.length) {
                e.preventDefault();
                $('html, body').stop().animate({
                    scrollTop: target.offset().top - 80
                }, 1000);
            }
        });

        // Statistics cards hover effect enhancement
        $('.pathseeker-stat-card').on('mouseenter', function() {
            $(this).addClass('hover-active');
        }).on('mouseleave', function() {
            $(this).removeClass('hover-active');
        });

        // Add loading animation for demo buttons
        $('.pathseeker-btn').on('click', function() {
            const $btn = $(this);
            const originalText = $btn.text();
            
            // Only add loading state for demo/contact buttons
            if (originalText.toLowerCase().includes('demo') || originalText.toLowerCase().includes('contact')) {
                $btn.addClass('loading').text('Loading...');
                
                // Reset after 2 seconds (in case of local links)
                setTimeout(() => {
                    $btn.removeClass('loading').text(originalText);
                }, 2000);
            }
        });

        // Mobile menu functionality (if needed for future mobile nav)
        $('.mobile-menu-toggle').on('click', function() {
            $('.mobile-menu').toggleClass('open');
            $(this).toggleClass('active');
        });

        // Add intersection observer for animations
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            // Observe elements for animation
            document.querySelectorAll('.pathseeker-stat-card, .pathseeker-feature, .pathseeker-faq-item').forEach((el) => {
                observer.observe(el);
            });
        }

        // Form validation for contact forms (if added later)
        $('.pathseeker-contact-form').on('submit', function(e) {
            e.preventDefault();
            
            const $form = $(this);
            const $submitBtn = $form.find('.pathseeker-btn');
            const originalText = $submitBtn.text();
            
            // Basic validation
            let isValid = true;
            $form.find('[required]').each(function() {
                if (!$(this).val()) {
                    isValid = false;
                    $(this).addClass('error');
                } else {
                    $(this).removeClass('error');
                }
            });
            
            if (isValid) {
                $submitBtn.text('Sending...').addClass('loading');
                
                // Here you would typically submit the form via AJAX
                // For now, just show a success message
                setTimeout(() => {
                    $submitBtn.text('Message Sent!').removeClass('loading').addClass('success');
                    setTimeout(() => {
                        $submitBtn.text(originalText).removeClass('success');
                    }, 3000);
                }, 1000);
            }
        });

        // Custom cursor effect for stat buttons (optional enhancement)
        $('.pathseeker-stat-button').on('mouseenter', function() {
            $(this).closest('.pathseeker-stat-card').addClass('button-hover');
        }).on('mouseleave', function() {
            $(this).closest('.pathseeker-stat-card').removeClass('button-hover');
        });

    });

    // Window resize handler for responsive adjustments
    $(window).on('resize', function() {
        // Adjust FAQ answers if open during resize
        $('.pathseeker-faq-answer:visible').each(function() {
            $(this).css('height', 'auto');
        });
    });

    // Scroll event for potential parallax or sticky elements
    $(window).on('scroll', function() {
        const scrollTop = $(this).scrollTop();
        
        // Add scroll effects here if needed
        // For example, parallax on hero background
        if (scrollTop > 50) {
            $('body').addClass('scrolled');
        } else {
            $('body').removeClass('scrolled');
        }
    });

})(jQuery);