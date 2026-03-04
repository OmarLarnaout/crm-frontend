import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { InteractionService } from '../../../core/services/interaction.service';
import { AuthService } from '../../../core/services/auth.service';
import { Interaction, InteractionType, InteractionOutcome } from '../../../core/models/models';

@Component({
  selector: 'app-interaction-list',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './interaction-list.component.html',
  styleUrl: './interaction-list.component.scss'
})
export class InteractionListComponent implements OnInit {
  currentUser = this.authService.currentUser;
  interactions = signal<Interaction[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  totalPages = signal(0);

  searchQuery = '';
  selectedType: InteractionType | '' = '';

  readonly InteractionType = InteractionType;

  private allInteractions: Interaction[] = [];

  constructor(private interactionService: InteractionService, private authService: AuthService) {}

  ngOnInit(): void { this.loadInteractions(); }

  loadInteractions(): void {
    this.loading.set(true);
    this.error.set(null);
    this.interactionService.getInteractions(0, 1000).subscribe({
      next: (res: any) => {
        const data = res.data;
        this.allInteractions = Array.isArray(data) ? data : (data?.content ?? []);
        this.applyFilters();
        this.loading.set(false);
      },
      error: () => { this.error.set('Erreur lors du chargement des interactions.'); this.loading.set(false); }
    });
  }

  applyFilters(): void {
    const search = this.searchQuery.trim().toLowerCase();
    let filtered = this.allInteractions.filter(i => {
      const matchSearch = !search || [
        i.subject, i.notes, i.type, i.outcome,
        i.customer?.companyName, i.user?.firstName,
        i.user?.lastName, i.user?.username
      ].some(v => v?.toLowerCase().includes(search));
      const matchType = !this.selectedType || i.type === this.selectedType;
      return matchSearch && matchType;
    });

    this.totalElements.set(filtered.length);
    const size = this.pageSize();
    this.totalPages.set(Math.ceil(filtered.length / size));
    const start = this.currentPage() * size;
    this.interactions.set(filtered.slice(start, start + size));
  }

  onSearch(): void { this.currentPage.set(0); this.applyFilters(); }
  onFilterChange(): void { this.currentPage.set(0); this.applyFilters(); }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages()) { this.currentPage.set(page); this.applyFilters(); }
  }

  getPages(): number[] { return Array.from({ length: this.totalPages() }, (_, i) => i); }

  deleteInteraction(i: Interaction): void {
    if (!confirm(`Supprimer "${i.subject}" ?`)) return;
    this.interactionService.deleteInteraction(i.id).subscribe({
      next: () => { this.allInteractions = this.allInteractions.filter(x => x.id !== i.id); this.applyFilters(); },
      error: () => alert('Erreur lors de la suppression.')
    });
  }

  getTypeClass(type: InteractionType): string {
    switch (type) {
      case InteractionType.CALL:         return 'badge-blue';
      case InteractionType.EMAIL:        return 'badge-purple';
      case InteractionType.MEETING:      return 'badge-success';
      case InteractionType.NOTE:         return 'badge-default';
      case InteractionType.TASK:         return 'badge-orange';
      case InteractionType.DEMO:         return 'badge-teal';
      case InteractionType.PRESENTATION: return 'badge-warning';
      default: return 'badge-default';
    }
  }

  getOutcomeClass(outcome?: InteractionOutcome): string {
    switch (outcome) {
      case InteractionOutcome.SUCCESSFUL:         return 'badge-success';
      case InteractionOutcome.FOLLOW_UP_REQUIRED: return 'badge-warning';
      case InteractionOutcome.NO_ANSWER:          return 'badge-default';
      case InteractionOutcome.NOT_INTERESTED:     return 'badge-danger';
      case InteractionOutcome.INTERESTED:         return 'badge-teal';
      case InteractionOutcome.SCHEDULED_MEETING:  return 'badge-blue';
      default: return 'badge-default';
    }
  }

  logout(): void { this.authService.logout(); }
}
