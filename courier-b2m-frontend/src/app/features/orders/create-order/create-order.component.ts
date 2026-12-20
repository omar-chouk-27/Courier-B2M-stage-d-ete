import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-create-order',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="create-order">
      <a routerLink="/worker" class="btn btn-secondary">Back</a>
      <h1>Create Order</h1>
      <p>Order creation form coming soon...</p>
    </div>
  `,
  styles: ['.create-order { padding: 20px; }']
})
export class CreateOrderComponent {}
