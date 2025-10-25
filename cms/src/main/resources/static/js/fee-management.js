// JavaScript for Fee Management pages

document.addEventListener('DOMContentLoaded', function() {
    const feeListContainer = document.getElementById('feeTableContainer');
    const feeForm = document.getElementById('feeForm');

    if (feeListContainer) {
        loadFeeList();
    }

    if (feeForm) {
        initializeFeeForm();
    }
});

async function loadFeeList() {
    try {
        const response = await fetch('/api/fees', {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error('Failed to fetch fee records');
        }
        const fees = await response.json();
        renderFeeTable(fees);
    } catch (error) {
        showAlert('danger', error.message);
    }
}

function renderFeeTable(fees) {
    const container = document.getElementById('feeTableContainer');
    if (!container) return;

    let html = `
        <table class="table table-striped">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Student ID</th>
                    <th>Fee Type</th>
                    <th>Amount</th>
                    <th>Due Date</th>
                    <th>Paid Date</th>
                    <th>Status</th>
                    <th>Payment Method</th>
                    <th>Transaction ID</th>
                    <th>Remarks</th>
                    <th>Academic Year</th>
                    <th>Semester</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
    `;

    fees.forEach(fee => {
        html += `
            <tr>
                <td>${fee.id}</td>
                <td>${fee.student ? fee.student.id : ''}</td>
                <td>${fee.feeType}</td>
                <td>${fee.amount}</td>
                <td>${fee.dueDate}</td>
                <td>${fee.paidDate || ''}</td>
                <td>${fee.status}</td>
                <td>${fee.paymentMethod || ''}</td>
                <td>${fee.transactionId || ''}</td>
                <td>${fee.remarks || ''}</td>
                <td>${fee.academicYear}</td>
                <td>${fee.semester}</td>
                <td>
                    <a href="/admin/fees/edit/${fee.id}" class="btn btn-sm btn-primary me-1">Edit</a>
                    <button class="btn btn-sm btn-danger" onclick="deleteFee(${fee.id})">Delete</button>
                </td>
            </tr>
        `;
    });

    html += '</tbody></table>';

    container.innerHTML = html;
}

async function deleteFee(feeId) {
    if (!confirm('Are you sure you want to delete this fee record?')) {
        return;
    }
    try {
        const response = await fetch(`/api/fees/${feeId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        if (response.status === 204) {
            showAlert('success', 'Fee record deleted successfully');
            loadFeeList();
        } else {
            throw new Error('Failed to delete fee record');
        }
    } catch (error) {
        showAlert('danger', error.message);
    }
}

function initializeFeeForm() {
    const form = document.getElementById('feeForm');
    const feeIdInput = document.getElementById('feeId');
    const formTitle = document.getElementById('formTitle');

    // Check if editing existing fee record
    const pathParts = window.location.pathname.split('/');
    const feeId = pathParts[pathParts.length - 1];
    if (feeId && !isNaN(feeId)) {
        formTitle.textContent = 'Edit Fee Record';
        loadFeeData(feeId);
    }

    form.addEventListener('submit', async function(event) {
        event.preventDefault();

        if (!validateForm('feeForm')) {
            showAlert('danger', 'Please fill in all required fields.');
            return;
        }

        const feeData = getFormData('feeForm');

        try {
            let response;
            if (feeId && !isNaN(feeId)) {
                // Update fee record
                response = await fetch(`/api/fees/${feeId}`, {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(feeData)
                });
            } else {
                // Create fee record
                response = await fetch('/api/fees', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(feeData)
                });
            }

            if (response.ok) {
                showAlert('success', 'Fee record saved successfully');
                window.location.href = '/admin/fees';
            } else {
                const errorData = await response.json();
                showAlert('danger', errorData.message || 'Failed to save fee record');
            }
        } catch (error) {
            showAlert('danger', error.message);
        }
    });
}

async function loadFeeData(feeId) {
    try {
        const response = await fetch(`/api/fees/${feeId}`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error('Failed to load fee record data');
        }
        const fee = await response.json();
        populateFeeForm(fee);
    } catch (error) {
        showAlert('danger', error.message);
    }
}

function populateFeeForm(fee) {
    document.getElementById('feeId').value = fee.id || '';
    document.getElementById('studentId').value = fee.student ? fee.student.id : '';
    document.getElementById('feeType').value = fee.feeType || '';
    document.getElementById('amount').value = fee.amount || '';
    document.getElementById('dueDate').value = fee.dueDate || '';
    document.getElementById('paidDate').value = fee.paidDate || '';
    document.getElementById('status').value = fee.status || '';
    document.getElementById('paymentMethod').value = fee.paymentMethod || '';
    document.getElementById('transactionId').value = fee.transactionId || '';
    document.getElementById('remarks').value = fee.remarks || '';
    document.getElementById('academicYear').value = fee.academicYear || '';
    document.getElementById('semester').value = fee.semester || '';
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
