# College Management System

A comprehensive web-based College Management System built with Spring Boot and MySQL that streamlines academic and administrative processes.

## Features

### 🎓 Core Modules
- **User Management** - Registration and login for students, faculty, and administrators with role-based access control
- **Student Module** - Student profile management, course enrollments, attendance tracking, and grade viewing
- **Faculty Module** - Class management, attendance marking, grade entry, and student performance tracking
- **Course Management** - Course creation, faculty assignment, and enrollment management
- **Attendance Tracking** - Digital attendance management with real-time tracking and reporting
- **Examination Module** - Exam scheduling, result management, and transcript generation
- **Fee Management** - Fee tracking, payment processing, and financial reporting

### 🔧 Technical Features
- **Authentication & Authorization** - JWT-based security with role-based access
- **RESTful APIs** - Comprehensive REST API for all operations
- **Responsive Design** - Mobile-friendly interface using Bootstrap
- **Database Integration** - MySQL database with JPA/Hibernate
- **Real-time Updates** - Dynamic content loading with JavaScript

## Technology Stack

- **Backend**: Spring Boot 3.5.4, Spring Security, Spring Data JPA
- **Frontend**: HTML5, CSS3, JavaScript, Bootstrap 5.1.3
- **Database**: MySQL 8.0+
- **Authentication**: JWT (JSON Web Tokens)
- **Build Tool**: Maven
- **Java Version**: 21

## Prerequisites

Before running the application, ensure you have the following installed:

- **Java 21** or higher
- **MySQL 8.0** or higher
- **Maven 3.6** or higher
- **Git** (for cloning the repository)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd collegemanagement/cms
```

### 2. Database Setup

#### Create MySQL Database
```sql
CREATE DATABASE college_management_db;
CREATE USER 'cms_user'@'localhost' IDENTIFIED BY 'cms_password';
GRANT ALL PRIVILEGES ON college_management_db.* TO 'cms_user'@'localhost';
FLUSH PRIVILEGES;
```

#### Update Database Configuration
Edit `src/main/resources/application.properties`:
```properties
# Update these values according to your MySQL setup
spring.datasource.url=jdbc:mysql://localhost:3306/college_management_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=cms_user
spring.datasource.password=cms_password
```

### 3. Build and Run the Application

#### Using Maven
```bash
# Clean and compile
mvn clean compile

# Run the application
mvn spring-boot:run
```

#### Using Java
```bash
# Build the JAR file
mvn clean package

# Run the JAR file
java -jar target/cms-0.0.1-SNAPSHOT.jar
```

### 4. Access the Application

Once the application starts successfully:
- **Application URL**: http://localhost:8080
- **API Base URL**: http://localhost:8080/api

## Default User Accounts

The application comes with pre-configured sample data:

### Administrator
- **Username**: `admin`
- **Password**: `admin123`
- **Role**: Admin
- **Access**: Full system access

### Faculty Members
- **Username**: `prof.smith` | **Password**: `faculty123`
- **Username**: `prof.johnson` | **Password**: `faculty123`
- **Role**: Faculty
- **Access**: Course management, attendance, grading

### Students
- **Username**: `john.doe` | **Password**: `student123`
- **Username**: `jane.smith` | **Password**: `student123`
- **Username**: `mike.wilson` | **Password**: `student123`
- **Role**: Student
- **Access**: View courses, attendance, grades, fees

## API Documentation

### Authentication Endpoints
```
POST /api/auth/signin     - User login
POST /api/auth/signup     - User registration
GET  /api/auth/validate   - Token validation
```

### User Management
```
GET    /api/users         - Get all users (Admin only)
GET    /api/users/{id}    - Get user by ID
PUT    /api/users/{id}    - Update user
DELETE /api/users/{id}    - Delete user (Admin only)
```

### Student Management
```
GET    /api/students      - Get all students
GET    /api/students/{id} - Get student by ID
POST   /api/students      - Create new student
PUT    /api/students/{id} - Update student
DELETE /api/students/{id} - Delete student
```

### Course Management
```
GET    /api/courses       - Get all courses
GET    /api/courses/{id}  - Get course by ID
POST   /api/courses       - Create new course
PUT    /api/courses/{id}  - Update course
DELETE /api/courses/{id}  - Delete course
```

### Attendance Management
```
GET    /api/attendance              - Get attendance records
POST   /api/attendance              - Mark attendance
GET    /api/attendance/student/{id} - Get student attendance
GET    /api/attendance/course/{id}  - Get course attendance
```

### Grade Management
```
GET    /api/grades                  - Get all grades
POST   /api/grades                  - Add grade
GET    /api/grades/student/{id}     - Get student grades
GET    /api/grades/course/{id}      - Get course grades
```

### Fee Management
```
GET    /api/fees                    - Get fee records
POST   /api/fees                    - Create fee record
GET    /api/fees/student/{id}       - Get student fees
PUT    /api/fees/{id}/pay           - Process payment
```

## Project Structure

```
cms/
├── src/main/java/cms1/cms/
│   ├── entity/              # JPA Entity classes
│   ├── repository/          # Data access layer
│   ├── service/             # Business logic layer
│   ├── controller/          # REST controllers
│   ├── config/              # Configuration classes
│   ├── dto/                 # Data transfer objects
│   └── util/                # Utility classes
├── src/main/resources/
│   ├── templates/           # Thymeleaf templates
│   ├── static/              # CSS, JS, images
│   └── application.properties
└── src/test/                # Test classes
```

## Usage Guide

### For Students
1. **Login** with your student credentials
2. **Dashboard** - View your academic overview
3. **Courses** - See enrolled courses and course details
4. **Attendance** - Check your attendance records
5. **Grades** - View your grades and GPA
6. **Fees** - Check fee status and payment history

### For Faculty
1. **Login** with your faculty credentials
2. **Dashboard** - View teaching overview
3. **Courses** - Manage assigned courses
4. **Attendance** - Mark student attendance
5. **Grades** - Enter and manage student grades
6. **Exams** - Schedule and manage examinations

### For Administrators
1. **Login** with admin credentials
2. **Dashboard** - System overview and statistics
3. **User Management** - Add/edit users and roles
4. **Course Management** - Create and manage courses
5. **Reports** - Generate various reports
6. **System Settings** - Configure system parameters

## Development

### Adding New Features
1. Create entity classes in `entity/` package
2. Add repository interfaces in `repository/` package
3. Implement business logic in `service/` package
4. Create REST controllers in `controller/` package
5. Add frontend templates in `templates/`
6. Update navigation and JavaScript as needed

### Database Schema
The application uses JPA/Hibernate for database management. The schema is automatically created based on entity classes. Key tables include:
- `users` - User accounts and authentication
- `students` - Student profiles and information
- `faculty` - Faculty profiles and information
- `courses` - Course definitions and details
- `enrollments` - Student course enrollments
- `attendance` - Attendance records
- `exams` - Examination schedules
- `grades` - Student grades and results
- `fee_records` - Fee management and payments

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify MySQL is running
   - Check database credentials in `application.properties`
   - Ensure database exists and user has proper permissions

2. **Port Already in Use**
   - Change server port in `application.properties`: `server.port=8081`
   - Or kill the process using port 8080

3. **JWT Token Issues**
   - Check JWT secret configuration
   - Verify token expiration settings
   - Clear browser localStorage if needed

4. **Build Failures**
   - Ensure Java 21 is installed and configured
   - Run `mvn clean install` to resolve dependencies
   - Check for any compilation errors

### Logs
Application logs are available in the console output. For production deployment, configure logging in `application.properties`:
```properties
logging.level.cms1.cms=DEBUG
logging.file.name=logs/cms.log
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

---

**College Management System** - Streamlining academic and administrative processes for educational institutions.