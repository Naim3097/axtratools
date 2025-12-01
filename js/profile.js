// Profile settings functionality
(function() {
    'use strict';

    // Load profile data
    function loadProfile() {
        const userName = localStorage.getItem('userName') || '';
        const userEmail = localStorage.getItem('userEmail') || '';
        const learningGoal = localStorage.getItem('learningGoal') || '';
        
        document.getElementById('fullName').value = userName;
        document.getElementById('email').value = userEmail;
        document.getElementById('learningGoal').value = learningGoal;

        // Load preferences
        document.getElementById('emailUpdates').checked = localStorage.getItem('emailUpdates') === 'true';
        document.getElementById('progressReminders').checked = localStorage.getItem('progressReminders') === 'true';
        document.getElementById('autoSave').checked = localStorage.getItem('autoSave') !== 'false';
        document.getElementById('showRecommendations').checked = localStorage.getItem('showRecommendations') !== 'false';
    }

    // Save profile
    const profileForm = document.getElementById('profileForm');
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const learningGoal = document.getElementById('learningGoal').value;
        
        localStorage.setItem('userName', fullName);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('learningGoal', learningGoal);
        
        if (window.marketplaceApp) {
            window.marketplaceApp.showNotification('Profile updated successfully');
            window.marketplaceApp.trackEvent('profile_updated', { learningGoal });
        }
    });

    // Save preferences on change
    document.getElementById('emailUpdates').addEventListener('change', function() {
        localStorage.setItem('emailUpdates', this.checked);
    });

    document.getElementById('progressReminders').addEventListener('change', function() {
        localStorage.setItem('progressReminders', this.checked);
    });

    document.getElementById('autoSave').addEventListener('change', function() {
        localStorage.setItem('autoSave', this.checked);
    });

    document.getElementById('showRecommendations').addEventListener('change', function() {
        localStorage.setItem('showRecommendations', this.checked);
    });

    // Export data
    document.getElementById('exportData').addEventListener('click', function() {
        const data = {
            profile: {
                name: localStorage.getItem('userName'),
                email: localStorage.getItem('userEmail'),
                learningGoal: localStorage.getItem('learningGoal')
            },
            savedModules: JSON.parse(localStorage.getItem('savedModules')) || [],
            viewHistory: JSON.parse(localStorage.getItem('viewHistory')) || [],
            collections: JSON.parse(localStorage.getItem('collections')) || [],
            moduleCompletion: JSON.parse(localStorage.getItem('moduleCompletion')) || {},
            userEvents: JSON.parse(localStorage.getItem('userEvents')) || [],
            exportDate: new Date().toISOString()
        };

        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'digital-services-learning-data.json';
        link.click();
        
        URL.revokeObjectURL(url);
        
        if (window.marketplaceApp) {
            window.marketplaceApp.showNotification('Data exported successfully');
            window.marketplaceApp.trackEvent('data_exported', {});
        }
    });

    // Clear data
    document.getElementById('clearData').addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all your learning history? This action cannot be undone.')) {
            localStorage.removeItem('viewHistory');
            localStorage.removeItem('userEvents');
            localStorage.removeItem('moduleCompletion');
            
            if (window.marketplaceApp) {
                window.marketplaceApp.showNotification('Learning history cleared');
                window.marketplaceApp.trackEvent('data_cleared', {});
            }
            
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        }
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        if (window.authApp && window.authApp.logout) {
            window.authApp.logout();
        } else {
            window.location.href = '../index.html';
        }
    });

    // Track page visit
    if (window.marketplaceApp) {
        window.marketplaceApp.trackEvent('page_visit', { page: 'profile' });
    }

    // Load profile on page load
    loadProfile();

})();
