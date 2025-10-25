package cms1.cms.repository;

import cms1.cms.entity.Exam;
import cms1.cms.entity.Exam.ExamType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ExamRepository extends JpaRepository<Exam, Long> {
    
    List<Exam> findByCourseId(Long courseId);
    
    List<Exam> findByExamType(ExamType examType);
    
    List<Exam> findByExamDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT e FROM Exam e WHERE e.course.id = :courseId AND e.examType = :examType")
    List<Exam> findByCourseIdAndExamType(@Param("courseId") Long courseId, @Param("examType") ExamType examType);
    
    @Query("SELECT e FROM Exam e WHERE e.examName LIKE %:name%")
    List<Exam> findByExamNameContaining(@Param("name") String name);
    
    @Query("SELECT e FROM Exam e WHERE e.examDate >= :currentDate ORDER BY e.examDate ASC")
    List<Exam> findUpcomingExams(@Param("currentDate") LocalDateTime currentDate);
    
    @Query("SELECT e FROM Exam e WHERE e.course.id = :courseId AND e.examDate >= :currentDate ORDER BY e.examDate ASC")
    List<Exam> findUpcomingExamsByCourse(@Param("courseId") Long courseId, @Param("currentDate") LocalDateTime currentDate);
    
    @Query("SELECT e FROM Exam e JOIN e.course c WHERE c.department = :department")
    List<Exam> findByDepartment(@Param("department") String department);
    
    @Query("SELECT e FROM Exam e WHERE e.venue LIKE %:venue%")
    List<Exam> findByVenueContaining(@Param("venue") String venue);
}