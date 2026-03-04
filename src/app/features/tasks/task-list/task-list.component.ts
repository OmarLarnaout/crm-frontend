import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../../core/services/task.service';
import { AuthService } from '../../../core/services/auth.service';
import { Task, TaskStatus, TaskPriority } from '../../../core/models/models';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit {
  currentUser = this.authService.currentUser;
  tasks = signal<Task[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  totalPages = signal(0);

  searchQuery = '';
  selectedStatus: TaskStatus | '' = '';
  selectedPriority: TaskPriority | '' = '';

  readonly TaskStatus = TaskStatus;
  readonly TaskPriority = TaskPriority;

  private allTasks: Task[] = [];

  constructor(private taskService: TaskService, private authService: AuthService) {}

  ngOnInit(): void { this.loadTasks(); }

  loadTasks(): void {
    this.loading.set(true);
    this.error.set(null);
    this.taskService.getTasks(0, 1000).subscribe({
      next: (res: any) => {
        const data = res.data;
        this.allTasks = Array.isArray(data) ? data : (data?.content ?? []);
        this.applyFilters();
        this.loading.set(false);
      },
      error: () => { this.error.set('Erreur lors du chargement des tâches.'); this.loading.set(false); }
    });
  }

  applyFilters(): void {
    const search = this.searchQuery.trim().toLowerCase();
    let filtered = this.allTasks.filter(t => {
      const matchSearch = !search || [
        t.title, t.description, t.status, t.priority,
        t.customer?.companyName, t.assignedTo?.firstName,
        t.assignedTo?.lastName, t.assignedTo?.username
      ].some(v => v?.toLowerCase().includes(search));
      const matchStatus = !this.selectedStatus || t.status === this.selectedStatus;
      const matchPriority = !this.selectedPriority || t.priority === this.selectedPriority;
      return matchSearch && matchStatus && matchPriority;
    });

    this.totalElements.set(filtered.length);
    const size = this.pageSize();
    this.totalPages.set(Math.ceil(filtered.length / size));
    const start = this.currentPage() * size;
    this.tasks.set(filtered.slice(start, start + size));
  }

  onSearch(): void { this.currentPage.set(0); this.applyFilters(); }
  onFilterChange(): void { this.currentPage.set(0); this.applyFilters(); }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages()) { this.currentPage.set(page); this.applyFilters(); }
  }

  getPages(): number[] { return Array.from({ length: this.totalPages() }, (_, i) => i); }

  completeTask(task: Task): void {
    this.taskService.completeTask(task.id).subscribe({
      next: (res: any) => {
        const updated = res.data;
        this.allTasks = this.allTasks.map(t => t.id === task.id ? updated : t);
        this.applyFilters();
      },
      error: () => alert('Erreur lors de la mise à jour.')
    });
  }

  deleteTask(task: Task): void {
    if (!confirm(`Supprimer "${task.title}" ?`)) return;
    this.taskService.deleteTask(task.id).subscribe({
      next: () => { this.allTasks = this.allTasks.filter(t => t.id !== task.id); this.applyFilters(); },
      error: () => alert('Erreur lors de la suppression.')
    });
  }

  isOverdue(task: Task): boolean {
    return task.status !== TaskStatus.COMPLETED && task.status !== TaskStatus.CANCELLED
      && new Date(task.dueDate) < new Date();
  }

  logout(): void { this.authService.logout(); }

  getStatusClass(status: TaskStatus): string {
    switch (status) {
      case TaskStatus.TODO:        return 'badge-default';
      case TaskStatus.PENDING:     return 'badge-orange';
      case TaskStatus.IN_PROGRESS: return 'badge-blue';
      case TaskStatus.COMPLETED:   return 'badge-success';
      case TaskStatus.CANCELLED:   return 'badge-danger';
      default: return 'badge-default';
    }
  }

  getPriorityClass(priority: TaskPriority): string {
    switch (priority) {
      case TaskPriority.LOW:    return 'badge-teal';
      case TaskPriority.MEDIUM: return 'badge-orange';
      case TaskPriority.HIGH:   return 'badge-warning';
      case TaskPriority.URGENT: return 'badge-danger';
      default: return 'badge-default';
    }
  }
}
