import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from '@angular/router';
import { ContactService } from '../../../core/services/contact.service';
import { AuthService } from '../../../core/services/auth.service';
import { Contact } from '../../../core/models/models';

@Component({
  selector: 'app-contact-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './contact-detail.component.html',
  styleUrl: './contact-detail.component.scss'
})
export class ContactDetailComponent implements OnInit {
  currentUser = this.authService.currentUser;
  contact = signal<Contact | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contactService: ContactService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.contactService.getContact(id).subscribe({
      next: (res: any) => {
        this.contact.set(res.data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Contact introuvable.');
        this.loading.set(false);
      }
    });
  }

  setPrimary(): void {
    const c = this.contact();
    if (!c || !c.customer) return;
    this.contactService.setPrimaryContact(c.id, c.customer.id).subscribe({
      next: (res: any) => this.contact.set(res.data),
      error: () => alert('Erreur lors de la mise à jour.')
    });
  }

  deleteContact(): void {
    const c = this.contact();
    if (!c) return;
    if (!confirm(`Supprimer "${c.firstName} ${c.lastName}" ? Cette action est irréversible.`)) return;
    this.contactService.deleteContact(c.id).subscribe({
      next: () => this.router.navigate(['/contacts']),
      error: () => alert('Erreur lors de la suppression.')
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
