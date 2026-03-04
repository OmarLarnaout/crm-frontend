import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../../core/services/customer.service';
import { AuthService } from '../../../core/services/auth.service';
import { CustomerStatus, CustomerType } from '../../../core/models/models';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './customer-form.component.html',
  styleUrl: './customer-form.component.scss'
})
export class CustomerFormComponent implements OnInit {
  currentUser = this.authService.currentUser;
  isEdit = false;
  customerId: number | null = null;
  loading = signal(false);
  saving = signal(false);
  error = signal<string | null>(null);

  readonly CustomerStatus = CustomerStatus;
  readonly CustomerType = CustomerType;

  form = {
    companyName: '',
    industry: '',
    phone: '',
    email: '',
    website: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
    type: CustomerType.PROSPECT,
    status: CustomerStatus.ACTIVE,
    notes: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private customerService: CustomerService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.customerId = Number(id);
      this.loading.set(true);
      this.customerService.getCustomer(this.customerId).subscribe({
        next: (res: any) => {
          const c = res.data;
          this.form = {
            companyName: c.companyName ?? '',
            industry: c.industry ?? '',
            phone: c.phone ?? '',
            email: c.email ?? '',
            website: c.website ?? '',
            address: c.address ?? '',
            city: c.city ?? '',
            country: c.country ?? '',
            postalCode: c.postalCode ?? '',
            type: c.type,
            status: c.status,
            notes: c.notes ?? ''
          };
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Client introuvable.');
          this.loading.set(false);
        }
      });
    }
  }

  save(): void {
    if (!this.form.companyName.trim()) {
      this.error.set('Le nom de la société est obligatoire.');
      return;
    }
    this.saving.set(true);
    this.error.set(null);

    const request$ = this.isEdit && this.customerId
      ? this.customerService.updateCustomer(this.customerId, this.form)
      : this.customerService.createCustomer(this.form);

    request$.subscribe({
      next: (res: any) => {
        const id = res.data?.id ?? this.customerId;
        this.router.navigate(['/customers', id]);
      },
      error: () => {
        this.error.set('Erreur lors de l\'enregistrement.');
        this.saving.set(false);
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
