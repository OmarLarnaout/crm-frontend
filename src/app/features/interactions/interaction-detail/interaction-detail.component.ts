import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from '@angular/router';
import { InteractionService } from '../../../core/services/interaction.service';
import { AuthService } from '../../../core/services/auth.service';
import { Interaction, InteractionType, InteractionOutcome } from '../../../core/models/models';

@Component({
  selector: 'app-interaction-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './interaction-detail.component.html',
  styleUrl: './interaction-detail.component.scss'
})
export class InteractionDetailComponent implements OnInit {
  currentUser = this.authService.currentUser;
  interaction = signal<Interaction | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute, private router: Router,
    private interactionService: InteractionService, private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.interactionService.getInteraction(id).subscribe({
      next: (res: any) => { this.interaction.set(res.data); this.loading.set(false); },
      error: () => { this.error.set('Interaction introuvable.'); this.loading.set(false); }
    });
  }

  delete(): void {
    const i = this.interaction();
    if (!i || !confirm(`Supprimer "${i.subject}" ?`)) return;
    this.interactionService.deleteInteraction(i.id).subscribe({
      next: () => this.router.navigate(['/interactions']),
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
