// Customer Form Component
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-layout">
      <main class="main-content">
        <h1>Customer Form</h1>
        <p>Customer creation/edit form will be implemented here.</p>
        <a routerLink="/customers" class="btn btn-secondary">Back to Customers</a>
      </main>
    </div>
  `
})
export class CustomerFormComponent {}

// Customer Detail Component
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-customer-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-layout">
      <main class="main-content">
        <h1>Customer Details</h1>
        <p>Customer details will be displayed here.</p>
        <a routerLink="/customers" class="btn btn-secondary">Back to Customers</a>
      </main>
    </div>
  `
})
export class CustomerDetailComponent {}

// Opportunity List Component
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-opportunity-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-layout">
      <main class="main-content">
        <h1>Opportunities</h1>
        <p>Opportunities list will be implemented here.</p>
        <a routerLink="/dashboard" class="btn btn-secondary">Back to Dashboard</a>
      </main>
    </div>
  `
})
export class OpportunityListComponent {}

// Task List Component
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-layout">
      <main class="main-content">
        <h1>Tasks</h1>
        <p>Tasks list will be implemented here.</p>
        <a routerLink="/dashboard" class="btn btn-secondary">Back to Dashboard</a>
      </main>
    </div>
  `
})
export class TaskListComponent {}
