package com.aistudent.ai_student_assistance.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.aistudent.ai_student_assistance.entity.PlannerTask;
import com.aistudent.ai_student_assistance.repository.PlannerTaskRepository;

@Service
public class PlannerTaskService {

    private final PlannerTaskRepository plannerTaskRepository;

    public PlannerTaskService(PlannerTaskRepository plannerTaskRepository) {
        this.plannerTaskRepository = plannerTaskRepository;
    }

    // Create task
    public PlannerTask createTask(PlannerTask task) {
        return plannerTaskRepository.save(task);
    }

    // Get all tasks
    public List<PlannerTask> getAllTasks() {
        return plannerTaskRepository.findAll();
    }

    // Get task by ID
    public PlannerTask getTaskById(Long id) {
        return plannerTaskRepository.findById(id).orElse(null);
    }

    // Update task
    public PlannerTask updateTask(Long id, PlannerTask task) {

        PlannerTask existingTask = plannerTaskRepository.findById(id).orElse(null);

        if (existingTask == null) {
            return null;
        }

        existingTask.setTitle(task.getTitle());
        existingTask.setSubject(task.getSubject());
        existingTask.setPriority(task.getPriority());
        existingTask.setDate(task.getDate());
        existingTask.setCompleted(task.isCompleted());

        return plannerTaskRepository.save(existingTask);
    }

    // Delete task
    public boolean deleteTask(Long id) {

        if (!plannerTaskRepository.existsById(id)) {
            return false;
        }

        plannerTaskRepository.deleteById(id);
        return true;
    }
}