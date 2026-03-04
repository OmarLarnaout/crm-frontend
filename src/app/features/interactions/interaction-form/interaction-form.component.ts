import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { InteractionService } from '../../../core/services/interaction.service';
import { CustomerService } from '../../../core/services/customer.service';
import { AuthService } from '../../../core/services/auth.service';
import { InteractionType, InteractionOutcome, Customer } from '../../../core/models/models';

@Component({
  selector: 'app-interaction-form',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './interaction-form.component.html',
  styleUrl: './interaction-form.component.scss'
})
export class InteractionFormComponent implements OnInit {
  currentUser = this.authService.currentUser;
  isEdit = false;
  interactionId: number | null = null;
  loading = signal(false);
  saving = signal(false);
  error = signal<string | null>(null);
  customers = signal<Customer[]>([]);
  selectedCustomerId: number | null = null;

  readonly InteractionType = InteractionType;
  readonly InteractionOutcome = InteractionOutcome;

  form = {
    subject: '',
    notes: '',
    type: InteractionType.CALL,
    outcome: '' as InteractionOutcome | '',
    interactionDate: '',
    duration: null as number | null
  };

  constructor(
    private route: ActivatedRoute, private router: Router,
    private interactionService: InteractionService,
    private customerService: CustomerService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.customerService.getCustomers(0, 1000).subscribe({
      next: (res: any) => {
        const data = res.data;
        this.customers.set(Array.isArray(data) ? data : (data?.content ?? []));
      }
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.interactionId = Number(id);
      this.loading.set(true);
      this.interactionService.getInteraction(this.interactionId).subscribe({
        next: (res: any) => {
          const i = res.data;
          this.selectedCustomerId = i.customerId ?? i.customer?.id ?? null;
          this.form = {
            subject: i.subject ?? '',
            notes: i.notes ?? '',
            type: i.type,
            outcome: i.outcome ?? '',
            interactionDate: i.interactionDate?.substring(0, 16) ?? '',
            duration: i.duration ?? null
          };
          this.loading.set(false);
        },
        error: () => { this.error.set('Interaction introuvable.'); this.loading.set(false); }
      });
    }
  }

  save(): void {
    if (!this.form.subject.trim()) { this.error.set('Le sujet est obligatoire.'); return; }
    if (!this.form.interactionDate) { this.error.set('La date est obligatoire.'); return; }

    this.saving.set(true);
    this.error.set(null);

    const payload: any = {
      subject: this.form.subject,
      notes: this.form.notes || null,
      type: this.form.type,
      interactionDate: this.form.interactionDate.length === 16 ? `${this.form.interactionDate}:00` : this.form.interactionDate,
      duration: this.form.duration || null,
      customerId: this.selectedCustomerId
    };

    if (this.form.outcome) {
      payload.outcome = this.form.outcome;
    }

    const request$ = this.isEdit && this.interactionId
      ? this.interactionService.updateInteraction(this.interactionId, payload)
      : this.interactionService.createInteraction(payload);

    request$.subscribe({
      next: (res: any) => {
        const id = res.data?.id ?? this.interactionId;
        this.router.navigate(['/interactions', id]);
      },
      error: (err: any) => {
        const msg = err?.error?.message ?? 'Erreur lors de l\'enregistrement.';
        this.error.set(msg);
        this.saving.set(false);
      }
    });
  }

  logout(): void { this.authService.logout(); }
}
