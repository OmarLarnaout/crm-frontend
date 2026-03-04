import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../../core/services/contact.service';
import { CustomerService } from '../../../core/services/customer.service';
import { AuthService } from '../../../core/services/auth.service';
import { Customer } from '../../../core/models/models';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss'
})
export class ContactFormComponent implements OnInit {
  currentUser = this.authService.currentUser;
  isEdit = false;
  contactId: number | null = null;
  loading = signal(false);
  saving = signal(false);
  error = signal<string | null>(null);
  customers = signal<Customer[]>([]);

  form = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    mobilePhone: '',
    position: '',
    department: '',
    isPrimary: false,
    notes: '',
    customerId: null as number | null
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contactService: ContactService,
    private customerService: CustomerService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCustomers();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.contactId = Number(id);
      this.loading.set(true);
      this.contactService.getContact(this.contactId).subscribe({
        next: (res: any) => {
          const c = res.data;
          this.form = {
            firstName: c.firstName ?? '',
            lastName: c.lastName ?? '',
            email: c.email ?? '',
            phone: c.phone ?? '',
            mobilePhone: c.mobilePhone ?? '',
            position: c.position ?? '',
            department: c.department ?? '',
            isPrimary: c.isPrimary ?? false,
            notes: c.notes ?? '',
            customerId: c.customer?.id ?? null
          };
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Contact introuvable.');
          this.loading.set(false);
        }
      });
    }
  }

  loadCustomers(): void {
    this.customerService.getCustomers(0, 1000).subscribe({
      next: (res: any) => {
        const data = res.data;
        if (Array.isArray(data)) {
          this.customers.set(data);
        } else if (data?.content) {
          this.customers.set(data.content);
        }
      },
      error: () => {}
    });
  }

  save(): void {
    if (!this.form.firstName.trim() || !this.form.lastName.trim()) {
      this.error.set('Le prénom et le nom sont obligatoires.');
      return;
    }
    if (!this.form.customerId) {
      this.error.set('Veuillez sélectionner une société.');
      return;
    }
    this.saving.set(true);
    this.error.set(null);

    const payload: any = { ...this.form };

    const request$ = this.isEdit && this.contactId
      ? this.contactService.updateContact(this.contactId, payload)
      : this.contactService.createContact(payload);

    request$.subscribe({
      next: (res: any) => {
        const id = res.data?.id ?? this.contactId;
        this.router.navigate(['/contacts', id]);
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
