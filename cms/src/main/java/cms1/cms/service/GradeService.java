package cms1.cms.service;

import cms1.cms.entity.Grade;
import cms1.cms.repository.GradeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class GradeService {

    private final GradeRepository gradeRepository;

    @Autowired
    public GradeService(GradeRepository gradeRepository) {
        this.gradeRepository = gradeRepository;
    }

    public List<Grade> getAllGrades() {
        return gradeRepository.findAll();
    }

    public Optional<Grade> getGradeById(Long id) {
        return gradeRepository.findById(id);
    }

    public Grade createGrade(Grade grade) {
        return gradeRepository.save(grade);
    }

    public Optional<Grade> updateGrade(Long id, Grade updatedGrade) {
        return gradeRepository.findById(id).map(grade -> {
            grade.setStudent(updatedGrade.getStudent());
            grade.setExam(updatedGrade.getExam());
            grade.setMarksObtained(updatedGrade.getMarksObtained());
            grade.setLetterGrade(updatedGrade.getLetterGrade());
            grade.setGradePoint(updatedGrade.getGradePoint());
            grade.setRemarks(updatedGrade.getRemarks());
            return gradeRepository.save(grade);
        });
    }

    public boolean deleteGrade(Long id) {
        return gradeRepository.findById(id).map(grade -> {
            gradeRepository.delete(grade);
            return true;
        }).orElse(false);
    }
}
