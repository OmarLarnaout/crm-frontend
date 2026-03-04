import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { CustomerService } from '../../core/services/customer.service';
import { OpportunityService } from '../../core/services/opportunity.service';
import { TaskService } from '../../core/services/task.service';
import { InteractionService } from '../../core/services/interaction.service';

interface StatCard {
  total: number;
  thisMonth: number;
  lastMonth: number;
  change: number;
  changeLabel: string;
  positive: boolean;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  currentUser = this.authService.currentUser;
  loading = signal(true);

  stats = signal({
    customers:     this.emptyStat(),
    opportunities: this.emptyStat(),
    tasks:         this.emptyStat(),
    interactions:  this.emptyStat()
  });

  constructor(
    private authService: AuthService,
    private customerService: CustomerService,
    private opportunityService: OpportunityService,
    private taskService: TaskService,
    private interactionService: InteractionService
  ) {}

  ngOnInit(): void {
    forkJoin({
      customers:     this.customerService.getCustomers(0, 1000),
      opportunities: this.opportunityService.getOpportunities(0, 1000),
      tasks:         this.taskService.getTasks(0, 1000),
      interactions:  this.interactionService.getInteractions(0, 1000)
    }).subscribe({
      next: (res: any) => {
        const toArray = (r: any) => {
          const d = r?.data;
          return Array.isArray(d) ? d : (d?.content ?? []);
        };
        this.stats.set({
          customers:     this.computeStat(toArray(res.customers)),
          opportunities: this.computeStat(toArray(res.opportunities)),
          tasks:         this.computeStat(toArray(res.tasks)),
          interactions:  this.computeStat(toArray(res.interactions))
        });
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  private emptyStat(): StatCard {
    return { total: 0, thisMonth: 0, lastMonth: 0, change: 0, changeLabel: '—', positive: true };
  }

  private computeStat(items: any[]): StatCard {
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();
    const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
    const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;

    const countThisMonth = items.filter(i => {
      const d = new Date(i.createdAt);
      return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    }).length;

    const countLastMonth = items.filter(i => {
      const d = new Date(i.createdAt);
      return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
    }).length;

    let change = 0;
    let changeLabel = 'Aucune donnée le mois dernier';
    let positive = true;

    if (countLastMonth > 0) {
      change = Math.round(((countThisMonth - countLastMonth) / countLastMonth) * 100);
      positive = change >= 0;
      changeLabel = `${positive ? '+' : ''}${change}% vs mois dernier`;
    } else if (countThisMonth > 0) {
      changeLabel = `+${countThisMonth} ce mois-ci`;
      positive = true;
    }

    return { total: items.length, thisMonth: countThisMonth, lastMonth: countLastMonth, change, changeLabel, positive };
  }

  logout(): void {
    this.authService.logout();
  }
}
