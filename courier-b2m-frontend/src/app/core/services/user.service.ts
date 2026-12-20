import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, CreateUserRequest } from '../models/user.model';

const API_URL = '/api/users';

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) {}

  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${API_URL}/me`);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${API_URL}/${id}`);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(API_URL);
  }

  getUsersByRole(role: string): Observable<User[]> {
    return this.http.get<User[]>(`${API_URL}/role/${role}`);
  }

  getActiveCouriers(): Observable<User[]> {
    return this.http.get<User[]>(`${API_URL}/couriers/active`);
  }

  createUser(request: CreateUserRequest): Observable<User> {
    return this.http.post<User>(API_URL, request);
  }

  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.http.put<User>(`${API_URL}/${id}`, user);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/${id}`);
  }
}
