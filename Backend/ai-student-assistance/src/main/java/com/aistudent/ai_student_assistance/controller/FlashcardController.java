package com.aistudent.ai_student_assistance.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.aistudent.ai_student_assistance.entity.Flashcard;
import com.aistudent.ai_student_assistance.service.FlashcardService;

@RestController
@RequestMapping("/api/flashcards")
@CrossOrigin(origins = "*")
public class FlashcardController {

    private final FlashcardService flashcardService;

    public FlashcardController(FlashcardService flashcardService) {
        this.flashcardService = flashcardService;
    }

    @PostMapping
    public Flashcard createFlashcard(@RequestBody Flashcard flashcard) {
        return flashcardService.createFlashcard(flashcard);
    }

    @GetMapping
    public List<Flashcard> getAllFlashcards() {
        return flashcardService.getAllFlashcards();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Flashcard> getFlashcardById(@PathVariable Long id) {

        Optional<Flashcard> flashcard =
                flashcardService.getFlashcardById(id);

        if (flashcard.isPresent()) {
            return ResponseEntity.ok(flashcard.get());
        }

        return ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Flashcard> updateFlashcard(
            @PathVariable Long id,
            @RequestBody Flashcard updatedFlashcard) {

        Flashcard flashcard =
                flashcardService.updateFlashcard(id, updatedFlashcard);

        if (flashcard != null) {
            return ResponseEntity.ok(flashcard);
        }

        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFlashcard(@PathVariable Long id) {

        flashcardService.deleteFlashcard(id);

        return ResponseEntity.noContent().build();
    }
}