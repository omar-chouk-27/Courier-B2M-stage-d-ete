import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, of } from 'rxjs';
import { LoginRequest, LoginResponse, CurrentUser } from '../models/auth.model';

const API_URL = '/api/auth';
const TOKEN_KEY = 'courier_b2m_token';
const USER_KEY = 'courier_b2m_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<CurrentUser | null>(this.loadUserFromStorage());
  isLoggedIn = signal<boolean>(!!this.getToken());

  constructor(private http: HttpClient, private router: Router) {}

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${API_URL}/login`, credentials).pipe(
      tap(response => {
        if (this.isBrowser()) {
          localStorage.setItem(TOKEN_KEY, response.token);
          const user: CurrentUser = {
            userId: response.userId,
            fullName: response.fullName,
            email: response.email,
            role: response.role
          };
          localStorage.setItem(USER_KEY, JSON.stringify(user));
          this.currentUser.set(user);
          this.isLoggedIn.set(true);
        }
      })
    );
  }

  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    if (!this.isBrowser()) return null;
    return localStorage.getItem(TOKEN_KEY);
  }

  isTokenValid(): Observable<boolean> {
    const token = this.getToken();
    if (!token) {
      return of(false);
    }
    return this.http.post<any>(`${API_URL}/validate`, {}).pipe(
      tap(() => true)
    );
  }

  checkAuthStatus(): void {
    const token = this.getToken();
    const user = this.loadUserFromStorage();
    this.isLoggedIn.set(!!token && !!user);
    if (token && user) {
      this.currentUser.set(user);
    }
  }

  private loadUserFromStorage(): CurrentUser | null {
    if (!this.isBrowser()) return null;
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  private isBrowser(): boolean {
    return typeof localStorage !== 'undefined';
  }
}
