package com.aistudent.ai_student_assistance.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.aistudent.ai_student_assistance.entity.QuizScore;
import com.aistudent.ai_student_assistance.service.QuizScoreService;

@RestController
@RequestMapping("/api/quiz-scores")
@CrossOrigin(origins = "*")
public class QuizScoreController {

    private final QuizScoreService quizScoreService;

    public QuizScoreController(QuizScoreService quizScoreService) {
        this.quizScoreService = quizScoreService;
    }

    @PostMapping
    public QuizScore createScore(@RequestBody QuizScore quizScore) {
        return quizScoreService.createScore(quizScore);
    }

    @GetMapping
    public List<QuizScore> getAllScores() {
        return quizScoreService.getAllScores();
    }

    @GetMapping("/{id}")
    public ResponseEntity<QuizScore> getScoreById(@PathVariable Long id) {
        QuizScore score = quizScoreService.getScoreById(id);

        if (score == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(score);
    }

    @PutMapping("/{id}")
    public ResponseEntity<QuizScore> updateScore(
            @PathVariable Long id,
            @RequestBody QuizScore updatedScore) {

        QuizScore score = quizScoreService.updateScore(id, updatedScore);

        if (score == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(score);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteScore(@PathVariable Long id) {

        if (!quizScoreService.deleteScore(id)) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}