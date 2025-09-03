# Pathseeker Child Theme

A WordPress child theme for Twenty Twenty-Five that implements the Pathseeker landing page design.

## Installation

1. Upload the `pathseeker-child` folder to your `/wp-content/themes/` directory
2. Make sure the Twenty Twenty-Five parent theme is also installed
3. Activate the "Pathseeker Child" theme from your WordPress admin dashboard

## Setup Instructions

### 1. Create the Landing Page
1. Go to **Pages > Add New** in your WordPress admin
2. Create a new page titled "Landing Page" or "Home"
3. In the **Page Attributes** section, select "Pathseeker Landing Page" as the template
4. Publish the page
5. Go to **Settings > Reading** and set this page as your homepage (optional)

### 2. Customize Theme Options
Go to **Appearance > Customize > Pathseeker Options** to configure:

- **Hero Title**: Main headline (default: "Pathseeker")
- **Hero Subtitle**: Subheading text
- **Primary CTA Button**: Text for main call-to-action
- **Secondary CTA Button**: Text for secondary button
- **Statistics**: Set up to 3 statistics with numbers, titles, and subtitles

### 3. Set Up Custom Logo (Optional)
Go to **Appearance > Customize > Site Identity** to upload a custom logo.

## Features

- **Responsive Design**: Optimized for all screen sizes
- **Interactive Elements**: Hover effects on statistics cards and FAQ sections
- **Custom Post Type**: Testimonials (for future use)
- **Theme Customizer Integration**: Easy content management
- **Performance Optimized**: Minimal WordPress block styles for clean design
- **Accessibility Ready**: Proper semantic markup and keyboard navigation

## File Structure

```
pathseeker-child/
├── style.css                 # Main stylesheet with all custom styles
├── functions.php            # Theme functions and WordPress hooks
├── page-landing.php         # Custom landing page template
├── js/pathseeker.js         # Custom JavaScript functionality
└── README.md               # This file
```

## Customization

### Colors
Main color variables are defined in `style.css`:
```css
:root {
    --pathseeker-primary-blue: #2663ae;
    --pathseeker-light-blue: #90d2dc;
    --pathseeker-medium-blue: #48a1d9;
    --pathseeker-dark-blue: #0a305f;
    --pathseeker-very-dark-blue: #051a34;
}
```

### Fonts
The theme uses:
- **DM Sans**: Primary font for most text
- **Barlow**: Secondary font for specific elements

### Statistics Section
Configure up to 3 statistics in the WordPress Customizer. Each statistic supports:
- Number (large display)
- Title (main description)
- Subtitle (additional context)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Android Chrome)

## Development

This theme follows WordPress coding standards and includes:
- Proper enqueueing of styles and scripts
- Sanitized customizer options
- Responsive breakpoints at 768px and 1024px
- jQuery-based interactive elements

## Support

For customization or technical support, refer to the WordPress Codex or consult with a WordPress developer.

## Version

Current version: 1.0.0