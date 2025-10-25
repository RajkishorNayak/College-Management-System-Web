package cms1.cms.service;

import cms1.cms.entity.Attendance;
import cms1.cms.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;

    @Autowired
    public AttendanceService(AttendanceRepository attendanceRepository) {
        this.attendanceRepository = attendanceRepository;
    }

    public List<Attendance> getAllAttendances() {
        return attendanceRepository.findAll();
    }

    public Optional<Attendance> getAttendanceById(Long id) {
        return attendanceRepository.findById(id);
    }

    public Attendance createAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }

    public Optional<Attendance> updateAttendance(Long id, Attendance updatedAttendance) {
        return attendanceRepository.findById(id).map(attendance -> {
            attendance.setStudent(updatedAttendance.getStudent());
            attendance.setCourse(updatedAttendance.getCourse());
            attendance.setAttendanceDate(updatedAttendance.getAttendanceDate());
            attendance.setStatus(updatedAttendance.getStatus());
            return attendanceRepository.save(attendance);
        });
    }

    public boolean deleteAttendance(Long id) {
        return attendanceRepository.findById(id).map(attendance -> {
            attendanceRepository.delete(attendance);
            return true;
        }).orElse(false);
    }
}
