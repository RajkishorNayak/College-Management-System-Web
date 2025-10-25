package cms1.cms.repository;

import cms1.cms.entity.Grade;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface GradeRepository extends JpaRepository<Grade, Long> {
    
    List<Grade> findByStudentId(Long studentId);
    
    List<Grade> findByExamId(Long examId);
    
    Optional<Grade> findByStudentIdAndExamId(Long studentId, Long examId);
    
    List<Grade> findByLetterGrade(String letterGrade);
    
    @Query("SELECT g FROM Grade g JOIN g.exam e WHERE e.course.id = :courseId")
    List<Grade> findByCourseId(@Param("courseId") Long courseId);
    
    @Query("SELECT g FROM Grade g WHERE g.student.id = :studentId AND g.exam.course.id = :courseId")
    List<Grade> findByStudentIdAndCourseId(@Param("studentId") Long studentId, @Param("courseId") Long courseId);
    
    @Query("SELECT AVG(g.gradePoint) FROM Grade g WHERE g.student.id = :studentId")
    Double findAverageGradePointByStudentId(@Param("studentId") Long studentId);
    
    @Query("SELECT AVG(g.gradePoint) FROM Grade g WHERE g.student.id = :studentId AND g.exam.course.id = :courseId")
    Double findAverageGradePointByStudentIdAndCourseId(@Param("studentId") Long studentId, @Param("courseId") Long courseId);
    
    @Query("SELECT g FROM Grade g WHERE g.marksObtained >= :minMarks AND g.marksObtained <= :maxMarks")
    List<Grade> findByMarksObtainedBetween(@Param("minMarks") Double minMarks, @Param("maxMarks") Double maxMarks);
    
    @Query("SELECT COUNT(g) FROM Grade g WHERE g.exam.id = :examId AND g.letterGrade = :letterGrade")
    Long countByExamIdAndLetterGrade(@Param("examId") Long examId, @Param("letterGrade") String letterGrade);
    
    @Query("SELECT g FROM Grade g JOIN g.exam e WHERE e.course.department = :department")
    List<Grade> findByDepartment(@Param("department") String department);
}