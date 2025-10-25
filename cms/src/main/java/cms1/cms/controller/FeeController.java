package cms1.cms.controller;

import cms1.cms.entity.FeeRecord;
import cms1.cms.service.FeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/fees")
public class FeeController {

    private final FeeService feeService;

    @Autowired
    public FeeController(FeeService feeService) {
        this.feeService = feeService;
    }

    @GetMapping
    public List<FeeRecord> getAllFeeRecords() {
        return feeService.getAllFeeRecords();
    }

    @GetMapping("/{id}")
    public ResponseEntity<FeeRecord> getFeeRecordById(@PathVariable Long id) {
        Optional<FeeRecord> feeRecord = feeService.getFeeRecordById(id);
        return feeRecord.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public FeeRecord createFeeRecord(@RequestBody FeeRecord feeRecord) {
        return feeService.createFeeRecord(feeRecord);
    }

    @PutMapping("/{id}")
    public ResponseEntity<FeeRecord> updateFeeRecord(@PathVariable Long id, @RequestBody FeeRecord updatedFeeRecord) {
        Optional<FeeRecord> feeRecord = feeService.updateFeeRecord(id, updatedFeeRecord);
        return feeRecord.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFeeRecord(@PathVariable Long id) {
        boolean deleted = feeService.deleteFeeRecord(id);
        if (deleted) {
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
