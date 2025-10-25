package cms1.cms.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Entity
@Table(name = "grades")
public class Grade {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id")
    @NotNull
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "exam_id")
    @NotNull
    private Exam exam;

    @NotNull
    private Double marksObtained;

    private String letterGrade;
    private Double gradePoint;
    private String remarks;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Constructors
    public Grade() {}

    public Grade(Student student, Exam exam, Double marksObtained) {
        this.student = student;
        this.exam = exam;
        this.marksObtained = marksObtained;
        calculateGrade();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }

    public Exam getExam() { return exam; }
    public void setExam(Exam exam) { this.exam = exam; }

    public Double getMarksObtained() { return marksObtained; }
    public void setMarksObtained(Double marksObtained) { 
        this.marksObtained = marksObtained;
        calculateGrade();
    }

    public String getLetterGrade() { return letterGrade; }
    public void setLetterGrade(String letterGrade) { this.letterGrade = letterGrade; }

    public Double getGradePoint() { return gradePoint; }
    public void setGradePoint(Double gradePoint) { this.gradePoint = gradePoint; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        calculateGrade();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
        calculateGrade();
    }

    private void calculateGrade() {
        if (exam != null && marksObtained != null) {
            double percentage = (marksObtained / exam.getTotalMarks()) * 100;
            
            if (percentage >= 90) {
                letterGrade = "A+";
                gradePoint = 4.0;
            } else if (percentage >= 85) {
                letterGrade = "A";
                gradePoint = 3.7;
            } else if (percentage >= 80) {
                letterGrade = "A-";
                gradePoint = 3.3;
            } else if (percentage >= 75) {
                letterGrade = "B+";
                gradePoint = 3.0;
            } else if (percentage >= 70) {
                letterGrade = "B";
                gradePoint = 2.7;
            } else if (percentage >= 65) {
                letterGrade = "B-";
                gradePoint = 2.3;
            } else if (percentage >= 60) {
                letterGrade = "C+";
                gradePoint = 2.0;
            } else if (percentage >= 55) {
                letterGrade = "C";
                gradePoint = 1.7;
            } else if (percentage >= 50) {
                letterGrade = "C-";
                gradePoint = 1.3;
            } else {
                letterGrade = "F";
                gradePoint = 0.0;
            }
        }
    }

    public double getPercentage() {
        if (exam != null && marksObtained != null) {
            return (marksObtained / exam.getTotalMarks()) * 100;
        }
        return 0.0;
    }
}