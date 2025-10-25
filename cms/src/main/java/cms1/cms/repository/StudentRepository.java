package cms1.cms.repository;

import cms1.cms.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    
    Optional<Student> findByStudentId(String studentId);
    
    Optional<Student> findByUserId(Long userId);
    
    List<Student> findByDepartment(String department);
    
    List<Student> findBySemester(Integer semester);
    
    List<Student> findByYear(Integer year);
    
    List<Student> findByDepartmentAndSemester(String department, Integer semester);
    
    @Query("SELECT s FROM Student s WHERE s.department = :department AND s.semester = :semester AND s.year = :year")
    List<Student> findByDepartmentAndSemesterAndYear(@Param("department") String department, 
                                                     @Param("semester") Integer semester, 
                                                     @Param("year") Integer year);
    
    @Query("SELECT s FROM Student s JOIN s.user u WHERE u.firstName LIKE %:name% OR u.lastName LIKE %:name% OR s.studentId LIKE %:name%")
    List<Student> findByNameOrStudentIdContaining(@Param("name") String name);
    
    Boolean existsByStudentId(String studentId);
}