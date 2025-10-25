package cms1.cms.service;

import cms1.cms.entity.*;
import cms1.cms.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
public class DataInitializationService implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private FacultyRepository facultyRepository;
    
    @Autowired
    private CourseRepository courseRepository;
    
    @Autowired
    private EnrollmentRepository enrollmentRepository;
    
    @Autowired
    private AttendanceRepository attendanceRepository;
    
    @Autowired
    private ExamRepository examRepository;
    
    @Autowired
    private GradeRepository gradeRepository;
    
    @Autowired
    private FeeRecordRepository feeRecordRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            initializeData();
        }
    }

    private void initializeData() {
        System.out.println("Initializing sample data...");
        
        // Create Admin User
        User admin = new User("admin", "admin@college.edu", 
                             passwordEncoder.encode("admin123"), 
                             "System", "Administrator", User.Role.ADMIN);
        admin.setPhoneNumber("1234567890");
        userRepository.save(admin);
        
        // Create Faculty Users
        User facultyUser1 = new User("prof.smith", "smith@college.edu", 
                                   passwordEncoder.encode("faculty123"), 
                                   "John", "Smith", User.Role.FACULTY);
        facultyUser1.setPhoneNumber("1234567891");
        userRepository.save(facultyUser1);
        
        User facultyUser2 = new User("prof.johnson", "johnson@college.edu", 
                                   passwordEncoder.encode("faculty123"), 
                                   "Sarah", "Johnson", User.Role.FACULTY);
        facultyUser2.setPhoneNumber("1234567892");
        userRepository.save(facultyUser2);
        
        // Create Student Users
        User studentUser1 = new User("john.doe", "john.doe@student.college.edu", 
                                   passwordEncoder.encode("student123"), 
                                   "John", "Doe", User.Role.STUDENT);
        studentUser1.setPhoneNumber("1234567893");
        userRepository.save(studentUser1);
        
        User studentUser2 = new User("jane.smith", "jane.smith@student.college.edu", 
                                   passwordEncoder.encode("student123"), 
                                   "Jane", "Smith", User.Role.STUDENT);
        studentUser2.setPhoneNumber("1234567894");
        userRepository.save(studentUser2);
        
        User studentUser3 = new User("mike.wilson", "mike.wilson@student.college.edu", 
                                   passwordEncoder.encode("student123"), 
                                   "Mike", "Wilson", User.Role.STUDENT);
        studentUser3.setPhoneNumber("1234567895");
        userRepository.save(studentUser3);
        
        // Create Faculty Records
        Faculty faculty1 = new Faculty(facultyUser1, "FAC001", "Computer Science", 
                                     "Professor", LocalDate.of(2015, 8, 15));
        faculty1.setQualification("Ph.D. in Computer Science");
        faculty1.setSpecialization("Data Structures and Algorithms");
        facultyRepository.save(faculty1);
        
        Faculty faculty2 = new Faculty(facultyUser2, "FAC002", "Mathematics", 
                                     "Associate Professor", LocalDate.of(2018, 1, 10));
        faculty2.setQualification("Ph.D. in Mathematics");
        faculty2.setSpecialization("Calculus and Linear Algebra");
        facultyRepository.save(faculty2);
        
        // Create Student Records
        Student student1 = new Student(studentUser1, "STU001", LocalDate.of(2002, 5, 15), 
                                     "Computer Science", 3, 2024);
        student1.setAddress("123 Main St, City, State");
        student1.setGuardianName("Robert Doe");
        student1.setGuardianPhone("9876543210");
        studentRepository.save(student1);
        
        Student student2 = new Student(studentUser2, "STU002", LocalDate.of(2003, 8, 22), 
                                     "Computer Science", 3, 2024);
        student2.setAddress("456 Oak Ave, City, State");
        student2.setGuardianName("David Smith");
        student2.setGuardianPhone("9876543211");
        studentRepository.save(student2);
        
        Student student3 = new Student(studentUser3, "STU003", LocalDate.of(2002, 12, 10), 
                                     "Mathematics", 2, 2024);
        student3.setAddress("789 Pine St, City, State");
        student3.setGuardianName("James Wilson");
        student3.setGuardianPhone("9876543212");
        studentRepository.save(student3);
        
        // Create Courses
        Course course1 = new Course("CS101", "Introduction to Programming", 
                                  "Basic programming concepts using Java", 3, 
                                  "Computer Science", 1);
        course1.setFaculty(faculty1);
        courseRepository.save(course1);
        
        Course course2 = new Course("CS201", "Data Structures", 
                                  "Advanced data structures and algorithms", 4, 
                                  "Computer Science", 3);
        course2.setFaculty(faculty1);
        courseRepository.save(course2);
        
        Course course3 = new Course("MATH101", "Calculus I", 
                                  "Differential and integral calculus", 4, 
                                  "Mathematics", 1);
        course3.setFaculty(faculty2);
        courseRepository.save(course3);
        
        Course course4 = new Course("MATH201", "Linear Algebra", 
                                  "Vectors, matrices, and linear transformations", 3, 
                                  "Mathematics", 2);
        course4.setFaculty(faculty2);
        courseRepository.save(course4);
        
        // Create Enrollments
        Enrollment enrollment1 = new Enrollment(student1, course2, LocalDateTime.now(), 
                                              Enrollment.EnrollmentStatus.ACTIVE, "2024-25");
        enrollmentRepository.save(enrollment1);
        
        Enrollment enrollment2 = new Enrollment(student2, course2, LocalDateTime.now(), 
                                              Enrollment.EnrollmentStatus.ACTIVE, "2024-25");
        enrollmentRepository.save(enrollment2);
        
        Enrollment enrollment3 = new Enrollment(student3, course4, LocalDateTime.now(), 
                                              Enrollment.EnrollmentStatus.ACTIVE, "2024-25");
        enrollmentRepository.save(enrollment3);
        
        // Create Attendance Records
        LocalDate today = LocalDate.now();
        for (int i = 0; i < 10; i++) {
            LocalDate attendanceDate = today.minusDays(i);
            
            Attendance att1 = new Attendance(student1, course2, attendanceDate, 
                                           i % 4 == 0 ? Attendance.AttendanceStatus.ABSENT : Attendance.AttendanceStatus.PRESENT);
            attendanceRepository.save(att1);
            
            Attendance att2 = new Attendance(student2, course2, attendanceDate, 
                                           i % 5 == 0 ? Attendance.AttendanceStatus.LATE : Attendance.AttendanceStatus.PRESENT);
            attendanceRepository.save(att2);
            
            Attendance att3 = new Attendance(student3, course4, attendanceDate, 
                                           Attendance.AttendanceStatus.PRESENT);
            attendanceRepository.save(att3);
        }
        
        // Create Exams
        Exam exam1 = new Exam("Midterm Exam", course2, LocalDateTime.now().plusDays(7), 
                            120, 100, Exam.ExamType.MIDTERM);
        exam1.setDescription("Midterm examination covering chapters 1-5");
        exam1.setVenue("Room 101");
        examRepository.save(exam1);
        
        Exam exam2 = new Exam("Quiz 1", course2, LocalDateTime.now().minusDays(15), 
                            30, 25, Exam.ExamType.QUIZ);
        exam2.setDescription("Quiz on basic data structures");
        exam2.setVenue("Room 101");
        examRepository.save(exam2);
        
        Exam exam3 = new Exam("Final Exam", course4, LocalDateTime.now().plusDays(30), 
                            180, 150, Exam.ExamType.FINAL);
        exam3.setDescription("Comprehensive final examination");
        exam3.setVenue("Room 201");
        examRepository.save(exam3);
        
        // Create Grades
        Grade grade1 = new Grade(student1, exam2, 22.0);
        gradeRepository.save(grade1);
        
        Grade grade2 = new Grade(student2, exam2, 20.0);
        gradeRepository.save(grade2);
        
        // Create Fee Records
        FeeRecord fee1 = new FeeRecord(student1, "Tuition Fee", new BigDecimal("5000.00"), 
                                     LocalDate.now().plusDays(30), "2024-25", 3);
        fee1.setStatus(FeeRecord.PaymentStatus.PENDING);
        feeRecordRepository.save(fee1);
        
        FeeRecord fee2 = new FeeRecord(student1, "Library Fee", new BigDecimal("200.00"), 
                                     LocalDate.now().minusDays(10), "2024-25", 3);
        fee2.setStatus(FeeRecord.PaymentStatus.PAID);
        fee2.setPaidDate(LocalDate.now().minusDays(5));
        fee2.setPaymentMethod("Online");
        fee2.setTransactionId("TXN123456");
        feeRecordRepository.save(fee2);
        
        FeeRecord fee3 = new FeeRecord(student2, "Tuition Fee", new BigDecimal("5000.00"), 
                                     LocalDate.now().plusDays(30), "2024-25", 3);
        fee3.setStatus(FeeRecord.PaymentStatus.PENDING);
        feeRecordRepository.save(fee3);
        
        FeeRecord fee4 = new FeeRecord(student3, "Tuition Fee", new BigDecimal("4500.00"), 
                                     LocalDate.now().plusDays(25), "2024-25", 2);
        fee4.setStatus(FeeRecord.PaymentStatus.PENDING);
        feeRecordRepository.save(fee4);
        
        System.out.println("Sample data initialization completed!");
        System.out.println("Admin credentials: admin / admin123");
        System.out.println("Faculty credentials: prof.smith / faculty123, prof.johnson / faculty123");
        System.out.println("Student credentials: john.doe / student123, jane.smith / student123, mike.wilson / student123");
    }
}