package cms1.cms.service;

import cms1.cms.entity.FeeRecord;
import cms1.cms.repository.FeeRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FeeService {

    private final FeeRecordRepository feeRecordRepository;

    @Autowired
    public FeeService(FeeRecordRepository feeRecordRepository) {
        this.feeRecordRepository = feeRecordRepository;
    }

    public List<FeeRecord> getAllFeeRecords() {
        return feeRecordRepository.findAll();
    }

    public Optional<FeeRecord> getFeeRecordById(Long id) {
        return feeRecordRepository.findById(id);
    }

    public FeeRecord createFeeRecord(FeeRecord feeRecord) {
        return feeRecordRepository.save(feeRecord);
    }

    public Optional<FeeRecord> updateFeeRecord(Long id, FeeRecord updatedFeeRecord) {
        return feeRecordRepository.findById(id).map(feeRecord -> {
            feeRecord.setStudent(updatedFeeRecord.getStudent());
            feeRecord.setFeeType(updatedFeeRecord.getFeeType());
            feeRecord.setAmount(updatedFeeRecord.getAmount());
            feeRecord.setDueDate(updatedFeeRecord.getDueDate());
            feeRecord.setPaidDate(updatedFeeRecord.getPaidDate());
            feeRecord.setStatus(updatedFeeRecord.getStatus());
            feeRecord.setPaymentMethod(updatedFeeRecord.getPaymentMethod());
            feeRecord.setTransactionId(updatedFeeRecord.getTransactionId());
            feeRecord.setRemarks(updatedFeeRecord.getRemarks());
            feeRecord.setAcademicYear(updatedFeeRecord.getAcademicYear());
            feeRecord.setSemester(updatedFeeRecord.getSemester());
            return feeRecordRepository.save(feeRecord);
        });
    }

    public boolean deleteFeeRecord(Long id) {
        return feeRecordRepository.findById(id).map(feeRecord -> {
            feeRecordRepository.delete(feeRecord);
            return true;
        }).orElse(false);
    }
}
