import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { AuthService } from '../../../core/services/auth.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-worker-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="worker-dashboard">
      <div class="navbar">
        <div class="brand">Courier B2M - Worker Dashboard</div>
        <div class="user-info">
          <span>{{ currentUser()?.fullName }}</span>
          <button (click)="logout()" class="btn btn-danger">Logout</button>
        </div>
      </div>

      <div class="container">
        <h1>Worker Dashboard</h1>

        <div class="actions">
          <a routerLink="/worker/create-order" class="btn btn-primary">Create Order</a>
          <a routerLink="/worker/kanban" class="btn btn-primary">View Orders (Kanban)</a>
        </div>

        <div class="stats">
          <div class="stat-card">
            <h3>Total Orders</h3>
            <p class="number">{{ orders.length }}</p>
          </div>
          <div class="stat-card">
            <h3>Pending</h3>
            <p class="number">{{ orders.filter(o => o.status === 'PENDING').length }}</p>
          </div>
          <div class="stat-card">
            <h3>In Transit</h3>
            <p class="number">{{ orders.filter(o => o.status === 'IN_TRANSIT').length }}</p>
          </div>
          <div class="stat-card">
            <h3>Delivered</h3>
            <p class="number">{{ orders.filter(o => o.status === 'DELIVERED').length }}</p>
          </div>
        </div>

        <h2>Recent Orders</h2>
        <div class="orders-list">
          <div *ngFor="let order of orders.slice(0, 5)" class="order-card">
            <div class="order-header">
              <h4>Order #{{ order.id }}</h4>
              <span class="status-badge" [ngClass]="'status-' + order.status.toLowerCase()">{{ order.status }}</span>
            </div>
            <p><strong>From:</strong> {{ order.pickupAddress }}</p>
            <p><strong>To:</strong> {{ order.dropoffAddress }}</p>
            <p><strong>Distance:</strong> {{ order.distanceKm.toFixed(2) }} km</p>
            <p><strong>Price:</strong> ${{ order.finalPrice.toFixed(2) }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .worker-dashboard {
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
      align-items: center;
    }

    .container {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
    }

    h1 {
      margin-bottom: 20px;
      color: #333;
    }

    h2 {
      margin-top: 30px;
      margin-bottom: 15px;
      color: #333;
    }

    .actions {
      margin-bottom: 20px;
      display: flex;
      gap: 10px;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      text-decoration: none;
      cursor: pointer;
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

    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 30px;
    }

    .stat-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      text-align: center;
    }

    .stat-card h3 {
      color: #666;
      font-size: 14px;
      margin-bottom: 10px;
    }

    .stat-card .number {
      font-size: 32px;
      font-weight: 600;
      color: #2196F3;
    }

    .orders-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 15px;
    }

    .order-card {
      background: white;
      padding: 15px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .order-card h4 {
      color: #333;
      margin: 0;
    }

    .order-card p {
      margin: 8px 0;
      font-size: 14px;
      color: #666;
    }

    .status-badge {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
    }

    .status-pending {
      background-color: #fff3cd;
      color: #856404;
    }

    .status-assigned {
      background-color: #d1ecf1;
      color: #0c5460;
    }

    .status-in_transit {
      background-color: #cce5ff;
      color: #004085;
    }

    .status-delivered {
      background-color: #d4edda;
      color: #155724;
    }

    .status-cancelled {
      background-color: #f8d7da;
      color: #721c24;
    }
  `]
})
export class WorkerDashboardComponent implements OnInit {
  orders: Order[] = [];

  constructor(
    private orderService: OrderService,
    protected authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  currentUser() {
    return this.authService.currentUser();
  }

  loadOrders(): void {
    this.orderService.getAllOrders().subscribe(orders => {
      this.orders = orders;
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
