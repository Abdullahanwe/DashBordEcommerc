import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ICartItem } from '../cart/cart.service';




export interface IOrder {
  _id: string;
  user: any;
  items: ICartItem[];
  totalPrice: number;
  status: string;
  paymentMethod: string;
  createdAt?: string;
}
@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private baseUrl = 'http://localhost:3000/order';

  constructor(private http: HttpClient) { }


  createOrder(orderItem: { items: ICartItem[], sessionId?: string }): Observable<IOrder> {
    const token = localStorage.getItem('token');
    const sessionId = localStorage.getItem('sessionId');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    if (sessionId) {
      headers = headers.set('x-session-id', sessionId);
    }

    return this.http.post<IOrder>(this.baseUrl, orderItem, { headers });
  }

  getOrders(userId: string): Observable<IOrder[]> {
    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return this.http.get<{ message: string; data: IOrder[] }>(`${this.baseUrl}/user/${userId}`, { headers })
      .pipe(map(res => res.data));
  }
  getAllOrders(): Observable<IOrder[]> {
    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `System ${token}`);
    }
    return this.http.get<IOrder[]>(`${this.baseUrl}`, { headers });
  }

  updateOrderStatus(orderId: string, status: string) {
    return this.http.put(`http://localhost:3000/order/${orderId}/status`, { status });
  }

}
