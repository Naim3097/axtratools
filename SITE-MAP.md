# Axtra Platform - Complete Site Map

**Last Updated:** November 6, 2025  
**Total Pages:** 51 HTML files

---

## 📋 Table of Contents
1. [Core Pages](#core-pages)
2. [Service Landing Pages](#service-landing-pages)
3. [Learning Modules](#learning-modules)
4. [Tools & Calculators](#tools--calculators)
5. [Account Pages](#account-pages)
6. [System Pages](#system-pages)
7. [Assets & Resources](#assets--resources)
8. [Adding New Pages](#adding-new-pages)

---

## Core Pages

### Main Navigation Pages
| Page | Path | Purpose | Navigation Link |
|------|------|---------|----------------|
| **Homepage** | `index.html` | Service overview, CTA sections | Services (Active on home) |
| **Browse Marketplace** | `browse.html` | All 33 modules browsable with filters | Browse |
| **Tools Hub** | `tools.html` | Free calculators and resources | Tools |
| **My Library** | `account/my-library.html` | Saved modules and progress | Library |

---

## Service Landing Pages

Located in `/services/` directory. Each service has multiple related modules.

| Service Page | Path | Modules Count | Service Type |
|-------------|------|---------------|--------------|
| **Digital Marketing Funnel** | `services/digital-marketing-funnel.html` | 6 modules | Funnel |
| **Brand Identity & Design** | `services/brand-identity.html` | 6 modules | Brand |
| **Social Media Marketing** | `services/social-media-marketing.html` | 7 modules | Social |
| **Website Design & Development** | `services/website-design-development.html` | 6 modules | Website |
| **Search Engine Visibility** | `services/search-engine-visibility.html` | 8 modules | SEO |

**Total Service Pages:** 5

---

## Learning Modules

Located in `/modules/` directory. All 33 modules organized by service category.

### Marketing Funnel Modules (6)
1. `modules/funnel-strategy.html` - Funnel Strategy & Planning
2. `modules/lead-generation.html` - Lead Generation Tactics
3. `modules/email-automation.html` - Email Automation & Sequences
4. `modules/retargeting.html` - Retargeting & Remarketing
5. `modules/marketing-automation.html` - Marketing Automation Systems
6. `modules/conversion-optimization.html` - Conversion Rate Optimization

### Brand Identity Modules (6)
7. `modules/brand-strategy.html` - Brand Strategy Development
8. `modules/logo-design.html` - Logo Design Principles
9. `modules/brand-guidelines.html` - Brand Guidelines Creation
10. `modules/brand-refresh.html` - Brand Refresh & Repositioning
11. `modules/product-packaging-design.html` - Product Packaging Design
12. `modules/marketing-collateral.html` - Marketing Collateral Design

### Social Media Modules (7)
13. `modules/social-media-strategy.html` - Social Media Strategy
14. `modules/content-creation.html` - Content Creation & Planning
15. `modules/facebook-instagram-ads.html` - Facebook & Instagram Ads
16. `modules/tiktok-marketing.html` - TikTok Marketing
17. `modules/community-management.html` - Community Management
18. `modules/linkedin-marketing.html` - LinkedIn Marketing Strategy
19. `modules/social-media-analytics.html` - Social Media Analytics

### Website Design Modules (6)
20. `modules/ui-ux-design.html` - UI/UX Design Principles
21. `modules/landing-page-design.html` - Landing Page Design
22. `modules/corporate-websites.html` - Corporate Website Development
23. `modules/ecommerce-websites.html` - E-commerce Website Design
24. `modules/website-redesign.html` - Website Redesign Process
25. `modules/wordpress-development.html` - WordPress Development

### SEO & Paid Ads Modules (8)
26. `modules/seo-strategy-research.html` - SEO Strategy & Research
27. `modules/technical-seo.html` - Technical SEO
28. `modules/local-seo.html` - Local SEO Optimization
29. `modules/link-building.html` - Link Building Strategies
30. `modules/seo-analytics.html` - SEO Analytics & Reporting
31. `modules/google-ads.html` - Google Ads Management
32. `modules/bing-ads.html` - Bing Ads Strategy
33. `modules/facebook-instagram-ads.html` - Social Media Advertising (duplicate listed in Social)

**Total Module Pages:** 33

---

## Tools & Calculators

Located in `/tools/` directory. Free business calculation tools.

| Tool | Path | Purpose |
|------|------|---------|
| **Fee Calculator** | `tools/fee-calculator.html` | Calculate payment gateway fees |
| **Gateway Comparison** | `tools/gateway-comparison.html` | Compare payment gateway features |
| **ROI Calculator** | `tools/roi-calculator.html` | Calculate marketing ROI |
| **A/B Testing Calculator** | `tools/ab-testing-calculator.html` | Statistical significance testing |

**Total Tool Pages:** 4

---

## Account Pages

Located in `/account/` directory. User account management and progress tracking.

| Account Page | Path | Purpose |
|-------------|------|---------|
| **Sign In** | `account/login.html` | User login |
| **Create Account** | `account/register.html` | User registration |
| **My Library** | `account/my-library.html` | Saved modules collection |
| **Dashboard** | `account/dashboard.html` | User overview dashboard |
| **Collections** | `account/collections.html` | Organized module collections |
| **My Progress** | `account/progress.html` | Learning progress tracking |
| **Profile Settings** | `account/profile.html` | User profile management |

**Total Account Pages:** 7

---

## System Pages

Development and documentation pages.

| Page | Path | Purpose |
|------|------|---------|
| **Button System** | `button-system.html` | Design system documentation for buttons |

**Total System Pages:** 1

---

## Assets & Resources

### Directory Structure
```
axtra tools/
├── assets/
│   ├── icons.svg          (60+ SVG icon definitions)
│   └── LOGO 1.png         (White Axtra logo, 32px height in nav)
├── css/
│   ├── design-system.css  (Design tokens, variables, spacing)
│   ├── global.css         (Global styles, nav, footer, buttons)
│   ├── components.css     (Reusable UI components, icons)
│   ├── marketplace.css    (Browse page specific styles)
│   └── account.css        (Account pages specific styles)
└── js/
    ├── main.js            (Core utilities, localStorage helpers)
    ├── marketplace.js     (Browse page logic, 33 modules data)
    ├── icon-utils.js      (Icon system utilities)
    ├── auth.js            (Authentication logic)
    ├── library.js         (Library page logic)
    ├── dashboard.js       (Dashboard page logic)
    ├── collections.js     (Collections page logic)
    ├── progress.js        (Progress tracking logic)
    ├── profile.js         (Profile management logic)
    └── tools-filter.js    (Tools page filtering)
```

### Design System
- **Color Palette:** Minimal grayscale (#1a1a1a primary, white background)
- **Typography:** System fonts, -apple-system, BlinkMacSystemFont
- **Icons:** 60+ SVG icons in sprite sheet (assets/icons.svg)
- **Spacing System:** xs(0.5rem) to 2xl(6rem)
- **Components:** Buttons, cards, forms, navigation, footer

---

## Adding New Pages

### Page Template Structure

Every page should include:

1. **HTML Head**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>[Page Title] - Axtra</title>
    <link rel="stylesheet" href="[path]/css/design-system.css">
    <link rel="stylesheet" href="[path]/css/global.css">
    <link rel="stylesheet" href="[path]/css/components.css">
</head>
```

2. **Navigation** (Black header with white logo)
```html
<nav class="nav">
    <div class="nav-container">
        <div class="nav-logo">
            <a href="[path]/index.html">
                <img src="[path]/assets/LOGO 1.png" alt="Axtra">
            </a>
        </div>
        <ul class="nav-links">
            <li><a href="[path]/index.html">Services</a></li>
            <li><a href="[path]/browse.html">Browse</a></li>
            <li><a href="[path]/tools.html">Tools</a></li>
            <li><a href="[path]/account/my-library.html">Library</a></li>
        </ul>
    </div>
</nav>
```

3. **Main Content**
```html
<main>
    <section class="section">
        <div class="container">
            <!-- Your content here -->
        </div>
    </section>
</main>
```

4. **Footer** (Black footer with white logo)
```html
<footer class="footer">
    <div class="container">
        <div class="footer-content">
            <div class="footer-section">
                <div class="nav-logo" style="margin-bottom: 16px;">
                    <a href="[path]/index.html">
                        <img src="[path]/assets/LOGO 1.png" alt="Axtra">
                    </a>
                </div>
                <p>Professional digital marketing and design learning platform. 100% free access to all resources.</p>
            </div>
            <div class="footer-section">
                <h4>Platform</h4>
                <a href="[path]/index.html">Services</a>
                <a href="[path]/browse.html">Browse Modules</a>
                <a href="[path]/tools.html">Tools</a>
                <a href="[path]/account/my-library.html">My Library</a>
            </div>
            <div class="footer-section">
                <h4>Account</h4>
                <a href="[path]/account/login.html">Sign In</a>
                <a href="[path]/account/register.html">Create Account</a>
                <a href="[path]/account/progress.html">My Progress</a>
                <a href="[path]/account/profile.html">Profile</a>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2025 Axtra. All resources are free to access.</p>
        </div>
    </div>
</footer>
```

5. **Scripts**
```html
<script src="[path]/js/main.js"></script>
<!-- Add page-specific scripts as needed -->
```

### Path Reference Guide

| Location | CSS Path | Assets Path | Navigation Links Path |
|----------|----------|-------------|---------------------|
| **Root** (`/`) | `css/` | `assets/` | `index.html`, `browse.html` |
| **Services** (`/services/`) | `../css/` | `../assets/` | `../index.html`, `../browse.html` |
| **Modules** (`/modules/`) | `../css/` | `../assets/` | `../index.html`, `../browse.html` |
| **Account** (`/account/`) | `../css/` | `../assets/` | `../index.html`, `../browse.html` |
| **Tools** (`/tools/`) | `../css/` | `../assets/` | `../index.html`, `../browse.html` |

### Checklist for New Pages

- [ ] Use correct relative paths for CSS, JS, and assets
- [ ] Include Axtra logo in navigation (white on black)
- [ ] Add page to appropriate service category (if learning module)
- [ ] Update browse.html if adding new module (add to `modules` array in marketplace.js)
- [ ] Set active state on correct navigation link
- [ ] Use consistent spacing system (var(--space-xs) to var(--space-2xl))
- [ ] Include footer with all links
- [ ] Test navigation links work correctly
- [ ] Ensure responsive design with mobile breakpoints
- [ ] Add page title with " - Axtra" suffix

### Module-Specific Requirements

If adding a **new learning module**:
1. Create HTML file in `/modules/` directory
2. Add module data to `js/marketplace.js` modules array:
```javascript
{
  id: 34,
  name: 'Module Name',
  category: 'Module Category',
  service: 'funnel|brand|social|website|seo',
  views: 0,
  saves: 0,
  url: 'modules/your-module.html',
  description: 'Brief description',
  difficulty: 1-3,
  duration: 'XX min'
}
```
3. Update module count on service landing page
4. Update total count on browse.html hero (currently 33)

### Service-Specific Requirements

If adding a **new service category**:
1. Create service landing page in `/services/`
2. Add service card to `index.html`
3. Add service filter to `browse.html` sidebar
4. Add service metadata to `js/marketplace.js` serviceInfo object
5. Create service badge styles in `css/marketplace.css`
6. Add service icon to browse.html icon sprite

---

## Current Statistics

- **Total Pages:** 51
- **Service Categories:** 5
- **Learning Modules:** 33
- **Free Tools:** 4
- **Account Pages:** 7
- **CSS Files:** 5
- **JavaScript Files:** 10
- **Icons:** 60+

---

## Notes

- All pages use localStorage for user data (no backend)
- Minimal grayscale design system maintained throughout
- Black header and footer with white logo for premium feel
- Navigation is consistent across all pages
- All module content rendered dynamically in browse.html
- Icon system uses SVG sprite for performance
