// Icon Utility - Helper functions for icon system
const IconUtils = {
  /**
   * Create an SVG icon element
   * @param {string} iconId - The icon ID from the sprite (e.g., 'search', 'user')
   * @param {string} className - Optional CSS classes to add
   * @returns {string} HTML string for the icon
   */
  create(iconId, className = '') {
    const classes = `icon ${className}`.trim();
    return `<svg class="${classes}"><use href="assets/icons.svg#icon-${iconId}"></use></svg>`;
  },

  /**
   * Create an icon with container
   * @param {string} iconId - The icon ID
   * @param {string} variant - Container variant (primary, secondary, ghost)
   * @param {string} size - Container size (sm, base, lg)
   * @returns {string} HTML string
   */
  createWithContainer(iconId, variant = 'secondary', size = 'base') {
    return `
      <span class="icon-container icon-container-${size} icon-container-${variant}">
        ${this.create(iconId)}
      </span>
    `;
  },

  /**
   * Create a service badge with icon
   * @param {string} service - Service name (funnel, brand, social, website, seo)
   * @param {string} label - Badge label text
   * @returns {string} HTML string
   */
  createServiceBadge(service, label) {
    const iconMap = {
      'funnel': 'funnel',
      'brand': 'briefcase',
      'social': 'users',
      'website': 'monitor',
      'seo': 'trending-up'
    };
    const icon = iconMap[service] || 'layers';
    return `
      <span class="service-badge service-badge-${service}">
        ${this.create(icon, 'icon-xs')}
        <span>${label}</span>
      </span>
    `;
  },

  /**
   * Create a metric card with icon
   * @param {string} iconId - The icon ID
   * @param {string} label - Metric label
   * @param {string} value - Metric value
   * @param {string} change - Optional change indicator (e.g., '+12%')
   * @returns {string} HTML string
   */
  createMetricCard(iconId, label, value, change = null) {
    const changeHtml = change ? `
      <div class="metric-change ${change.startsWith('-') ? 'negative' : ''}">
        ${change}
      </div>
    ` : '';
    
    return `
      <div class="metric-card">
        <div class="metric-icon">
          ${this.createWithContainer(iconId, 'secondary', 'lg')}
        </div>
        <div class="metric-content">
          <div class="metric-label">${label}</div>
          <div class="metric-value">${value}</div>
          ${changeHtml}
        </div>
      </div>
    `;
  },

  /**
   * Create a progress bar with label
   * @param {number} percentage - Progress percentage (0-100)
   * @param {string} label - Progress label
   * @param {string} size - Size variant (sm, base, lg)
   * @returns {string} HTML string
   */
  createProgressBar(percentage, label = '', size = 'base') {
    const sizeClass = size !== 'base' ? `progress-bar-${size}` : '';
    return `
      <div class="progress-wrapper">
        ${label ? `<div class="progress-label" style="font-size: var(--text-sm); margin-bottom: var(--space-2); display: flex; justify-content: space-between;">
          <span>${label}</span>
          <span style="font-weight: var(--font-semibold);">${percentage}%</span>
        </div>` : ''}
        <div class="progress-bar ${sizeClass}">
          <div class="progress-fill" style="width: ${percentage}%"></div>
        </div>
      </div>
    `;
  },

  /**
   * Create a status indicator
   * @param {string} status - Status type (active, pending, inactive)
   * @param {string} label - Status label
   * @returns {string} HTML string
   */
  createStatusIndicator(status, label) {
    return `
      <div class="status-indicator status-${status}">
        <span class="status-dot"></span>
        <span>${label}</span>
      </div>
    `;
  },

  /**
   * Create an empty state
   * @param {string} iconId - Icon ID
   * @param {string} title - Empty state title
   * @param {string} description - Empty state description
   * @param {string} actionHtml - Optional action button HTML
   * @returns {string} HTML string
   */
  createEmptyState(iconId, title, description, actionHtml = '') {
    return `
      <div class="empty-state">
        <div class="empty-state-icon">
          ${this.create(iconId, 'icon-2xl')}
        </div>
        <h3 class="empty-state-title">${title}</h3>
        <p class="empty-state-description">${description}</p>
        ${actionHtml}
      </div>
    `;
  },

  /**
   * Create module difficulty indicator
   * @param {number} level - Difficulty level (1-3)
   * @returns {string} HTML string
   */
  createDifficulty(level) {
    const dots = Array.from({ length: 3 }, (_, i) => 
      `<span class="difficulty-dot ${i < level ? 'active' : ''}"></span>`
    ).join('');
    return `
      <div class="module-difficulty">
        ${dots}
      </div>
    `;
  },

  /**
   * Create a filter chip
   * @param {string} label - Chip label
   * @param {boolean} active - Whether chip is active
   * @param {string} value - Chip value for data attribute
   * @returns {string} HTML string
   */
  createFilterChip(label, active = false, value = '') {
    return `
      <button class="filter-chip ${active ? 'active' : ''}" data-value="${value}">
        ${label}
        ${active ? `
          <span class="filter-chip-remove">
            ${this.create('close', 'icon-xs')}
          </span>
        ` : ''}
      </button>
    `;
  },

  /**
   * Create action button with icon
   * @param {string} iconId - Icon ID
   * @param {string} label - Button label (for aria-label)
   * @param {string} onClick - Optional onclick handler
   * @returns {string} HTML string
   */
  createActionButton(iconId, label, onClick = '') {
    return `
      <button class="action-button" aria-label="${label}" ${onClick ? `onclick="${onClick}"` : ''}>
        ${this.create(iconId)}
      </button>
    `;
  },

  /**
   * Create tag with optional icon
   * @param {string} label - Tag label
   * @param {string} iconId - Optional icon ID
   * @param {string} variant - Tag variant (default, primary, success)
   * @returns {string} HTML string
   */
  createTag(label, iconId = null, variant = '') {
    const variantClass = variant ? `tag-${variant}` : '';
    const iconHtml = iconId ? this.create(iconId, 'icon-xs') : '';
    return `
      <span class="tag ${variantClass}">
        ${iconHtml}
        <span>${label}</span>
      </span>
    `;
  },

  /**
   * Create completion badge
   * @param {number} percentage - Completion percentage
   * @param {boolean} large - Use large variant
   * @returns {string} HTML string
   */
  createCompletionBadge(percentage, large = false) {
    const sizeClass = large ? 'completion-badge-large' : '';
    return `
      <div class="completion-badge ${sizeClass}">
        ${percentage}%
      </div>
    `;
  }
};

// Export for use in other scripts
if (typeof window !== 'undefined') {
  window.IconUtils = IconUtils;
}
