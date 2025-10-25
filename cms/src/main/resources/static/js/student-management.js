document.addEventListener('DOMContentLoaded', () => {
    const studentTableBody = document.querySelector('#studentTable tbody');
    const addStudentBtn = document.getElementById('addStudentBtn');
    const studentFormModal = document.getElementById('studentFormModal');
    const studentForm = document.getElementById('studentForm');
    const formTitle = document.getElementById('formTitle');
    const studentIdInput = document.getElementById('studentId');
    const userIdInput = document.getElementById('userId');
    const studentCodeInput = document.getElementById('studentCode');
    const dateOfBirthInput = document.getElementById('dateOfBirth');
    const addressInput = document.getElementById('address');
    const departmentInput = document.getElementById('department');
    const semesterInput = document.getElementById('semester');
    const yearInput = document.getElementById('year');
    const guardianNameInput = document.getElementById('guardianName');
    const guardianPhoneInput = document.getElementById('guardianPhone');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    let isEditMode = false;

    function fetchStudents() {
        fetch('/api/students')
            .then(response => response.json())
            .then(data => {
                studentTableBody.innerHTML = '';
                data.forEach(student => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${student.id}</td>
                        <td>${student.user ? student.user.id : ''}</td>
                        <td>${student.studentId}</td>
                        <td>${student.dateOfBirth}</td>
                        <td>${student.address || ''}</td>
                        <td>${student.department}</td>
                        <td>${student.semester}</td>
                        <td>${student.year}</td>
                        <td>${student.guardianName || ''}</td>
                        <td>${student.guardianPhone || ''}</td>
                        <td>
                            <button class="editBtn" data-id="${student.id}">Edit</button>
                            <button class="deleteBtn" data-id="${student.id}">Delete</button>
                        </td>
                    `;
                    studentTableBody.appendChild(tr);
                });
                attachEventListeners();
            })
            .catch(error => console.error('Error fetching students:', error));
    }

    function attachEventListeners() {
        document.querySelectorAll('.editBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                editStudent(id);
            });
        });

        document.querySelectorAll('.deleteBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                deleteStudent(id);
            });
        });
    }

    function editStudent(id) {
        fetch(`/api/students/${id}`)
            .then(response => response.json())
            .then(student => {
                isEditMode = true;
                formTitle.textContent = 'Edit Student';
                studentIdInput.value = student.id;
                userIdInput.value = student.user ? student.user.id : '';
                studentCodeInput.value = student.studentId;
                dateOfBirthInput.value = student.dateOfBirth;
                addressInput.value = student.address || '';
                departmentInput.value = student.department;
                semesterInput.value = student.semester;
                yearInput.value = student.year;
                guardianNameInput.value = student.guardianName || '';
                guardianPhoneInput.value = student.guardianPhone || '';
                studentFormModal.style.display = 'block';
            })
            .catch(error => console.error('Error fetching student:', error));
    }

    function deleteStudent(id) {
        if (confirm('Are you sure you want to delete this student?')) {
            fetch(`/api/students/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (response.ok) {
                    fetchStudents();
                } else {
                    alert('Failed to delete student.');
                }
            })
            .catch(error => console.error('Error deleting student:', error));
        }
    }

    addStudentBtn.addEventListener('click', () => {
        isEditMode = false;
        formTitle.textContent = 'Add Student';
        studentForm.reset();
        studentIdInput.value = '';
        studentFormModal.style.display = 'block';
    });

    cancelBtn.addEventListener('click', () => {
        studentFormModal.style.display = 'none';
    });

    studentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const studentData = {
            user: { id: parseInt(userIdInput.value) },
            studentId: studentCodeInput.value,
            dateOfBirth: dateOfBirthInput.value,
            address: addressInput.value,
            department: departmentInput.value,
            semester: parseInt(semesterInput.value),
            year: parseInt(yearInput.value),
            guardianName: guardianNameInput.value,
            guardianPhone: guardianPhoneInput.value
        };

        if (isEditMode) {
            const id = studentIdInput.value;
            fetch(`/api/students/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentData)
            })
            .then(response => {
                if (response.ok) {
                    studentFormModal.style.display = 'none';
                    fetchStudents();
                } else {
                    alert('Failed to update student.');
                }
            })
            .catch(error => console.error('Error updating student:', error));
        } else {
            fetch('/api/students', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentData)
            })
            .then(response => {
                if (response.ok) {
                    studentFormModal.style.display = 'none';
                    fetchStudents();
                } else {
                    alert('Failed to create student.');
                }
            })
            .catch(error => console.error('Error creating student:', error));
        }
    });

    // Initial fetch
    fetchStudents();
});
