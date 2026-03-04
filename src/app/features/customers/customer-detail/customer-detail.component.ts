import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from '@angular/router';
import { CustomerService } from '../../../core/services/customer.service';
import { AuthService } from '../../../core/services/auth.service';
import { Customer, CustomerStatus, CustomerType } from '../../../core/models/models';

@Component({
  selector: 'app-customer-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './customer-detail.component.html',
  styleUrl: './customer-detail.component.scss'
})
export class CustomerDetailComponent implements OnInit {
  currentUser = this.authService.currentUser;
  customer = signal<Customer | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private customerService: CustomerService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.customerService.getCustomer(id).subscribe({
      next: (res: any) => {
        this.customer.set(res.data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Client introuvable.');
        this.loading.set(false);
      }
    });
  }

  deleteCustomer(): void {
    const c = this.customer();
    if (!c) return;
    if (!confirm(`Supprimer "${c.companyName}" ? Cette action est irréversible.`)) return;
    this.customerService.deleteCustomer(c.id).subscribe({
      next: () => this.router.navigate(['/customers']),
      error: () => alert('Erreur lors de la suppression.')
    });
  }

  logout(): void {
    this.authService.logout();
  }

  getStatusClass(status: CustomerStatus): string {
    switch (status) {
      case CustomerStatus.ACTIVE: return 'badge-success';
      case CustomerStatus.INACTIVE: return 'badge-warning';
      case CustomerStatus.SUSPENDED: return 'badge-danger';
      default: return 'badge-default';
    }
  }

  getTypeClass(type: CustomerType): string {
    switch (type) {
      case CustomerType.CUSTOMER: return 'badge-blue';
      case CustomerType.PROSPECT: return 'badge-purple';
      case CustomerType.LEAD: return 'badge-orange';
      case CustomerType.PARTNER: return 'badge-teal';
      default: return 'badge-default';
    }
  }
}
