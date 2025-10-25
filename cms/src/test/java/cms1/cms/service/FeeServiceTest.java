package cms1.cms.service;

import cms1.cms.entity.FeeRecord;
import cms1.cms.repository.FeeRecordRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

public class FeeServiceTest {

    @Mock
    private FeeRecordRepository feeRecordRepository;

    @InjectMocks
    private FeeService feeService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testGetAllFeeRecords() {
        FeeRecord fee1 = new FeeRecord();
        fee1.setId(1L);
        FeeRecord fee2 = new FeeRecord();
        fee2.setId(2L);

        when(feeRecordRepository.findAll()).thenReturn(Arrays.asList(fee1, fee2));

        List<FeeRecord> fees = feeService.getAllFeeRecords();

        assertEquals(2, fees.size());
        verify(feeRecordRepository, times(1)).findAll();
    }

    @Test
    public void testGetFeeRecordById_Found() {
        FeeRecord fee = new FeeRecord();
        fee.setId(1L);

        when(feeRecordRepository.findById(1L)).thenReturn(Optional.of(fee));

        Optional<FeeRecord> result = feeService.getFeeRecordById(1L);

        assertTrue(result.isPresent());
        assertEquals(1L, result.get().getId());
        verify(feeRecordRepository, times(1)).findById(1L);
    }

    @Test
    public void testGetFeeRecordById_NotFound() {
        when(feeRecordRepository.findById(1L)).thenReturn(Optional.empty());

        Optional<FeeRecord> result = feeService.getFeeRecordById(1L);

        assertFalse(result.isPresent());
        verify(feeRecordRepository, times(1)).findById(1L);
    }

    @Test
    public void testCreateFeeRecord() {
        FeeRecord fee = new FeeRecord();
        fee.setId(1L);

        when(feeRecordRepository.save(fee)).thenReturn(fee);

        FeeRecord result = feeService.createFeeRecord(fee);

        assertEquals(1L, result.getId());
        verify(feeRecordRepository, times(1)).save(fee);
    }

    @Test
    public void testUpdateFeeRecord_Found() {
        FeeRecord existingFee = new FeeRecord();
        existingFee.setId(1L);
        existingFee.setStatus(FeeRecord.PaymentStatus.PENDING);

        FeeRecord updatedFee = new FeeRecord();
        updatedFee.setStatus(FeeRecord.PaymentStatus.PAID);

        when(feeRecordRepository.findById(1L)).thenReturn(Optional.of(existingFee));
        when(feeRecordRepository.save(existingFee)).thenReturn(existingFee);

        Optional<FeeRecord> result = feeService.updateFeeRecord(1L, updatedFee);

        assertTrue(result.isPresent());
        assertEquals("Paid", result.get().getStatus());
        verify(feeRecordRepository, times(1)).findById(1L);
        verify(feeRecordRepository, times(1)).save(existingFee);
    }

    @Test
    public void testUpdateFeeRecord_NotFound() {
        FeeRecord updatedFee = new FeeRecord();
        updatedFee.setStatus(FeeRecord.PaymentStatus.PAID);

        when(feeRecordRepository.findById(1L)).thenReturn(Optional.empty());

        Optional<FeeRecord> result = feeService.updateFeeRecord(1L, updatedFee);

        assertFalse(result.isPresent());
        verify(feeRecordRepository, times(1)).findById(1L);
        verify(feeRecordRepository, never()).save(any(FeeRecord.class));
    }

    @Test
    public void testDeleteFeeRecord_Deleted() {
        when(feeRecordRepository.existsById(1L)).thenReturn(true);
        doNothing().when(feeRecordRepository).deleteById(1L);

        boolean result = feeService.deleteFeeRecord(1L);

        assertTrue(result);
        verify(feeRecordRepository, times(1)).existsById(1L);
        verify(feeRecordRepository, times(1)).deleteById(1L);
    }

    @Test
    public void testDeleteFeeRecord_NotDeleted() {
        when(feeRecordRepository.existsById(1L)).thenReturn(false);

        boolean result = feeService.deleteFeeRecord(1L);

        assertFalse(result);
        verify(feeRecordRepository, times(1)).existsById(1L);
        verify(feeRecordRepository, never()).deleteById(anyLong());
    }
}
