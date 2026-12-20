import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../../core/services/user.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-create-user',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="create-user-container">
      <div class="navbar">
        <div class="brand">Courier B2M</div>
        <div class="user-info">
          <span>{{ currentUser()?.fullName }}</span>
          <button (click)="logout()" class="btn btn-danger">Logout</button>
        </div>
      </div>

      <div class="container">
        <div class="form-box">
          <h1>Create New User</h1>

          <div *ngIf="successMessage" class="alert alert-success">
            {{ successMessage }}
          </div>

          <div *ngIf="errorMessage" class="alert alert-error">
            {{ errorMessage }}
          </div>

          <form (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label>Full Name</label>
              <input type="text" [(ngModel)]="fullName" name="fullName" required />
            </div>

            <div class="form-group">
              <label>Email</label>
              <input type="email" [(ngModel)]="email" name="email" required />
            </div>

            <div class="form-group">
              <label>Password</label>
              <input type="password" [(ngModel)]="password" name="password" required />
            </div>

            <div class="form-group">
              <label>Phone</label>
              <input type="text" [(ngModel)]="phone" name="phone" required />
            </div>

            <div class="form-group">
              <label>Role</label>
              <select [(ngModel)]="role" name="role" required>
                <option value="">Select Role</option>
                <option value="ADMIN">Admin</option>
                <option value="WORKER">Worker</option>
                <option value="COURIER">Courier</option>
              </select>
            </div>

            <button type="submit" class="btn btn-primary" [disabled]="isLoading">
              {{ isLoading ? 'Creating...' : 'Create User' }}
            </button>
            <a routerLink="/admin" class="btn btn-secondary">Back</a>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .create-user-container {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .navbar {
      background-color: #2c3e50;
      color: white;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .brand {
      font-size: 20px;
      font-weight: 600;
    }

    .user-info {
      display: flex;
      gap: 20px;
    }

    .container {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
      background-color: #f5f5f5;
    }

    .form-box {
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 400px;
    }

    h1 {
      margin-bottom: 20px;
      color: #333;
      text-align: center;
    }

    .form-group {
      margin-bottom: 15px;
    }

    label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
      color: #333;
    }

    input, select {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
    }

    input:focus, select:focus {
      outline: none;
      border-color: #2196F3;
      box-shadow: 0 0 5px rgba(33, 150, 243, 0.3);
    }

    .alert {
      padding: 12px;
      border-radius: 4px;
      margin-bottom: 15px;
    }

    .alert-success {
      background-color: #d4edda;
      color: #155724;
    }

    .alert-error {
      background-color: #f8d7da;
      color: #721c24;
    }

    .btn {
      display: inline-block;
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      margin-right: 10px;
      margin-top: 10px;
    }

    .btn-primary {
      background-color: #2196F3;
      color: white;
      width: 100%;
      margin-right: 0;
    }

    .btn-secondary {
      background-color: #757575;
      color: white;
      margin-right: 0;
      width: 48%;
    }

    .btn-danger {
      background-color: #f44336;
      color: white;
    }
  `]
})
export class CreateUserComponent {
  fullName = '';
  email = '';
  password = '';
  phone = '';
  role = '';
  isLoading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private userService: UserService,
    private router: Router,
    protected authService: AuthService
  ) {}

  currentUser() {
    return this.authService.currentUser();
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.fullName || !this.email || !this.password || !this.phone || !this.role) {
      this.errorMessage = 'All fields are required';
      return;
    }

    this.isLoading = true;

    this.userService.createUser({
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      phone: this.phone,
      role: this.role as 'ADMIN' | 'WORKER' | 'COURIER'
    }).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'User created successfully!';
        setTimeout(() => this.router.navigate(['/admin']), 1500);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.message || 'Failed to create user';
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
