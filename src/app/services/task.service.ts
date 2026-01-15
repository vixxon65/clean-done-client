import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TaskItem {
  taskId: number;
  title: string;
  room: string;
  frequency: string;
  dueDate: string;
  estimatedMinutes: number;
  priority: number;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private baseUrl = 'http://localhost:5125/api/tasks';

  constructor(private http: HttpClient) {}

  getToday(): Observable<TaskItem[]> {
    return this.http.get<TaskItem[]>(`${this.baseUrl}/today`);
  }

  createTask(task: {
    title: string;
    room: string;
    frequency: string;
    dueDate: string;
    estimatedMinutes: number;
    priority: number;
  }) {
    return this.http.post(`${this.baseUrl}`, task);
  }

  completeTask(id: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/${id}/complete`, {});
  }
}

