package cms1.cms.controller;

import cms1.cms.entity.Grade;
import cms1.cms.service.GradeService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

public class GradeControllerTest {

    @Mock
    private GradeService gradeService;

    @InjectMocks
    private GradeController gradeController;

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

        when(gradeService.getAllGrades()).thenReturn(Arrays.asList(grade1, grade2));

        List<Grade> grades = gradeController.getAllGrades();

        assertEquals(2, grades.size());
        verify(gradeService, times(1)).getAllGrades();
    }

    @Test
    public void testGetGradeById_Found() {
        Grade grade = new Grade();
        grade.setId(1L);

        when(gradeService.getGradeById(1L)).thenReturn(Optional.of(grade));

        ResponseEntity<Grade> response = gradeController.getGradeById(1L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertTrue(response.hasBody());
        assertEquals(1L, response.getBody().getId());
        verify(gradeService, times(1)).getGradeById(1L);
    }

    @Test
    public void testGetGradeById_NotFound() {
        when(gradeService.getGradeById(1L)).thenReturn(Optional.empty());

        ResponseEntity<Grade> response = gradeController.getGradeById(1L);

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
        assertFalse(response.hasBody());
        verify(gradeService, times(1)).getGradeById(1L);
    }

    @Test
    public void testCreateGrade() {
        Grade grade = new Grade();
        grade.setId(1L);

        when(gradeService.createGrade(grade)).thenReturn(grade);

        Grade result = gradeController.createGrade(grade);

        assertEquals(1L, result.getId());
        verify(gradeService, times(1)).createGrade(grade);
    }

    @Test
    public void testUpdateGrade_Found() {
        Grade updatedGrade = new Grade();
        updatedGrade.setId(1L);

        when(gradeService.updateGrade(1L, updatedGrade)).thenReturn(Optional.of(updatedGrade));

        ResponseEntity<Grade> response = gradeController.updateGrade(1L, updatedGrade);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertTrue(response.hasBody());
        assertEquals(1L, response.getBody().getId());
        verify(gradeService, times(1)).updateGrade(1L, updatedGrade);
    }

    @Test
    public void testUpdateGrade_NotFound() {
        Grade updatedGrade = new Grade();

        when(gradeService.updateGrade(1L, updatedGrade)).thenReturn(Optional.empty());

        ResponseEntity<Grade> response = gradeController.updateGrade(1L, updatedGrade);

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
        assertFalse(response.hasBody());
        verify(gradeService, times(1)).updateGrade(1L, updatedGrade);
    }

    @Test
    public void testDeleteGrade_Deleted() {
        when(gradeService.deleteGrade(1L)).thenReturn(true);

        ResponseEntity<Void> response = gradeController.deleteGrade(1L);

        assertEquals(HttpStatus.NO_CONTENT, response.getStatusCode());
        verify(gradeService, times(1)).deleteGrade(1L);
    }

    @Test
    public void testDeleteGrade_NotDeleted() {
        when(gradeService.deleteGrade(1L)).thenReturn(false);

        ResponseEntity<Void> response = gradeController.deleteGrade(1L);

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
        verify(gradeService, times(1)).deleteGrade(1L);
    }
}
