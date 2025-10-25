package cms1.cms.service;

import cms1.cms.entity.Student;
import cms1.cms.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    @Autowired
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    public Optional<Student> updateStudent(Long id, Student updatedStudent) {
        return studentRepository.findById(id).map(student -> {
            student.setUser(updatedStudent.getUser());
            student.setStudentId(updatedStudent.getStudentId());
            student.setDateOfBirth(updatedStudent.getDateOfBirth());
            student.setAddress(updatedStudent.getAddress());
            student.setDepartment(updatedStudent.getDepartment());
            student.setSemester(updatedStudent.getSemester());
            student.setYear(updatedStudent.getYear());
            student.setGuardianName(updatedStudent.getGuardianName());
            student.setGuardianPhone(updatedStudent.getGuardianPhone());
            return studentRepository.save(student);
        });
    }

    public boolean deleteStudent(Long id) {
        return studentRepository.findById(id).map(student -> {
            studentRepository.delete(student);
            return true;
        }).orElse(false);
    }
}
