import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OpportunityService } from '../../../core/services/opportunity.service';
import { AuthService } from '../../../core/services/auth.service';
import { Opportunity, OpportunityStatus, OpportunityStage } from '../../../core/models/models';

@Component({
  selector: 'app-opportunity-list',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './opportunity-list.component.html',
  styleUrl: './opportunity-list.component.scss'
})
export class OpportunityListComponent implements OnInit {
  currentUser = this.authService.currentUser;
  opportunities = signal<Opportunity[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  totalPages = signal(0);

  searchQuery = '';
  selectedStatus: OpportunityStatus | '' = '';
  selectedStage: OpportunityStage | '' = '';

  readonly OpportunityStatus = OpportunityStatus;
  readonly OpportunityStage = OpportunityStage;

  private allOpportunities: Opportunity[] = [];

  constructor(
    private opportunityService: OpportunityService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadOpportunities();
  }

  loadOpportunities(): void {
    this.loading.set(true);
    this.error.set(null);
    this.opportunityService.getOpportunities(0, 1000).subscribe({
      next: (response: any) => {
        const data = response.data;
        this.allOpportunities = Array.isArray(data) ? data : (data?.content ?? []);
        this.applyFilters();
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Erreur lors du chargement des opportunités.');
        this.loading.set(false);
      }
    });
  }

  applyFilters(): void {
    const search = this.searchQuery.trim().toLowerCase();
    const status = this.selectedStatus;
    const stage = this.selectedStage;

    let filtered = this.allOpportunities.filter(o => {
      const matchSearch = !search || [
        o.name, o.description, o.status, o.stage, o.currency,
        o.customer?.companyName, o.assignedTo?.firstName,
        o.assignedTo?.lastName, o.assignedTo?.username, o.notes
      ].some(v => v?.toLowerCase().includes(search));
      const matchStatus = !status || o.status === status;
      const matchStage = !stage || o.stage === stage;
      return matchSearch && matchStatus && matchStage;
    });

    this.totalElements.set(filtered.length);
    const size = this.pageSize();
    this.totalPages.set(Math.ceil(filtered.length / size));
    const start = this.currentPage() * size;
    this.opportunities.set(filtered.slice(start, start + size));
  }

  onSearch(): void { this.currentPage.set(0); this.applyFilters(); }
  onFilterChange(): void { this.currentPage.set(0); this.applyFilters(); }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages()) {
      this.currentPage.set(page);
      this.applyFilters();
    }
  }

  getPages(): number[] {
    return Array.from({ length: this.totalPages() }, (_, i) => i);
  }

  deleteOpportunity(opp: Opportunity): void {
    if (!confirm(`Supprimer "${opp.name}" ? Cette action est irréversible.`)) return;
    this.opportunityService.deleteOpportunity(opp.id).subscribe({
      next: () => {
        this.allOpportunities = this.allOpportunities.filter(o => o.id !== opp.id);
        this.applyFilters();
      },
      error: () => alert('Erreur lors de la suppression.')
    });
  }

  logout(): void { this.authService.logout(); }

  getStatusClass(status: OpportunityStatus): string {
    switch (status) {
      case OpportunityStatus.OPEN: return 'badge-blue';
      case OpportunityStatus.WON:  return 'badge-success';
      case OpportunityStatus.LOST: return 'badge-danger';
      case OpportunityStatus.ABANDONED: return 'badge-default';
      default: return 'badge-default';
    }
  }

  getStageClass(stage: OpportunityStage): string {
    switch (stage) {
      case OpportunityStage.PROSPECTING:   return 'badge-purple';
      case OpportunityStage.QUALIFICATION: return 'badge-orange';
      case OpportunityStage.PROPOSAL:      return 'badge-blue';
      case OpportunityStage.NEGOTIATION:   return 'badge-warning';
      case OpportunityStage.CLOSED_WON:    return 'badge-success';
      case OpportunityStage.CLOSED_LOST:   return 'badge-danger';
      default: return 'badge-default';
    }
  }
}
