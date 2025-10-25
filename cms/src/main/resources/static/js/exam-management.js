document.addEventListener('DOMContentLoaded', () => {
    const examTableBody = document.querySelector('#examTable tbody');
    const addExamBtn = document.getElementById('addExamBtn');
    const examFormModal = document.getElementById('examFormModal');
    const examForm = document.getElementById('examForm');
    const formTitle = document.getElementById('formTitle');
    const examIdInput = document.getElementById('examId');
    const examNameInput = document.getElementById('examName');
    const courseIdInput = document.getElementById('courseId');
    const examDateInput = document.getElementById('examDate');
    const durationInput = document.getElementById('duration');
    const totalMarksInput = document.getElementById('totalMarks');
    const examTypeInput = document.getElementById('examType');
    const descriptionInput = document.getElementById('description');
    const venueInput = document.getElementById('venue');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    let isEditMode = false;

    function fetchExams() {
        fetch('/api/exams')
            .then(response => response.json())
            .then(data => {
                examTableBody.innerHTML = '';
                data.forEach(exam => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${exam.id}</td>
                        <td>${exam.examName}</td>
                        <td>${exam.course ? exam.course.id : ''}</td>
                        <td>${exam.examDate}</td>
                        <td>${exam.duration}</td>
                        <td>${exam.totalMarks}</td>
                        <td>${exam.examType}</td>
                        <td>${exam.description || ''}</td>
                        <td>${exam.venue || ''}</td>
                        <td>
                            <button class="editBtn" data-id="${exam.id}">Edit</button>
                            <button class="deleteBtn" data-id="${exam.id}">Delete</button>
                        </td>
                    `;
                    examTableBody.appendChild(tr);
                });
                attachEventListeners();
            })
            .catch(error => console.error('Error fetching exams:', error));
    }

    function attachEventListeners() {
        document.querySelectorAll('.editBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                editExam(id);
            });
        });

        document.querySelectorAll('.deleteBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                deleteExam(id);
            });
        });
    }

    function editExam(id) {
        fetch(`/api/exams/${id}`)
            .then(response => response.json())
            .then(exam => {
                isEditMode = true;
                formTitle.textContent = 'Edit Exam';
                examIdInput.value = exam.id;
                examNameInput.value = exam.examName;
                courseIdInput.value = exam.course ? exam.course.id : '';
                examDateInput.value = exam.examDate;
                durationInput.value = exam.duration;
                totalMarksInput.value = exam.totalMarks;
                examTypeInput.value = exam.examType;
                descriptionInput.value = exam.description || '';
                venueInput.value = exam.venue || '';
                examFormModal.style.display = 'block';
            })
            .catch(error => console.error('Error fetching exam:', error));
    }

    function deleteExam(id) {
        if (confirm('Are you sure you want to delete this exam?')) {
            fetch(`/api/exams/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (response.ok) {
                    fetchExams();
                } else {
                    alert('Failed to delete exam.');
                }
            })
            .catch(error => console.error('Error deleting exam:', error));
        }
    }

    addExamBtn.addEventListener('click', () => {
        isEditMode = false;
        formTitle.textContent = 'Add Exam';
        examForm.reset();
        examIdInput.value = '';
        examFormModal.style.display = 'block';
    });

    cancelBtn.addEventListener('click', () => {
        examFormModal.style.display = 'none';
    });

    examForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const examData = {
            examName: examNameInput.value,
            course: { id: parseInt(courseIdInput.value) },
            examDate: examDateInput.value,
            duration: parseInt(durationInput.value),
            totalMarks: parseInt(totalMarksInput.value),
            examType: examTypeInput.value,
            description: descriptionInput.value,
            venue: venueInput.value
        };

        if (isEditMode) {
            const id = examIdInput.value;
            fetch(`/api/exams/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(examData)
            })
            .then(response => {
                if (response.ok) {
                    examFormModal.style.display = 'none';
                    fetchExams();
                } else {
                    alert('Failed to update exam.');
                }
            })
            .catch(error => console.error('Error updating exam:', error));
        } else {
            fetch('/api/exams', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(examData)
            })
            .then(response => {
                if (response.ok) {
                    examFormModal.style.display = 'none';
                    fetchExams();
                } else {
                    alert('Failed to create exam.');
                }
            })
            .catch(error => console.error('Error creating exam:', error));
        }
    });

    // Initial fetch
    fetchExams();
});
