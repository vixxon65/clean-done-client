import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, TaskItem } from '../../services/task.service';

@Component({
  selector: 'app-today',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './today.html',
  styleUrl: './today.css'
})
export class TodayComponent implements OnInit {
  tasks: TaskItem[] = [];
  loading = true;
  saving = false;
  errorMessage = '';

  // Form fields
  newTitle = '';
  newRoom = '';
  newDueDate = new Date().toISOString().substring(0, 10);

  constructor(
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';

    this.taskService.getToday().subscribe({
      next: (data) => {
        this.tasks = data ?? [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('API error:', err);
        this.errorMessage = 'Could not load tasks. Is the API running?';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  add(): void {
    const title = this.newTitle.trim();
    if (!title) return;

    this.saving = true;
    this.errorMessage = '';

    const payload = {
      title,
      room: this.newRoom.trim(),
      frequency: 'Daily',
      dueDate: this.newDueDate,         // YYYY-MM-DD
      estimatedMinutes: 10,
      priority: 1
    };

    this.taskService.createTask(payload).subscribe({
      next: () => {
        this.newTitle = '';
        this.newRoom = '';
        this.saving = false;
        this.load();
      },
      error: (err: any) => {
        console.error('Create error:', err);
        this.errorMessage = 'Could not add task. Check the API and Swagger.';
        this.saving = false;
        this.cdr.detectChanges();
      }
    });
  }

  complete(taskId: number): void {
    this.saving = true;
    this.errorMessage = '';

    this.taskService.completeTask(taskId).subscribe({
      next: () => {
        this.saving = false;
        this.load();
      },
      error: (err) => {
        console.error('Complete error:', err);
        this.errorMessage = 'Could not complete task. Check the API.';
        this.saving = false;
        this.cdr.detectChanges();
      }
    });
  }
}
