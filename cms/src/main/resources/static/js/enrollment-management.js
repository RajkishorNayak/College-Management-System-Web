document.addEventListener('DOMContentLoaded', () => {
    const enrollmentTableBody = document.querySelector('#enrollmentTable tbody');
    const addEnrollmentBtn = document.getElementById('addEnrollmentBtn');
    const enrollmentFormModal = document.getElementById('enrollmentFormModal');
    const enrollmentForm = document.getElementById('enrollmentForm');
    const formTitle = document.getElementById('formTitle');
    const enrollmentIdInput = document.getElementById('enrollmentId');
    const studentIdInput = document.getElementById('studentId');
    const courseIdInput = document.getElementById('courseId');
    const enrollmentDateInput = document.getElementById('enrollmentDate');
    const statusInput = document.getElementById('status');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    let isEditMode = false;

    function fetchEnrollments() {
        fetch('/api/enrollments')
            .then(response => response.json())
            .then(data => {
                enrollmentTableBody.innerHTML = '';
                data.forEach(enrollment => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${enrollment.id}</td>
                        <td>${enrollment.student ? enrollment.student.id : ''}</td>
                        <td>${enrollment.course ? enrollment.course.id : ''}</td>
                        <td>${enrollment.enrollmentDate}</td>
                        <td>${enrollment.status}</td>
                        <td>
                            <button class="editBtn" data-id="${enrollment.id}">Edit</button>
                            <button class="deleteBtn" data-id="${enrollment.id}">Delete</button>
                        </td>
                    `;
                    enrollmentTableBody.appendChild(tr);
                });
                attachEventListeners();
            })
            .catch(error => console.error('Error fetching enrollments:', error));
    }

    function attachEventListeners() {
        document.querySelectorAll('.editBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                editEnrollment(id);
            });
        });

        document.querySelectorAll('.deleteBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                deleteEnrollment(id);
            });
        });
    }

    function editEnrollment(id) {
        fetch(`/api/enrollments/${id}`)
            .then(response => response.json())
            .then(enrollment => {
                isEditMode = true;
                formTitle.textContent = 'Edit Enrollment';
                enrollmentIdInput.value = enrollment.id;
                studentIdInput.value = enrollment.student ? enrollment.student.id : '';
                courseIdInput.value = enrollment.course ? enrollment.course.id : '';
                enrollmentDateInput.value = enrollment.enrollmentDate;
                statusInput.value = enrollment.status;
                enrollmentFormModal.style.display = 'block';
            })
            .catch(error => console.error('Error fetching enrollment:', error));
    }

    function deleteEnrollment(id) {
        if (confirm('Are you sure you want to delete this enrollment?')) {
            fetch(`/api/enrollments/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (response.ok) {
                    fetchEnrollments();
                } else {
                    alert('Failed to delete enrollment.');
                }
            })
            .catch(error => console.error('Error deleting enrollment:', error));
        }
    }

    addEnrollmentBtn.addEventListener('click', () => {
        isEditMode = false;
        formTitle.textContent = 'Add Enrollment';
        enrollmentForm.reset();
        enrollmentIdInput.value = '';
        enrollmentFormModal.style.display = 'block';
    });

    cancelBtn.addEventListener('click', () => {
        enrollmentFormModal.style.display = 'none';
    });

    enrollmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const enrollmentData = {
            student: { id: parseInt(studentIdInput.value) },
            course: { id: parseInt(courseIdInput.value) },
            enrollmentDate: enrollmentDateInput.value,
            status: statusInput.value
        };

        if (isEditMode) {
            const id = enrollmentIdInput.value;
            fetch(`/api/enrollments/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(enrollmentData)
            })
            .then(response => {
                if (response.ok) {
                    enrollmentFormModal.style.display = 'none';
                    fetchEnrollments();
                } else {
                    alert('Failed to update enrollment.');
                }
            })
            .catch(error => console.error('Error updating enrollment:', error));
        } else {
            fetch('/api/enrollments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(enrollmentData)
            })
            .then(response => {
                if (response.ok) {
                    enrollmentFormModal.style.display = 'none';
                    fetchEnrollments();
                } else {
                    alert('Failed to create enrollment.');
                }
            })
            .catch(error => console.error('Error creating enrollment:', error));
        }
    });

    // Initial fetch
    fetchEnrollments();
});
