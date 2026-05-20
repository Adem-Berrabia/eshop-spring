// src/app/services/admin.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';
import { Order } from '../models/order';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private api = 'http://localhost:8081/api/admin';

  constructor(private http: HttpClient) {}

  // Stats
  getStats() {
    return this.http.get<{totalUsers: number; totalProducts: number; totalOrders: number; totalRevenue: number}>(
      `${this.api}/stats`);
  }

  // Users
  getAllUsers()        { return this.http.get<User[]>(`${this.api}/users`); }
  deleteUser(id: number) { return this.http.delete<void>(`${this.api}/users/${id}`); }

  // Orders
  getAllOrders()       { return this.http.get<Order[]>(`${this.api}/orders`); }
  updateOrderStatus(id: number, status: string) {
    return this.http.put<Order>(`${this.api}/orders/${id}/status`, { status });
  }
}
