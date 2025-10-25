document.addEventListener('DOMContentLoaded', () => {
    const facultyTableBody = document.querySelector('#facultyTable tbody');
    const addFacultyBtn = document.getElementById('addFacultyBtn');
    const facultyFormModal = document.getElementById('facultyFormModal');
    const facultyForm = document.getElementById('facultyForm');
    const formTitle = document.getElementById('formTitle');
    const facultyIdInput = document.getElementById('facultyId');
    const userIdInput = document.getElementById('userId');
    const facultyCodeInput = document.getElementById('facultyCode');
    const departmentInput = document.getElementById('department');
    const designationInput = document.getElementById('designation');
    const joiningDateInput = document.getElementById('joiningDate');
    const qualificationInput = document.getElementById('qualification');
    const specializationInput = document.getElementById('specialization');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    let isEditMode = false;

    function fetchFaculties() {
        fetch('/api/faculties')
            .then(response => response.json())
            .then(data => {
                facultyTableBody.innerHTML = '';
                data.forEach(faculty => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${faculty.id}</td>
                        <td>${faculty.user ? faculty.user.id : ''}</td>
                        <td>${faculty.facultyId}</td>
                        <td>${faculty.department}</td>
                        <td>${faculty.designation}</td>
                        <td>${faculty.joiningDate}</td>
                        <td>${faculty.qualification || ''}</td>
                        <td>${faculty.specialization || ''}</td>
                        <td>
                            <button class="editBtn" data-id="${faculty.id}">Edit</button>
                            <button class="deleteBtn" data-id="${faculty.id}">Delete</button>
                        </td>
                    `;
                    facultyTableBody.appendChild(tr);
                });
                attachEventListeners();
            })
            .catch(error => console.error('Error fetching faculties:', error));
    }

    function attachEventListeners() {
        document.querySelectorAll('.editBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                editFaculty(id);
            });
        });

        document.querySelectorAll('.deleteBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                deleteFaculty(id);
            });
        });
    }

    function editFaculty(id) {
        fetch(`/api/faculties/${id}`)
            .then(response => response.json())
            .then(faculty => {
                isEditMode = true;
                formTitle.textContent = 'Edit Faculty';
                facultyIdInput.value = faculty.id;
                userIdInput.value = faculty.user ? faculty.user.id : '';
                facultyCodeInput.value = faculty.facultyId;
                departmentInput.value = faculty.department;
                designationInput.value = faculty.designation;
                joiningDateInput.value = faculty.joiningDate;
                qualificationInput.value = faculty.qualification || '';
                specializationInput.value = faculty.specialization || '';
                facultyFormModal.style.display = 'block';
            })
            .catch(error => console.error('Error fetching faculty:', error));
    }

    function deleteFaculty(id) {
        if (confirm('Are you sure you want to delete this faculty?')) {
            fetch(`/api/faculties/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (response.ok) {
                    fetchFaculties();
                } else {
                    alert('Failed to delete faculty.');
                }
            })
            .catch(error => console.error('Error deleting faculty:', error));
        }
    }

    addFacultyBtn.addEventListener('click', () => {
        isEditMode = false;
        formTitle.textContent = 'Add Faculty';
        facultyForm.reset();
        facultyIdInput.value = '';
        facultyFormModal.style.display = 'block';
    });

    cancelBtn.addEventListener('click', () => {
        facultyFormModal.style.display = 'none';
    });

    facultyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const facultyData = {
            user: { id: parseInt(userIdInput.value) },
            facultyId: facultyCodeInput.value,
            department: departmentInput.value,
            designation: designationInput.value,
            joiningDate: joiningDateInput.value,
            qualification: qualificationInput.value,
            specialization: specializationInput.value
        };

        if (isEditMode) {
            const id = facultyIdInput.value;
            fetch(`/api/faculties/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(facultyData)
            })
            .then(response => {
                if (response.ok) {
                    facultyFormModal.style.display = 'none';
                    fetchFaculties();
                } else {
                    alert('Failed to update faculty.');
                }
            })
            .catch(error => console.error('Error updating faculty:', error));
        } else {
            fetch('/api/faculties', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(facultyData)
            })
            .then(response => {
                if (response.ok) {
                    facultyFormModal.style.display = 'none';
                    fetchFaculties();
                } else {
                    alert('Failed to create faculty.');
                }
            })
            .catch(error => console.error('Error creating faculty:', error));
        }
    });

    // Initial fetch
    fetchFaculties();
});
