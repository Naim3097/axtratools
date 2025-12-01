// Dashboard functionality
(function() {
    'use strict';

    // Load dashboard data
    function loadDashboard() {
        // Get user info
        const user = window.authApp?.getUser();
        if (user && user.name) {
            document.getElementById('userName').textContent = user.name;
        }

        // Get saved modules
        const savedModules = JSON.parse(localStorage.getItem('savedModules')) || [];
        const viewHistory = JSON.parse(localStorage.getItem('viewHistory')) || [];
        const userEvents = JSON.parse(localStorage.getItem('userEvents')) || [];

        // Update stats
        updateStats(savedModules, viewHistory, userEvents);

        // Update category progress
        updateCategoryProgress(savedModules);

        // Display recent activity
        displayRecentActivity(userEvents);
    }

    // Update main stats
    function updateStats(savedModules, viewHistory, userEvents) {
        // Saved modules count
        document.getElementById('savedCount').textContent = savedModules.length;

        // Calculate completion rate (modules viewed / saved)
        const completionRate = savedModules.length > 0
            ? Math.round((viewHistory.length / savedModules.length) * 100)
            : 0;
        document.getElementById('completionRate').textContent = completionRate;

        // Calculate total time spent
        const pageTimeEvents = userEvents.filter(e => e.type === 'page_time');
        const totalMinutes = pageTimeEvents.reduce((sum, e) => sum + (e.data.duration || 0), 0);
        const hours = Math.floor(totalMinutes / 60);
        const minutes = Math.round(totalMinutes % 60);
        
        const timeDisplay = hours > 0 
            ? `${hours}h ${minutes}m` 
            : `${minutes}m`;
        document.getElementById('timeSpent').textContent = timeDisplay;

        // Calculate streak (days with activity)
        const streak = calculateStreak(userEvents);
        document.getElementById('streak').textContent = streak;
    }

    // Calculate learning streak
    function calculateStreak(userEvents) {
        if (userEvents.length === 0) return 0;

        // Get unique dates with activity
        const activityDates = [...new Set(
            userEvents.map(e => {
                const date = new Date(e.timestamp);
                return date.toDateString();
            })
        )].sort((a, b) => new Date(b) - new Date(a));

        let streak = 0;
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();

        // Check if active today or yesterday
        if (activityDates[0] !== today && activityDates[0] !== yesterday) {
            return 0;
        }

        // Count consecutive days
        for (let i = 0; i < activityDates.length; i++) {
            const expectedDate = new Date(Date.now() - (i * 86400000)).toDateString();
            if (activityDates[i] === expectedDate) {
                streak++;
            } else {
                break;
            }
        }

        return streak;
    }

    // Update category progress
    function updateCategoryProgress(savedModules) {
        // Category totals
        const categoryTotals = {
            'Digital Marketing Funnel': 6,
            'Brand Identity & Design': 6,
            'Social Media Marketing': 7,
            'Website Design & Development': 6,
            'Search Engine Visibility': 7
        };

        // Count saved modules per category
        const categoryCounts = {};
        if (window.marketplaceApp && window.marketplaceApp.allModules) {
            savedModules.forEach(moduleId => {
                const module = window.marketplaceApp.allModules.find(m => m.id === moduleId);
                if (module) {
                    categoryCounts[module.service] = (categoryCounts[module.service] || 0) + 1;
                }
            });
        }

        // Update progress bars
        updateProgressBar('funnelProgress', 'funnelCount', categoryCounts['Digital Marketing Funnel'] || 0, categoryTotals['Digital Marketing Funnel']);
        updateProgressBar('brandProgress', 'brandCount', categoryCounts['Brand Identity & Design'] || 0, categoryTotals['Brand Identity & Design']);
        updateProgressBar('socialProgress', 'socialCount', categoryCounts['Social Media Marketing'] || 0, categoryTotals['Social Media Marketing']);
        updateProgressBar('websiteProgress', 'websiteCount', categoryCounts['Website Design & Development'] || 0, categoryTotals['Website Design & Development']);
        updateProgressBar('seoProgress', 'seoCount', categoryCounts['Search Engine Visibility'] || 0, categoryTotals['Search Engine Visibility']);
    }

    // Update individual progress bar
    function updateProgressBar(progressId, countId, current, total) {
        const percentage = Math.round((current / total) * 100);
        document.getElementById(progressId).style.width = percentage + '%';
        document.getElementById(countId).textContent = `${current}/${total}`;
    }

    // Display recent activity
    function displayRecentActivity(userEvents) {
        const feed = document.getElementById('activityFeed');
        
        // Get last 10 events
        const recentEvents = userEvents.slice(-10).reverse();
        
        if (recentEvents.length === 0) {
            // Empty state already in HTML
            return;
        }

        // Create activity list
        const activityHTML = recentEvents.map(event => {
            const date = new Date(event.timestamp);
            const timeAgo = getTimeAgo(date);
            
            let icon = '';
            let message = '';
            
            switch (event.type) {
                case 'module_saved':
                    icon = '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 3h10a2 2 0 012 2v12l-7-4-7 4V5a2 2 0 012-2z"/></svg>';
                    message = `Saved module: ${event.data.name}`;
                    break;
                case 'module_viewed':
                    icon = '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
                    message = `Viewed: ${event.data.name}`;
                    break;
                case 'search':
                    icon = '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>';
                    message = `Searched for: ${event.data.query}`;
                    break;
                case 'page_visit':
                    icon = '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>';
                    message = `Visited: ${event.data.page}`;
                    break;
                default:
                    icon = '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>';
                    message = event.type;
            }
            
            return `
                <div style="display: flex; align-items: start; gap: 16px; padding: 16px 0; border-bottom: 1px solid #f3f4f6;">
                    <div style="flex-shrink: 0; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: #f9fafb; border-radius: 8px; color: var(--accent);">
                        ${icon}
                    </div>
                    <div style="flex: 1;">
                        <p style="font-size: 14px; color: var(--text-primary); margin-bottom: 4px;">${message}</p>
                        <p style="font-size: 13px; color: var(--text-secondary);">${timeAgo}</p>
                    </div>
                </div>
            `;
        }).join('');

        feed.innerHTML = activityHTML;
    }

    // Get time ago string
    function getTimeAgo(date) {
        const seconds = Math.floor((new Date() - date) / 1000);
        
        const intervals = {
            year: 31536000,
            month: 2592000,
            week: 604800,
            day: 86400,
            hour: 3600,
            minute: 60
        };
        
        for (let [unit, secondsInUnit] of Object.entries(intervals)) {
            const interval = Math.floor(seconds / secondsInUnit);
            if (interval >= 1) {
                return interval === 1 ? `1 ${unit} ago` : `${interval} ${unit}s ago`;
            }
        }
        
        return 'Just now';
    }

    // Track page visit
    if (window.marketplaceApp) {
        window.marketplaceApp.trackEvent('page_visit', { page: 'dashboard' });
    }

    // Load dashboard when page loads
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadDashboard);
    } else {
        loadDashboard();
    }

})();
