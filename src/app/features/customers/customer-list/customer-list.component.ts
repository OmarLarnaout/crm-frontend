import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../../core/services/customer.service';
import { AuthService } from '../../../core/services/auth.service';
import { Customer, CustomerStatus, CustomerType } from '../../../core/models/models';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.scss'
})
export class CustomerListComponent implements OnInit {
  currentUser = this.authService.currentUser;
  customers = signal<Customer[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  // Pagination
  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  totalPages = signal(0);

  // Filters
  searchQuery = '';
  selectedStatus: CustomerStatus | '' = '';
  selectedType: CustomerType | '' = '';

  private allCustomers: Customer[] = [];

  readonly CustomerStatus = CustomerStatus;
  readonly CustomerType = CustomerType;

  constructor(
    private customerService: CustomerService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading.set(true);
    this.error.set(null);

    this.customerService.getCustomers(0, 1000).subscribe({
      next: (response: any) => {
        const data = response.data;
        if (Array.isArray(data)) {
          this.allCustomers = data;
        } else if (data?.content && Array.isArray(data.content)) {
          this.allCustomers = data.content;
        } else {
          this.allCustomers = [];
        }
        this.applyFilters();
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erreur lors du chargement des clients.');
        this.loading.set(false);
      }
    });
  }

  applyFilters(): void {
    const search = this.searchQuery.trim().toLowerCase();
    const status = this.selectedStatus;
    const type = this.selectedType;

    let filtered = this.allCustomers.filter(c => {
      const matchSearch = !search || [
        c.companyName,
        c.email,
        c.phone,
        c.city,
        c.country,
        c.industry,
        c.website,
        c.address,
        c.postalCode,
        c.type,
        c.status,
        c.assignedTo?.firstName,
        c.assignedTo?.lastName,
        c.assignedTo?.username,
        c.notes
      ].some(v => v?.toLowerCase().includes(search));
      const matchStatus = !status || c.status === status;
      const matchType = !type || c.type === type;
      return matchSearch && matchStatus && matchType;
    });

    this.totalElements.set(filtered.length);
    const size = this.pageSize();
    this.totalPages.set(Math.ceil(filtered.length / size));

    const start = this.currentPage() * size;
    this.customers.set(filtered.slice(start, start + size));
  }

  onSearch(): void {
    this.currentPage.set(0);
    this.applyFilters();
  }

  onFilterChange(): void {
    this.currentPage.set(0);
    this.applyFilters();
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages()) {
      this.currentPage.set(page);
      this.applyFilters();
    }
  }

  getPages(): number[] {
    return Array.from({ length: this.totalPages() }, (_, i) => i);
  }

  deleteCustomer(customer: Customer): void {
    if (!confirm(`Supprimer "${customer.companyName}" ? Cette action est irréversible.`)) return;
    this.customerService.deleteCustomer(customer.id).subscribe({
      next: () => {
        this.allCustomers = this.allCustomers.filter(c => c.id !== customer.id);
        this.applyFilters();
      },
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
