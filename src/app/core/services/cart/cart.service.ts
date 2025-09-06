import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ICartItem {
  product: any;
  quantity: number;
  price: number;
}

export interface ICart {
  _id?: string;
  items: ICartItem[];
  totalItems: number;
  totalPrice: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = 'http://localhost:3000/cart';

  constructor(private http: HttpClient) {}

  getCart(sessionId?: string): Observable<ICart> {
    let params = new HttpParams();
    if (sessionId) params = params.set('sessionId', sessionId);
    return this.http.get<ICart>(this.baseUrl, { params });
  }

  addToCart(productId: string, quantity: number, sessionId?: string): Observable<ICart> {
    return this.http.post<ICart>(this.baseUrl + '/add', { productId, quantity, sessionId });
  }

  removeFromCart(productId: string, sessionId?: string): Observable<ICart> {
    return this.http.post<ICart>(this.baseUrl + '/remove', { productId, sessionId });
  }

  updateQuantity(productId: string, quantity: number, sessionId?: string): Observable<ICart> {
    return this.http.put<ICart>(this.baseUrl + '/update', { productId, quantity, sessionId });
  }
}
