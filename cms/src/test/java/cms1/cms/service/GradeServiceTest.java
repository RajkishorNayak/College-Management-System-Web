package cms1.cms.service;

import cms1.cms.entity.Grade;
import cms1.cms.repository.GradeRepository;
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

public class GradeServiceTest {

    @Mock
    private GradeRepository gradeRepository;

    @InjectMocks
    private GradeService gradeService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testGetAllGrades() {
        Grade grade1 = new Grade();
        grade1.setId(1L);
        Grade grade2 = new Grade();
        grade2.setId(2L);

        when(gradeRepository.findAll()).thenReturn(Arrays.asList(grade1, grade2));

        List<Grade> grades = gradeService.getAllGrades();

        assertEquals(2, grades.size());
        verify(gradeRepository, times(1)).findAll();
    }

    @Test
    public void testGetGradeById_Found() {
        Grade grade = new Grade();
        grade.setId(1L);

        when(gradeRepository.findById(1L)).thenReturn(Optional.of(grade));

        Optional<Grade> result = gradeService.getGradeById(1L);

        assertTrue(result.isPresent());
        assertEquals(1L, result.get().getId());
        verify(gradeRepository, times(1)).findById(1L);
    }

    @Test
    public void testGetGradeById_NotFound() {
        when(gradeRepository.findById(1L)).thenReturn(Optional.empty());

        Optional<Grade> result = gradeService.getGradeById(1L);

        assertFalse(result.isPresent());
        verify(gradeRepository, times(1)).findById(1L);
    }

    @Test
    public void testCreateGrade() {
        Grade grade = new Grade();
        grade.setId(1L);

        when(gradeRepository.save(grade)).thenReturn(grade);

        Grade result = gradeService.createGrade(grade);

        assertEquals(1L, result.getId());
        verify(gradeRepository, times(1)).save(grade);
    }

    @Test
    public void testUpdateGrade_Found() {
        Grade existingGrade = new Grade();
        existingGrade.setId(1L);
        existingGrade.setLetterGrade("A");

        Grade updatedGrade = new Grade();
        updatedGrade.setLetterGrade("B");

        when(gradeRepository.findById(1L)).thenReturn(Optional.of(existingGrade));
        when(gradeRepository.save(existingGrade)).thenReturn(existingGrade);

        Optional<Grade> result = gradeService.updateGrade(1L, updatedGrade);

        assertTrue(result.isPresent());
        assertEquals("B", result.get().getLetterGrade());
        verify(gradeRepository, times(1)).findById(1L);
        verify(gradeRepository, times(1)).save(existingGrade);
    }

    @Test
    public void testUpdateGrade_NotFound() {
        Grade updatedGrade = new Grade();
        updatedGrade.setLetterGrade("B");

        when(gradeRepository.findById(1L)).thenReturn(Optional.empty());

        Optional<Grade> result = gradeService.updateGrade(1L, updatedGrade);

        assertFalse(result.isPresent());
        verify(gradeRepository, times(1)).findById(1L);
        verify(gradeRepository, never()).save(any(Grade.class));
    }

    @Test
    public void testDeleteGrade_Deleted() {
        when(gradeRepository.existsById(1L)).thenReturn(true);
        doNothing().when(gradeRepository).deleteById(1L);

        boolean result = gradeService.deleteGrade(1L);

        assertTrue(result);
        verify(gradeRepository, times(1)).existsById(1L);
        verify(gradeRepository, times(1)).deleteById(1L);
    }

    @Test
    public void testDeleteGrade_NotDeleted() {
        when(gradeRepository.existsById(1L)).thenReturn(false);

        boolean result = gradeService.deleteGrade(1L);

        assertFalse(result);
        verify(gradeRepository, times(1)).existsById(1L);
        verify(gradeRepository, never()).deleteById(anyLong());
    }
}
