// src/app/services/order.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Order, OrderRequest } from '../models/order';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private api = 'http://localhost:8081/api/orders';

  constructor(private http: HttpClient) {}

  placeOrder(req: OrderRequest)   { return this.http.post<Order>(this.api, req); }
  getMyOrders()                   { return this.http.get<Order[]>(`${this.api}/my`); }
  getById(id: number)             { return this.http.get<Order>(`${this.api}/${id}`); }
}
