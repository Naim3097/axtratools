// Library page functionality
(function() {
    'use strict';

    // Get all module data from marketplace.js
    const allModules = [
        { id: 'customer-journey', name: 'Customer Journey Mapping', category: 'funnel', service: 'Digital Marketing Funnel', views: 1243, saves: 89, url: 'modules/customer-journey.html' },
        { id: 'awareness-stage', name: 'Awareness Stage Strategy', category: 'funnel', service: 'Digital Marketing Funnel', views: 987, saves: 76, url: 'modules/awareness-stage.html' },
        { id: 'consideration-stage', name: 'Consideration & Evaluation', category: 'funnel', service: 'Digital Marketing Funnel', views: 1105, saves: 94, url: 'modules/consideration-stage.html' },
        { id: 'conversion-optimization', name: 'Conversion Optimization', category: 'funnel', service: 'Digital Marketing Funnel', views: 1456, saves: 132, url: 'modules/conversion-optimization.html' },
        { id: 'retention-strategy', name: 'Retention Strategy', category: 'funnel', service: 'Digital Marketing Funnel', views: 845, saves: 68, url: 'modules/retention-strategy.html' },
        { id: 'advocacy-programs', name: 'Advocacy & Referral Programs', category: 'funnel', service: 'Digital Marketing Funnel', views: 723, saves: 55, url: 'modules/advocacy-programs.html' },
        { id: 'brand-strategy', name: 'Brand Strategy Development', category: 'brand', service: 'Brand Identity & Design', views: 1567, saves: 145, url: 'modules/brand-strategy.html' },
        { id: 'logo-design', name: 'Logo Design & Identity', category: 'brand', service: 'Brand Identity & Design', views: 1892, saves: 178, url: 'modules/logo-design.html' },
        { id: 'brand-guidelines', name: 'Brand Guidelines', category: 'brand', service: 'Brand Identity & Design', views: 1234, saves: 112, url: 'modules/brand-guidelines.html' },
        { id: 'marketing-collateral', name: 'Marketing Collateral', category: 'brand', service: 'Brand Identity & Design', views: 956, saves: 87, url: 'modules/marketing-collateral.html' },
        { id: 'digital-assets', name: 'Digital Assets', category: 'brand', service: 'Brand Identity & Design', views: 1345, saves: 124, url: 'modules/digital-assets.html' },
        { id: 'brand-experience', name: 'Brand Experience Design', category: 'brand', service: 'Brand Identity & Design', views: 1078, saves: 98, url: 'modules/brand-experience.html' },
        { id: 'social-strategy', name: 'Social Media Strategy', category: 'social', service: 'Social Media Marketing', views: 1789, saves: 156, url: 'modules/social-strategy.html' },
        { id: 'content-creation', name: 'Content Creation & Curation', category: 'social', service: 'Social Media Marketing', views: 2103, saves: 198, url: 'modules/content-creation.html' },
        { id: 'community-management', name: 'Community Management', category: 'social', service: 'Social Media Marketing', views: 1456, saves: 134, url: 'modules/community-management.html' },
        { id: 'paid-social', name: 'Paid Social Advertising', category: 'social', service: 'Social Media Marketing', views: 1678, saves: 165, url: 'modules/paid-social.html' },
        { id: 'influencer-marketing', name: 'Influencer Marketing', category: 'social', service: 'Social Media Marketing', views: 1534, saves: 142, url: 'modules/influencer-marketing.html' },
        { id: 'social-analytics', name: 'Social Media Analytics', category: 'social', service: 'Social Media Marketing', views: 1298, saves: 118, url: 'modules/social-analytics.html' },
        { id: 'social-listening', name: 'Social Listening & Monitoring', category: 'social', service: 'Social Media Marketing', views: 1145, saves: 103, url: 'modules/social-listening.html' },
        { id: 'ux-research', name: 'UX Research & User Testing', category: 'website', service: 'Website Design & Development', views: 1467, saves: 138, url: 'modules/ux-research.html' },
        { id: 'wireframing', name: 'Wireframing & Prototyping', category: 'website', service: 'Website Design & Development', views: 1689, saves: 159, url: 'modules/wireframing.html' },
        { id: 'ui-design', name: 'UI Design & Visual Design', category: 'website', service: 'Website Design & Development', views: 1892, saves: 176, url: 'modules/ui-design.html' },
        { id: 'responsive-design', name: 'Responsive & Mobile Design', category: 'website', service: 'Website Design & Development', views: 1556, saves: 145, url: 'modules/responsive-design.html' },
        { id: 'frontend-development', name: 'Frontend Development', category: 'website', service: 'Website Design & Development', views: 1734, saves: 162, url: 'modules/frontend-development.html' },
        { id: 'cms-integration', name: 'CMS Integration & Training', category: 'website', service: 'Website Design & Development', views: 1289, saves: 119, url: 'modules/cms-integration.html' },
        { id: 'seo-strategy-research', name: 'SEO Strategy & Keyword Research', category: 'seo', service: 'Search Engine Visibility', views: 1823, saves: 171, url: 'modules/seo-strategy-research.html' },
        { id: 'technical-seo', name: 'Technical SEO & On-Page', category: 'seo', service: 'Search Engine Visibility', views: 1645, saves: 154, url: 'modules/technical-seo.html' },
        { id: 'link-building', name: 'Link Building & Off-Page SEO', category: 'seo', service: 'Search Engine Visibility', views: 1478, saves: 139, url: 'modules/link-building.html' },
        { id: 'local-seo', name: 'Local SEO', category: 'seo', service: 'Search Engine Visibility', views: 1567, saves: 148, url: 'modules/local-seo.html' },
        { id: 'google-ads', name: 'Google Ads Management', category: 'seo', service: 'Search Engine Visibility', views: 1934, saves: 183, url: 'modules/google-ads.html' },
        { id: 'bing-ads', name: 'Bing Ads & Microsoft Advertising', category: 'seo', service: 'Search Engine Visibility', views: 1123, saves: 104, url: 'modules/bing-ads.html' },
        { id: 'seo-analytics', name: 'SEO Analytics & Reporting', category: 'seo', service: 'Search Engine Visibility', views: 1456, saves: 136, url: 'modules/seo-analytics.html' }
    ];

    // Load library data
    function loadLibrary() {
        const savedModules = JSON.parse(localStorage.getItem('savedModules')) || [];
        const viewHistory = JSON.parse(localStorage.getItem('viewHistory')) || [];
        const collections = JSON.parse(localStorage.getItem('collections')) || [];
        const userEvents = JSON.parse(localStorage.getItem('userEvents')) || [];

        // Update stats
        document.getElementById('savedCount').textContent = savedModules.length;
        document.getElementById('collectionsCount').textContent = collections.length;
        
        // Calculate viewed modules
        const uniqueViewed = [...new Set(viewHistory.map(v => v.moduleId))];
        document.getElementById('viewedCount').textContent = uniqueViewed.length;

        // Calculate time spent (from page_time events)
        const totalSeconds = userEvents
            .filter(e => e.type === 'page_time')
            .reduce((sum, e) => sum + (e.data.seconds || 0), 0);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        document.getElementById('timeSpent').textContent = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

        // Display saved modules
        displaySavedModules(savedModules);
    }

    // Display saved modules
    function displaySavedModules(savedModuleIds) {
        const container = document.getElementById('libraryGrid');
        if (!container) return;

        if (savedModuleIds.length === 0) {
            container.innerHTML = `
                <div class="library-empty">
                    <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path d="M3 3h10a2 2 0 012 2v12l-7-4-7 4V5a2 2 0 012-2z"/>
                    </svg>
                    <h3>Your library is empty</h3>
                    <p>Start building your learning journey by saving modules</p>
                    <a href="../browse.html" class="btn-product-primary" style="display: inline-block; text-decoration: none;">Browse Modules</a>
                </div>
            `;
            return;
        }

        // Get full module data for saved modules
        const savedModulesData = allModules.filter(m => savedModuleIds.includes(m.id));

        container.innerHTML = savedModulesData.map(module => createLibraryCard(module)).join('');
        
        // Attach unsave listeners
        attachUnsaveListeners();
    }

    // Create library card
    function createLibraryCard(module) {
        const badgeText = module.category.charAt(0).toUpperCase() + module.category.slice(1);
        const moduleIndex = allModules.findIndex(m => m.id === module.id) + 1;
        
        return `
            <div class="product-card" data-module-id="${module.id}">
                <div class="product-badge">${badgeText}</div>
                <div class="product-image">
                    <div class="product-placeholder">${moduleIndex}</div>
                </div>
                <div class="product-content">
                    <h3 class="product-title">${module.name}</h3>
                    <p class="product-service">${module.service}</p>
                    <p class="product-description">Continue your learning journey with this module.</p>
                    <div class="product-meta">
                        <span class="meta-item">
                            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            ${module.views.toLocaleString()} views
                        </span>
                        <span class="meta-item">
                            <svg width="16" height="16" fill="currentColor"><path d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/></svg>
                            ${module.saves} saved
                        </span>
                    </div>
                    <div class="product-actions">
                        <a href="../${module.url}" class="btn-product-primary">Continue Learning</a>
                        <button class="btn-product-secondary unsave-btn" data-module="${module.id}">
                            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z"/></svg>
                            Remove
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Attach unsave listeners
    function attachUnsaveListeners() {
        const unsaveButtons = document.querySelectorAll('.unsave-btn');
        unsaveButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const moduleId = this.getAttribute('data-module');
                unsaveModule(moduleId);
            });
        });
    }

    // Unsave module
    function unsaveModule(moduleId) {
        let savedModules = JSON.parse(localStorage.getItem('savedModules')) || [];
        savedModules = savedModules.filter(id => id !== moduleId);
        localStorage.setItem('savedModules', JSON.stringify(savedModules));

        // Track event
        if (window.marketplaceApp) {
            window.marketplaceApp.trackEvent('module_removed_from_library', { moduleId });
            window.marketplaceApp.showNotification('Module removed from library');
        }

        // Reload library
        loadLibrary();
    }

    // Initialize on page load
    document.addEventListener('DOMContentLoaded', function() {
        loadLibrary();

        // Track page visit
        if (window.marketplaceApp) {
            window.marketplaceApp.trackEvent('page_visit', { page: 'library' });
        }
    });

})();
