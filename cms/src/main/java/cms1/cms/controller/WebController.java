package cms1.cms.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class WebController {
    
    @GetMapping("/")
    public String index() {
        return "index";
    }
    
    @GetMapping("/login")
    public String login() {
        return "login";
    }
    
    @GetMapping("/register")
    public String register() {
        return "register";
    }
    
    @GetMapping("/dashboard")
    public String dashboard() {
        return "dashboard";
    }
    
    @GetMapping("/student/dashboard")
    public String studentDashboard() {
        return "student/dashboard";
    }
    
    @GetMapping("/faculty/dashboard")
    public String facultyDashboard() {
        return "faculty/dashboard";
    }
    
    @GetMapping("/admin/dashboard")
    public String adminDashboard() {
        return "admin/dashboard";
    }
    
    @GetMapping("/courses")
    public String courses() {
        return "courses";
    }
    
    @GetMapping("/attendance")
    public String attendance() {
        return "attendance";
    }
    
    @GetMapping("/grades")
    public String grades() {
        return "grades";
    }
    
    @GetMapping("/fees")
    public String fees() {
        return "fees";
    }
    
    @GetMapping("/exams")
    public String exams() {
        return "exams";
    }

    @GetMapping("/admin/users")
    public String userList() {
        return "admin/user-list";
    }

    @GetMapping("/admin/users/add")
    public String addUser() {
        return "admin/user-form";
    }

    @GetMapping("/admin/users/edit/{id}")
    public String editUser() {
        return "admin/user-form";
    }

    @GetMapping("/admin/fees")
    public String feeList() {
        return "admin/fee-list";
    }

    @GetMapping("/admin/fees/add")
    public String addFee() {
        return "admin/fee-form";
    }

    @GetMapping("/admin/fees/edit/{id}")
    public String editFee() {
        return "admin/fee-form";
    }

    @GetMapping("/enrollment")
    public String enrollment() {
        return "enrollment";
    }

    @GetMapping("/faculty")
    public String faculty() {
        return "faculty";
    }

    @GetMapping("/grade")
    public String grade() {
        return "grade";
    }

    @GetMapping("/student")
    public String student() {
        return "student";
    }

    @GetMapping("/student/grades")
    public String studentGrades() {
        return "grade";
    }

    @GetMapping("/student/fees")
    public String studentFees() {
        return "admin/fee-list";
    }

    @GetMapping("/student/courses")
    public String studentCourses() {
        return "student/courses";
    }

    @GetMapping("/student/attendance")
    public String studentAttendance() {
        return "student/attendance";
    }
}
