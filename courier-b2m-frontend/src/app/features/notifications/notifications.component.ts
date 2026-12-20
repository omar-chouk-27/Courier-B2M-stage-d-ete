import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../../core/services/notification.service';
import { Notification } from '../../../core/models/notification.model';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="notifications-panel">
      <div class="notifications-header">
        <h3>Notifications</h3>
        <button *ngIf="unreadNotifications.length > 0" (click)="markAllAsRead()" class="btn-link">
          Mark all as read
        </button>
      </div>

      <div class="notifications-list">
        <div *ngFor="let notification of unreadNotifications" class="notification-item" [ngClass]="notification.read ? 'read' : 'unread'">
          <div class="notification-content">
            <h4>{{ notification.title }}</h4>
            <p>{{ notification.message }}</p>
            <small>{{ notification.createdAt | date: 'short' }}</small>
          </div>
          <button (click)="deleteNotification(notification.id)" class="btn-delete">×</button>
        </div>

        <div *ngIf="unreadNotifications.length === 0" class="no-notifications">
          <p>No notifications</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .notifications-panel {
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      max-width: 400px;
    }

    .notifications-header {
      padding: 15px;
      border-bottom: 1px solid #eee;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .notifications-header h3 {
      margin: 0;
    }

    .btn-link {
      background: none;
      border: none;
      color: #2196F3;
      cursor: pointer;
      font-size: 12px;
      text-decoration: underline;
    }

    .notifications-list {
      max-height: 400px;
      overflow-y: auto;
    }

    .notification-item {
      padding: 15px;
      border-bottom: 1px solid #eee;
      display: flex;
      justify-content: space-between;
      gap: 10px;
    }

    .notification-item.unread {
      background-color: #f0f8ff;
    }

    .notification-content {
      flex: 1;
    }

    .notification-item h4 {
      margin: 0 0 5px 0;
      font-size: 14px;
    }

    .notification-item p {
      margin: 0 0 5px 0;
      font-size: 13px;
      color: #666;
    }

    .notification-item small {
      color: #999;
      font-size: 11px;
    }

    .btn-delete {
      background: none;
      border: none;
      color: #999;
      font-size: 20px;
      cursor: pointer;
      padding: 0;
      width: 24px;
      height: 24px;
    }

    .no-notifications {
      padding: 30px 15px;
      text-align: center;
      color: #999;
    }
  `]
})
export class NotificationsComponent implements OnInit {
  unreadNotifications: Notification[] = [];

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.notificationService.getUnreadNotifications().subscribe(notifications => {
      this.unreadNotifications = notifications;
    });
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead().subscribe(() => {
      this.unreadNotifications = [];
    });
  }

  deleteNotification(id: number): void {
    this.notificationService.deleteNotification(id).subscribe(() => {
      this.unreadNotifications = this.unreadNotifications.filter(n => n.id !== id);
    });
  }
}
