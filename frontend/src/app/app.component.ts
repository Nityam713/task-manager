import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { TaskService } from './services/task.service';
import { Task } from './models/task.model';
import { TaskFormComponent } from './components/task-form.component';

/**
 * Main App Component
 * This is the root component of the Angular application
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, TaskFormComponent, DatePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Task Manager';
  tasks: Task[] = [];
  statistics: any = {};
  loading = false;
  error: string | null = null;
  showAddModal = false;
  editingTask: Task | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
    this.loadStatistics();
  }

  /**
   * Load all tasks from the backend
   */
  loadTasks(): void {
    this.loading = true;
    this.error = null;
    this.taskService.getAllTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load tasks. Please make sure the backend is running.';
        this.loading = false;
        console.error('Error loading tasks:', err);
      }
    });
  }

  /**
   * Load task statistics
   */
  loadStatistics(): void {
    this.taskService.getStatistics().subscribe({
      next: (stats) => {
        this.statistics = stats;
      },
      error: (err) => {
        console.error('Error loading statistics:', err);
      }
    });
  }

  /**
   * Open add task modal
   */
  openAddModal(): void {
    this.editingTask = null;
    this.showAddModal = true;
  }

  /**
   * Close modal
   */
  closeModal(): void {
    this.showAddModal = false;
    this.editingTask = null;
  }

  /**
   * Handle task saved event
   */
  onTaskSaved(): void {
    this.closeModal();
    this.loadTasks();
    this.loadStatistics();
  }

  /**
   * Delete a task
   */
  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.loadTasks();
          this.loadStatistics();
        },
        error: (err) => {
          this.error = 'Failed to delete task';
          console.error('Error deleting task:', err);
        }
      });
    }
  }

  /**
   * Mark task as completed
   */
  completeTask(id: number): void {
    this.taskService.markAsCompleted(id).subscribe({
      next: () => {
        this.loadTasks();
        this.loadStatistics();
      },
      error: (err) => {
        this.error = 'Failed to complete task';
        console.error('Error completing task:', err);
      }
    });
  }

  /**
   * Edit a task
   */
  editTask(task: Task): void {
    this.editingTask = task;
    this.showAddModal = true;
  }

  /**
   * Get status badge class
   */
  getStatusClass(status: string): string {
    return `status-${status.toLowerCase().replace('_', '-')}`;
  }

  /**
   * Get priority class
   */
  getPriorityClass(priority: string): string {
    return `${priority.toLowerCase()}-priority`;
  }

  /**
   * Check if task is overdue
   */
  isOverdue(dueDate: string): boolean {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  }
}

