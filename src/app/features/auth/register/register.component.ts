import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <h1>Create Account</h1>
          <p>Join our CRM platform</p>
        </div>
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="login-form">
          <div *ngIf="error()" class="alert alert-danger">{{ error() }}</div>
          <div class="form-group">
            <label class="form-label">Username</label>
            <input type="text" class="form-control" formControlName="username"/>
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" formControlName="email"/>
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" formControlName="password"/>
          </div>
          <button type="submit" class="btn btn-primary btn-block" [disabled]="registerForm.invalid || loading()">
            <span *ngIf="!loading()">Create Account</span>
            <span *ngIf="loading()">Creating...</span>
          </button>
          <div class="text-center mt-4">
            <a routerLink="/login">Sign in instead</a>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`@import '../login/login.component.scss';`]
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      firstName: [''],
      lastName: ['']
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.loading.set(true);
      this.authService.register(this.registerForm.value).subscribe({
        next: () => {
          this.loading.set(false);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.loading.set(false);
          this.error.set(err.error?.message || 'Registration failed');
        }
      });
    }
  }
}
