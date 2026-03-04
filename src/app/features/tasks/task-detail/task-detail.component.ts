import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../../core/services/task.service';
import { AuthService } from '../../../core/services/auth.service';
import { Task, TaskStatus, TaskPriority } from '../../../core/models/models';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss'
})
export class TaskDetailComponent implements OnInit {
  currentUser = this.authService.currentUser;
  task = signal<Task | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute, private router: Router,
    private taskService: TaskService, private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.taskService.getTask(id).subscribe({
      next: (res: any) => { this.task.set(res.data); this.loading.set(false); },
      error: () => { this.error.set('Tâche introuvable.'); this.loading.set(false); }
    });
  }

  complete(): void {
    const t = this.task();
    if (!t) return;
    this.taskService.completeTask(t.id).subscribe({
      next: (res: any) => this.task.set(res.data),
      error: () => alert('Erreur.')
    });
  }

  delete(): void {
    const t = this.task();
    if (!t || !confirm(`Supprimer "${t.title}" ?`)) return;
    this.taskService.deleteTask(t.id).subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: () => alert('Erreur lors de la suppression.')
    });
  }

  isOverdue(task: Task): boolean {
    return task.status !== TaskStatus.COMPLETED && task.status !== TaskStatus.CANCELLED
      && new Date(task.dueDate) < new Date();
  }

  logout(): void { this.authService.logout(); }

  getStatusClass(s: TaskStatus): string {
    switch (s) {
      case TaskStatus.PENDING:     return 'badge-orange';
      case TaskStatus.TODO:        return 'badge-default';
      case TaskStatus.IN_PROGRESS: return 'badge-blue';
      case TaskStatus.COMPLETED:   return 'badge-success';
      case TaskStatus.CANCELLED:   return 'badge-danger';
      default: return 'badge-default';
    }
  }

  getPriorityClass(p: TaskPriority): string {
    switch (p) {
      case TaskPriority.LOW: return 'badge-teal';
      case TaskPriority.MEDIUM: return 'badge-orange';
      case TaskPriority.HIGH: return 'badge-warning';
      case TaskPriority.URGENT: return 'badge-danger';
      default: return 'badge-default';
    }
  }
}
