document.addEventListener('DOMContentLoaded', () => {
    const attendanceTableBody = document.querySelector('#attendanceTable tbody');
    const addAttendanceBtn = document.getElementById('addAttendanceBtn');
    const attendanceFormModal = document.getElementById('attendanceFormModal');
    const attendanceForm = document.getElementById('attendanceForm');
    const formTitle = document.getElementById('formTitle');
    const attendanceIdInput = document.getElementById('attendanceId');
    const studentIdInput = document.getElementById('studentId');
    const courseIdInput = document.getElementById('courseId');
    const attendanceDateInput = document.getElementById('attendanceDate');
    const statusInput = document.getElementById('status');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    let isEditMode = false;

    function fetchAttendances() {
        fetch('/api/attendances')
            .then(response => response.json())
            .then(data => {
                attendanceTableBody.innerHTML = '';
                data.forEach(attendance => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${attendance.id}</td>
                        <td>${attendance.student ? attendance.student.id : ''}</td>
                        <td>${attendance.course ? attendance.course.id : ''}</td>
                        <td>${attendance.attendanceDate}</td>
                        <td>${attendance.status}</td>
                        <td>
                            <button class="editBtn" data-id="${attendance.id}">Edit</button>
                            <button class="deleteBtn" data-id="${attendance.id}">Delete</button>
                        </td>
                    `;
                    attendanceTableBody.appendChild(tr);
                });
                attachEventListeners();
            })
            .catch(error => console.error('Error fetching attendances:', error));
    }

    function attachEventListeners() {
        document.querySelectorAll('.editBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                editAttendance(id);
            });
        });

        document.querySelectorAll('.deleteBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                deleteAttendance(id);
            });
        });
    }

    function editAttendance(id) {
        fetch(`/api/attendances/${id}`)
            .then(response => response.json())
            .then(attendance => {
                isEditMode = true;
                formTitle.textContent = 'Edit Attendance';
                attendanceIdInput.value = attendance.id;
                studentIdInput.value = attendance.student ? attendance.student.id : '';
                courseIdInput.value = attendance.course ? attendance.course.id : '';
                attendanceDateInput.value = attendance.attendanceDate;
                statusInput.value = attendance.status;
                attendanceFormModal.style.display = 'block';
            })
            .catch(error => console.error('Error fetching attendance:', error));
    }

    function deleteAttendance(id) {
        if (confirm('Are you sure you want to delete this attendance record?')) {
            fetch(`/api/attendances/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (response.ok) {
                    fetchAttendances();
                } else {
                    alert('Failed to delete attendance record.');
                }
            })
            .catch(error => console.error('Error deleting attendance:', error));
        }
    }

    addAttendanceBtn.addEventListener('click', () => {
        isEditMode = false;
        formTitle.textContent = 'Add Attendance';
        attendanceForm.reset();
        attendanceIdInput.value = '';
        attendanceFormModal.style.display = 'block';
    });

    cancelBtn.addEventListener('click', () => {
        attendanceFormModal.style.display = 'none';
    });

    attendanceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const attendanceData = {
            student: { id: parseInt(studentIdInput.value) },
            course: { id: parseInt(courseIdInput.value) },
            attendanceDate: attendanceDateInput.value,
            status: statusInput.value
        };

        if (isEditMode) {
            const id = attendanceIdInput.value;
            fetch(`/api/attendances/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(attendanceData)
            })
            .then(response => {
                if (response.ok) {
                    attendanceFormModal.style.display = 'none';
                    fetchAttendances();
                } else {
                    alert('Failed to update attendance record.');
                }
            })
            .catch(error => console.error('Error updating attendance:', error));
        } else {
            fetch('/api/attendances', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(attendanceData)
            })
            .then(response => {
                if (response.ok) {
                    attendanceFormModal.style.display = 'none';
                    fetchAttendances();
                } else {
                    alert('Failed to create attendance record.');
                }
            })
            .catch(error => console.error('Error creating attendance:', error));
        }
    });

    // Initial fetch
    fetchAttendances();
});
