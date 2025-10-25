// JavaScript for User Management pages

document.addEventListener('DOMContentLoaded', function() {
    const userListContainer = document.getElementById('userTableContainer');
    const userForm = document.getElementById('userForm');

    if (userListContainer) {
        loadUserList();
    }

    if (userForm) {
        initializeUserForm();
    }
});

async function loadUserList() {
    try {
        const response = await fetch('/api/users', {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error('Failed to fetch users');
        }
        const users = await response.json();
        renderUserTable(users);
    } catch (error) {
        showAlert('danger', error.message);
    }
}

function renderUserTable(users) {
    const container = document.getElementById('userTableContainer');
    if (!container) return;

    let html = `
        <table class="table table-striped">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Enabled</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;

    users.forEach(user => {
        html += `
            <tr>
                <td>${user.id}</td>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>${user.firstName}</td>
                <td>${user.lastName}</td>
                <td>${user.phoneNumber || ''}</td>
                <td>${user.role}</td>
                <td>${user.enabled ? 'Yes' : 'No'}</td>
                <td>
                    <a href="/admin/users/edit/${user.id}" class="btn btn-sm btn-primary me-1">Edit</a>
                    <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">Delete</button>
                </td>
            </tr>
        `;
    });

    html += '</tbody></table>';

    container.innerHTML = html;
}

async function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) {
        return;
    }
    try {
        const response = await fetch(`/api/users/${userId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        if (response.status === 204) {
            showAlert('success', 'User deleted successfully');
            loadUserList();
        } else {
            throw new Error('Failed to delete user');
        }
    } catch (error) {
        showAlert('danger', error.message);
    }
}

function initializeUserForm() {
    const form = document.getElementById('userForm');
    const userIdInput = document.getElementById('userId');
    const formTitle = document.getElementById('formTitle');

    // Check if editing existing user
    const pathParts = window.location.pathname.split('/');
    const userId = pathParts[pathParts.length - 1];
    if (userId && !isNaN(userId)) {
        formTitle.textContent = 'Edit User';
        loadUserData(userId);
    }

    form.addEventListener('submit', async function(event) {
        event.preventDefault();

        if (!validateForm('userForm')) {
            showAlert('danger', 'Please fill in all required fields.');
            return;
        }

        const userData = getFormData('userForm');
        userData.enabled = document.getElementById('enabled').checked;

        try {
            let response;
            if (userId && !isNaN(userId)) {
                // Update user
                response = await fetch(`/api/users/${userId}`, {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(userData)
                });
            } else {
                // Create user
                response = await fetch('/api/users', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(userData)
                });
            }

            if (response.ok) {
                showAlert('success', 'User saved successfully');
                window.location.href = '/admin/users';
            } else {
                const errorData = await response.json();
                showAlert('danger', errorData.message || 'Failed to save user');
            }
        } catch (error) {
            showAlert('danger', error.message);
        }
    });
}

async function loadUserData(userId) {
    try {
        const response = await fetch(`/api/users/${userId}`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error('Failed to load user data');
        }
        const user = await response.json();
        populateUserForm(user);
    } catch (error) {
        showAlert('danger', error.message);
    }
}

function populateUserForm(user) {
    document.getElementById('userId').value = user.id || '';
    document.getElementById('username').value = user.username || '';
    document.getElementById('email').value = user.email || '';
    document.getElementById('firstName').value = user.firstName || '';
    document.getElementById('lastName').value = user.lastName || '';
    document.getElementById('phoneNumber').value = user.phoneNumber || '';
    document.getElementById('role').value = user.role || '';
    document.getElementById('enabled').checked = user.enabled;
}

// Utility function to show alerts
function showAlert(type, message) {
    const container = document.getElementById('alert-container');
    if (!container) return;

    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    container.innerHTML = alertHtml;

    setTimeout(() => {
        const alert = container.querySelector('.alert');
        if (alert) {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }
    }, 5000);
}
