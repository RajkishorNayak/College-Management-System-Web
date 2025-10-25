document.addEventListener('DOMContentLoaded', () => {
    const courseTableBody = document.querySelector('#courseTable tbody');
    const addCourseBtn = document.getElementById('addCourseBtn');
    const courseFormModal = document.getElementById('courseFormModal');
    const courseForm = document.getElementById('courseForm');
    const formTitle = document.getElementById('formTitle');
    const courseIdInput = document.getElementById('courseId');
    const courseCodeInput = document.getElementById('courseCode');
    const courseNameInput = document.getElementById('courseName');
    const descriptionInput = document.getElementById('description');
    const creditsInput = document.getElementById('credits');
    const departmentInput = document.getElementById('department');
    const semesterInput = document.getElementById('semester');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    let isEditMode = false;

    function fetchCourses() {
        fetch('/api/courses')
            .then(response => response.json())
            .then(data => {
                courseTableBody.innerHTML = '';
                data.forEach(course => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${course.id}</td>
                        <td>${course.courseCode}</td>
                        <td>${course.courseName}</td>
                        <td>${course.description || ''}</td>
                        <td>${course.credits}</td>
                        <td>${course.department}</td>
                        <td>${course.semester}</td>
                        <td>
                            <button class="editBtn" data-id="${course.id}">Edit</button>
                            <button class="deleteBtn" data-id="${course.id}">Delete</button>
                        </td>
                    `;
                    courseTableBody.appendChild(tr);
                });
                attachEventListeners();
            })
            .catch(error => console.error('Error fetching courses:', error));
    }

    function attachEventListeners() {
        document.querySelectorAll('.editBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                editCourse(id);
            });
        });

        document.querySelectorAll('.deleteBtn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                deleteCourse(id);
            });
        });
    }

    function editCourse(id) {
        fetch(`/api/courses/${id}`)
            .then(response => response.json())
            .then(course => {
                isEditMode = true;
                formTitle.textContent = 'Edit Course';
                courseIdInput.value = course.id;
                courseCodeInput.value = course.courseCode;
                courseNameInput.value = course.courseName;
                descriptionInput.value = course.description || '';
                creditsInput.value = course.credits;
                departmentInput.value = course.department;
                semesterInput.value = course.semester;
                courseFormModal.style.display = 'block';
            })
            .catch(error => console.error('Error fetching course:', error));
    }

    function deleteCourse(id) {
        if (confirm('Are you sure you want to delete this course?')) {
            fetch(`/api/courses/${id}`, {
                method: 'DELETE'
            })
            .then(response => {
                if (response.ok) {
                    fetchCourses();
                } else {
                    alert('Failed to delete course.');
                }
            })
            .catch(error => console.error('Error deleting course:', error));
        }
    }

    addCourseBtn.addEventListener('click', () => {
        isEditMode = false;
        formTitle.textContent = 'Add Course';
        courseForm.reset();
        courseIdInput.value = '';
        courseFormModal.style.display = 'block';
    });

    cancelBtn.addEventListener('click', () => {
        courseFormModal.style.display = 'none';
    });

    courseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const courseData = {
            courseCode: courseCodeInput.value,
            courseName: courseNameInput.value,
            description: descriptionInput.value,
            credits: parseInt(creditsInput.value),
            department: departmentInput.value,
            semester: parseInt(semesterInput.value)
        };

        if (isEditMode) {
            const id = courseIdInput.value;
            fetch(`/api/courses/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData)
            })
            .then(response => {
                if (response.ok) {
                    courseFormModal.style.display = 'none';
                    fetchCourses();
                } else {
                    alert('Failed to update course.');
                }
            })
            .catch(error => console.error('Error updating course:', error));
        } else {
            fetch('/api/courses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData)
            })
            .then(response => {
                if (response.ok) {
                    courseFormModal.style.display = 'none';
                    fetchCourses();
                } else {
                    alert('Failed to create course.');
                }
            })
            .catch(error => console.error('Error creating course:', error));
        }
    });

    // Initial fetch
    fetchCourses();
});
