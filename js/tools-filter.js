// Tools Page - Category Filtering
(function() {
  'use strict';

  function init() {
    const categoryPills = document.querySelectorAll('.category-pill');
    const toolCards = document.querySelectorAll('.tool-card');

    categoryPills.forEach(pill => {
      pill.addEventListener('click', () => {
        // Update active pill
        categoryPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const category = pill.dataset.category;

        // Filter tool cards
        toolCards.forEach(card => {
          const cardCategory = card.closest('.tools-grid').dataset.category;
          
          if (category === 'all') {
            card.style.display = 'block';
            card.closest('.tools-grid').previousElementSibling.style.display = 'block';
          } else if (cardCategory === category) {
            card.style.display = 'block';
            card.closest('.tools-grid').previousElementSibling.style.display = 'block';
          } else {
            card.style.display = 'none';
            // Hide section header if no cards visible
            const visibleCards = Array.from(card.closest('.tools-grid').querySelectorAll('.tool-card'))
              .filter(c => c.style.display !== 'none');
            if (visibleCards.length === 0) {
              card.closest('.tools-grid').previousElementSibling.style.display = 'none';
            }
          }
        });

        // Track event
        trackToolsEvent('category_filter', { category });
      });
    });
  }

  function trackToolsEvent(eventName, data = {}) {
    const events = JSON.parse(localStorage.getItem('userEvents') || '[]');
    events.push({
      event: `tools_${eventName}`,
      data: data,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('userEvents', JSON.stringify(events));
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
