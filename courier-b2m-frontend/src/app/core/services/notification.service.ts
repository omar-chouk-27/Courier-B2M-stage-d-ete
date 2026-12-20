import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, interval } from 'rxjs';
import { switchMap, tap } from 'rxjs/operators';
import { Notification } from '../models/notification.model';

const API_URL = '/api/notifications';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  notifications = signal<Notification[]>([]);
  unreadCount = signal<number>(0);

  constructor(private http: HttpClient) {
    this.startPolling();
  }

  getNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(API_URL).pipe(
      tap(notifications => this.notifications.set(notifications))
    );
  }

  getUnreadNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${API_URL}/unread`);
  }

  getUnreadCount(): Observable<number> {
    return this.http.get<number>(`${API_URL}/unread-count`).pipe(
      tap(count => this.unreadCount.set(count))
    );
  }

  markAsRead(id: number): Observable<void> {
    return this.http.put<void>(`${API_URL}/${id}/read`, {});
  }

  markAllAsRead(): Observable<void> {
    return this.http.put<void>(`${API_URL}/read-all`, {});
  }

  deleteNotification(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/${id}`);
  }

  private startPolling(): void {
    interval(30000) // Poll every 30 seconds
      .pipe(
        switchMap(() => this.getUnreadCount())
      )
      .subscribe();
  }
}
