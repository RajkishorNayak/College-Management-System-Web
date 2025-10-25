package cms1.cms.service;

import cms1.cms.entity.Exam;
import cms1.cms.repository.ExamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ExamService {

    private final ExamRepository examRepository;

    @Autowired
    public ExamService(ExamRepository examRepository) {
        this.examRepository = examRepository;
    }

    public List<Exam> getAllExams() {
        return examRepository.findAll();
    }

    public Optional<Exam> getExamById(Long id) {
        return examRepository.findById(id);
    }

    public Exam createExam(Exam exam) {
        return examRepository.save(exam);
    }

    public Optional<Exam> updateExam(Long id, Exam updatedExam) {
        return examRepository.findById(id).map(exam -> {
            exam.setCourse(updatedExam.getCourse());
            exam.setExamDate(updatedExam.getExamDate());
            exam.setExamType(updatedExam.getExamType());
            exam.setDuration(updatedExam.getDuration());
            exam.setTotalMarks(updatedExam.getTotalMarks());
            exam.setDescription(updatedExam.getDescription());
            exam.setVenue(updatedExam.getVenue());
            return examRepository.save(exam);
        });
    }

    public boolean deleteExam(Long id) {
        return examRepository.findById(id).map(exam -> {
            examRepository.delete(exam);
            return true;
        }).orElse(false);
    }
}
