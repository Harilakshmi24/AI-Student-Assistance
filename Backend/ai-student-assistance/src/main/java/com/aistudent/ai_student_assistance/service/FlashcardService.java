package com.aistudent.ai_student_assistance.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.aistudent.ai_student_assistance.entity.Flashcard;
import com.aistudent.ai_student_assistance.repository.FlashcardRepository;

@Service
public class FlashcardService {

    private final FlashcardRepository flashcardRepository;

    public FlashcardService(FlashcardRepository flashcardRepository) {
        this.flashcardRepository = flashcardRepository;
    }

    public Flashcard createFlashcard(Flashcard flashcard) {
        return flashcardRepository.save(flashcard);
    }

    public List<Flashcard> getAllFlashcards() {
        return flashcardRepository.findAll();
    }

    public Optional<Flashcard> getFlashcardById(Long id) {
        return flashcardRepository.findById(id);
    }

    public Flashcard updateFlashcard(Long id, Flashcard updatedFlashcard) {

        Optional<Flashcard> existingFlashcard =
                flashcardRepository.findById(id);

        if (existingFlashcard.isPresent()) {

            Flashcard flashcard = existingFlashcard.get();

            flashcard.setQuestion(updatedFlashcard.getQuestion());
            flashcard.setAnswer(updatedFlashcard.getAnswer());
            flashcard.setSubject(updatedFlashcard.getSubject());
            flashcard.setStatus(updatedFlashcard.getStatus());

            return flashcardRepository.save(flashcard);
        }

        return null;
    }

    public void deleteFlashcard(Long id) {
        flashcardRepository.deleteById(id);
    }
}