// Authentication functionality
(function() {
    'use strict';

    // Simple mock authentication (in production, use real backend)
    const mockUser = {
        name: 'Demo User',
        email: 'demo@example.com',
        joinDate: '2025-01-01',
        isAuthenticated: false
    };

    // Check if user is logged in
    function isAuthenticated() {
        return localStorage.getItem('userAuth') === 'true';
    }

    // Login function
    function login(email, password) {
        // Mock validation
        if (email && password) {
            localStorage.setItem('userAuth', 'true');
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', email.split('@')[0]);
            
            // Track login event
            if (window.marketplaceApp) {
                window.marketplaceApp.trackEvent('user_login', { email });
            }
            
            return true;
        }
        return false;
    }

    // Register function
    function register(fullName, email, password) {
        // Mock validation
        if (fullName && email && password && password.length >= 8) {
            localStorage.setItem('userAuth', 'true');
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', fullName);
            
            // Track registration event
            if (window.marketplaceApp) {
                window.marketplaceApp.trackEvent('user_register', { email, fullName });
            }
            
            return true;
        }
        return false;
    }

    // Logout function
    function logout() {
        localStorage.removeItem('userAuth');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        
        // Track logout event
        if (window.marketplaceApp) {
            window.marketplaceApp.trackEvent('user_logout', {});
        }
        
        window.location.href = '../index.html';
    }

    // Handle login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (login(email, password)) {
                // Show success message
                if (window.marketplaceApp) {
                    window.marketplaceApp.showNotification('Successfully signed in!');
                }
                
                // Redirect to dashboard
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                alert('Please enter valid credentials');
            }
        });
    }

    // Handle register form submission
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // Validate password match
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            // Validate password length
            if (password.length < 8) {
                alert('Password must be at least 8 characters');
                return;
            }
            
            if (register(fullName, email, password)) {
                // Show success message
                if (window.marketplaceApp) {
                    window.marketplaceApp.showNotification('Account created successfully!');
                }
                
                // Redirect to dashboard
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                alert('Please fill in all fields correctly');
            }
        });
    }

    // Social auth buttons (mock implementation)
    const socialButtons = document.querySelectorAll('.btn-social');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.textContent.trim();
            if (window.marketplaceApp) {
                window.marketplaceApp.showNotification(`${provider} authentication coming soon!`);
            }
        });
    });

    // Export auth functions
    window.authApp = {
        isAuthenticated,
        login,
        register,
        logout,
        getUser: () => ({
            name: localStorage.getItem('userName') || 'Guest',
            email: localStorage.getItem('userEmail') || ''
        })
    };

})();
