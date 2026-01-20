package com.taskmanager.repository;

import com.taskmanager.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Task Repository - Data access layer for Task entity
 * Spring Data JPA automatically provides CRUD operations
 */
@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    /**
     * Find all tasks by status
     */
    List<Task> findByStatus(Task.TaskStatus status);

    /**
     * Find all tasks by priority
     */
    List<Task> findByPriority(Task.TaskPriority priority);

    /**
     * Find tasks with due date before specified date
     */
    List<Task> findByDueDateBefore(LocalDateTime date);

    /**
     * Find tasks by status and priority
     */
    List<Task> findByStatusAndPriority(Task.TaskStatus status, Task.TaskPriority priority);

    /**
     * Count tasks by status
     */
    long countByStatus(Task.TaskStatus status);

    /**
     * Find overdue tasks (due date passed and not completed)
     */
    @Query("SELECT t FROM Task t WHERE t.dueDate < :now AND t.status != 'COMPLETED'")
    List<Task> findOverdueTasks(LocalDateTime now);
}

