import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../services/task.service';
import { Task, TaskStatus, TaskPriority } from '../models/task.model';

/**
 * Task Form Component - Handles creating and editing tasks
 */
@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent implements OnInit {
  @Input() task: Task | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  formData: Task = {
    title: '',
    description: '',
    status: TaskStatus.PENDING,
    priority: TaskPriority.MEDIUM,
    dueDate: ''
  };

  statuses = Object.values(TaskStatus);
  priorities = Object.values(TaskPriority);
  error: string | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    if (this.task) {
      this.formData = { ...this.task };
      if (this.formData.dueDate) {
        // Format date for input field
        this.formData.dueDate = this.formData.dueDate.substring(0, 16);
      }
    }
  }

  /**
   * Submit the form
   */
  onSubmit(): void {
    if (!this.formData.title.trim()) {
      this.error = 'Title is required';
      return;
    }

    this.error = null;

    if (this.task && this.task.id) {
      // Update existing task
      this.taskService.updateTask(this.task.id, this.formData).subscribe({
        next: () => {
          this.saved.emit();
        },
        error: (err) => {
          this.error = 'Failed to update task';
          console.error('Error updating task:', err);
        }
      });
    } else {
      // Create new task
      this.taskService.createTask(this.formData).subscribe({
        next: () => {
          this.saved.emit();
        },
        error: (err) => {
          this.error = 'Failed to create task';
          console.error('Error creating task:', err);
        }
      });
    }
  }

  /**
   * Cancel form
   */
  onCancel(): void {
    this.cancelled.emit();
  }
}

