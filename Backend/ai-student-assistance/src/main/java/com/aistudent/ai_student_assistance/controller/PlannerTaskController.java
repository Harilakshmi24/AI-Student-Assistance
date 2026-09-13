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

import com.aistudent.ai_student_assistance.entity.PlannerTask;
import com.aistudent.ai_student_assistance.service.PlannerTaskService;

@RestController
@RequestMapping("/api/planner")
@CrossOrigin(origins = "*")
public class PlannerTaskController {

    private final PlannerTaskService plannerTaskService;

    public PlannerTaskController(PlannerTaskService plannerTaskService) {
        this.plannerTaskService = plannerTaskService;
    }

    // CREATE
    @PostMapping
    public PlannerTask createTask(@RequestBody PlannerTask task) {
        return plannerTaskService.createTask(task);
    }

    // READ ALL
    @GetMapping
    public List<PlannerTask> getAllTasks() {
        return plannerTaskService.getAllTasks();
    }

    // READ ONE
    @GetMapping("/{id}")
    public ResponseEntity<PlannerTask> getTaskById(@PathVariable Long id) {

        PlannerTask task = plannerTaskService.getTaskById(id);

        if (task == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(task);
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<PlannerTask> updateTask(
            @PathVariable Long id,
            @RequestBody PlannerTask task) {

        PlannerTask updatedTask = plannerTaskService.updateTask(id, task);

        if (updatedTask == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedTask);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {

        boolean deleted = plannerTaskService.deleteTask(id);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}