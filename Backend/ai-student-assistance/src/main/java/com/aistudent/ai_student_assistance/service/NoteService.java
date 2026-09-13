package com.aistudent.ai_student_assistance.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.aistudent.ai_student_assistance.entity.Note;
import com.aistudent.ai_student_assistance.repository.NoteRepository;

@Service
public class NoteService {

    private final NoteRepository noteRepository;

    public NoteService(NoteRepository noteRepository) {
        this.noteRepository = noteRepository;
    }

    // Create a new note
    public Note createNote(Note note) {
        return noteRepository.save(note);
    }

    // Get all notes
    public List<Note> getAllNotes() {
        return noteRepository.findAll();
    }

    // Get note by ID
    public Optional<Note> getNoteById(Long id) {
        return noteRepository.findById(id);
    }

    // Update note
    public Note updateNote(Long id, Note updatedNote) {

        Optional<Note> existingNote = noteRepository.findById(id);

        if (existingNote.isPresent()) {

            Note note = existingNote.get();

            note.setTitle(updatedNote.getTitle());
            note.setSubject(updatedNote.getSubject());
            note.setContent(updatedNote.getContent());
            note.setTags(updatedNote.getTags());
            note.setDate(updatedNote.getDate());

            return noteRepository.save(note);
        }

        return null;
    }

    // Delete note
    public void deleteNote(Long id) {
        noteRepository.deleteById(id);
    }
}