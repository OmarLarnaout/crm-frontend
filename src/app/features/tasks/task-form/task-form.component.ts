import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../../core/services/task.service';
import { CustomerService } from '../../../core/services/customer.service';
import { OpportunityService } from '../../../core/services/opportunity.service';
import { AuthService } from '../../../core/services/auth.service';
import { TaskStatus, TaskPriority, Customer, Opportunity } from '../../../core/models/models';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent implements OnInit {
  currentUser = this.authService.currentUser;
  isEdit = false;
  taskId: number | null = null;
  loading = signal(false);
  saving = signal(false);
  error = signal<string | null>(null);
  customers = signal<Customer[]>([]);
  opportunities = signal<Opportunity[]>([]);
  selectedCustomerId: number | null = null;
  selectedOpportunityId: number | null = null;

  readonly TaskStatus = TaskStatus;
  readonly TaskPriority = TaskPriority;

  form = {
    title: '',
    description: '',
    priority: TaskPriority.MEDIUM,
    status: TaskStatus.PENDING,
    dueDate: '',
    isReminder: false,
    reminderDate: ''
  };

  constructor(
    private route: ActivatedRoute, private router: Router,
    private taskService: TaskService,
    private customerService: CustomerService,
    private opportunityService: OpportunityService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.customerService.getCustomers(0, 1000).subscribe({
      next: (res: any) => {
        const data = res.data;
        this.customers.set(Array.isArray(data) ? data : (data?.content ?? []));
      }
    });

    this.opportunityService.getOpportunities(0, 1000).subscribe({
      next: (res: any) => {
        const data = res.data;
        this.opportunities.set(Array.isArray(data) ? data : (data?.content ?? []));
      }
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.taskId = Number(id);
      this.loading.set(true);
      this.taskService.getTask(this.taskId).subscribe({
        next: (res: any) => {
          const t = res.data;
          this.selectedCustomerId = t.customerId ?? t.customer?.id ?? null;
          this.selectedOpportunityId = t.opportunityId ?? t.opportunity?.id ?? null;
          this.form = {
            title: t.title ?? '',
            description: t.description ?? '',
            priority: t.priority,
            status: t.status,
            dueDate: t.dueDate?.substring(0, 10) ?? '',
            isReminder: t.isReminder ?? false,
            reminderDate: t.reminderDate?.substring(0, 16) ?? ''
          };
          this.loading.set(false);
        },
        error: () => { this.error.set('Tâche introuvable.'); this.loading.set(false); }
      });
    }
  }

  save(): void {
    if (!this.form.title.trim()) { this.error.set('Le titre est obligatoire.'); return; }
    if (!this.form.dueDate) { this.error.set('La date d\'échéance est obligatoire.'); return; }

    this.saving.set(true);
    this.error.set(null);

    const payload: any = {
      title: this.form.title,
      description: this.form.description,
      priority: this.form.priority,
      status: this.form.status,
      dueDate: this.form.dueDate ? `${this.form.dueDate}T00:00:00` : null,
      isReminder: this.form.isReminder,
      customerId: this.selectedCustomerId,
      opportunityId: this.selectedOpportunityId
    };

    if (this.form.isReminder && this.form.reminderDate) {
      const rd = this.form.reminderDate;
      payload.reminderDate = rd.length === 16 ? `${rd}:00` : rd;
    }

    console.log('Payload envoyé:', JSON.stringify(payload, null, 2));

    const request$ = this.isEdit && this.taskId
      ? this.taskService.updateTask(this.taskId, payload)
      : this.taskService.createTask(payload);

    request$.subscribe({
      next: (res: any) => {
        const id = res.data?.id ?? this.taskId;
        this.router.navigate(['/tasks', id]);
      },
      error: (err: any) => {
        console.error('Erreur backend:', err);
        const msg = err?.error?.message ?? err?.message ?? 'Erreur lors de l\'enregistrement.';
        this.error.set(msg);
        this.saving.set(false);
      }
    });
  }

  logout(): void { this.authService.logout(); }
}
