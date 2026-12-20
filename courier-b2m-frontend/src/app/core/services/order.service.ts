import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order, CreateOrderRequest, OrderStatus } from '../models/order.model';

const API_URL = '/api/orders';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private http: HttpClient) {}

  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(API_URL);
  }

  getOrdersByStatus(status: OrderStatus): Observable<Order[]> {
    return this.http.get<Order[]>(`${API_URL}?status=${status}`);
  }

  getOrderById(id: number): Observable<Order> {
    return this.http.get<Order>(`${API_URL}/${id}`);
  }

  getOrderHistory(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/${id}/history`);
  }

  createOrder(request: CreateOrderRequest): Observable<Order> {
    return this.http.post<Order>(API_URL, request);
  }

  updateOrderStatus(id: number, status: OrderStatus, comment?: string): Observable<Order> {
    return this.http.put<Order>(`${API_URL}/${id}/status`, { status, comment });
  }

  assignCourier(id: number, courierId: number): Observable<Order> {
    return this.http.put<Order>(`${API_URL}/${id}/assign`, { courierId });
  }

  overridePrice(id: number, price: number, reason?: string): Observable<Order> {
    return this.http.put<Order>(`${API_URL}/${id}/price`, { price, reason });
  }

  getCourierOrders(courierId: number): Observable<Order[]> {
    return this.http.get<Order[]>(`${API_URL}/courier/${courierId}`);
  }

  getUserOrders(userId: number): Observable<Order[]> {
    return this.http.get<Order[]>(`${API_URL}/user/${userId}`);
  }
}
