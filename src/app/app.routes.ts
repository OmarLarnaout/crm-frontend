import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'customers',
    canActivate: [authGuard],
    loadComponent: () => import('./features/customers/customer-list/customer-list.component').then(m => m.CustomerListComponent)
  },
  {
    path: 'customers/create',
    canActivate: [authGuard],
    loadComponent: () => import('./features/customers/customer-form/customer-form.component').then(m => m.CustomerFormComponent)
  },
  {
    path: 'customers/:id/edit',
    canActivate: [authGuard],
    loadComponent: () => import('./features/customers/customer-form/customer-form.component').then(m => m.CustomerFormComponent)
  },
  {
    path: 'customers/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/customers/customer-detail/customer-detail.component').then(m => m.CustomerDetailComponent)
  },
  {
    path: 'contacts',
    canActivate: [authGuard],
    loadComponent: () => import('./features/contacts/contact-list/contact-list.component').then(m => m.ContactListComponent)
  },
  {
    path: 'contacts/create',
    canActivate: [authGuard],
    loadComponent: () => import('./features/contacts/contact-form/contact-form.component').then(m => m.ContactFormComponent)
  },
  {
    path: 'contacts/:id/edit',
    canActivate: [authGuard],
    loadComponent: () => import('./features/contacts/contact-form/contact-form.component').then(m => m.ContactFormComponent)
  },
  {
    path: 'contacts/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/contacts/contact-detail/contact-detail.component').then(m => m.ContactDetailComponent)
  },
  {
    path: 'opportunities',
    canActivate: [authGuard],
    loadComponent: () => import('./features/opportunities/opportunity-list/opportunity-list.component').then(m => m.OpportunityListComponent)
  },
  {
    path: 'opportunities/create',
    canActivate: [authGuard],
    loadComponent: () => import('./features/opportunities/opportunity-form/opportunity-form.component').then(m => m.OpportunityFormComponent)
  },
  {
    path: 'opportunities/:id/edit',
    canActivate: [authGuard],
    loadComponent: () => import('./features/opportunities/opportunity-form/opportunity-form.component').then(m => m.OpportunityFormComponent)
  },
  {
    path: 'opportunities/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/opportunities/opportunity-detail/opportunity-detail.component').then(m => m.OpportunityDetailComponent)
  },
  {
    path: 'interactions',
    canActivate: [authGuard],
    loadComponent: () => import('./features/interactions/interaction-list/interaction-list.component').then(m => m.InteractionListComponent)
  },
  {
    path: 'interactions/create',
    canActivate: [authGuard],
    loadComponent: () => import('./features/interactions/interaction-form/interaction-form.component').then(m => m.InteractionFormComponent)
  },
  {
    path: 'interactions/:id/edit',
    canActivate: [authGuard],
    loadComponent: () => import('./features/interactions/interaction-form/interaction-form.component').then(m => m.InteractionFormComponent)
  },
  {
    path: 'interactions/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/interactions/interaction-detail/interaction-detail.component').then(m => m.InteractionDetailComponent)
  },
  {
    path: 'tasks',
    canActivate: [authGuard],
    loadComponent: () => import('./features/tasks/task-list/task-list.component').then(m => m.TaskListComponent)
  },
  {
    path: 'tasks/create',
    canActivate: [authGuard],
    loadComponent: () => import('./features/tasks/task-form/task-form.component').then(m => m.TaskFormComponent)
  },
  {
    path: 'tasks/:id/edit',
    canActivate: [authGuard],
    loadComponent: () => import('./features/tasks/task-form/task-form.component').then(m => m.TaskFormComponent)
  },
  {
    path: 'tasks/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/tasks/task-detail/task-detail.component').then(m => m.TaskDetailComponent)
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];
