package com.aistudent.ai_student_assistance.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.aistudent.ai_student_assistance.entity.QuizScore;
import com.aistudent.ai_student_assistance.repository.QuizScoreRepository;

@Service
public class QuizScoreService {

    private final QuizScoreRepository quizScoreRepository;

    public QuizScoreService(QuizScoreRepository quizScoreRepository) {
        this.quizScoreRepository = quizScoreRepository;
    }

    public QuizScore createScore(QuizScore quizScore) {
        return quizScoreRepository.save(quizScore);
    }

    public List<QuizScore> getAllScores() {
        return quizScoreRepository.findAll();
    }

    public QuizScore getScoreById(Long id) {
        return quizScoreRepository.findById(id).orElse(null);
    }

    public QuizScore updateScore(Long id, QuizScore updatedScore) {
        QuizScore existingScore = quizScoreRepository.findById(id).orElse(null);

        if (existingScore == null) {
            return null;
        }

        existingScore.setTitle(updatedScore.getTitle());
        existingScore.setScore(updatedScore.getScore());
        existingScore.setTotal(updatedScore.getTotal());
        existingScore.setPercentage(updatedScore.getPercentage());
        existingScore.setDate(updatedScore.getDate());

        return quizScoreRepository.save(existingScore);
    }

    public boolean deleteScore(Long id) {
        if (!quizScoreRepository.existsById(id)) {
            return false;
        }

        quizScoreRepository.deleteById(id);
        return true;
    }
}