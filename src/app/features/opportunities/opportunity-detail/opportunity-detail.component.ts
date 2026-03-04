import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from '@angular/router';
import { OpportunityService } from '../../../core/services/opportunity.service';
import { AuthService } from '../../../core/services/auth.service';
import { Opportunity, OpportunityStatus, OpportunityStage } from '../../../core/models/models';

@Component({
  selector: 'app-opportunity-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './opportunity-detail.component.html',
  styleUrl: './opportunity-detail.component.scss'
})
export class OpportunityDetailComponent implements OnInit {
  currentUser = this.authService.currentUser;
  opportunity = signal<Opportunity | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private opportunityService: OpportunityService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.opportunityService.getOpportunity(id).subscribe({
      next: (res: any) => { this.opportunity.set(res.data); this.loading.set(false); },
      error: () => { this.error.set('Opportunité introuvable.'); this.loading.set(false); }
    });
  }

  delete(): void {
    const o = this.opportunity();
    if (!o || !confirm(`Supprimer "${o.name}" ?`)) return;
    this.opportunityService.deleteOpportunity(o.id).subscribe({
      next: () => this.router.navigate(['/opportunities']),
      error: () => alert('Erreur lors de la suppression.')
    });
  }

  logout(): void { this.authService.logout(); }

  getStatusClass(status: OpportunityStatus): string {
    switch (status) {
      case OpportunityStatus.OPEN: return 'badge-blue';
      case OpportunityStatus.WON:  return 'badge-success';
      case OpportunityStatus.LOST: return 'badge-danger';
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
