package cms1.cms.repository;

import cms1.cms.entity.Faculty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FacultyRepository extends JpaRepository<Faculty, Long> {
    
    Optional<Faculty> findByFacultyId(String facultyId);
    
    Optional<Faculty> findByUserId(Long userId);
    
    List<Faculty> findByDepartment(String department);
    
    List<Faculty> findByDesignation(String designation);
    
    List<Faculty> findByDepartmentAndDesignation(String department, String designation);
    
    @Query("SELECT f FROM Faculty f JOIN f.user u WHERE u.firstName LIKE %:name% OR u.lastName LIKE %:name% OR f.facultyId LIKE %:name%")
    List<Faculty> findByNameOrFacultyIdContaining(@Param("name") String name);
    
    Boolean existsByFacultyId(String facultyId);
    
    @Query("SELECT f FROM Faculty f WHERE f.specialization LIKE %:specialization%")
    List<Faculty> findBySpecializationContaining(@Param("specialization") String specialization);
}