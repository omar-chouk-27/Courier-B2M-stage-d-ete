import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../../core/services/user.service';
import { OrderService } from '../../../core/services/order.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="admin-dashboard">
      <div class="navbar">
        <div class="brand">Courier B2M - Admin</div>
        <div class="user-info">
          <span>{{ currentUser()?.fullName }}</span>
          <button (click)="logout()" class="btn btn-danger">Logout</button>
        </div>
      </div>

      <div class="container">
        <h1>Admin Dashboard</h1>

        <div class="grid">
          <div class="card">
            <h3>User Management</h3>
            <p>Manage users, roles, and permissions</p>
            <a routerLink="/admin/users" class="btn btn-primary">Manage Users</a>
          </div>

          <div class="card">
            <h3>Create User</h3>
            <p>Create new admin, worker, or courier accounts</p>
            <a routerLink="/admin/create-user" class="btn btn-primary">Create User</a>
          </div>

          <div class="card">
            <h3>All Orders</h3>
            <p>View and manage all orders in the system</p>
            <a routerLink="/worker/orders" class="btn btn-primary">View Orders</a>
          </div>

          <div class="card">
            <h3>Dashboard Stats</h3>
            <p>Total Users: {{ totalUsers }}</p>
            <p>Active Couriers: {{ activeCouriers }}</p>
            <p>Pending Orders: {{ pendingOrders }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-dashboard {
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
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .brand {
      font-size: 20px;
      font-weight: 600;
    }

    .user-info {
      display: flex;
      gap: 20px;
      align-items: center;
    }

    .container {
      flex: 1;
      overflow-y: auto;
      padding: 30px 20px;
    }

    h1 {
      margin-bottom: 30px;
      color: #333;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
    }

    .card {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }

    .card:hover {
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
      transform: translateY(-2px);
    }

    .card h3 {
      margin-bottom: 10px;
      color: #2196F3;
    }

    .card p {
      color: #666;
      margin-bottom: 15px;
      font-size: 14px;
    }

    .btn {
      display: inline-block;
      padding: 10px 20px;
      border-radius: 4px;
      text-decoration: none;
      text-align: center;
      cursor: pointer;
      border: none;
      font-weight: 500;
    }

    .btn-primary {
      background-color: #2196F3;
      color: white;
    }

    .btn-danger {
      background-color: #f44336;
      color: white;
      padding: 8px 16px;
      font-size: 14px;
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  totalUsers = 0;
  activeCouriers = 0;
  pendingOrders = 0;

  constructor(
    private userService: UserService,
    private orderService: OrderService,
    protected authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  currentUser() {
    return this.authService.currentUser();
  }

  loadDashboardData(): void {
    this.userService.getAllUsers().subscribe(users => {
      this.totalUsers = users.length;
      this.activeCouriers = users.filter(u => u.role === 'COURIER' && u.active).length;
    });

    this.orderService.getOrdersByStatus('PENDING').subscribe(orders => {
      this.pendingOrders = orders.length;
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
