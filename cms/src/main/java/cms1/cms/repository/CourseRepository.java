package cms1.cms.repository;

import cms1.cms.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    
    Optional<Course> findByCourseCode(String courseCode);
    
    List<Course> findByDepartment(String department);
    
    List<Course> findBySemester(Integer semester);
    
    List<Course> findByDepartmentAndSemester(String department, Integer semester);
    
    List<Course> findByFacultyId(Long facultyId);
    
    @Query("SELECT c FROM Course c WHERE c.courseName LIKE %:name% OR c.courseCode LIKE %:name%")
    List<Course> findByCourseNameOrCodeContaining(@Param("name") String name);
    
    Boolean existsByCourseCode(String courseCode);
    
    @Query("SELECT c FROM Course c WHERE c.credits >= :minCredits AND c.credits <= :maxCredits")
    List<Course> findByCreditsBetween(@Param("minCredits") Integer minCredits, @Param("maxCredits") Integer maxCredits);
    
    @Query("SELECT c FROM Course c JOIN c.faculty f WHERE f.department = :department")
    List<Course> findByFacultyDepartment(@Param("department") String department);
}