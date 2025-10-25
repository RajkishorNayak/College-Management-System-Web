document.addEventListener('DOMContentLoaded', () => {
    const gradeTableBody = document.querySelector('#gradeTable tbody');
    const addGradeBtn = document.getElementById('addGradeBtn');
    const gradeFormModal = document.getElementById('gradeFormModal');
    const gradeForm = document.getElementById('gradeForm');
    const formTitle = document.getElementById('formTitle');
    const gradeIdInput = document.getElementById('gradeId');
    const studentIdInput = document.getElementById('studentId');
    const examIdInput = document.getElementById('examId');
    const marksObtainedInput = document.getElementById('marksObtained');
    const letterGradeInput = document.getElementById('letterGrade');
    const gradePointInput = document.getElementById('gradePoint');
    const remarksInput = document.getElementById('remarks');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    let isEditMode = false;

    function fetchGrades() {
        fetch('/api/grades')
            .then(response => response.json())
            .then(data => {
                gradeTableBody.innerHTML = '';
                data.forEach(grade => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${grade.id}</td>
                        <td>${grade.student ? grade.student.id : ''}</td>
                        <td>${grade.exam ? grade.exam.id : ''}</td>
                        <td>${grade.marksObtained}</td>
                        <td>${grade.letterGrade || ''}</td>
                        <td>${grade.gradePoint || ''}</td>
                        <td>${grade.remarks || ''}</td>
                        <td>
                            <button class="editBtn" data-id="${grade.id}">Edit</button>
                            <button class="deleteBtn" data-id="${grade.id}">Delete</button>
                        </td>
                    `;
                    gradeTableBody.appendChild(tr);
                });
                attachEventListeners();
            })
            .catch(error => console.error('Error fetching grades:', error));
    }

    function attachEventListeners() {
        document.querySelectorAll('.editBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                editGrade(id);
            });
        });

        document.querySelectorAll('.deleteBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                deleteGrade(id);
            });
        });
    }

    function editGrade(id) {
        fetch(`/api/grades/${id}`)
            .then(response => response.json())
            .then(grade => {
                isEditMode = true;
                formTitle.textContent = 'Edit Grade';
                gradeIdInput.value = grade.id;
                studentIdInput.value = grade.student ? grade.student.id : '';
                examIdInput.value = grade.exam ? grade.exam.id : '';
                marksObtainedInput.value = grade.marksObtained;
                letterGradeInput.value = grade.letterGrade || '';
                gradePointInput.value = grade.gradePoint || '';
                remarksInput.value = grade.remarks || '';
                gradeFormModal.style.display = 'block';
            })
            .catch(error => console.error('Error fetching grade:', error));
    }

    function deleteGrade(id) {
        if (confirm('Are you sure you want to delete this grade?')) {
            fetch(`/api/grades/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (response.ok) {
                    fetchGrades();
                } else {
                    alert('Failed to delete grade.');
                }
            })
            .catch(error => console.error('Error deleting grade:', error));
        }
    }

    addGradeBtn.addEventListener('click', () => {
        isEditMode = false;
        formTitle.textContent = 'Add Grade';
        gradeForm.reset();
        gradeIdInput.value = '';
        letterGradeInput.value = '';
        gradePointInput.value = '';
        gradeFormModal.style.display = 'block';
    });

    cancelBtn.addEventListener('click', () => {
        gradeFormModal.style.display = 'none';
    });

    marksObtainedInput.addEventListener('input', () => {
        // Optionally, calculate letter grade and grade point on input if needed
    });

    gradeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const gradeData = {
            student: { id: parseInt(studentIdInput.value) },
            exam: { id: parseInt(examIdInput.value) },
            marksObtained: parseFloat(marksObtainedInput.value),
            letterGrade: letterGradeInput.value,
            gradePoint: parseFloat(gradePointInput.value) || null,
            remarks: remarksInput.value
        };

        if (isEditMode) {
            const id = gradeIdInput.value;
            fetch(`/api/grades/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(gradeData)
            })
            .then(response => {
                if (response.ok) {
                    gradeFormModal.style.display = 'none';
                    fetchGrades();
                } else {
                    alert('Failed to update grade.');
                }
            })
            .catch(error => console.error('Error updating grade:', error));
        } else {
            fetch('/api/grades', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(gradeData)
            })
            .then(response => {
                if (response.ok) {
                    gradeFormModal.style.display = 'none';
                    fetchGrades();
                } else {
                    alert('Failed to create grade.');
                }
            })
            .catch(error => console.error('Error creating grade:', error));
        }
    });

    // Initial fetch
    fetchGrades();
});
