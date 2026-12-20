import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { CourierLocationService } from '../../../core/services/courier-location.service';
import { AuthService } from '../../../core/services/auth.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-courier-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="courier-dashboard">
      <div class="navbar">
        <div class="brand">Courier B2M - Courier Dashboard</div>
        <div class="user-info">
          <span>{{ currentUser()?.fullName }}</span>
          <button (click)="logout()" class="btn btn-danger">Logout</button>
        </div>
      </div>

      <div class="container">
        <h1>My Orders</h1>

        <div class="stats">
          <div class="stat-card">
            <h3>Assigned Orders</h3>
            <p class="number">{{ myOrders.filter(o => o.status === 'ASSIGNED').length }}</p>
          </div>
          <div class="stat-card">
            <h3>In Transit</h3>
            <p class="number">{{ myOrders.filter(o => o.status === 'IN_TRANSIT').length }}</p>
          </div>
          <div class="stat-card">
            <h3>Delivered</h3>
            <p class="number">{{ myOrders.filter(o => o.status === 'DELIVERED').length }}</p>
          </div>
        </div>

        <h2>Active Orders</h2>
        <div class="orders-list">
          <div *ngFor="let order of activeOrders" class="order-card">
            <div class="order-header">
              <h4>Order #{{ order.id }}</h4>
              <span class="status-badge" [ngClass]="'status-' + order.status.toLowerCase()">{{ order.status }}</span>
            </div>
            <p><strong>From:</strong> {{ order.pickupAddress }}</p>
            <p><strong>To:</strong> {{ order.dropoffAddress }}</p>
            <p><strong>Distance:</strong> {{ order.distanceKm.toFixed(2) }} km</p>
            <p><strong>Price:</strong> ${{ order.finalPrice.toFixed(2) }}</p>
          </div>
          <div *ngIf="activeOrders.length === 0" class="no-orders">
            <p>No active orders assigned to you</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .courier-dashboard {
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

    h1, h2 {
      color: #333;
      margin-bottom: 20px;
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

    .status-assigned {
      background-color: #cce5ff;
      color: #004085;
    }

    .status-in_transit {
      background-color: #fff3cd;
      color: #856404;
    }

    .status-delivered {
      background-color: #d4edda;
      color: #155724;
    }

    .no-orders {
      padding: 40px 20px;
      text-align: center;
      color: #999;
      grid-column: 1 / -1;
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
    }

    .btn-danger {
      background-color: #f44336;
      color: white;
    }
  `]
})
export class CourierDashboardComponent implements OnInit {
  myOrders: Order[] = [];
  activeOrders: Order[] = [];

  constructor(
    private orderService: OrderService,
    private locationService: CourierLocationService,
    protected authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.currentUser();
    if (user) {
      this.loadMyOrders(user.userId);
      this.startLocationTracking();
    }
  }

  currentUser() {
    return this.authService.currentUser();
  }

  loadMyOrders(courierId: number): void {
    this.orderService.getCourierOrders(courierId).subscribe(orders => {
      this.myOrders = orders;
      this.activeOrders = orders.filter(o => 
        o.status === 'ASSIGNED' || o.status === 'IN_TRANSIT'
      );
    });
  }

  startLocationTracking(): void {
    this.locationService.watchCourierLocation(this.currentUser()!.userId);
  }

  logout(): void {
    this.authService.logout();
  }
}
