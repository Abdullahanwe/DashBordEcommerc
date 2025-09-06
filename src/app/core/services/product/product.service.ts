import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface IProduct {
  _id?: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  images?: string;
  categoryName?: string;
  categoryId?: { _id: string, name: string };
}


@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private url = 'http://localhost:3000/product';

  constructor(private http: HttpClient) {}


  getProducts(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(this.url);
  }


  getProductById(id: string): Observable<IProduct> {
    return this.http.get<IProduct>(`${this.url}/${id}`);
  }


  createProduct(data: FormData): Observable<IProduct> {
    return this.http.post<IProduct>(this.url, data);
  }


  updateProduct(id: string, data: FormData): Observable<IProduct> {
    return this.http.put<IProduct>(`${this.url}/${id}`, data);
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
