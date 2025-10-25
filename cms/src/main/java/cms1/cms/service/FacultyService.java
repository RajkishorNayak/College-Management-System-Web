package cms1.cms.service;

import cms1.cms.entity.Faculty;
import cms1.cms.repository.FacultyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FacultyService {

    private final FacultyRepository facultyRepository;

    @Autowired
    public FacultyService(FacultyRepository facultyRepository) {
        this.facultyRepository = facultyRepository;
    }

    public List<Faculty> getAllFaculties() {
        return facultyRepository.findAll();
    }

    public Optional<Faculty> getFacultyById(Long id) {
        return facultyRepository.findById(id);
    }

    public Faculty createFaculty(Faculty faculty) {
        return facultyRepository.save(faculty);
    }

    public Optional<Faculty> updateFaculty(Long id, Faculty updatedFaculty) {
        return facultyRepository.findById(id).map(faculty -> {
            faculty.setUser(updatedFaculty.getUser());
            faculty.setFacultyId(updatedFaculty.getFacultyId());
            faculty.setDepartment(updatedFaculty.getDepartment());
            faculty.setDesignation(updatedFaculty.getDesignation());
            faculty.setJoiningDate(updatedFaculty.getJoiningDate());
            faculty.setQualification(updatedFaculty.getQualification());
            faculty.setSpecialization(updatedFaculty.getSpecialization());
            return facultyRepository.save(faculty);
        });
    }

    public boolean deleteFaculty(Long id) {
        return facultyRepository.findById(id).map(faculty -> {
            facultyRepository.delete(faculty);
            return true;
        }).orElse(false);
    }
}
