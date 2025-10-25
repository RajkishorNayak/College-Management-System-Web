// Authentication JavaScript for College Management System

// Check if user is authenticated on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuthentication();
});

function checkAuthentication() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    // Pages that don't require authentication
    const publicPages = ['/', '/login', '/register'];
    const currentPath = window.location.pathname;
    
    if (!token && !publicPages.includes(currentPath)) {
        // Redirect to login if not authenticated and not on a public page
        window.location.href = '/login';
        return;
    }
    
    if (token && user) {
        // Validate token
        validateToken(token);
    }
}

async function validateToken(token) {
    try {
        const response = await fetch('/api/auth/validate', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            // Token is invalid, clear storage and redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            
            const publicPages = ['/', '/login', '/register'];
            if (!publicPages.includes(window.location.pathname)) {
                window.location.href = '/login';
            }
        }
    } catch (error) {
        console.error('Token validation failed:', error);
        // On network error, don't redirect but log the error
    }
}

// Login function
async function login(username, password) {
    try {
        const response = await fetch('/api/auth/signin', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Store token and user info
            localStorage.setItem('token', data.accessToken);
            localStorage.setItem('user', JSON.stringify({
                id: data.id,
                username: data.username,
                email: data.email,
                roles: data.roles
            }));
            
            return { success: true, data: data };
        } else {
            return { success: false, message: data.message || 'Login failed' };
        }
    } catch (error) {
        console.error('Login error:', error);
        return { success: false, message: 'Network error occurred' };
    }
}

// Register function
async function register(userData) {
    try {
        const response = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });
        
        const data = await response.text();
        
        if (response.ok) {
            return { success: true, message: data };
        } else {
            return { success: false, message: data || 'Registration failed' };
        }
    } catch (error) {
        console.error('Registration error:', error);
        return { success: false, message: 'Network error occurred' };
    }
}

// Logout function
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
}

// Get current user
function getCurrentUser() {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
}

// Get auth token
function getAuthToken() {
    return localStorage.getItem('token');
}

// Check if user has specific role
function hasRole(role) {
    const user = getCurrentUser();
    return user && user.roles && user.roles.includes(`ROLE_${role.toUpperCase()}`);
}

// Check if user is admin
function isAdmin() {
    return hasRole('ADMIN');
}

// Check if user is faculty
function isFaculty() {
    return hasRole('FACULTY');
}

// Check if user is student
function isStudent() {
    return hasRole('STUDENT');
}

// Redirect based on user role
function redirectBasedOnRole() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = '/login';
        return;
    }
    
    const roles = user.roles || [];
    
    if (roles.includes('ROLE_ADMIN')) {
        window.location.href = '/admin/dashboard';
    } else if (roles.includes('ROLE_FACULTY')) {
        window.location.href = '/faculty/dashboard';
    } else if (roles.includes('ROLE_STUDENT')) {
        window.location.href = '/student/dashboard';
    } else {
        window.location.href = '/dashboard';
    }
}

// Make authenticated API request
async function makeAuthenticatedRequest(url, options = {}) {
    const token = getAuthToken();
    
    if (!token) {
        window.location.href = '/login';
        return null;
    }
    
    const defaultOptions = {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    };
    
    const finalOptions = {
        ...defaultOptions,
        ...options,
        headers: {
            ...defaultOptions.headers,
            ...options.headers
        }
    };
    
    try {
        const response = await fetch(url, finalOptions);
        
        if (response.status === 401) {
            // Token expired or invalid
            logout();
            return null;
        }
        
        return response;
    } catch (error) {
        console.error('Authenticated request failed:', error);
        throw error;
    }
}

// Auto-refresh token (optional implementation)
function setupTokenRefresh() {
    const token = getAuthToken();
    if (!token) return;
    
    // Decode JWT to get expiration time (basic implementation)
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const expirationTime = payload.exp * 1000; // Convert to milliseconds
        const currentTime = Date.now();
        const timeUntilExpiration = expirationTime - currentTime;
        
        // Refresh token 5 minutes before expiration
        const refreshTime = timeUntilExpiration - (5 * 60 * 1000);
        
        if (refreshTime > 0) {
            setTimeout(() => {
                // In a real implementation, you would call a refresh token endpoint
                console.log('Token refresh would happen here');
            }, refreshTime);
        }
    } catch (error) {
        console.error('Error parsing token:', error);
    }
}

// Initialize token refresh on page load
document.addEventListener('DOMContentLoaded', function() {
    setupTokenRefresh();
});

// Export functions for global use
window.login = login;
window.register = register;
window.logout = logout;
window.getCurrentUser = getCurrentUser;
window.getAuthToken = getAuthToken;
window.hasRole = hasRole;
window.isAdmin = isAdmin;
window.isFaculty = isFaculty;
window.isStudent = isStudent;
window.redirectBasedOnRole = redirectBasedOnRole;
window.makeAuthenticatedRequest = makeAuthenticatedRequest;