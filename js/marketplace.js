// Marketplace.js - Rebuilt with Icon System Integration

(function() {
  'use strict';

  // All 33 modules with complete metadata
  const modules = [
    // Marketing Funnel Mastery (7 modules)
    { id: 1, name: 'Funnel Basics', category: 'Funnel Foundations', service: 'funnel', views: 1247, saves: 89, url: 'modules/funnel-basics.html', description: 'Learn the fundamentals of marketing funnels and how they work.', difficulty: 1, duration: '30 min' },
    { id: 2, name: 'Lead Magnets', category: 'Funnel Foundations', service: 'funnel', views: 1053, saves: 76, url: 'modules/lead-magnets.html', description: 'Create irresistible lead magnets to attract your ideal customers.', difficulty: 2, duration: '45 min' },
    { id: 3, name: 'Landing Pages', category: 'Funnel Foundations', service: 'funnel', views: 1429, saves: 102, url: 'modules/landing-pages.html', description: 'Design high-converting landing pages that drive action.', difficulty: 2, duration: '60 min' },
    { id: 4, name: 'Email Sequences', category: 'Advanced Funnels', service: 'funnel', views: 987, saves: 67, url: 'modules/email-sequences.html', description: 'Build automated email sequences that nurture leads into customers.', difficulty: 3, duration: '75 min' },
    { id: 5, name: 'Conversion Optimization', category: 'Advanced Funnels', service: 'funnel', views: 856, saves: 54, url: 'modules/conversion-optimization.html', description: 'Master techniques to optimize conversion rates at every funnel stage.', difficulty: 3, duration: '90 min' },
    { id: 6, name: 'Retargeting Strategies', category: 'Advanced Funnels', service: 'funnel', views: 743, saves: 41, url: 'modules/retargeting-strategies.html', description: 'Learn powerful retargeting strategies to win back lost visitors.', difficulty: 3, duration: '60 min' },
    { id: 7, name: 'Funnel Analytics', category: 'Advanced Funnels', service: 'funnel', views: 621, saves: 38, url: 'modules/funnel-analytics.html', description: 'Track and analyze funnel performance with data-driven insights.', difficulty: 3, duration: '75 min' },
    
    // Brand Identity Design (7 modules)
    { id: 8, name: 'Brand Foundation', category: 'Brand Essentials', service: 'brand', views: 1532, saves: 118, url: 'modules/brand-foundation.html', description: 'Establish your brand identity with clarity and purpose.', difficulty: 1, duration: '45 min' },
    { id: 9, name: 'Logo Design Principles', category: 'Brand Essentials', service: 'brand', views: 1876, saves: 142, url: 'modules/logo-design.html', description: 'Create memorable logos that represent your brand effectively.', difficulty: 2, duration: '90 min' },
    { id: 10, name: 'Color Psychology', category: 'Brand Essentials', service: 'brand', views: 1243, saves: 91, url: 'modules/color-psychology.html', description: 'Use color theory to evoke emotions and strengthen brand recognition.', difficulty: 2, duration: '60 min' },
    { id: 11, name: 'Typography in Branding', category: 'Brand Assets', service: 'brand', views: 1087, saves: 73, url: 'modules/typography-branding.html', description: 'Master typography to enhance brand communication and style.', difficulty: 2, duration: '60 min' },
    { id: 12, name: 'Brand Guidelines', category: 'Brand Assets', service: 'brand', views: 892, saves: 58, url: 'modules/brand-guidelines.html', description: 'Create comprehensive brand guidelines for consistent application.', difficulty: 3, duration: '120 min' },
    { id: 13, name: 'Brand Voice & Messaging', category: 'Brand Assets', service: 'brand', views: 1156, saves: 84, url: 'modules/brand-voice.html', description: 'Develop a distinctive brand voice that resonates with your audience.', difficulty: 2, duration: '75 min' },
    { id: 14, name: 'Visual Identity Systems', category: 'Brand Assets', service: 'brand', views: 764, saves: 49, url: 'modules/visual-identity.html', description: 'Build cohesive visual identity systems across all touchpoints.', difficulty: 3, duration: '90 min' },
    
    // Social Media Management (6 modules)
    { id: 15, name: 'Social Media Strategy', category: 'Social Foundations', service: 'social', views: 2143, saves: 167, url: 'modules/social-strategy.html', description: 'Develop winning social media strategies aligned with business goals.', difficulty: 1, duration: '60 min' },
    { id: 16, name: 'Content Planning', category: 'Social Foundations', service: 'social', views: 1654, saves: 128, url: 'modules/content-planning.html', description: 'Plan and organize engaging social media content calendars.', difficulty: 2, duration: '75 min' },
    { id: 17, name: 'Platform Optimization', category: 'Social Foundations', service: 'social', views: 1387, saves: 96, url: 'modules/platform-optimization.html', description: 'Optimize profiles and content for each social media platform.', difficulty: 2, duration: '60 min' },
    { id: 18, name: 'Community Management', category: 'Advanced Social', service: 'social', views: 1124, saves: 79, url: 'modules/community-management.html', description: 'Build and nurture engaged communities around your brand.', difficulty: 3, duration: '90 min' },
    { id: 19, name: 'Social Analytics', category: 'Advanced Social', service: 'social', views: 943, saves: 62, url: 'modules/social-analytics.html', description: 'Measure social media performance with key metrics and insights.', difficulty: 3, duration: '75 min' },
    { id: 20, name: 'Influencer Partnerships', category: 'Advanced Social', service: 'social', views: 1276, saves: 88, url: 'modules/influencer-partnerships.html', description: 'Collaborate with influencers to expand reach and credibility.', difficulty: 3, duration: '60 min' },
    
    // Website Development (7 modules)
    { id: 21, name: 'Website Planning', category: 'Web Foundations', service: 'website', views: 1798, saves: 134, url: 'modules/website-planning.html', description: 'Plan website structure, content, and user experience strategically.', difficulty: 1, duration: '45 min' },
    { id: 22, name: 'UX Design Basics', category: 'Web Foundations', service: 'website', views: 1923, saves: 145, url: 'modules/ux-design.html', description: 'Create user-centered designs that improve website usability.', difficulty: 2, duration: '90 min' },
    { id: 23, name: 'Responsive Design', category: 'Web Foundations', service: 'website', views: 1543, saves: 112, url: 'modules/responsive-design.html', description: 'Build websites that work seamlessly across all devices.', difficulty: 2, duration: '75 min' },
    { id: 24, name: 'Web Performance', category: 'Advanced Web', service: 'website', views: 876, saves: 57, url: 'modules/web-performance.html', description: 'Optimize website speed and performance for better user experience.', difficulty: 3, duration: '90 min' },
    { id: 25, name: 'Conversion-Focused Design', category: 'Advanced Web', service: 'website', views: 1234, saves: 89, url: 'modules/conversion-design.html', description: 'Design websites that guide visitors toward desired actions.', difficulty: 3, duration: '75 min' },
    { id: 26, name: 'Accessibility Standards', category: 'Advanced Web', service: 'website', views: 687, saves: 43, url: 'modules/accessibility.html', description: 'Make websites accessible to all users following WCAG guidelines.', difficulty: 3, duration: '60 min' },
    { id: 27, name: 'CMS Integration', category: 'Advanced Web', service: 'website', views: 754, saves: 51, url: 'modules/cms-integration.html', description: 'Integrate and manage content management systems effectively.', difficulty: 3, duration: '90 min' },
    
    // SEO & Content Strategy (6 modules)
    { id: 28, name: 'SEO Fundamentals', category: 'SEO Basics', service: 'seo', views: 2456, saves: 189, url: 'modules/seo-fundamentals.html', description: 'Master the foundational principles of search engine optimization.', difficulty: 1, duration: '60 min' },
    { id: 29, name: 'Keyword Research', category: 'SEO Basics', service: 'seo', views: 1987, saves: 152, url: 'modules/keyword-research.html', description: 'Find and target the right keywords for your content strategy.', difficulty: 2, duration: '75 min' },
    { id: 30, name: 'On-Page SEO', category: 'SEO Basics', service: 'seo', views: 1765, saves: 128, url: 'modules/on-page-seo.html', description: 'Optimize individual pages for search engines and users.', difficulty: 2, duration: '60 min' },
    { id: 31, name: 'Content Strategy', category: 'Advanced SEO', service: 'seo', views: 1432, saves: 103, url: 'modules/content-strategy.html', description: 'Develop comprehensive content strategies that drive organic traffic.', difficulty: 3, duration: '90 min' },
    { id: 32, name: 'Link Building', category: 'Advanced SEO', service: 'seo', views: 1098, saves: 74, url: 'modules/link-building.html', description: 'Build high-quality backlinks to improve domain authority.', difficulty: 3, duration: '75 min' },
    { id: 33, name: 'Technical SEO', category: 'Advanced SEO', service: 'seo', views: 892, saves: 58, url: 'modules/technical-seo.html', description: 'Master technical SEO elements for better search performance.', difficulty: 3, duration: '90 min' }
  ];

  // Service metadata with icons
  const serviceInfo = {
    funnel: { name: 'Marketing Funnel', icon: 'funnel', color: '#374151' },
    brand: { name: 'Brand Identity', icon: 'briefcase', color: '#78350f' },
    social: { name: 'Social Media', icon: 'users', color: '#1e40af' },
    website: { name: 'Website Development', icon: 'monitor', color: '#6b21a8' },
    seo: { name: 'SEO & Content', icon: 'trending-up', color: '#065f46' }
  };

  // Module state management
  let filteredModules = [...modules];
  let currentView = 'grid'; // 'grid' or 'list'

  // Helper: Create icon SVG
  function createIcon(iconId, className = '') {
    return `<svg class="icon ${className}"><use href="#icon-${iconId}"></use></svg>`;
  }

  // Helper: Get viewed status
  function isViewed(moduleId) {
    const viewHistory = JSON.parse(localStorage.getItem('viewHistory') || '[]');
    return viewHistory.includes(moduleId);
  }

  // Helper: Get saved status
  function isSaved(moduleId) {
    const savedModules = JSON.parse(localStorage.getItem('savedModules') || '[]');
    return savedModules.includes(moduleId);
  }

  // Helper: Create difficulty indicator
  function createDifficulty(level) {
    const dots = Array.from({ length: 3 }, (_, i) => 
      `<span class="difficulty-dot ${i < level ? 'active' : ''}"></span>`
    ).join('');
    return `<div class="module-difficulty">${dots}</div>`;
  }

  // Helper: Create service badge
  function createServiceBadge(serviceKey) {
    const service = serviceInfo[serviceKey];
    return `
      <span class="service-badge service-badge-${serviceKey}">
        ${createIcon(service.icon, 'icon-xs')}
        <span>${service.name}</span>
      </span>
    `;
  }

  // Render modules in current view
  function renderModules() {
    const container = document.getElementById('modulesContainer');
    if (!container) return;

    if (filteredModules.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">
            ${createIcon('search', 'icon-2xl')}
          </div>
          <h3 class="empty-state-title">No modules found</h3>
          <p class="empty-state-description">
            Try adjusting your filters or search terms
          </p>
          <button class="btn" onclick="window.marketplaceApp.clearFilters()">Clear All Filters</button>
        </div>
      `;
      return;
    }

    const modulesHTML = filteredModules.map(module => {
      const viewed = isViewed(module.id);
      const saved = isSaved(module.id);
      const saveIcon = saved ? 'bookmark' : 'bookmark-outline';

      if (currentView === 'list') {
        return `
          <div class="product-card list-item ${viewed ? 'viewed' : ''}" data-module-id="${module.id}">
            <div class="product-image">
              <img src="https://placehold.co/200x150/1a1a1a/white?text=${encodeURIComponent(module.name)}" alt="${module.name}">
              ${viewed ? `<span class="viewed-badge">${createIcon('eye', 'icon-xs')} Viewed</span>` : ''}
            </div>
            <div class="product-content">
              <div class="product-header">
                <h3 class="product-title">
                  <a href="${module.url}">${module.name}</a>
                </h3>
                ${createServiceBadge(module.service)}
              </div>
              <p class="product-category">${module.category}</p>
              <p class="product-description">${module.description}</p>
              <div class="product-meta">
                <span class="meta-item">
                  ${createIcon('eye', 'icon-sm')}
                  ${module.views.toLocaleString()} views
                </span>
                <span class="meta-item">
                  ${createIcon('bookmark', 'icon-sm')}
                  ${module.saves} saves
                </span>
                <span class="meta-item">
                  ${createIcon('clock', 'icon-sm')}
                  ${module.duration}
                </span>
                <span class="meta-item">
                  ${createDifficulty(module.difficulty)}
                </span>
              </div>
            </div>
            <div class="product-actions">
              <button class="save-btn ${saved ? 'saved' : ''}" data-module-id="${module.id}">
                ${createIcon(saveIcon)}
                ${saved ? 'Saved' : 'Save'}
              </button>
              <a href="${module.url}" class="btn btn-secondary">View Module</a>
            </div>
          </div>
        `;
      } else {
        // Grid view
        return `
          <div class="product-card ${viewed ? 'viewed' : ''}" data-module-id="${module.id}">
            <div class="product-image">
              <img src="https://placehold.co/300x200/1a1a1a/white?text=${encodeURIComponent(module.name)}" alt="${module.name}">
              ${viewed ? `<span class="viewed-badge">${createIcon('eye', 'icon-xs')} Viewed</span>` : ''}
            </div>
            <div class="product-content">
              ${createServiceBadge(module.service)}
              <h3 class="product-title">
                <a href="${module.url}">${module.name}</a>
              </h3>
              <p class="product-category">${module.category}</p>
              <p class="product-description">${module.description}</p>
              <div class="product-meta">
                <span class="meta-item">
                  ${createIcon('eye', 'icon-sm')}
                  ${module.views.toLocaleString()}
                </span>
                <span class="meta-item">
                  ${createIcon('bookmark', 'icon-sm')}
                  ${module.saves}
                </span>
                <span class="meta-item">
                  ${createIcon('clock', 'icon-sm')}
                  ${module.duration}
                </span>
              </div>
              ${createDifficulty(module.difficulty)}
            </div>
            <div class="product-actions">
              <button class="save-btn ${saved ? 'saved' : ''}" data-module-id="${module.id}">
                ${createIcon(saveIcon)}
                ${saved ? 'Saved' : 'Save'}
              </button>
              <a href="${module.url}" class="btn btn-secondary">View Module</a>
            </div>
          </div>
        `;
      }
    }).join('');

    container.innerHTML = modulesHTML;
    updateResultsCount();
    attachSaveListeners();
  }

  // Update results count
  function updateResultsCount() {
    const countElement = document.getElementById('resultsCount');
    if (countElement) {
      countElement.textContent = `${filteredModules.length} module${filteredModules.length !== 1 ? 's' : ''}`;
    }
  }

  // Filter modules
  function filterModules() {
    const searchTerm = document.getElementById('moduleSearch')?.value.toLowerCase() || '';
    const sortBy = document.getElementById('sortBy')?.value || 'popular';
    const selectedCategories = getSelectedCategories();
    const savedOnly = document.getElementById('filterSaved')?.checked || false;
    const viewedFilter = document.querySelector('input[name="viewedFilter"]:checked')?.value || 'all';

    // Apply filters
    filteredModules = modules.filter(module => {
      // Search filter
      const matchesSearch = !searchTerm || 
        module.name.toLowerCase().includes(searchTerm) ||
        module.description.toLowerCase().includes(searchTerm) ||
        module.category.toLowerCase().includes(searchTerm);

      // Category filter
      const matchesCategory = selectedCategories.length === 0 || 
        selectedCategories.includes(module.service);

      // Saved filter
      const matchesSaved = !savedOnly || isSaved(module.id);

      // Viewed filter
      let matchesViewed = true;
      if (viewedFilter === 'viewed') {
        matchesViewed = isViewed(module.id);
      } else if (viewedFilter === 'unviewed') {
        matchesViewed = !isViewed(module.id);
      }

      return matchesSearch && matchesCategory && matchesSaved && matchesViewed;
    });

    // Apply sorting
    switch(sortBy) {
      case 'popular':
        filteredModules.sort((a, b) => b.views - a.views);
        break;
      case 'saves':
        filteredModules.sort((a, b) => b.saves - a.saves);
        break;
      case 'az':
        filteredModules.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'za':
        filteredModules.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'recent':
        // Already in order by ID (most recent first in our system)
        break;
    }

    renderModules();
    trackEvent('filter_applied', { searchTerm, sortBy, selectedCategories, savedOnly, viewedFilter });
  }

  // Get selected categories
  function getSelectedCategories() {
    const checkboxes = document.querySelectorAll('.category-filter:checked');
    return Array.from(checkboxes).map(cb => cb.value);
  }

  // Toggle save module
  function toggleSaveModule(moduleId) {
    let savedModules = JSON.parse(localStorage.getItem('savedModules') || '[]');
    const index = savedModules.indexOf(moduleId);
    
    if (index > -1) {
      savedModules.splice(index, 1);
      trackEvent('module_unsaved', { moduleId });
      showNotification('Module removed from library');
    } else {
      savedModules.push(moduleId);
      trackEvent('module_saved', { moduleId });
      showNotification('Module saved to library');
    }
    
    localStorage.setItem('savedModules', JSON.stringify(savedModules));
    renderModules(); // Re-render to update button states
  }

  // Attach save button listeners
  function attachSaveListeners() {
    document.querySelectorAll('.save-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const moduleId = parseInt(btn.dataset.moduleId);
        toggleSaveModule(moduleId);
      });
    });
  }

  // Initialize view toggles
  function initViewToggles() {
    const gridBtn = document.getElementById('viewGrid');
    const listBtn = document.getElementById('viewList');
    const container = document.getElementById('modulesContainer');

    if (gridBtn && listBtn && container) {
      gridBtn.addEventListener('click', () => {
        currentView = 'grid';
        gridBtn.classList.add('active');
        listBtn.classList.remove('active');
        container.classList.remove('list-view');
        renderModules();
        trackEvent('view_changed', { view: 'grid' });
      });

      listBtn.addEventListener('click', () => {
        currentView = 'list';
        listBtn.classList.add('active');
        gridBtn.classList.remove('active');
        container.classList.add('list-view');
        renderModules();
        trackEvent('view_changed', { view: 'list' });
      });
    }
  }

  // Clear all filters
  function clearFilters() {
    // Clear search
    const searchInput = document.getElementById('moduleSearch');
    if (searchInput) searchInput.value = '';

    // Clear category checkboxes
    document.querySelectorAll('.category-filter').forEach(cb => cb.checked = false);

    // Clear saved filter
    const savedFilter = document.getElementById('filterSaved');
    if (savedFilter) savedFilter.checked = false;

    // Clear viewed filter
    const viewedAll = document.querySelector('input[name="viewedFilter"][value="all"]');
    if (viewedAll) viewedAll.checked = true;

    // Reset sort
    const sortBy = document.getElementById('sortBy');
    if (sortBy) sortBy.value = 'popular';

    filterModules();
    trackEvent('filters_cleared');
  }

  // Track user events
  function trackEvent(eventName, data = {}) {
    const events = JSON.parse(localStorage.getItem('userEvents') || '[]');
    events.push({
      event: eventName,
      data: data,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('userEvents', JSON.stringify(events));
  }

  // Show notification
  function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: var(--color-black);
      color: var(--color-white);
      padding: var(--space-4) var(--space-6);
      border-radius: var(--radius);
      font-size: var(--text-sm);
      z-index: var(--z-notification);
      animation: slideIn 0.3s ease-out;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // Initialize marketplace
  function init() {
    // Only run on browse page
    if (!document.getElementById('modulesContainer')) return;

    // Initial render
    renderModules();

    // Setup event listeners
    const searchInput = document.getElementById('moduleSearch');
    const sortBy = document.getElementById('sortBy');
    
    if (searchInput) {
      searchInput.addEventListener('input', filterModules);
    }

    if (sortBy) {
      sortBy.addEventListener('change', filterModules);
    }

    // Category filters
    document.querySelectorAll('.category-filter').forEach(checkbox => {
      checkbox.addEventListener('change', filterModules);
    });

    // My Learning filters
    const savedFilter = document.getElementById('filterSaved');
    if (savedFilter) {
      savedFilter.addEventListener('change', filterModules);
    }

    document.querySelectorAll('input[name="viewedFilter"]').forEach(radio => {
      radio.addEventListener('change', filterModules);
    });

    // View toggles
    initViewToggles();

    // Track page view
    trackEvent('marketplace_viewed');
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Export public API
  window.marketplaceApp = {
    modules,
    filterModules,
    clearFilters,
    toggleSaveModule,
    renderModules
  };

})();
