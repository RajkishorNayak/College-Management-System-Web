// Main JavaScript file for College Management System

// Global variables
const API_BASE_URL = '/api';
let currentUser = null;
let authToken = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load user data from localStorage
    loadUserData();
    
    // Update navigation based on authentication status
    updateNavigation();
    
    // Initialize page-specific functionality
    initializePageFunctionality();
}

function loadUserData() {
    authToken = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (userData) {
        currentUser = JSON.parse(userData);
    }
}

function updateNavigation() {
    const userDropdown = document.getElementById('userDropdown');
    const loginLink = document.getElementById('loginLink');
    const usernameSpan = document.getElementById('username');
    
    if (currentUser && authToken) {
        if (userDropdown) userDropdown.style.display = 'block';
        if (loginLink) loginLink.style.display = 'none';
        if (usernameSpan) usernameSpan.textContent = currentUser.username;
    } else {
        if (userDropdown) userDropdown.style.display = 'none';
        if (loginLink) loginLink.style.display = 'block';
    }
}

function initializePageFunctionality() {
    const currentPath = window.location.pathname;
    
    switch(currentPath) {
        case '/dashboard':
            initializeDashboard();
            break;
        case '/courses':
            initializeCourses();
            break;
        case '/attendance':
            initializeAttendance();
            break;
        case '/grades':
            initializeGrades();
            break;
        case '/exams':
            initializeExams();
            break;
        case '/fees':
            initializeFees();
            break;
    }
}

// API Helper Functions
async function makeAPIRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
        }
    };
    
    if (authToken) {
        defaultOptions.headers['Authorization'] = `Bearer ${authToken}`;
    }
    
    const finalOptions = { ...defaultOptions, ...options };
    
    try {
        const response = await fetch(url, finalOptions);
        
        if (response.status === 401) {
            // Token expired or invalid
            logout();
            return null;
        }
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API request failed:', error);
        showAlert('danger', 'An error occurred while processing your request.');
        return null;
    }
}

// Authentication Functions
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
}

function isAuthenticated() {
    return authToken && currentUser;
}

function hasRole(role) {
    return currentUser && currentUser.roles && currentUser.roles.includes(`ROLE_${role}`);
}

// UI Helper Functions
function showAlert(type, message, containerId = 'alert-container') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    container.innerHTML = alertHtml;
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        const alert = container.querySelector('.alert');
        if (alert) {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }
    }, 5000);
}

function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `
            <div class="text-center py-4">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-2 text-muted">Loading...</p>
            </div>
        `;
    }
}

function hideLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '';
    }
}

// Form Helper Functions
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });
    
    return isValid;
}

function clearForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.reset();
        form.querySelectorAll('.is-invalid').forEach(input => {
            input.classList.remove('is-invalid');
        });
    }
}

function getFormData(formId) {
    const form = document.getElementById(formId);
    if (!form) return {};
    
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    return data;
}

// Date Helper Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getCurrentDate() {
    return new Date().toISOString().split('T')[0];
}

// Table Helper Functions
function createTable(data, columns, tableId) {
    const table = document.getElementById(tableId);
    if (!table) return;
    
    let html = `
        <table class="table table-striped table-hover">
            <thead>
                <tr>
                    ${columns.map(col => `<th>${col.header}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
    `;
    
    if (data.length === 0) {
        html += `
            <tr>
                <td colspan="${columns.length}" class="text-center text-muted py-4">
                    No data available
                </td>
            </tr>
        `;
    } else {
        data.forEach(row => {
            html += '<tr>';
            columns.forEach(col => {
                let value = row[col.key];
                if (col.formatter) {
                    value = col.formatter(value, row);
                }
                html += `<td>${value}</td>`;
            });
            html += '</tr>';
        });
    }
    
    html += `
            </tbody>
        </table>
    `;
    
    table.innerHTML = html;
}

// Modal Helper Functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        const bsModal = bootstrap.Modal.getInstance(modal);
        if (bsModal) {
            bsModal.hide();
        }
    }
}

// Page-specific initialization functions
function initializeDashboard() {
    if (!isAuthenticated()) {
        window.location.href = '/login';
        return;
    }
    
    loadDashboardData();
}

function initializeCourses() {
    if (!isAuthenticated()) {
        window.location.href = '/login';
        return;
    }
    
    loadCourses();
}

function initializeAttendance() {
    if (!isAuthenticated()) {
        window.location.href = '/login';
        return;
    }
    
    loadAttendance();
}

function initializeGrades() {
    if (!isAuthenticated()) {
        window.location.href = '/login';
        return;
    }
    
    loadGrades();
}

function initializeExams() {
    if (!isAuthenticated()) {
        window.location.href = '/login';
        return;
    }
    
    loadExams();
}

function initializeFees() {
    if (!isAuthenticated()) {
        window.location.href = '/login';
        return;
    }
    
    loadFees();
}

// Placeholder functions for loading data (to be implemented)
async function loadDashboardData() {
    console.log('Loading dashboard data...');
}

async function loadCourses() {
    console.log('Loading courses...');
}

async function loadAttendance() {
    console.log('Loading attendance...');
}

async function loadGrades() {
    console.log('Loading grades...');
}

async function loadExams() {
    console.log('Loading exams...');
}

async function loadFees() {
    console.log('Loading fees...');
}

// Export functions for global use
window.logout = logout;
window.showAlert = showAlert;
window.makeAPIRequest = makeAPIRequest;
window.hasRole = hasRole;
window.formatDate = formatDate;
window.formatDateTime = formatDateTime;