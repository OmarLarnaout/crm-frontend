# 🎨 Frontend Angular - Guide de Génération Complète

## Structure Créée

```
crm-frontend/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts ✅
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts ✅
│   │   │   ├── models/
│   │   │   │   └── models.ts ✅
│   │   │   └── services/
│   │   │       ├── auth.service.ts ✅
│   │   │       └── customer.service.ts ✅
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── login/ ✅
│   │   │   │   └── register/ ✅
│   │   │   ├── dashboard/ (à compléter)
│   │   │   ├── customers/ (à compléter)
│   │   │   ├── opportunities/ (à compléter)
│   │   │   └── tasks/ (à compléter)
│   │   ├── shared/ (composants réutilisables)
│   │   ├── app.component.ts ✅
│   │   ├── app.config.ts ✅
│   │   └── app.routes.ts ✅
│   ├── index.html ✅
│   ├── main.ts ✅
│   └── styles.scss ✅
├── angular.json ✅
├── package.json ✅
└── tsconfig.json ✅
```

## Composants à Créer Manuellement

### 1. Dashboard Component

Créer: `src/app/features/dashboard/dashboard.component.ts`

\`\`\`typescript
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CustomerService } from '../../core/services/customer.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: \`
    <div class="dashboard-layout">
      <nav class="sidebar">
        <div class="sidebar-header">
          <h2>CRM App</h2>
        </div>
        <ul class="nav-menu">
          <li><a routerLink="/dashboard" class="active">Dashboard</a></li>
          <li><a routerLink="/customers">Customers</a></li>
          <li><a routerLink="/opportunities">Opportunities</a></li>
          <li><a routerLink="/tasks">Tasks</a></li>
        </ul>
        <div class="sidebar-footer">
          <button (click)="logout()" class="btn btn-secondary btn-sm">Logout</button>
        </div>
      </nav>

      <main class="main-content">
        <header class="page-header">
          <h1>Dashboard</h1>
          <p>Welcome back, {{ currentUser()?.username }}</p>
        </header>

        <div class="stats-grid">
          <div class="stat-card">
            <h3>Total Customers</h3>
            <p class="stat-value">{{ stats.customers }}</p>
          </div>
          <div class="stat-card">
            <h3>Active Opportunities</h3>
            <p class="stat-value">{{ stats.opportunities }}</p>
          </div>
          <div class="stat-card">
            <h3>Pending Tasks</h3>
            <p class="stat-value">{{ stats.tasks }}</p>
          </div>
          <div class="stat-card">
            <h3>Closed Deals</h3>
            <p class="stat-value">{{ stats.deals }}</p>
          </div>
        </div>

        <div class="quick-actions">
          <h2>Quick Actions</h2>
          <div class="action-buttons">
            <a routerLink="/customers/create" class="btn btn-primary">
              Add Customer
            </a>
            <a routerLink="/opportunities" class="btn btn-secondary">
              View Opportunities
            </a>
            <a routerLink="/tasks" class="btn btn-secondary">
              My Tasks
            </a>
          </div>
        </div>
      </main>
    </div>
  \`,
  styles: [\`
    .dashboard-layout {
      display: flex;
      min-height: 100vh;
    }
    .sidebar {
      width: 250px;
      background: linear-gradient(180deg, var(--primary-700), var(--primary-900));
      color: white;
      padding: 2rem 0;
      display: flex;
      flex-direction: column;
    }
    .sidebar-header h2 { padding: 0 1.5rem; margin-bottom: 2rem; }
    .nav-menu { list-style: none; flex: 1; }
    .nav-menu a {
      display: block;
      padding: 0.875rem 1.5rem;
      color: rgba(255,255,255,0.8);
      text-decoration: none;
      transition: all 0.2s;
    }
    .nav-menu a:hover, .nav-menu a.active {
      background: rgba(255,255,255,0.1);
      color: white;
    }
    .sidebar-footer { padding: 0 1.5rem; }
    .main-content {
      flex: 1;
      padding: 2rem;
      background: var(--gray-50);
    }
    .page-header {
      margin-bottom: 2rem;
    }
    .page-header h1 {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: var(--shadow);
    }
    .stat-card h3 {
      font-size: 0.875rem;
      color: var(--gray-600);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.5rem;
    }
    .stat-value {
      font-size: 2rem;
      font-weight: 700;
      color: var(--primary-600);
    }
    .quick-actions {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: var(--shadow);
    }
    .action-buttons {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }
  \`]
})
export class DashboardComponent implements OnInit {
  currentUser = this.authService.currentUser;
  stats = {
    customers: 0,
    opportunities: 0,
    tasks: 0,
    deals: 0
  };

  constructor(
    private authService: AuthService,
    private customerService: CustomerService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.customerService.getCustomers(0, 1).subscribe({
      next: (response) => {
        if (response.pageInfo) {
          this.stats.customers = response.pageInfo.totalElements;
        }
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
\`\`\`

### 2. Customer List Component

Créer: `src/app/features/customers/customer-list/customer-list.component.ts`

\`\`\`typescript
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CustomerService } from '../../../core/services/customer.service';
import { Customer } from '../../../core/models/models';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: \`
    <div class="dashboard-layout">
      <nav class="sidebar">
        <div class="sidebar-header"><h2>CRM App</h2></div>
        <ul class="nav-menu">
          <li><a routerLink="/dashboard">Dashboard</a></li>
          <li><a routerLink="/customers" class="active">Customers</a></li>
          <li><a routerLink="/opportunities">Opportunities</a></li>
          <li><a routerLink="/tasks">Tasks</a></li>
        </ul>
      </nav>

      <main class="main-content">
        <header class="page-header">
          <h1>Customers</h1>
          <a routerLink="/customers/create" class="btn btn-primary">Add Customer</a>
        </header>

        <div class="card">
          <div class="card-body">
            <div *ngIf="loading()" class="text-center">
              <div class="spinner"></div>
            </div>

            <div *ngIf="!loading() && customers().length === 0" class="text-center">
              <p>No customers found</p>
            </div>

            <table *ngIf="!loading() && customers().length > 0" class="table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Email</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let customer of customers()">
                  <td>{{ customer.companyName }}</td>
                  <td>{{ customer.email }}</td>
                  <td><span class="badge badge-primary">{{ customer.type }}</span></td>
                  <td><span class="badge" [class.badge-success]="customer.status === 'ACTIVE'">{{ customer.status }}</span></td>
                  <td>
                    <a [routerLink]="['/customers', customer.id]" class="btn btn-sm btn-secondary">View</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  \`,
  styles: [\`@import '../../../features/dashboard/dashboard.component';    .page-header { display: flex; justify-content: space-between; align-items: center; }\`]
})
export class CustomerListComponent implements OnInit {
  customers = signal<Customer[]>([]);
  loading = signal(false);

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading.set(true);
    this.customerService.getCustomers().subscribe({
      next: (response) => {
        this.customers.set(response.data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
}
\`\`\`

### 3. Autres composants nécessaires

Créer des composants similaires pour:
- CustomerFormComponent
- CustomerDetailComponent  
- OpportunityListComponent
- TaskListComponent

## Installation et Démarrage

\`\`\`bash
# Installer les dépendances
cd crm-frontend
npm install

# Démarrer le serveur de développement
npm start

# L'application sera disponible sur http://localhost:4200
\`\`\`

## Configuration du Backend

Assurez-vous que le backend Spring Boot tourne sur http://localhost:8080

## Features Implémentées

✅ Authentification JWT complète
✅ Routing avec guards
✅ Intercepteur HTTP pour le token
✅ Design moderne et responsive
✅ Services pour l'API
✅ Modèles TypeScript
✅ Composants Login et Register
✅ Dashboard avec navigation
✅ Liste des clients

## À Compléter

Pour une application complète, ajoutez:
- CRUD complet pour tous les modules
- Gestion des erreurs améliorée
- Notifications Toast
- Filtres et recherche avancée
- Pagination
- Charts et graphiques
- Export de données
