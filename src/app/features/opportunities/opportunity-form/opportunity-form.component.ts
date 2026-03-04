import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OpportunityService } from '../../../core/services/opportunity.service';
import { CustomerService } from '../../../core/services/customer.service';
import { AuthService } from '../../../core/services/auth.service';
import { OpportunityStatus, OpportunityStage, Customer } from '../../../core/models/models';

@Component({
  selector: 'app-opportunity-form',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './opportunity-form.component.html',
  styleUrl: './opportunity-form.component.scss'
})
export class OpportunityFormComponent implements OnInit {
  currentUser = this.authService.currentUser;
  isEdit = false;
  opportunityId: number | null = null;
  loading = signal(false);
  saving = signal(false);
  error = signal<string | null>(null);
  customers = signal<Customer[]>([]);

  readonly OpportunityStatus = OpportunityStatus;
  readonly OpportunityStage = OpportunityStage;

  selectedCustomerId: number | null = null;

  form = {
    name: '',
    description: '',
    amount: undefined as number | undefined,
    currency: 'EUR',
    stage: OpportunityStage.PROSPECTING,
    status: OpportunityStatus.OPEN,
    probability: 0,
    expectedCloseDate: '',
    notes: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private opportunityService: OpportunityService,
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
      this.opportunityId = Number(id);
      this.loading.set(true);
      this.opportunityService.getOpportunity(this.opportunityId).subscribe({
        next: (res: any) => {
          const o = res.data;
          this.selectedCustomerId = o.customer?.id ?? null;
          this.form = {
            name: o.name ?? '',
            description: o.description ?? '',
            amount: o.amount ?? undefined,
            currency: o.currency ?? 'EUR',
            stage: o.stage,
            status: o.status,
            probability: o.probability ?? 0,
            expectedCloseDate: o.expectedCloseDate?.substring(0, 10) ?? '',
            notes: o.notes ?? ''
          };
          this.loading.set(false);
        },
        error: () => { this.error.set('Opportunité introuvable.'); this.loading.set(false); }
      });
    }
  }

  save(): void {
    if (!this.form.name.trim()) { this.error.set('Le nom est obligatoire.'); return; }
    if (!this.selectedCustomerId) { this.error.set('Veuillez sélectionner un client.'); return; }
    if (!this.form.expectedCloseDate) { this.error.set('La date de clôture est obligatoire.'); return; }

    this.saving.set(true);
    this.error.set(null);

    const payload = {
      ...this.form,
      customer: { id: this.selectedCustomerId }
    };
    const request$ = this.isEdit && this.opportunityId
      ? this.opportunityService.updateOpportunity(this.opportunityId, payload as any)
      : this.opportunityService.createOpportunity(payload as any);

    request$.subscribe({
      next: (res: any) => {
        const id = res.data?.id ?? this.opportunityId;
        this.router.navigate(['/opportunities', id]);
      },
      error: () => { this.error.set('Erreur lors de l\'enregistrement.'); this.saving.set(false); }
    });
  }

  logout(): void { this.authService.logout(); }
}

