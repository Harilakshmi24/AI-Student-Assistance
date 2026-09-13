package com.aistudent.ai_student_assistance.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.aistudent.ai_student_assistance.entity.QuizScore;

public interface QuizScoreRepository extends JpaRepository<QuizScore, Long> {
}