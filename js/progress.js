// Progress tracking functionality
(function() {
    'use strict';

    const serviceData = {
        'Digital Marketing Funnel': { total: 6, modules: [] },
        'Brand Identity & Design': { total: 6, modules: [] },
        'Social Media Marketing': { total: 7, modules: [] },
        'Website Design & Development': { total: 6, modules: [] },
        'Search Engine Visibility': { total: 7, modules: [] }
    };

    // Load progress data
    function loadProgress() {
        const savedModules = JSON.parse(localStorage.getItem('savedModules')) || [];
        const viewHistory = JSON.parse(localStorage.getItem('viewHistory')) || [];
        const userEvents = JSON.parse(localStorage.getItem('userEvents')) || [];
        const moduleCompletion = JSON.parse(localStorage.getItem('moduleCompletion')) || {};

        // Calculate statistics
        updateOverallProgress(savedModules, viewHistory, userEvents, moduleCompletion);
        updateServiceProgress(savedModules, moduleCompletion);
        displayTimeline(userEvents);
        displayAchievements(savedModules, moduleCompletion);
    }

    // Update overall progress
    function updateOverallProgress(savedModules, viewHistory, userEvents, moduleCompletion) {
        const completedCount = Object.keys(moduleCompletion).filter(key => moduleCompletion[key] === true).length;
        const inProgressCount = savedModules.length - completedCount;
        
        // Calculate total time
        const pageTimeEvents = userEvents.filter(e => e.type === 'page_time');
        const totalMinutes = pageTimeEvents.reduce((sum, e) => sum + (e.data.duration || 0), 0);
        const hours = Math.floor(totalMinutes / 60);
        const minutes = Math.round(totalMinutes % 60);
        const timeDisplay = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

        // Calculate percentage
        const percentage = Math.round((completedCount / 33) * 100);

        // Update UI
        document.getElementById('completedCount').textContent = completedCount;
        document.getElementById('inProgressCount').textContent = inProgressCount;
        document.getElementById('totalTime').textContent = timeDisplay;
        document.getElementById('overallPercentage').textContent = percentage;
        document.getElementById('overallProgressBar').style.width = percentage + '%';
    }

    // Update service progress
    function updateServiceProgress(savedModules, moduleCompletion) {
        const container = document.getElementById('serviceProgressList');
        
        if (window.marketplaceApp && window.marketplaceApp.allModules) {
            // Count completion by service
            const serviceCounts = {};
            
            window.marketplaceApp.allModules.forEach(module => {
                if (!serviceCounts[module.service]) {
                    serviceCounts[module.service] = { completed: 0, saved: 0, total: 0 };
                }
                serviceCounts[module.service].total++;
                
                if (moduleCompletion[module.id]) {
                    serviceCounts[module.service].completed++;
                }
                if (savedModules.includes(module.id)) {
                    serviceCounts[module.service].saved++;
                }
            });

            // Create service progress cards
            container.innerHTML = Object.entries(serviceCounts).map(([service, counts]) => {
                const percentage = Math.round((counts.completed / counts.total) * 100);
                const statusText = counts.completed === counts.total ? 'Completed' : 
                                  counts.saved > 0 ? 'In Progress' : 'Not Started';
                
                return `
                    <div style="background: var(--background); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px;">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 16px;">
                            <div style="flex: 1;">
                                <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 8px; color: var(--text-primary);">${service}</h3>
                                <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 0;">
                                    ${counts.completed} of ${counts.total} modules completed
                                </p>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px;">${statusText}</div>
                                <div style="font-size: 18px; font-weight: 600; color: var(--text-primary);">${percentage}%</div>
                            </div>
                        </div>
                        
                        <div style="height: 8px; background: var(--surface); border-radius: var(--radius); overflow: hidden; border: 1px solid var(--border); margin-bottom: 12px;">
                            <div style="height: 100%; background: var(--primary); width: ${percentage}%; transition: width 0.5s ease;"></div>
                        </div>
                        
                        <div style="display: flex; gap: 16px; font-size: 13px; color: var(--text-secondary);">
                            <span>${counts.saved} saved</span>
                            <span>${counts.completed} completed</span>
                            <span>${counts.total - counts.saved} remaining</span>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }

    // Display learning timeline
    function displayTimeline(userEvents) {
        const container = document.getElementById('learningTimeline');
        
        // Filter relevant events
        const timelineEvents = userEvents.filter(e => 
            ['module_viewed', 'module_saved', 'module_completed'].includes(e.type)
        ).slice(-15).reverse();

        if (timelineEvents.length === 0) {
            return; // Keep empty state
        }

        // Group events by date
        const eventsByDate = {};
        timelineEvents.forEach(event => {
            const date = new Date(event.timestamp).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
            });
            if (!eventsByDate[date]) {
                eventsByDate[date] = [];
            }
            eventsByDate[date].push(event);
        });

        // Create timeline HTML
        container.innerHTML = Object.entries(eventsByDate).map(([date, events]) => `
            <div style="margin-bottom: 24px;">
                <div style="font-size: 13px; font-weight: 600; color: var(--text-muted); margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px;">
                    ${date}
                </div>
                <div style="display: flex; flex-direction: column; gap: 8px;">
                    ${events.map(event => {
                        const time = new Date(event.timestamp).toLocaleTimeString('en-US', { 
                            hour: 'numeric', 
                            minute: '2-digit' 
                        });
                        let icon = '';
                        let message = '';
                        
                        if (event.type === 'module_viewed') {
                            icon = '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
                            message = `Viewed ${event.data.name}`;
                        } else if (event.type === 'module_saved') {
                            icon = '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 3h10a2 2 0 012 2v12l-7-4-7 4V5a2 2 0 012-2z"/></svg>';
                            message = `Saved ${event.data.name}`;
                        } else if (event.type === 'module_completed') {
                            icon = '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';
                            message = `Completed ${event.data.name}`;
                        }
                        
                        return `
                            <div style="display: flex; gap: 12px; padding: 12px; background: var(--surface); border-radius: var(--radius);">
                                <div style="flex-shrink: 0; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; background: var(--background); border: 1px solid var(--border); border-radius: var(--radius); color: var(--text-secondary);">
                                    ${icon}
                                </div>
                                <div style="flex: 1; min-width: 0;">
                                    <div style="font-size: 14px; color: var(--text-primary); margin-bottom: 2px;">${message}</div>
                                    <div style="font-size: 12px; color: var(--text-muted);">${time}</div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `).join('');
    }

    // Display achievement badges
    function displayAchievements(savedModules, moduleCompletion) {
        const container = document.getElementById('achievementsList');
        const completedCount = Object.keys(moduleCompletion).filter(key => moduleCompletion[key] === true).length;
        
        const achievements = [
            { name: 'First Step', description: 'Save your first module', unlocked: savedModules.length >= 1 },
            { name: 'Getting Started', description: 'Complete 3 modules', unlocked: completedCount >= 3 },
            { name: 'Learning Path', description: 'Complete 10 modules', unlocked: completedCount >= 10 },
            { name: 'Half Way', description: 'Complete 15 modules', unlocked: completedCount >= 15 },
            { name: 'Expert', description: 'Complete 25 modules', unlocked: completedCount >= 25 },
            { name: 'Master', description: 'Complete all 33 modules', unlocked: completedCount >= 33 }
        ];

        container.innerHTML = achievements.map(achievement => `
            <div style="background: var(--background); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; text-align: center; opacity: ${achievement.unlocked ? '1' : '0.5'};">
                <div style="width: 48px; height: 48px; margin: 0 auto 12px; background: ${achievement.unlocked ? 'var(--primary)' : 'var(--surface)'}; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; color: ${achievement.unlocked ? 'white' : 'var(--text-muted)'};">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                </div>
                <h4 style="font-size: 14px; font-weight: 600; margin-bottom: 4px; color: var(--text-primary);">${achievement.name}</h4>
                <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 0;">${achievement.description}</p>
            </div>
        `).join('');
    }

    // Track page visit
    if (window.marketplaceApp) {
        window.marketplaceApp.trackEvent('page_visit', { page: 'progress' });
    }

    // Load progress when page loads
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadProgress);
    } else {
        loadProgress();
    }

})();
