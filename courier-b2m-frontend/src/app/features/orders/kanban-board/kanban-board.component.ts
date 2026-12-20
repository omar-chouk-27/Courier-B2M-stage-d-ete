import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="kanban-board">
      <a routerLink="/worker" class="btn btn-secondary">Back</a>
      <h1>Order Kanban Board</h1>
      <p>Kanban board visualization coming soon...</p>
    </div>
  `,
  styles: ['.kanban-board { padding: 20px; }']
})
export class KanbanBoardComponent {}
