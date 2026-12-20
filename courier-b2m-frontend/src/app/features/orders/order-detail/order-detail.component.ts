import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="order-detail">
      <a routerLink="/worker" class="btn btn-secondary">Back</a>
      <h1>Order Management</h1>
      <p>Order details and management coming soon...</p>
    </div>
  `,
  styles: ['.order-detail { padding: 20px; }']
})
export class OrderDetailComponent {}
