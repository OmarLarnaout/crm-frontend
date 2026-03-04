import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../../core/services/contact.service';
import { AuthService } from '../../../core/services/auth.service';
import { Contact } from '../../../core/models/models';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.scss'
})
export class ContactListComponent implements OnInit {
  currentUser = this.authService.currentUser;
  contacts = signal<Contact[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  // Pagination
  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  totalPages = signal(0);

  // Filters
  searchQuery = '';
  private allContacts: Contact[] = [];

  constructor(
    private contactService: ContactService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.loading.set(true);
    this.error.set(null);

    this.contactService.getContacts(0, 1000).subscribe({
      next: (response: any) => {
        const data = response.data;
        if (Array.isArray(data)) {
          this.allContacts = data;
        } else if (data?.content && Array.isArray(data.content)) {
          this.allContacts = data.content;
        } else {
          this.allContacts = [];
        }
        this.applyFilters();
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erreur lors du chargement des contacts.');
        this.loading.set(false);
      }
    });
  }

  applyFilters(): void {
    const search = this.searchQuery.trim().toLowerCase();

    let filtered = this.allContacts.filter(c => {
      return !search || [
        c.firstName,
        c.lastName,
        c.email,
        c.phone,
        c.mobilePhone,
        c.position,
        c.department,
        c.customer?.companyName,
        c.notes
      ].some(v => v?.toLowerCase().includes(search));
    });

    this.totalElements.set(filtered.length);
    const size = this.pageSize();
    this.totalPages.set(Math.ceil(filtered.length / size));

    const start = this.currentPage() * size;
    this.contacts.set(filtered.slice(start, start + size));
  }

  onSearch(): void {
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

  deleteContact(contact: Contact): void {
    if (!confirm(`Supprimer "${contact.firstName} ${contact.lastName}" ? Cette action est irréversible.`)) return;
    this.contactService.deleteContact(contact.id).subscribe({
      next: () => {
        this.allContacts = this.allContacts.filter(c => c.id !== contact.id);
        this.applyFilters();
      },
      error: () => alert('Erreur lors de la suppression.')
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
