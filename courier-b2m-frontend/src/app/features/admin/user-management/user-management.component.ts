import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../../core/services/user.service';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="user-management">
      <div class="navbar">
        <div class="brand">Courier B2M - User Management</div>
        <div class="user-info">
          <a routerLink="/admin" class="btn btn-secondary">Back to Dashboard</a>
          <button (click)="logout()" class="btn btn-danger">Logout</button>
        </div>
      </div>

      <div class="container">
        <h1>Manage Users</h1>

        <table class="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users">
              <td>{{ user.fullName }}</td>
              <td>{{ user.email }}</td>
              <td>{{ user.phone }}</td>
              <td><span class="role-badge" [ngClass]="'role-' + user.role.toLowerCase()">{{ user.role }}</span></td>
              <td><span class="status-badge" [ngClass]="user.active ? 'active' : 'inactive'">{{ user.active ? 'Active' : 'Inactive' }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .user-management {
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
      gap: 10px;
    }

    .container {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
    }

    h1 {
      margin-bottom: 20px;
    }

    .users-table {
      width: 100%;
      border-collapse: collapse;
      background: white;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .users-table thead {
      background-color: #f5f5f5;
    }

    .users-table th, .users-table td {
      padding: 15px;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }

    .users-table th {
      font-weight: 600;
      color: #333;
    }

    .role-badge {
      padding: 5px 10px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
    }

    .role-admin {
      background-color: #ffebee;
      color: #c62828;
    }

    .role-worker {
      background-color: #e3f2fd;
      color: #1565c0;
    }

    .role-courier {
      background-color: #f3e5f5;
      color: #6a1b9a;
    }

    .status-badge {
      padding: 5px 10px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
    }

    .status-badge.active {
      background-color: #c8e6c9;
      color: #2e7d32;
    }

    .status-badge.inactive {
      background-color: #efebe9;
      color: #bf360c;
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      display: inline-block;
    }

    .btn-secondary {
      background-color: #90caf9;
      color: white;
    }

    .btn-danger {
      background-color: #ef5350;
      color: white;
    }
  `]
})
export class UserManagementComponent implements OnInit {
  users: User[] = [];

  constructor(
    private userService: UserService,
    protected authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe(users => {
      this.users = users;
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
